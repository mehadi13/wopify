import React, { useState } from 'react';
import { DocumentationModal } from '../components/DocumentationModal';
import { useStats } from '../hooks/useStats';
import {
    LayoutDashboard,
    ShoppingCart,
    Users,
    Tag,
    Megaphone,
    Zap,
    TrendingUp,
    Gift,
    Star,
    ArrowRight,
    Package,
    Timer,
    Truck,
    BarChart3,
    ArrowUpRight,
    Sparkles,
    Rocket,
    Shield,
    Palette,
    Globe,
    Smartphone,
    Infinity,
    CheckCircle2,
    ChevronRight,
    Layers,
    Clock,
    Award,
    Lightbulb,
    Mail
} from 'lucide-react';

const Home = ({ onTabChange }) => {
    const { data: statsData, isLoading: isStatsLoading } = useStats();

    const currencySymbol = statsData?.currency_symbol || '$';
    const formattedRevenue = statsData
        ? `${currencySymbol}${Number(statsData.total_revenue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        : '$0.00';

    const stats = [
        {
            label: 'Total Revenue',
            value: isStatsLoading ? '...' : formattedRevenue,
            badge: 'Store Total',
            icon: BarChart3,
            color: 'text-emerald-600 dark:text-emerald-400'
        },
        {
            label: 'Total Orders',
            value: isStatsLoading ? '...' : (statsData?.total_orders ?? 0).toLocaleString(),
            badge: 'All Time',
            icon: ShoppingCart,
            color: 'text-blue-600 dark:text-blue-400'
        },
        {
            label: 'Total Customers',
            value: isStatsLoading ? '...' : (statsData?.total_customers ?? 0).toLocaleString(),
            badge: 'Registered',
            icon: Users,
            color: 'text-purple-600 dark:text-purple-400'
        },
        {
            label: 'Active Coupons',
            value: isStatsLoading ? '...' : (statsData?.active_coupons ?? 0).toLocaleString(),
            badge: 'Published',
            icon: Tag,
            color: 'text-[#F17450] dark:text-[#F17450]'
        },
    ];

    const coreFeatures = [
        { id: 'products', title: 'Products', description: 'Manage your store catalog and inventory', icon: Package, color: 'bg-[#2A5378] dark:bg-[#F17450]' },
        { id: 'orders', title: 'Orders', description: 'Track and fulfill customer orders', icon: ShoppingCart, color: 'bg-[#2A5378] dark:bg-[#F17450]' },
        { id: 'customers', title: 'Customers', description: 'Manage your customer relationships', icon: Users, color: 'bg-[#2A5378] dark:bg-[#F17450]' },
        { id: 'payment-settings', title: 'Payments', description: 'Manage your payment options', icon: Tag, color: 'bg-[#2A5378] dark:bg-[#F17450]' },
    ];

    const conversionTools = [
        { id: 'announcement-banner', title: 'Announcement Banner', icon: Megaphone, description: 'Drive urgency with announcements' },
        { id: 'free-shipping-bar', title: 'Free Shipping Bar', icon: Truck, description: 'Increase average order value' },
        { id: 'sales-countdown', title: 'Sales Countdown', icon: Timer, description: 'Create FOMO with timers' },
        { id: 'coupons', title: 'Coupons Engine', icon: Tag, description: 'Create custom discount codes' },
    ];

    const upcomingFeatures = [
        { title: 'Stock Bar', icon: Zap, description: 'Show real-time inventory' },
        { title: 'BOGO & Multi-Buy', icon: Gift, description: 'Buy one get one free' },
        { title: 'Seasonal & Holiday', icon: Sparkles, description: 'Theme-based promotions' },
        { title: 'Loyalty Rewards', icon: Star, description: 'Points & rewards program' },
        { title: 'Volume Pricing', icon: Layers, description: 'Tiered discounts' },
        { title: 'Flash Sales', icon: Clock, description: 'Time-limited deals' },
        { title: 'Referral Programs', icon: Award, description: 'Customer referrals' },
        { title: 'Tiered & Threshold', icon: TrendingUp, description: 'Milestone-based rewards' },
        { title: 'Advanced Analytics', icon: BarChart3, description: 'Deep insights & reports' },
    ];

    const benefits = [
        { icon: Shield, title: 'Less Complexity', description: 'Shopify-like interface, WooCommerce power' },
        { icon: Rocket, title: 'Boost Conversions', description: 'Built-in marketing tools that actually work' },
        { icon: Palette, title: 'Modern Design System', description: 'Clean, intuitive, dark/light mode ready' },
        { icon: Globe, title: 'Seamless Integration', description: 'Works with your existing WooCommerce store' },
        { icon: Smartphone, title: 'Mobile Optimized', description: 'Manage your store from anywhere' },
        { icon: Infinity, title: 'Future-Proof', description: 'Regular updates with pro features' },
    ];

    // SVG pattern as a constant to avoid JSX parsing issues
    const dotPattern = "data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E";

    const trianglePattern = "data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M15 0L30 15L15 30L0 15L15 0z'/%3E%3C/g%3E%3C/svg%3E";

    const [isDocsOpen, setIsDocsOpen] = useState(false);

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8 max-w-[1280px] mx-auto animate-in fade-in duration-500">
            {/* Hero Section - Value Proposition */}
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#2A5378] via-[#1e3a5f] to-[#16324d] dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 p-6 sm:p-8 lg:p-10 text-white shadow-2xl">
                {/* Background Pattern */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: `url('${dotPattern}')` }}
                ></div>

                <div className="relative z-10 flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                    <div className="space-y-4 sm:space-y-6 w-full">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 dark:bg-white/5 px-3 sm:px-4 py-1.5 text-xs font-semibold backdrop-blur-md border border-white/20">
                            <Rocket size={14} className="text-[#F17450] flex-shrink-0" />
                            <span className="dark:font-black truncate">Introducing Wopify</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F17450] flex-shrink-0"></span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#7F54B3] to-[#9B69D9]">
                                WooCommerce Power,
                            </span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#3DBB9A] to-[#2A5378] pb-1">
                                Shopify Experience
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-blue-100/90 dark:text-slate-300 max-w-xl leading-relaxed">
                            <span className="font-bold text-white dark:text-[#2A5378]">Wop</span>
                            <span className="font-bold text-[#F17450] dark:text-[#F17450]">ify</span>{" "}
                            transforms your WooCommerce store into an all-in-one,
                            beginner-friendly e-commerce platform with simplified setup and built-in business tools—unlocking the full power of WooCommerce with an intuitive, effortless management experience.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2">
                            <button
                                onClick={() => onTabChange('orders')}
                                className="group bg-[#F17450] hover:bg-[#e06640] dark:bg-[#F17450] dark:hover:bg-[#e06640] text-white font-bold py-3 px-5 sm:px-7 rounded-xl transition-all shadow-md shadow-orange-500/30 dark:shadow-orange-500/20 flex items-center justify-center gap-2 text-sm sm:text-base"
                            >
                                <span>Manage Orders</span>
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform flex-shrink-0" />
                            </button>
                        </div>
                    </div>

                    {/* Feature Pillars Card - Hidden on mobile/tablet, visible on desktop */}
                    <div className="hidden lg:block bg-white/5 dark:bg-white/5 backdrop-blur-xl rounded-2xl border border-white/20 p-6 shadow-2xl w-full">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-[#F17450]/20 flex items-center justify-center flex-shrink-0">
                                <CheckCircle2 size={20} className="text-[#F17450]" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="font-bold text-white truncate">Why Store Owners Love Wopify</h3>
                                <p className="text-xs text-blue-100/70 truncate">Built for WooCommerce, designed for humans</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {benefits.slice(0, 4).map((benefit, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <benefit.icon size={16} className="text-[#F17450] mt-0.5 flex-shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-white truncate">{benefit.title}</p>
                                        <p className="text-xs text-blue-100/70 line-clamp-2">{benefit.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1/4 h-full opacity-5 pointer-events-none hidden lg:block">
                    <LayoutDashboard size={400} />
                </div>
            </div>

            {/* Stats Overview - Responsive Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-900/95 p-5 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-lg dark:hover:shadow-2xl transition-all hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-3">
                            <div className={`p-2 sm:p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 flex-shrink-0`}>
                                <stat.icon size={20} className={`${stat.color} sm:w-[22px] sm:h-[22px]`} />
                            </div>
                            <span className="text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                                {stat.badge}
                            </span>
                        </div>
                        <h3 className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider truncate">{stat.label}</h3>
                        <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-1 truncate">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* What is Wopify? - Value Proposition Section */}
            <div className="bg-gradient-to-r from-[#2A5378]/5 to-[#F17450]/5 dark:from-[#F17450]/5 dark:to-[#2A5378]/5 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-gray-200/60 dark:border-slate-800/80">
                <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                    <div className="space-y-4 w-full">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2A5378]/10 dark:bg-[#F17450]/10 border border-[#2A5378]/20 dark:border-[#F17450]/20">
                            <Rocket size={14} className="text-[#2A5378] dark:text-[#F17450] flex-shrink-0" />
                            <span className="text-xs font-bold text-[#2A5378] dark:text-[#F17450] uppercase tracking-wider">The Vision</span>
                        </div>
                        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                            WooCommerce + Shopify,<br className="hidden sm:block" />
                            <span className="text-[#2A5378] dark:text-[#F17450]">Reimagined for 2026</span>
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                            <span className="font-bold text-gray-900 dark:text-white">Wopify</span> is a Shopify-style overlay that transforms
                            WooCommerce into an all-in-one, beginner-friendly e-commerce platform with guided setup,
                            built-in business tools, and simplified store management—<span className="font-semibold text-[#2A5378] dark:text-[#F17450]">unlocking the full power of WooCommerce through a smooth, effortless experience.</span>
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-[#2A5378] to-[#1e3e5a] dark:from-[#F17450] dark:to-[#e06640] flex items-center justify-center text-white text-xs font-bold border-2 border-white dark:border-slate-900">
                                        {String.fromCharCode(64 + i)}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Benefits Grid - Responsive */}
                    <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 w-full">
                        {benefits.map((benefit, idx) => (
                            <div key={idx} className="bg-white dark:bg-slate-900/80 p-3 sm:p-4 rounded-xl border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                                <benefit.icon size={18} className="text-[#2A5378] dark:text-[#F17450] mb-2 sm:w-5 sm:h-5" />
                                <h4 className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm truncate">{benefit.title}</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Core Management Section */}
            <div className="space-y-4 sm:space-y-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <div className="w-1.5 h-5 sm:h-6 bg-[#2A5378] dark:bg-[#F17450] rounded-full"></div>
                        <span className="truncate">Core Store Management</span>
                    </h2>
                    {/* <button
                        onClick={() => onTabChange('products')}
                        className="text-sm font-semibold text-[#2A5378] dark:text-[#F17450] hover:text-[#1e3e5a] dark:hover:text-[#ff8b5e] flex items-center gap-1 transition-colors flex-shrink-0"
                    >
                        View All <ChevronRight size={16} />
                    </button> */}
                </div>

                {/* Core Features - Responsive Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {coreFeatures.map((feature) => (
                        <button
                            key={feature.id}
                            onClick={() => onTabChange(feature.id)}
                            className="group p-5 sm:p-6 bg-white dark:bg-slate-900 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-slate-800 text-left hover:border-[#2A5378] dark:hover:border-[#F17450] hover:shadow-lg dark:hover:shadow-2xl transition-all hover:-translate-y-1"
                        >
                            <div className={`${feature.color} w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-white mb-3 sm:mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                                <feature.icon size={20} className="sm:w-6 sm:h-6" />
                            </div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-1 text-sm sm:text-base truncate">{feature.title}</h3>
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{feature.description}</p>
                            <div className="mt-3 sm:mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-xs font-semibold text-[#2A5378] dark:text-[#F17450]">
                                Manage <ArrowRight size={12} />
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Conversion Booster Suite Section */}
            <div className="space-y-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <div className="w-1.5 h-5 sm:h-6 bg-[#F17450] rounded-full"></div>
                        <span className="truncate">Conversion Booster Suite</span>
                    </h2>
                    <span className="text-xs font-bold px-2.5 py-1 bg-[#F17450]/10 text-[#F17450] rounded-full border border-[#F17450]/20 whitespace-nowrap">
                        {conversionTools.length} Active Tools
                    </span>
                </div>

                {/* Conversion Tools Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {conversionTools.map((tool) => (
                        <button
                            key={tool.id}
                            onClick={() => onTabChange(tool.id)}
                            className="group flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 hover:border-[#F17450]/50 dark:hover:border-[#F17450]/50 hover:bg-gradient-to-r hover:from-[#F17450]/5 hover:to-transparent dark:hover:from-[#F17450]/10 transition-all"
                        >
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                                <div className="w-10 h-10 rounded-lg bg-[#F17450]/10 text-[#F17450] flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                                    <tool.icon size={20} />
                                </div>
                                <div className="text-left min-w-0">
                                    <span className="font-semibold text-gray-900 dark:text-white text-xs sm:text-sm block truncate">{tool.title}</span>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-1">{tool.description}</p>
                                </div>
                            </div>
                            <ArrowUpRight size={16} className="text-[#F17450] opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
                        </button>
                    ))}
                </div>

                {/* Quick Start Guide */}
                <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-xl border border-gray-200 dark:border-slate-800">
                    <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#2A5378]/10 dark:bg-[#F17450]/10 flex items-center justify-center flex-shrink-0">
                                <Rocket size={16} className="text-[#2A5378] dark:text-[#F17450]" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">Quick Start: Launch your first campaign</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Set up a free shipping bar in under 2 minutes</p>
                            </div>
                        </div>
                        <button
                            onClick={() => onTabChange('free-shipping-bar')}
                            className="w-full xs:w-auto px-4 py-2 text-xs font-bold bg-[#2A5378] dark:bg-[#F17450] text-white rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors"
                        >
                            Get Started
                        </button>
                    </div>
                </div>
            </div>

            {/* Roadmap / Upcoming Features Section (Horizontal below Conversion Booster Suite) */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-950 dark:from-slate-950 dark:to-black rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white overflow-hidden relative border border-slate-800 shadow-2xl space-y-6">
                {/* Background Pattern */}
                <div
                    className="absolute inset-0 opacity-30"
                    style={{ backgroundImage: `url('${trianglePattern}')` }}
                ></div>

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#F17450]/20 flex items-center justify-center flex-shrink-0">
                            <Rocket size={20} className="text-[#F17450]" />
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-lg sm:text-xl font-bold text-white truncate">Product Roadmap</h2>
                            <p className="text-xs text-slate-400 truncate">Upcoming Pro Features • Coming Q2 2025</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold border border-white/20 whitespace-nowrap">
                            v2.0 Pipeline
                        </span>
                    </div>
                </div>

                {/* Horizontal Grid of Upcoming Features */}
                <div className="relative z-10 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                    {upcomingFeatures.map((feat, i) => (
                        <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                            <div className="w-8 h-8 rounded-lg bg-[#F17450]/20 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                                <feat.icon size={16} className="text-[#F17450]" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <span className="text-xs font-semibold text-white block truncate">{feat.title}</span>
                                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{feat.description}</p>
                            </div>
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0"></div>
                        </div>
                    ))}
                </div>

                <div className="relative z-10 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                    <span>⚡ {upcomingFeatures.length} new features actively in development</span>
                    <span className="font-mono text-[#F17450]">Wopify Core Team</span>
                </div>

                {/* Decorative Blur */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#F17450]/20 rounded-full blur-3xl"></div>
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#2A5378]/20 rounded-full blur-3xl"></div>
            </div>

            {/* Request a Feature Card */}
            <div className="bg-gradient-to-r from-[#2A5378]/10 via-slate-900/5 to-[#F17450]/10 dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 p-6 sm:p-7 rounded-2xl sm:rounded-3xl border border-gray-200/80 dark:border-slate-800 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-[#2A5378] dark:bg-[#F17450] text-white flex items-center justify-center shadow-lg flex-shrink-0">
                        <Lightbulb size={24} />
                    </div>
                    <div className="min-w-0">
                        <div className="flex items-center gap-2">
                            <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">Have a Feature in Mind?</h3>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F17450]/10 text-[#F17450] border border-[#F17450]/20 uppercase">Feature Request</span>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                            Need a custom tool or specific feature for your store? Email your ideas directly to{' '}
                            <a href="mailto:mehadi_hossain@yahoo.com?subject=Wopify%20Feature%20Request" className="font-bold text-[#2A5378] dark:text-[#F17450] hover:underline">
                                mehadi_hossain@yahoo.com
                            </a>
                        </p>
                    </div>
                </div>
                <a
                    href="mailto:mehadi_hossain@yahoo.com?subject=Wopify%20Feature%20Request"
                    className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#2A5378] dark:bg-[#F17450] hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] rounded-xl transition-all shadow-md flex items-center justify-center gap-2 whitespace-nowrap flex-shrink-0"
                >
                    <Mail size={16} />
                    <span>Send Feature Request</span>
                </a>
            </div>

            {/* Footer CTA - Responsive */}
            <div className="bg-white dark:bg-slate-900/95 p-5 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="w-10 h-10 rounded-full bg-[#2A5378]/10 dark:bg-[#F17450]/10 flex items-center justify-center flex-shrink-0">
                        <Infinity size={18} className="sm:w-5 sm:h-5 text-[#2A5378] dark:text-[#F17450]" />
                    </div>
                    <div className="min-w-0 flex-1 sm:flex-none">
                        <h4 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base truncate">Wopify</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">Version 1.0 • Built for WooCommerce 8.5+</p>
                    </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <button
                        onClick={() => setIsDocsOpen(true)}
                        className="flex-1 sm:flex-none px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-slate-800 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap"
                    >
                        Documentation
                    </button>
                    <a
                        href="mailto:mehadi_hossain@yahoo.com?subject=Wopify%20Feature%20Request"
                        className="flex-1 sm:flex-none px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors whitespace-nowrap shadow-sm flex items-center justify-center gap-1.5"
                    >
                        <Mail size={14} />
                        <span>Request Feature</span>
                    </a>
                </div>
            </div>

            <DocumentationModal isOpen={isDocsOpen} onClose={() => setIsDocsOpen(false)} />
        </div>
    );
};

export default Home;