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

        // Sales Countdown Timer hooks
        add_action('woocommerce_single_product_summary', array($this, 'render_sales_countdown_timer'), 6); // below_title
        add_action('woocommerce_single_product_summary', array($this, 'render_sales_countdown_timer_price'), 11); // below_price
        add_action('woocommerce_single_product_summary', array($this, 'render_sales_countdown_timer_cart'), 29); // above_cart

        // Stock Bar hooks
        add_action('woocommerce_single_product_summary', array($this, 'render_stock_bar'), 26); // after price, before cart
        add_action('woocommerce_after_shop_loop_item', array($this, 'render_stock_bar_shop'), 15); // on shop page items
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
                background-color: ' . $bg_color . ' !important;
                color: ' . $text_color . ' !important;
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
                background-color: ' . $progress_bg_color . ' !important;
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
                background-color: ' . $bg_color . ' !important;
                color: ' . $text_color . ' !important;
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

    public function render_sales_countdown_timer()
    {
        $this->render_countdown_timer_at_position('below_title');
    }

    public function render_sales_countdown_timer_price()
    {
        $this->render_countdown_timer_at_position('below_price');
    }

    public function render_sales_countdown_timer_cart()
    {
        $this->render_countdown_timer_at_position('above_cart');
    }

    private function render_countdown_timer_at_position($position)
    {
        global $product;

        if (!$product) {
            return;
        }

        $settings = get_option('woopify_settings', array());
        $config = $settings['sales_countdown_timer'] ?? [];

        if (empty($config['enabled'])) {
            return;
        }

        // Check if we should only show on sale products
        if (!empty($config['show_on_sale_only']) && !$product->is_on_sale()) {
            return;
        }

        // Only render at the configured position
        $configured_position = $config['position'] ?? 'below_price';
        if ($configured_position !== $position) {
            return;
        }

        // Check if end date is set and valid
        if (empty($config['end_date'])) {
            return;
        }

        $end_date = $config['end_date'];
        $end_time = $config['end_time'] ?? '23:59';
        $end_datetime = $end_date . ' ' . $end_time;

        // Check if countdown has ended
        $end_timestamp = strtotime($end_datetime);
        if ($end_timestamp <= time()) {
            return;
        }

        $bg_color = esc_attr($config['bg_color'] ?? '#000000');
        $text_color = esc_attr($config['text_color'] ?? '#ffffff');
        $number_color = esc_attr($config['number_color'] ?? '#ffffff');
        $title = esc_html($config['title'] ?? 'Limited Time Offer!');

        $unique_id = 'woopify-countdown-' . uniqid();

        echo '<style>
            .woopify-countdown {
                background-color: ' . $bg_color . ';
                color: ' . $text_color . ';
                padding: 20px;
                border-radius: 16px;
                margin: 15px 0;
                text-align: center;
            }
            .woopify-countdown-title {
                font-size: 12px;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 12px;
                opacity: 0.9;
            }
            .woopify-countdown-timer {
                display: flex;
                justify-content: center;
                gap: 8px;
                align-items: center;
            }
            .woopify-countdown-segment {
                display: flex;
                flex-direction: column;
                align-items: center;
            }
            .woopify-countdown-number {
                font-size: 28px;
                font-weight: 700;
                line-height: 1;
                color: ' . $number_color . ';
                font-variant-numeric: tabular-nums;
            }
            .woopify-countdown-label {
                font-size: 10px;
                margin-top: 4px;
                opacity: 0.7;
                text-transform: capitalize;
            }
            .woopify-countdown-separator {
                font-size: 24px;
                font-weight: 700;
                opacity: 0.5;
                margin-top: -10px;
            }
        </style>';

        echo '<div class="woopify-countdown" id="' . $unique_id . '">';
        echo '<div class="woopify-countdown-title">' . $title . '</div>';
        echo '<div class="woopify-countdown-timer">';
        echo '<div class="woopify-countdown-segment"><span class="woopify-countdown-number" data-unit="days">00</span><span class="woopify-countdown-label">Days</span></div>';
        echo '<span class="woopify-countdown-separator">:</span>';
        echo '<div class="woopify-countdown-segment"><span class="woopify-countdown-number" data-unit="hours">00</span><span class="woopify-countdown-label">Hours</span></div>';
        echo '<span class="woopify-countdown-separator">:</span>';
        echo '<div class="woopify-countdown-segment"><span class="woopify-countdown-number" data-unit="minutes">00</span><span class="woopify-countdown-label">Minutes</span></div>';
        echo '<span class="woopify-countdown-separator">:</span>';
        echo '<div class="woopify-countdown-segment"><span class="woopify-countdown-number" data-unit="seconds">00</span><span class="woopify-countdown-label">Seconds</span></div>';
        echo '</div>';
        echo '</div>';

        // JavaScript countdown
        echo '<script>
        (function() {
            var endTime = new Date("' . esc_js($end_datetime) . '").getTime();
            var container = document.getElementById("' . $unique_id . '");
            
            function updateCountdown() {
                var now = new Date().getTime();
                var distance = endTime - now;
                
                if (distance < 0) {
                    container.style.display = "none";
                    return;
                }
                
                var days = Math.floor(distance / (1000 * 60 * 60 * 24));
                var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                var seconds = Math.floor((distance % (1000 * 60)) / 1000);
                
                var daysEl = container.querySelector("[data-unit=days]");
                var hoursEl = container.querySelector("[data-unit=hours]");
                var minutesEl = container.querySelector("[data-unit=minutes]");
                var secondsEl = container.querySelector("[data-unit=seconds]");
                
                if (daysEl) daysEl.textContent = String(days).padStart(2, "0");
                if (hoursEl) hoursEl.textContent = String(hours).padStart(2, "0");
                if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, "0");
                if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, "0");
            }
            
            updateCountdown();
            setInterval(updateCountdown, 1000);
        })();
        </script>';
    }

    public function render_stock_bar()
    {
        $this->render_stock_bar_display('product');
    }

    public function render_stock_bar_shop()
    {
        $this->render_stock_bar_display('shop');
    }

    private function render_stock_bar_display($context = 'product')
    {
        global $product;

        if (!$product) {
            return;
        }

        $settings = get_option('woopify_settings', array());
        $config = $settings['stock_bar'] ?? [];

        if (empty($config['enabled'])) {
            return;
        }

        // Check display location
        $display_on = $config['display_on'] ?? 'product';
        if ($display_on === 'product' && $context !== 'product')
            return;
        if ($display_on === 'shop' && $context !== 'shop')
            return;

        // Get stock quantity
        $stock_quantity = $product->get_stock_quantity();
        $stock_status = $product->get_stock_status();

        // Don't show if product doesn't manage stock
        if (!$product->managing_stock() || $stock_status === 'outofstock') {
            return;
        }

        if ($stock_quantity === null || $stock_quantity <= 0) {
            return;
        }

        // Configuration
        $low_stock_threshold = (int) ($config['low_stock_threshold'] ?? 10);
        $show_total_sold = !empty($config['show_total_sold']);
        $show_available = !empty($config['show_available']);
        $show_progress_bar = !empty($config['show_progress_bar']);

        // Colors
        $border_color = esc_attr($config['border_color'] ?? '#e5e7eb');
        $bg_color = esc_attr($config['bg_color'] ?? '#f9fafb');
        $text_color = esc_attr($config['text_color'] ?? '#374151');
        $in_stock_icon_color = esc_attr($config['in_stock_icon_color'] ?? '#10b981');
        $low_stock_icon_color = esc_attr($config['low_stock_icon_color'] ?? '#f59e0b');
        $progress_bar_color = esc_attr($config['progress_bar_color'] ?? '#10b981');
        $progress_bar_bg_color = esc_attr($config['progress_bar_bg_color'] ?? '#e5e7eb');

        // Determine if low stock
        $is_low_stock = $stock_quantity <= $low_stock_threshold;
        $icon_color = $is_low_stock ? $low_stock_icon_color : $in_stock_icon_color;

        // Messages
        $in_stock_message = $config['in_stock_message'] ?? '{quantity} in stock';
        $low_stock_message = $config['low_stock_message'] ?? 'Only {quantity} left!';

        $message = $is_low_stock ? $low_stock_message : $in_stock_message;
        $message = str_replace('{quantity}', $stock_quantity, $message);
        $message = esc_html($message);

        // Get total sold (total_sales meta)
        $total_sold = get_post_meta($product->get_id(), 'total_sales', true);
        if (!$total_sold)
            $total_sold = 0;

        // Calculate progress percentage (assuming initial stock was higher)
        $estimated_initial_stock = $stock_quantity + $total_sold;
        $progress_percentage = $estimated_initial_stock > 0 ? (($estimated_initial_stock - $stock_quantity) / $estimated_initial_stock) * 100 : 0;
        $progress_percentage = min(100, max(0, $progress_percentage));

        echo '<style>
            .woopify-stock-bar {
                background-color: ' . $bg_color . ' !important;
                color: ' . $text_color . ' !important;
                border: 2px solid ' . $border_color . ' !important;
                border-radius: 12px;
                padding: 16px;
                margin: 15px 0;
            }
            .woopify-stock-bar-header {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 12px;
            }
            .woopify-stock-bar-icon {
                width: 8px;
                height: 8px;
                border-radius: 50%;
            }
            .woopify-stock-bar-message {
                font-size: 14px;
                font-weight: 600;
            }
            .woopify-stock-bar-info {
                font-size: 12px;
                margin-bottom: 8px;
                opacity: 0.8;
            }
            .woopify-stock-bar-info span {
                font-weight: 600;
            }
            .woopify-stock-bar-progress {
                width: 100%;
                height: 8px;
                background-color: ' . $progress_bar_bg_color . ' !important;
                border-radius: 999px;
                overflow: hidden;
            }
            .woopify-stock-bar-progress-fill {
                height: 100%;
                border-radius: 999px;
                transition: width 0.3s ease;
            }
        </style>';

        echo '<div class="woopify-stock-bar">';
        echo '<div class="woopify-stock-bar-header">';
        echo '<div class="woopify-stock-bar-icon" style="background-color: ' . $icon_color . ' !important;"></div>';
        echo '<div class="woopify-stock-bar-message">' . $message . '</div>';
        echo '</div>';

        if ($show_total_sold) {
            echo '<div class="woopify-stock-bar-info">Total Sold: <span>' . esc_html($total_sold) . '</span></div>';
        }

        if ($show_available) {
            echo '<div class="woopify-stock-bar-info">Available Item: <span>' . esc_html($stock_quantity) . '</span></div>';
        }

        if ($show_progress_bar) {
            echo '<div class="woopify-stock-bar-progress">';
            echo '<div class="woopify-stock-bar-progress-fill" style="width: ' . $progress_percentage . '%; background-color: ' . $progress_bar_color . ' !important;"></div>';
            echo '</div>';
        }

        echo '</div>';
    }
}
