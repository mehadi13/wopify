<?php

if (!defined('ABSPATH')) {
    exit;
}

class Woopify_Frontend
{
    public function __construct()
    {
        add_action('wp_body_open', array($this, 'inject_marketing_features'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_assets'));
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
