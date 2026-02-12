<?php

if (!defined('ABSPATH')) {
    exit;
}

class Woopify_Frontend
{
    public function __construct()
    {
        add_action('woocommerce_single_product_summary', array($this, 'render_free_shipping_progress_bar'), 35);
        add_action('woocommerce_before_checkout_form', array($this, 'render_free_shipping_progress_bar'), 5);
        add_action('woocommerce_before_cart', array($this, 'render_free_shipping_progress_bar'), 5);
    }

    public function enqueue_frontend_assets()
    {
        // Enqueue styles/scripts for marketing features if enabled.
        // For simplicity, we'll inline the styles for now to avoid complexity in this step
    }

    public function inject_marketing_features()
    {
        $settings = get_option('woopify_settings', array());

        // Announcement Banner
        if (isset($settings['announcement_banner']) && !empty($settings['announcement_banner']['enabled'])) {
            $this->render_announcement_banner($settings['announcement_banner']);
        }
    }

    public function render_free_shipping_progress_bar()
    {
        $settings = get_option('woopify_settings', array());
        $config = $settings['free_shipping_progress_bar'] ?? [];
        error_log('Woopify FSPB Config: ' . print_r($config, true));

        if (empty($config['enabled'])) {
            return;
        }

        $display_on = $config['display_on'] ?? 'both';

        // Page checks
        $is_product = is_product();
        $is_checkout = (is_checkout() && !is_wc_endpoint_url('order-received')) || is_cart();

        if ($display_on === 'product' && !$is_product)
            return;
        if ($display_on === 'checkout' && !$is_checkout)
            return;
        if ($display_on === 'both' && !$is_product && !$is_checkout)
            return;

        if (!function_exists('WC') || !WC()->cart) {
            return;
        }

        // Calculate numeric amount safely using WC_Cart properties
        $current_amount = WC()->cart->subtotal;

        // Add tax if prices are displayed inclusive of tax
        if (wc_prices_include_tax()) {
            $current_amount += WC()->cart->subtotal_tax;
        }

        $goal_amount = (float) ($config['goal_amount'] ?? 100);
        $remaining = $goal_amount - $current_amount;
        $percentage = min(100, ($current_amount / $goal_amount) * 100);

        $bg_color = esc_attr($config['bg_color'] ?? '#e0e7ff');
        $text_color = esc_attr($config['text_color'] ?? '#334155');
        $progress_bg_color = esc_attr($config['progress_bg_color'] ?? '#3b82f6');

        // Messages
        $initial_message = esc_html($config['initial_message'] ?? 'Free shipping on orders over {amount}!');
        $progress_message = esc_html($config['progress_message'] ?? 'Add more {amount} to get FREE Shipping');
        $achieved_message = esc_html($config['achieved_message'] ?? 'Congratulations! You\'ve got free shipping!');

        $message = '';
        if ($current_amount >= $goal_amount) {
            $message = $achieved_message;
        } elseif ($current_amount > 0) {
            $message = str_replace('{amount}', wc_price($remaining), $progress_message);
        } else {
            $message = str_replace('{amount}', wc_price($goal_amount), $initial_message);
        }

        echo '<style>
            .woopify-fspb {
                background-color: ' . $bg_color . ';
                color: ' . $text_color . ';
                padding: 15px;
                border-radius: 8px;
                margin-bottom: 20px;
                display: flex;
                align-items: center;
                gap: 15px;
                font-family: inherit;
            }
            .woopify-fspb-icon {
                font-size: 24px;
            }
            .woopify-fspb-content {
                flex: 1;
            }
            .woopify-fspb-text {
                font-weight: bold;
                margin-bottom: 5px;
                display: block;
            }
            .woopify-fspb-bar-bg {
                background-color: rgba(0,0,0,0.1);
                border-radius: 999px;
                height: 8px;
                width: 100%;
                overflow: hidden;
            }
            .woopify-fspb-bar-fill {
                background-color: ' . $progress_bg_color . ';
                height: 100%;
                border-radius: 999px;
                transition: width 0.3s ease;
            }
        </style>';

        echo '<div class="woopify-fspb">';
        echo '<div class="woopify-fspb-icon">🚚</div>'; // Simple unicode truck for now
        echo '<div class="woopify-fspb-content">';
        echo '<span class="woopify-fspb-text">' . $message . '</span>';
        if ($current_amount < $goal_amount) {
            echo '<div class="woopify-fspb-bar-bg"><div class="woopify-fspb-bar-fill" style="width: ' . $percentage . '%"></div></div>';
        }
        echo '</div>'; // content
        echo '</div>'; // main container
    }

    private function render_announcement_banner($config)
    {
        if (!function_exists('WC') || !WC()->cart) {
            return;
        }

        $cart_total = WC()->cart->get_cart_subtotal();
        // Remove currency symbols and non-numeric chars for comparison
        $current_amount = (float) preg_replace('/[^0-9.]/', '', html_entity_decode(strip_tags($cart_total)));
        $goal_amount = (float) ($config['goal_amount'] ?? 100);
        $remaining = $goal_amount - $current_amount;

        $bg_color = esc_attr($config['bg_color'] ?? '#000000');
        $text_color = esc_attr($config['text_color'] ?? '#ffffff');
        $position = esc_attr($config['position'] ?? 'top');

        // Messages
        $initial_message = esc_html($config['initial_message'] ?? 'Free shipping on orders over {amount}!');
        $progress_message = esc_html($config['progress_message'] ?? 'Only {amount} left for free shipping!');
        $achieved_message = esc_html($config['achieved_message'] ?? 'Congratulations! You\'ve got free shipping!');

        $message = '';
        if ($current_amount >= $goal_amount) {
            $message = $achieved_message;
        } elseif ($current_amount > 0) {
            $message = str_replace('{amount}', wc_price($remaining), $progress_message);
        } else {
            $message = str_replace('{amount}', wc_price($goal_amount), $initial_message);
        }

        echo '<style>
            .woopify-ab {
                background-color: ' . $bg_color . ';
                color: ' . $text_color . ';
                padding: 10px;
                text-align: center;
                font-weight: bold;
                position: fixed;
                width: 100%;
                z-index: 9999;
                ' . ($position === 'bottom' ? 'bottom: 0;' : 'top: 0;') . '
                left: 0;
            }
            body { ' . ($position === 'top' ? 'padding-top: 40px;' : 'padding-bottom: 40px;') . ' }
        </style>';

        echo '<div class="woopify-ab">' . $message . '</div>';
    }
}
