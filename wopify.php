<?php
/**
 * Plugin Name: Wopify
 * Description: A Shopify-style administrative overlay for WooCommerce.
 * Version: 1.0.0
 * Author: Mehadi Hossain
 * Text Domain: wopify
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Requires at least: 5.8
 * Requires PHP: 7.4
 * Requires Plugins: woocommerce
 * WC requires at least: 5.0
 * WC tested up to: 9.2
 */

if (!defined('ABSPATH')) {
	exit;
}

// Define constants
define('WOPIFY_VERSION', '1.0.0');
define('WOPIFY_PATH', plugin_dir_path(__FILE__));
define('WOPIFY_URL', plugin_dir_url(__FILE__));

// Declare WooCommerce feature compatibility (HPOS, Cart & Checkout Blocks, Product Block Editor, Order Attribution)
function wopify_declare_wc_compatibility() {
	if (class_exists(\Automattic\WooCommerce\Utilities\FeaturesUtil::class)) {
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility('custom_order_tables', __FILE__, true);
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility('cart_checkout_blocks', __FILE__, true);
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility('product_block_editor', __FILE__, true);
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility('order_attribution', __FILE__, true);
	}
}

if (did_action('before_woocommerce_init')) {
	wopify_declare_wc_compatibility();
} else {
	add_action('before_woocommerce_init', 'wopify_declare_wc_compatibility');
}

// Include core files
require_once WOPIFY_PATH . 'inc/class-wopify-admin.php';
require_once WOPIFY_PATH . 'inc/class-wopify-rest-api.php';
require_once WOPIFY_PATH . 'inc/class-wopify-frontend.php';

// Initialize the plugin
function wopify_init()
{
	new Wopify_Admin();
	new Wopify_Rest_Api();
	new Wopify_Frontend();
}
add_action('plugins_loaded', 'wopify_init');
