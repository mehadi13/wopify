<?php
/**
 * Plugin Name: Woopify
 * Description: A Shopify-style administrative overlay for WooCommerce.
 * Version: 1.0.0
 * Author: Antigravity
 * Text Domain: woopify
 */

if (!defined('ABSPATH')) {
	exit;
}

// Define constants
define('WOOPIFY_VERSION', '1.0.0');
define('WOOPIFY_PATH', plugin_dir_path(__FILE__));
define('WOOPIFY_URL', plugin_dir_url(__FILE__));

// Include core files
require_once WOOPIFY_PATH . 'inc/class-woopify-admin.php';
require_once WOOPIFY_PATH . 'inc/class-woopify-rest-api.php';
require_once WOOPIFY_PATH . 'inc/class-woopify-frontend.php';

// Initialize the plugin
function woopify_init()
{
	new Woopify_Admin();
	new Woopify_Rest_Api();
	new Woopify_Frontend();
}
add_action('plugins_loaded', 'woopify_init');
