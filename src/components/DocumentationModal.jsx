import React, { useState } from 'react';
import {
    BookOpen,
    X,
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    Megaphone,
    CreditCard,
    HelpCircle,
    ExternalLink,
    Search,
    ChevronRight,
    Sparkles,
    CheckCircle2
} from 'lucide-react';

export const DocumentationModal = ({ isOpen, onClose }) => {
    const [activeSection, setActiveSection] = useState('getting-started');
    const [searchQuery, setSearchQuery] = useState('');

    if (!isOpen) return null;

    const sections = [
        { id: 'getting-started', title: 'Getting Started', icon: Sparkles },
        { id: 'dashboard', title: 'Dashboard & Navigation', icon: LayoutDashboard },
        { id: 'products', title: 'Products & Inventory', icon: Package },
        { id: 'orders', title: 'Orders & Fulfillment', icon: ShoppingCart },
        { id: 'customers', title: 'Customers CRM', icon: Users },
        { id: 'marketing', title: 'Marketing & Promotions', icon: Megaphone },
        { id: 'settings', title: 'Payment & Store Settings', icon: CreditCard },
        { id: 'faqs', title: 'Troubleshooting & FAQs', icon: HelpCircle },
    ];

    const filteredSections = sections.filter(s =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full h-[85vh] flex flex-col shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/80 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#2A5378]/10 dark:bg-[#F17450]/10 text-[#2A5378] dark:text-[#F17450] flex items-center justify-center border border-[#2A5378]/20 dark:border-[#F17450]/20">
                            <BookOpen size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                Wopify Documentation
                                <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#2A5378]/10 dark:bg-[#F17450]/10 text-[#2A5378] dark:text-[#F17450] border border-[#2A5378]/20 dark:border-[#F17450]/20">v1.0</span>
                            </h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400">User guide, features, and developer overview</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 flex overflow-hidden">
                    {/* Sidebar Nav */}
                    <div className="w-64 border-r border-gray-200 dark:border-slate-800 p-4 flex flex-col bg-gray-50/50 dark:bg-slate-900/50 flex-shrink-0">
                        <div className="relative mb-3">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search docs..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-xs outline-none focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] text-gray-900 dark:text-white placeholder-gray-400"
                            />
                        </div>

                        <nav className="space-y-1 flex-1 overflow-y-auto custom-scrollbar">
                            {filteredSections.map((sec) => (
                                <button
                                    key={sec.id}
                                    onClick={() => setActiveSection(sec.id)}
                                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                                        activeSection === sec.id
                                            ? 'bg-[#2A5378] dark:bg-[#F17450] text-white shadow-md'
                                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-gray-200'
                                    }`}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <sec.icon size={16} className="flex-shrink-0" />
                                        <span className="truncate">{sec.title}</span>
                                    </div>
                                    {activeSection === sec.id && <ChevronRight size={14} className="flex-shrink-0" />}
                                </button>
                            ))}
                        </nav>
                    </div>

                    {/* Content View */}
                    <div className="flex-1 p-6 overflow-y-auto custom-scrollbar bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300">
                        {activeSection === 'getting-started' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                                        <Sparkles className="text-[#2A5378] dark:text-[#F17450]" size={20} />
                                        Welcome to Wopify
                                    </h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                        Wopify is a modern, Shopify-style administrative overlay designed for WordPress and WooCommerce.
                                        It provides an intuitive single-page app (SPA) dashboard to manage products, orders, customers, and marketing campaigns without the clutter of default WP-Admin menus.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 space-y-2">
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-blue-900 dark:text-blue-400">⚡ High Performance</h4>
                                        <p className="text-xs text-blue-800/80 dark:text-blue-300/80">Built with React 18, Vite, and REST API for instant page loads and real-time responsiveness.</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-orange-50/50 dark:bg-orange-500/10 border border-orange-100 dark:border-orange-500/20 space-y-2">
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-orange-900 dark:text-orange-400">🛍️ Shopify-Like Experience</h4>
                                        <p className="text-xs text-orange-800/80 dark:text-orange-300/80">Card-based 70/30 editor layouts, sticky save bars, color status badges, and simplified store tools.</p>
                                    </div>
                                </div>

                                <div className="space-y-3 border-t border-gray-100 dark:border-slate-800 pt-4">
                                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">System Requirements</h4>
                                    <ul className="space-y-2 text-xs">
                                        <li className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                                            <CheckCircle2 size={14} />
                                            <span>WordPress 6.0 or higher</span>
                                        </li>
                                        <li className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                                            <CheckCircle2 size={14} />
                                            <span>WooCommerce 8.5 or higher</span>
                                        </li>
                                        <li className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                                            <CheckCircle2 size={14} />
                                            <span>PHP 8.0 or higher</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        )}

                        {activeSection === 'dashboard' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Dashboard & Navigation</h3>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    The main layout consists of a responsive collapsible sidebar and a fixed top bar:
                                </p>
                                <div className="space-y-3 text-xs">
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800">
                                        <strong className="text-gray-900 dark:text-white">Back to WordPress:</strong> Located on the top bar, allows you to instantly return to standard WP-Admin anytime.
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800">
                                        <strong className="text-gray-900 dark:text-white">Dark / Light Mode:</strong> Click the sun/moon icon to switch themes. Theme preference is automatically remembered.
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800">
                                        <strong className="text-gray-900 dark:text-white">Sidebar Toggle:</strong> Click the sidebar panel button in the top left to collapse or expand the main menu.
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeSection === 'products' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Products & Inventory Engine</h3>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    Manage your store catalog with a fast searchable inventory grid and single-page editor.
                                </p>
                                <ul className="space-y-2 text-xs list-disc pl-4 text-gray-600 dark:text-gray-400">
                                    <li><strong>Instant Search & Filters:</strong> Filter products by status (Published, Draft, Out of stock).</li>
                                    <li><strong>Single-Page Editor:</strong> Edit product titles, pricing, inventory numbers, and drag-and-drop media.</li>
                                    <li><strong>Sticky Action Bar:</strong> Save or discard product updates easily with top bar sticky buttons.</li>
                                </ul>
                            </div>
                        )}

                        {activeSection === 'orders' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Orders & Fulfillment</h3>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    Process orders quickly with Shopify-style status pills and print invoices.
                                </p>
                                <ul className="space-y-2 text-xs list-disc pl-4 text-gray-600 dark:text-gray-400">
                                    <li><strong>Order Index:</strong> Filter by financial status (Paid, Pending) or fulfillment status.</li>
                                    <li><strong>Order Detail View:</strong> Inspect ordered line items, customer shipping details, and billing records.</li>
                                    <li><strong>Manual Order Creation:</strong> Draft new WooCommerce orders directly from Wopify.</li>
                                </ul>
                            </div>
                        )}

                        {activeSection === 'customers' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Customers CRM</h3>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    Build customer relationships and track spending history.
                                </p>
                                <div className="p-4 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800 space-y-2 text-xs">
                                    <p><strong>Customer Profiles:</strong> View total lifetime spend, number of orders placed, and contact emails.</p>
                                    <p><strong>Marketing Preferences:</strong> Record customer marketing consent for newsletter updates.</p>
                                </div>
                            </div>
                        )}

                        {activeSection === 'marketing' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Marketing & Growth Tools</h3>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    Boost conversions with built-in promotional widgets:
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800">
                                        <strong>Announcement Banner:</strong> Header announcement bar for promotions.
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800">
                                        <strong>Free Shipping Bar:</strong> Dynamic progress bar to encourage higher spend.
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800">
                                        <strong>Sales Countdown:</strong> Urgency timers for limited-time offers.
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800">
                                        <strong>Coupons Engine:</strong> Fixed or percentage discount codes.
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeSection === 'settings' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Payment & Store Settings</h3>
                                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                                    Configure core WooCommerce settings through a clean, simplified portal:
                                </p>
                                <ul className="space-y-2 text-xs list-disc pl-4 text-gray-600 dark:text-gray-400">
                                    <li><strong>Stripe & PayPal:</strong> Manage API credentials, sandbox testing mode, and checkout titles.</li>
                                    <li><strong>Cash on Delivery (COD):</strong> Enable/disable COD payment options.</li>
                                    <li><strong>Store Profile:</strong> Update store name, currency settings, address, and legal details.</li>
                                </ul>
                            </div>
                        )}

                        {activeSection === 'faqs' && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Troubleshooting & FAQs</h3>
                                <div className="space-y-3 text-xs">
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800 space-y-1">
                                        <p className="font-bold text-gray-900 dark:text-white">Q: How do I exit Wopify and return to WordPress?</p>
                                        <p className="text-gray-600 dark:text-gray-400">Click the <strong>Back to WordPress</strong> button in the top navigation bar at any time.</p>
                                    </div>
                                    <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-800 space-y-1">
                                        <p className="font-bold text-gray-900 dark:text-white">Q: Does Wopify affect my store's frontend?</p>
                                        <p className="text-gray-600 dark:text-gray-400">No. Wopify only replaces the admin management dashboard. Your storefront remains untouched.</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-3 border-t border-gray-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 flex items-center justify-between flex-shrink-0 text-xs text-gray-500 dark:text-gray-400">
                    <span>Wopify Admin Documentation</span>
                    <button
                        onClick={onClose}
                        className="px-4 py-1.5 bg-[#2A5378] dark:bg-[#F17450] text-white rounded-lg font-medium hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};
