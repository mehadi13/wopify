# Woopify Project Roadmap

## what is this project?
Woopify is a plugin that allows you to manage your WooCommerce store from a Shopify-style administrative overlay.
Woopify is a Shopify-like overlay that transforms WordPress + WooCommerce into an all-in-one, beginner-friendly e-commerce platform with guided setup, built-in business tools, and simplified store management—keeping WordPress's power while removing its complexity.

## Project Vision
To build a high-performance, Shopify-style administrative overlay for WooCommerce that replaces the cluttered WordPress backend with a streamlined, React-based SaaS experience.

---

## Sprint 1: Foundation & The "Great Cleanse"
**Goal:** Initialize the environment and hijack the WP Admin.

- **Mission 1.1: The Core Hijack**
  - Create plugin structure and `woopify.php`.
  - Use `admin_menu` (priority 999) to hide all default WP/Woo menus.
  - Establish the "Woopify" single entry point and redirect logic.
- **Mission 1.2: The Vite-React Bridge**
  - Initialize Vite, React, and Tailwind CSS.
  - Enqueue compiled assets into the WP Admin page.
  - Set up the root mounting point and 'Inter' typography.
- **Mission 1.3: The Shopify "Polaris" Shell**
  - Build the 2-column Layout (Dark Sidebar, Light Content).
  - Implement Global Navigation (Home, Orders, Products, Customers, Settings).
  - Build the Identity Hub (Sync Store Name/Logo with WP settings).

---

## Sprint 2: The Product Engine
**Goal:** A fast, single-page inventory management system.

- **Mission 2.1: The Data Grid (Inventory View)**
  - Build a searchable React table for products.
  - Map WooCommerce statuses to Shopify-style color badges.
  - Implement "Instant Search" via React Query.
- **Mission 2.2: The Single-Page Editor (UI/UX)**
  - Create the Card-based product form layout (70/30 split).
  - Build the "Sticky Save Bar" that responds to form changes.
- **Mission 2.3: The Sync Engine (API & Media)**
  - Connect the form to the WooCommerce REST API.
  - Build the React-to-WP-Media-API bridge for drag-and-drop uploads.

---

## Sprint 3: Orders & Fulfillment
**Goal:** Streamline the "Money Out" process.

- **Mission 3.1: The Order Index**
  - Create a sales dashboard with Financial and Fulfillment status pills.
  - Filter orders by "Unfulfilled" or "Unpaid."
- **Mission 3.2: Fulfillment Logic**
  - Build the Order Detail view with Customer and Shipping cards.
  - Implement the "Mark as Fulfilled" action (Status: Completed).
- **Mission 3.3: Customer CRM**
  - Build a customer directory showing "Total Spend" and "Order History."

---

## Sprint 4: The Launchpad
**Goal:** Onboarding and Payment setup.

- **Mission 4.1: Setup Wizard**
  - A multi-step flow for Store Name -> Payment Setup -> Shipping Rules.
- **Mission 4.2: Payment Simplified**
  - Streamlined UI for connecting Stripe/PayPal (mapping to Woo settings).
- **Mission 4.3: One-Click Launch**
  - Final checks (SSL, Permalinks) and "View Live Store" integration.