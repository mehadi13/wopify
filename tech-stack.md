# Woopify Technical Specification

## 1. Environment & Versions
- **Backend:** PHP 8.2+ 
- **Platform:** WordPress 6.x / WooCommerce 8.x+
- **Frontend Tooling:** Vite 5.x + React 18.x
- **Styling:** Tailwind CSS 3.x
- **Icons:** Lucide-React (mapped to Shopify Polaris style)

## 2. Design Tokens (Shopify Polaris Clone)
- **Strategy:** Tailwind CSS 'class' strategy.
- **Theme Toggle:** Build a `ThemeContext` in React to manage 'light' vs 'dark' state.
- **Persistence:** Save theme preference in `localStorage` and WordPress user meta.
- **Typography:** 'Inter', sans-serif (Google Fonts)

## 3. Architecture & Routing
- **Entry Point:** `woopify.php` initializes the React App container.
- **App Mounting:** Mount to `<div id="woopify-root"></div>`.
- **Routing:** React Router DOM (Browser Routing) for sub-pages like `/products`, `/orders`.
- **State Management:** - Server State: TanStack Query (React Query) for API fetching.
  - Form State: React Hook Form.
  - Global UI State: Zustand (for sidebar toggles/notifs).

## 4. API & Security
- **Endpoints:** Use native WooCommerce REST API v3 (`/wp-json/wc/v3/`).
- **Authentication:** Use WordPress Nonce (`wp_rest`) passed via `wp_localize_script`.
- **Permissions:** All endpoints and UI access must check for `manage_options` capability.

## 5. File Structure Convention
/woopify
  /inc - (PHP logic, API endpoints, Menu Hijacker)
  /src - (React source code)
    /components - (Reusable UI: Cards, Buttons, Inputs)
    /views - (Pages: Products, Orders, Settings)
    /hooks - (API fetchers, state logic)
  /dist - (Compiled Vite assets - auto-generated)