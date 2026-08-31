# Wopify Documentation

Welcome to the official documentation for **Wopify** — a modern, Shopify-style administrative overlay designed to transform WordPress and WooCommerce into a streamlined, high-performance e-commerce management platform.

---

## Table of Contents
1. [Overview & Features](#overview--features)
2. [Installation & Requirements](#installation--requirements)
3. [Navigation & Interface](#navigation--interface)
4. [Store Management Guide](#store-management-guide)
   - [Dashboard](#1-dashboard-home)
   - [Products Management](#2-products-management)
   - [Order Processing & Fulfillment](#3-order-processing--fulfillment)
   - [Customer Management](#4-customer-management)
   - [Marketing & Growth Tools](#5-marketing--growth-tools)
   - [Payment & Store Settings](#6-payment--store-settings)
5. [Developer & Architecture](#developer--architecture)
6. [Troubleshooting & FAQs](#troubleshooting--faqs)

---

## Overview & Features

Wopify replaces the traditional cluttered WordPress backend with a fast, React-driven single-page application (SPA). It maintains 100% compatibility with native WooCommerce data while providing:

- **Shopify-Style Admin Experience**: Intuitive 70/30 card-based layouts, sticky action bars, and streamlined workflows.
- **Instant Search & Real-Time Sync**: Query products, orders, and customers in real time.
- **Built-in Growth Tools**: Announcement banners, free shipping thresholds, countdown timers, and coupon management.
- **Seamless WP Integration**: One-click toggle between Wopify and the standard WordPress Admin.
- **Dark Mode Support**: Built-in dark/light mode toggle with theme persistence.

---

## Installation & Requirements

### Requirements
- **WordPress**: 6.0 or higher
- **WooCommerce**: 8.5 or higher
- **PHP**: 8.0 or higher
- **Modern Web Browser**: Chrome, Firefox, Edge, or Safari

### Installation
1. Upload the `wopify` directory to your WordPress plugins folder (`/wp-content/plugins/`).
2. Activate **Wopify** through the 'Plugins' menu in WordPress.
3. Access the dashboard by clicking **Wopify** in the WordPress admin menu bar.

---

## Navigation & Interface

- **Sidebar Navigation**: Switch between Home, Products, Orders, Customers, Marketing, and Settings. Can be collapsed for maximum workspace.
- **Top Bar**:
  - **Sidebar Toggle**: Collapse or expand the left sidebar.
  - **Back to WordPress**: Return to the standard WordPress admin panel at any time.
  - **Dark / Light Mode**: Toggle theme styling instantly.
  - **WordPress Launcher**: Quick link back to `wp-admin`.

---

## Store Management Guide

### 1. Dashboard (Home)
The Home tab presents high-level sales overview cards, store performance stats, quick action buttons, and growth feature highlights.

### 2. Products Management
- **Inventory View**: Browse products with Shopify-style color status badges (Published, Draft, Out of Stock, Low Stock).
- **Single-Page Editor**: Create or edit products in a card-based 70/30 split view (Title, Description, Pricing, Media, Category, Stock).
- **Sticky Save Bar**: Top bar updates dynamically based on form edits with instant save/discard actions.

### 3. Order Processing & Fulfillment
- **Orders List**: Filter by fulfillment and payment statuses.
- **Order Details**: View customer details, line items, shipping address, and print invoices.
- **Manual Order Creation**: Create draft orders on behalf of customers.

### 4. Customer Management
- **Customer Directory**: Track total spend, total order count, and contact information for registered store customers.
- **Add/Edit Customer**: Manage billing/shipping addresses and email marketing preferences.

### 5. Marketing & Growth Tools
- **Announcement Banners**: Configure top-bar promotion banners across your store front.
- **Free Shipping Badge**: Display dynamic free-shipping progress bars to boost average order value (AOV).
- **Sales Countdown**: Add urgency timers for flash sales and promotional events.
- **Coupons Engine**: Create percentage, fixed-cart, or fixed-product discount codes with usage limits.

### 6. Payment & Store Settings
- **Payment Gateways**: Configure Stripe, PayPal, and Cash on Delivery (COD) settings.
- **Store Profile**: Manage store name, currency settings, address details, and store identity.

---

## Developer & Architecture

Wopify is built with a modern web stack embedded inside WordPress:

- **Frontend**: React 18, Tailwind CSS, Lucide React Icons, React Hook Form, TanStack React Query.
- **Build System**: Vite ESM build pipeline targeting `/dist`.
- **WordPress Integration**: Custom REST API endpoints (`/wp-json/wopify/v1/`) and hooks enqueued via `inc/class-wopify-admin.php`.

---

## Troubleshooting & FAQs

**Q: How do I return to the standard WordPress Admin?**  
A: Click the **Back to WordPress** button located in the top bar of Wopify.

**Q: Does Wopify replace WooCommerce?**  
A: No. Wopify acts as a UI overlay that interacts directly with WooCommerce REST APIs and database tables. All your data remains in WooCommerce.

**Q: How do I report issues or get help?**  
A: Click the **Get Support** button on the Home tab or open an issue on the repository.
