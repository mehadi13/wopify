<?php

if (!defined('ABSPATH')) {
    exit;
}

class Wopify_Admin
{

    public function __construct()
    {
        add_action('admin_menu', array($this, 'add_admin_menu'), 999);
        add_action('admin_enqueue_scripts', array($this, 'enqueue_assets'));
        add_filter('admin_body_class', array($this, 'add_body_class'));
        add_filter('script_loader_tag', array($this, 'add_module_to_script'), 10, 3);
    }

    public function add_module_to_script($tag, $handle, $src)
    {
        if (in_array($handle, array('wopify-app', 'wopify-vite', 'woopify-app', 'woopify-vite'), true)) {
            // phpcs:ignore WordPress.WP.EnqueuedResources.NonEnqueuedScript -- Modifying script tag for ESM module support.
            return '<script type="module" src="' . esc_url($src) . '" id="' . esc_attr($handle) . '-js"></script>' . "\n";
        }
        return $tag;
    }

    public function add_body_class($classes)
    {
        $screen = get_current_screen();
        if ($screen && ('toplevel_page_wopify' === $screen->id || 'toplevel_page_woopify' === $screen->id)) {
            $classes .= ' wopify-active woopify-active ';
        }
        return $classes;
    }

    public function add_admin_menu()
    {
        add_menu_page(
            __('Wopify', 'wopify'),
            __('Wopify', 'wopify'),
            'manage_options',
            'wopify',
            array($this, 'render_admin_page'),
            WOPIFY_URL . 'assets/images/logo.png',
            2
        );
    }

    public function enqueue_assets($hook)
    {
        if ('toplevel_page_wopify' !== $hook && 'toplevel_page_woopify' !== $hook) {
            return;
        }

        $manifest_path = WOPIFY_PATH . 'dist/.vite/manifest.json';
        $is_dev = defined('SCRIPT_DEBUG') && SCRIPT_DEBUG && !file_exists($manifest_path);

        if ($is_dev) {
            wp_enqueue_script('wopify-vite', 'http://localhost:5173/@vite/client', array(), WOPIFY_VERSION, true);
            wp_enqueue_script('wopify-app', 'http://localhost:5173/src/main.jsx', array('wopify-vite'), WOPIFY_VERSION, true);
        } elseif (file_exists($manifest_path)) {
            // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- Reading local plugin build manifest JSON.
            $manifest_content = file_get_contents($manifest_path);
            $manifest = $manifest_content ? json_decode($manifest_content, true) : null;
            $entry = isset($manifest['src/main.jsx']) ? $manifest['src/main.jsx'] : null;

            if ($entry) {
                $main_js = isset($entry['file']) ? $entry['file'] : '';
                $main_css = isset($entry['css'][0]) ? $entry['css'][0] : '';

                if ($main_js) {
                    wp_enqueue_script('wopify-app', WOPIFY_URL . 'dist/' . $main_js, array(), WOPIFY_VERSION, true);
                }
                if ($main_css) {
                    wp_enqueue_style('wopify-app', WOPIFY_URL . 'dist/' . $main_css, array(), WOPIFY_VERSION);
                }
            }
        }

        $current_user = wp_get_current_user();
        $user_data = array(
            'name' => $current_user->display_name,
            'role' => !empty($current_user->roles) ? ucwords(str_replace('_', ' ', $current_user->roles[0])) : 'User',
            'avatar' => get_avatar_url($current_user->ID),
        );

        $localized_data = array(
            'apiUrl' => esc_url_raw(rest_url('wc/v3/')),
            'wopifyApiUrl' => esc_url_raw(rest_url('wopify/v1/')),
            'woopifyApiUrl' => esc_url_raw(rest_url('wopify/v1/')),
            'pluginUrl' => WOPIFY_URL,
            'userData' => $user_data,
            'isWooCommerceActive' => class_exists('WooCommerce'),
            'nonce' => wp_create_nonce('wp_rest'),
        );

        wp_localize_script('wopify-app', 'wopifyData', $localized_data);
        wp_localize_script('wopify-app', 'woopifyData', $localized_data);
    }

    public function render_admin_page()
    {
        echo '<div id="wopify-root"></div>';
    }
}
