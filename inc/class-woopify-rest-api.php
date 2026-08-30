<?php

if (!defined('ABSPATH')) {
    exit;
}

class Woopify_Rest_Api
{
    public function __construct()
    {
        add_action('rest_api_init', array($this, 'register_routes'));
    }

    public function register_routes()
    {
        register_rest_route('woopify/v1', '/settings', array(
            'methods' => 'GET',
            'callback' => array($this, 'get_settings'),
            'permission_callback' => array($this, 'check_permission'),
        ));

        register_rest_route('woopify/v1', '/settings', array(
            'methods' => 'POST',
            'callback' => array($this, 'update_settings'),
            'permission_callback' => array($this, 'check_permission'),
        ));

        register_rest_route('woopify/v1', '/install-plugin', array(
            'methods' => 'POST',
            'callback' => array($this, 'install_plugin'),
            'permission_callback' => array($this, 'check_permission'),
        ));
    }

    public function check_permission()
    {
        return current_user_can('manage_options');
    }

    public function get_settings($request)
    {
        $settings = get_option('woopify_settings', array());
        return rest_ensure_response($settings);
    }

    public function update_settings($request)
    {
        $params = $request->get_json_params();
        $current_settings = get_option('woopify_settings', array());

        $new_settings = array_merge($current_settings, $params);

        update_option('woopify_settings', $new_settings);

        return rest_ensure_response($new_settings);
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
}
