<?php

if (!defined('ABSPATH')) {
    exit;
}

class Wopify_Rest_Api
{
    public function __construct()
    {
        add_action('rest_api_init', array($this, 'register_routes'));
    }

    public function register_routes()
    {
        register_rest_route('wopify/v1', '/settings', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_settings'),
            'permission_callback' => array($this, 'check_permission'),
        ));

        register_rest_route('wopify/v1', '/settings', array(
            'methods' => 'POST',
            'callback' => array($this, 'update_settings'),
            'permission_callback' => array($this, 'check_permission'),
        ));

        register_rest_route('wopify/v1', '/install-plugin', array(
            'methods' => 'POST',
            'callback' => array($this, 'install_plugin'),
            'permission_callback' => array($this, 'check_permission'),
        ));

        register_rest_route('wopify/v1', '/stats', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_stats'),
            'permission_callback' => array($this, 'check_permission'),
        ));
    }

    public function check_permission()
    {
        return current_user_can('manage_options');
    }

    public function get_settings($request)
    {
        $settings = get_option('wopify_settings', get_option('woopify_settings', array()));
        return rest_ensure_response($settings);
    }

    public function update_settings($request)
    {
        $params = $request->get_json_params();
        if (!is_array($params)) {
            return new WP_Error('invalid_payload', 'Invalid settings payload', array('status' => 400));
        }

        $sanitized_params = $this->sanitize_deep($params);
        $current_settings = get_option('wopify_settings', get_option('woopify_settings', array()));
        if (!is_array($current_settings)) {
            $current_settings = array();
        }

        $new_settings = array_merge($current_settings, $sanitized_params);
        update_option('wopify_settings', $new_settings);

        return rest_ensure_response($new_settings);
    }

    private function sanitize_deep($data)
    {
        if (is_array($data)) {
            foreach ($data as $key => $value) {
                $data[$key] = $this->sanitize_deep($value);
            }
            return $data;
        } elseif (is_string($data)) {
            return sanitize_text_field($data);
        } elseif (is_bool($data) || is_numeric($data) || is_null($data)) {
            return $data;
        }
        return sanitize_text_field((string) $data);
    }

    public function install_plugin($request)
    {
        $params = $request->get_json_params();
        $slug = sanitize_text_field($params['slug'] ?? '');

        if (empty($slug)) {
            return new WP_Error('missing_slug', 'Plugin slug is required', array('status' => 400));
        }

        $plugin_files = array(
            'woocommerce' => 'woocommerce/woocommerce.php',
            'woocommerce-gateway-stripe' => 'woocommerce-gateway-stripe/woocommerce-gateway-stripe.php',
            'woocommerce-paypal-payments' => 'woocommerce-paypal-payments/woocommerce-paypal-payments.php',
        );

        $plugin_file = isset($plugin_files[$slug]) ? $plugin_files[$slug] : $slug . '/' . $slug . '.php';

        require_once ABSPATH . 'wp-admin/includes/plugin.php';
        require_once ABSPATH . 'wp-admin/includes/file.php';
        require_once ABSPATH . 'wp-admin/includes/misc.php';
        require_once ABSPATH . 'wp-admin/includes/class-wp-upgrader.php';

        // Check if plugin is already installed on disk
        $installed_plugins = get_plugins();
        if (isset($installed_plugins[$plugin_file])) {
            $result = activate_plugin($plugin_file);
            if (is_wp_error($result)) {
                return new WP_Error('activation_failed', $result->get_error_message(), array('status' => 500));
            }
            return rest_ensure_response(array('success' => true, 'message' => 'Plugin activated successfully.'));
        }

        // Download & Install plugin from WordPress.org repository
        require_once ABSPATH . 'wp-admin/includes/plugin-install.php';

        $api = plugins_api('plugin_information', array(
            'slug' => $slug,
            'fields' => array('sections' => false)
        ));

        if (is_wp_error($api)) {
            return new WP_Error('api_failed', $api->get_error_message(), array('status' => 500));
        }

        $skin = new Automatic_Upgrader_Skin();
        $upgrader = new Plugin_Upgrader($skin);
        $install_result = $upgrader->install($api->download_link);

        if (is_wp_error($install_result)) {
            return new WP_Error('install_failed', $install_result->get_error_message(), array('status' => 500));
        }

        $activate_result = activate_plugin($plugin_file);
        if (is_wp_error($activate_result)) {
            return new WP_Error('activation_failed', $activate_result->get_error_message(), array('status' => 500));
        }

        return rest_ensure_response(array(
            'success' => true,
            'message' => 'Plugin installed and activated successfully.'
        ));
    }

    public function get_stats($request)
    {
        if (!class_exists('WooCommerce')) {
            return rest_ensure_response(array(
                'total_revenue' => 0,
                'total_orders' => 0,
                'total_customers' => 0,
                'active_coupons' => 0,
                'currency_symbol' => '$',
            ));
        }

        global $wpdb;

        // 1. Calculate Total Revenue (Completed & Processing orders)
        $revenue = 0;
        if (class_exists('\Automattic\WooCommerce\Utilities\OrderUtil') && \Automattic\WooCommerce\Utilities\OrderUtil::custom_orders_table_usage_is_enabled()) {
            $orders_table = esc_sql($wpdb->prefix . 'wc_orders');
            // phpcs:disable WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL, PluginCheck.Security.DirectDB
            $revenue = $wpdb->get_var(
                $wpdb->prepare(
                    "SELECT SUM(total_amount) FROM {$orders_table} WHERE status IN (%s, %s)",
                    'wc-completed',
                    'wc-processing'
                )
            );
            // phpcs:enable WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL, PluginCheck.Security.DirectDB
        } else {
            // phpcs:disable WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL
            $revenue = $wpdb->get_var(
                $wpdb->prepare(
                    "SELECT SUM(pm.meta_value) FROM {$wpdb->postmeta} pm INNER JOIN {$wpdb->posts} p ON pm.post_id = p.ID WHERE p.post_type IN (%s, %s) AND p.post_status IN (%s, %s) AND pm.meta_key = %s",
                    'shop_order',
                    'shop_order_placehold',
                    'wc-completed',
                    'wc-processing',
                    '_order_total'
                )
            );
            // phpcs:enable WordPress.DB.DirectDatabaseQuery, WordPress.DB.PreparedSQL
        }

        // 2. Calculate Total Orders
        $order_counts = 0;
        if (function_exists('wc_orders_count')) {
            $order_counts = wc_orders_count('completed') + wc_orders_count('processing') + wc_orders_count('on-hold') + wc_orders_count('pending') + wc_orders_count('cancelled') + wc_orders_count('refunded') + wc_orders_count('failed');
        }
        if (!$order_counts) {
            $counts = wp_count_posts('shop_order');
            if ($counts) {
                foreach ((array) $counts as $status => $count) {
                    if (strpos($status, 'wc-') === 0 || $status === 'publish') {
                        $order_counts += (int) $count;
                    }
                }
            }
        }

        // 3. Calculate Total Customers
        $customer_query = new WP_User_Query(array(
            'role' => 'customer',
            'count_total' => true,
        ));
        $customer_count = $customer_query->get_total();
        if (!$customer_count) {
            $all_users = count_users();
            $customer_count = $all_users['total_users'] ?? 0;
        }

        // 4. Calculate Active Coupons
        $coupons = get_posts(array(
            'post_type' => 'shop_coupon',
            'post_status' => 'publish',
            'posts_per_page' => -1,
            'fields' => 'ids',
        ));
        $active_coupons = is_array($coupons) ? count($coupons) : 0;

        $currency_symbol = function_exists('get_woocommerce_currency_symbol') ? get_woocommerce_currency_symbol() : '$';

        return rest_ensure_response(array(
            'total_revenue' => (float) ($revenue ?? 0),
            'total_orders' => (int) $order_counts,
            'total_customers' => (int) $customer_count,
            'active_coupons' => (int) $active_coupons,
            'currency_symbol' => html_entity_decode($currency_symbol, ENT_QUOTES, 'UTF-8'),
        ));
    }
}
