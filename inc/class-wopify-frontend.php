<?php

if (!defined('ABSPATH')) {
    exit;
}

class Wopify_Frontend
{
    private static $announcement_rendered = false;

    public function __construct()
    {
        add_action('wp_body_open', array($this, 'inject_marketing_features'), 1);
        add_action('wp_footer', array($this, 'inject_marketing_features'), 1);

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
        if (self::$announcement_rendered) {
            return;
        }

        $settings = get_option('wopify_settings', get_option('woopify_settings', array()));

        // Announcement Banner
        if (isset($settings['announcement_banner']) && !empty($settings['announcement_banner']['enabled'])) {
            self::$announcement_rendered = true;
            $this->render_announcement_banner($settings['announcement_banner']);
        }
    }

    public function render_free_shipping_progress_bar()
    {
        $settings = get_option('wopify_settings', get_option('woopify_settings', array()));
        $config = $settings['free_shipping_progress_bar'] ?? [];

        if (empty($config['enabled'])) {
            return;
        }

        // 1. Target Page Check
        $display_on = $config['display_on'] ?? 'all';
        if ($display_on === 'home' && !is_front_page() && !is_home()) {
            return;
        } elseif ($display_on === 'product' && (!function_exists('is_product') || !is_product())) {
            return;
        } elseif ($display_on === 'shop' && (!function_exists('is_shop') || (!is_shop() && !is_product_taxonomy()))) {
            return;
        } elseif ($display_on === 'checkout' && (!function_exists('is_checkout') || (!is_checkout() && !is_cart()))) {
            return;
        } elseif ($display_on !== 'all' && is_numeric($display_on)) {
            if (!is_page((int) $display_on)) {
                return;
            }
        }

        // 2 & 3. Multi Target Category and Multi Target Product Checks
        $target_categories = $config['target_categories'] ?? (isset($config['target_category']) ? array($config['target_category']) : array('all'));
        $target_products = $config['target_products'] ?? (isset($config['target_product']) ? array($config['target_product']) : array('all'));

        if (!is_array($target_categories)) {
            $target_categories = array($target_categories);
        }
        if (!is_array($target_products)) {
            $target_products = array($target_products);
        }

        $has_cat_filter = !in_array('all', $target_categories, true) && !empty($target_categories);
        $has_prod_filter = !in_array('all', $target_products, true) && !empty($target_products);

        if ($has_cat_filter || $has_prod_filter) {
            $cat_matched = $has_cat_filter ? $this->matches_any_target_category($target_categories) : false;
            $prod_matched = $has_prod_filter ? $this->matches_any_target_product($target_products) : false;

            if ($has_cat_filter && $has_prod_filter) {
                if (!$cat_matched && !$prod_matched) {
                    return;
                }
            } elseif ($has_cat_filter && !$cat_matched) {
                return;
            } elseif ($has_prod_filter && !$prod_matched) {
                return;
            }
        }

        // Icon Mapping (matching Lucide SVGs)
        $icon_key = $config['icon'] ?? 'truck';
        $svg_icons = array(
            'truck' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
            'gift' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 4.8 0 0 1 12 8a4.8 4.8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>',
            'tag' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.41 2.41 0 0 0 3.408 0l5.83-5.83a2.41 2.41 0 0 0 0-3.408l-8.704-8.704z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>',
            'package' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
            'star' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
            'sparkles' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
            'zap' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
            'shield' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
            'heart' => '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>'
        );
        $icon_svg = $svg_icons[$icon_key] ?? $svg_icons['truck'];

        // Message & Colors
        $raw_message = $config['message'] ?? $config['initial_message'] ?? 'Free shipping available on this item!';
        $message = wp_kses_post($raw_message);

        $bg_color = esc_attr($config['bg_color'] ?? '#e0e7ff');
        $text_color = esc_attr($config['text_color'] ?? '#1e3a8a');
        $border_color = esc_attr($config['border_color'] ?? '#bfdbfe');

        echo '<style>
            .woopify-fsb {
                background-color: ' . esc_attr($bg_color) . ' !important;
                color: ' . esc_attr($text_color) . ' !important;
                border: 1px solid ' . esc_attr($border_color) . ' !important;
                padding: 10px 16px;
                border-radius: 12px;
                margin: 15px 0;
                display: inline-flex;
                align-items: center;
                gap: 10px;
                font-weight: 600;
                font-size: 14px;
                line-height: 1.4;
                box-shadow: 0 1px 3px rgba(0,0,0,0.05);
            }
            .woopify-fsb-icon {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 6px;
                border-radius: 8px;
                background-color: rgba(0, 0, 0, 0.05);
                flex-shrink: 0;
            }
            .woopify-fsb-icon svg {
                display: block;
                width: 18px;
                height: 18px;
                stroke: currentColor;
            }
        </style>';

        echo '<div class="woopify-fsb">';
        // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Pre-sanitized SVG icon string.
        echo '<div class="woopify-fsb-icon">' . $icon_svg . '</div>';
        echo '<span class="woopify-fsb-text">' . wp_kses_post($message) . '</span>';
        echo '</div>';
    }

    private function render_announcement_banner($config)
    {
        $display_on = $config['display_on'] ?? 'all';

        // Check display location
        if ($display_on === 'home' && !is_front_page() && !is_home()) {
            return;
        } elseif ($display_on === 'product' && (!function_exists('is_product') || !is_product())) {
            return;
        } elseif ($display_on === 'shop' && (!function_exists('is_shop') || (!is_shop() && !is_product_taxonomy()))) {
            return;
        } elseif ($display_on === 'checkout' && (!function_exists('is_checkout') || (!is_checkout() && !is_cart()))) {
            return;
        } elseif ($display_on !== 'all' && is_numeric($display_on)) {
            if (!is_page((int) $display_on)) {
                return;
            }
        }

        $bg_color = esc_attr($config['bg_color'] ?? '#000000');
        $text_color = esc_attr($config['text_color'] ?? '#ffffff');
        $position = esc_attr($config['position'] ?? 'top');

        // Message
        $raw_message = $config['message'] ?? $config['initial_message'] ?? 'Welcome to our store! Get 10% off your first order.';
        $message = wp_kses_post($raw_message);

        echo '<style>
            .woopify-ab {
                background-color: ' . esc_attr($bg_color) . ' !important;
                color: ' . esc_attr($text_color) . ' !important;
                padding: 10px 15px;
                text-align: center;
                font-weight: bold;
                font-size: 14px;
                line-height: 1.4;
                position: fixed;
                width: 100%;
                z-index: 99999;
                ' . ($position === 'bottom' ? 'bottom: 0;' : 'top: 0;') . '
                left: 0;
                box-shadow: 0 2px 10px rgba(0,0,0,0.15);
            }
            body { ' . ($position === 'top' ? 'padding-top: 42px !important;' : 'padding-bottom: 42px !important;') . ' }
        </style>';

        echo '<div class="woopify-ab">' . wp_kses_post($message) . '</div>';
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

        $settings = get_option('wopify_settings', get_option('woopify_settings', array()));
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
                background-color: ' . esc_attr($bg_color) . ';
                color: ' . esc_attr($text_color) . ';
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
                color: ' . esc_attr($number_color) . ';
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

        echo '<div class="woopify-countdown" id="' . esc_attr($unique_id) . '">';
        echo '<div class="woopify-countdown-title">' . esc_html($title) . '</div>';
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
            var container = document.getElementById("' . esc_js($unique_id) . '");
            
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

        $settings = get_option('wopify_settings', get_option('woopify_settings', array()));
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
                background-color: ' . esc_attr($bg_color) . ' !important;
                color: ' . esc_attr($text_color) . ' !important;
                border: 2px solid ' . esc_attr($border_color) . ' !important;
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
                background-color: ' . esc_attr($progress_bar_bg_color) . ' !important;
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
        echo '<div class="woopify-stock-bar-icon" style="background-color: ' . esc_attr($icon_color) . ' !important;"></div>';
        echo '<div class="woopify-stock-bar-message">' . esc_html($message) . '</div>';
        echo '</div>';

        if ($show_total_sold) {
            echo '<div class="woopify-stock-bar-info">Total Sold: <span>' . esc_html($total_sold) . '</span></div>';
        }

        if ($show_available) {
            echo '<div class="woopify-stock-bar-info">Available Item: <span>' . esc_html($stock_quantity) . '</span></div>';
        }

        if ($show_progress_bar) {
            echo '<div class="woopify-stock-bar-progress">';
            echo '<div class="woopify-stock-bar-progress-fill" style="width: ' . esc_attr($progress_percentage) . '%; background-color: ' . esc_attr($progress_bar_color) . ' !important;"></div>';
            echo '</div>';
        }

        echo '</div>';
    }

    private function matches_any_target_category($cat_ids)
    {
        foreach ($cat_ids as $cat_id) {
            if ($cat_id === 'all') return true;
            $cat_id = (int) $cat_id;
            if ($cat_id <= 0) continue;

            if (function_exists('is_product_category') && is_product_category($cat_id)) {
                return true;
            }
            if (function_exists('is_product') && is_product()) {
                global $post;
                if ($post && has_term($cat_id, 'product_cat', $post->ID)) {
                    return true;
                }
            }
        }
        return false;
    }

    private function matches_any_target_product($prod_ids)
    {
        if (function_exists('is_product') && is_product()) {
            global $post;
            if ($post) {
                foreach ($prod_ids as $prod_id) {
                    if ($prod_id === 'all') return true;
                    if ((int) $post->ID === (int) $prod_id) {
                        return true;
                    }
                }
            }
        }
        return false;
    }
}
