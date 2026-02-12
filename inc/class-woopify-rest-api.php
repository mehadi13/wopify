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

        // Merge new settings with existing ones
        $new_settings = array_merge($current_settings, $params);

        update_option('woopify_settings', $new_settings);

        return rest_ensure_response($new_settings);
    }
}
