<?php

if (!defined('ABSPATH')) {
    exit;
}

class Woopify_Admin
{

    public function __construct()
    {
        add_action('admin_menu', array($this, 'add_admin_menu'), 999);
        add_action('admin_enqueue_scripts', array($this, 'enqueue_assets'));
        add_filter('admin_body_class', array($this, 'add_body_class'));
    }

    public function add_body_class($classes)
    {
        $screen = get_current_screen();
        if ($screen && 'toplevel_page_woopify' === $screen->id) {
            $classes .= ' woopify-active ';
        }
        return $classes;
    }

    public function add_admin_menu()
    {
        add_menu_page(
            __('Woopify', 'woopify'),
            __('Woopify', 'woopify'),
            'manage_options',
            'woopify',
            array($this, 'render_admin_page'),
            'dashicons-store',
            2
        );

        // Hide default WP/Woo menus if needed (Mission 1.1)
        // For now, let's keep it simple and just focus on the main page.
    }

    public function enqueue_assets($hook)
    {
        if ('toplevel_page_woopify' !== $hook) {
            return;
        }

        // In development, we might want to load from Vite dev server.
        // For now, let's assume we'll build it.
        $is_dev = defined('SCRIPT_DEBUG') && SCRIPT_DEBUG;

        if ($is_dev) {
            wp_enqueue_script('woopify-vite', 'http://localhost:5173/@vite/client', array(), null, true);
            wp_enqueue_script('woopify-app', 'http://localhost:5173/src/main.jsx', array('woopify-vite'), null, true);
        } else {
            // Load from dist folder
            $manifest_path = WOOPIFY_PATH . 'dist/.vite/manifest.json';
            if (file_exists($manifest_path)) {
                $manifest = json_decode(file_get_contents($manifest_path), true);
                $entry = isset($manifest['src/main.jsx']) ? $manifest['src/main.jsx'] : null;

                if ($entry) {
                    $main_js = $entry['file'];
                    $main_css = isset($entry['css'][0]) ? $entry['css'][0] : '';

                    wp_enqueue_script('woopify-app', WOOPIFY_URL . 'dist/' . $main_js, array(), WOOPIFY_VERSION, true);
                    if ($main_css) {
                        wp_enqueue_style('woopify-app', WOOPIFY_URL . 'dist/' . $main_css, array(), WOOPIFY_VERSION);
                    }
                }
            }
        }

        wp_localize_script('woopify-app', 'woopifyData', array(
            'apiUrl' => esc_url_raw(rest_url('wc/v3/')),
            'woopifyApiUrl' => esc_url_raw(rest_url('woopify/v1/')),
            'nonce' => wp_create_nonce('wp_rest'),
        ));
    }

    public function render_admin_page()
    {
        echo '<div id="woopify-root"></div>';
    }
}
