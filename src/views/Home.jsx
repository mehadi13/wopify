import React from 'react';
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
    Award
} from 'lucide-react';

const Home = ({ onTabChange }) => {
    const stats = [
        { label: 'Total Revenue', value: '$12,450.00', change: '+12.5%', icon: BarChart3, color: 'text-emerald-600 dark:text-emerald-400' },
        { label: 'Total Orders', value: '156', change: '+8.2%', icon: ShoppingCart, color: 'text-blue-600 dark:text-blue-400' },
        { label: 'Total Customers', value: '1,240', change: '+14.1%', icon: Users, color: 'text-purple-600 dark:text-purple-400' },
        { label: 'Active Coupons', value: '8', change: '+2', icon: Tag, color: 'text-[#F17450] dark:text-[#F17450]' },
    ];

    const coreFeatures = [
        { id: 'products', title: 'Products', description: 'Manage your store catalog and inventory', icon: Package, color: 'bg-[#2A5378] dark:bg-[#F17450]' },
        { id: 'orders', title: 'Orders', description: 'Track and fulfill customer orders', icon: ShoppingCart, color: 'bg-[#2A5378] dark:bg-[#F17450]' },
        { id: 'customers', title: 'Customers', description: 'Manage your customer relationships', icon: Users, color: 'bg-[#2A5378] dark:bg-[#F17450]' },
        { id: 'coupons', title: 'Coupons', description: 'Create and manage discount codes', icon: Tag, color: 'bg-[#2A5378] dark:bg-[#F17450]' },
    ];

    const conversionTools = [
        { id: 'announcement-banner', title: 'Announcement Banner', icon: Megaphone, description: 'Drive urgency with announcements' },
        { id: 'free-shipping-bar', title: 'Free Shipping Bar', icon: Truck, description: 'Increase average order value' },
        { id: 'sales-countdown', title: 'Sales Countdown', icon: Timer, description: 'Create FOMO with timers' },
        { id: 'stock-bar', title: 'Stock Bar', icon: Zap, description: 'Show real-time inventory' },
        { id: 'analytics', title: 'Store Analytics', icon: BarChart3, description: 'Track your growth metrics' },
    ];

    const upcomingFeatures = [
        { title: 'BOGO & Multi-Buy', icon: Gift, description: 'Buy one get one free' },
        { title: 'Seasonal & Holiday', icon: Sparkles, description: 'Theme-based promotions' },
        { title: 'Loyalty Rewards', icon: Star, description: 'Points & rewards program' },
        { title: 'Volume Pricing', icon: Layers, description: 'Tiered discounts' },
        { title: 'Flash Sales', icon: Clock, description: 'Time-limited deals' },
        { title: 'Referral Programs', icon: Award, description: 'Customer referrals' },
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

    return (
        <div className="p-6 lg:p-8 space-y-8 max-w-[1280px] mx-auto animate-in fade-in duration-500">
            {/* Hero Section - Value Proposition */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2A5378] via-[#1e3a5f] to-[#16324d] dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 p-8 lg:p-10 text-white shadow-2xl">
                {/* Background Pattern */}
                <div
                    className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: `url('${dotPattern}')` }}
                ></div>

                <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 dark:bg-white/5 px-4 py-1.5 text-xs font-semibold backdrop-blur-md border border-white/20">
                            <Rocket size={14} className="text-[#F17450]" />
                            <span className='dark:font-black'>Introducing Woopify</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F17450]"></span>
                        </div>

                        <h1 className="text-4xl lg:text-5xl font-black tracking-tight">
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#7F54B3] to-[#9B69D9]">
                                WooCommerce Power,
                            </span>

                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#3DBB9A] to-[#2A5378]">
                                Shopify Experience
                            </span>
                        </h1>

                        <p className="text-lg text-blue-100/90 dark:text-slate-300 max-w-xl leading-relaxed">
                            <span className="font-bold text-white dark:text-[#2A5378]">Woo</span><span className="font-bold text-[#F17450] dark:text-[#F17450]">pify</span> transforms your WooCommerce store into an all-in-one,
                            beginner-friendly e-commerce platform with simplified setup and built-in business tools—keeping WooCommerce's
                            power while removing its complexity.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <button
                                onClick={() => onTabChange('orders')}
                                className="group bg-[#F17450] hover:bg-[#e06640] dark:bg-[#F17450] dark:hover:bg-[#e06640] text-white font-bold py-3.5 px-7 rounded-xl transition-all shadow-md shadow-orange-500/30 dark:shadow-orange-500/20 flex items-center justify-center gap-2 text-base"
                            >
                                <span>Launch Dashboard</span>
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => onTabChange('announcement-banner')}
                                className="group bg-white/10 hover:bg-white/20 text-white font-semibold py-3.5 px-7 rounded-xl transition-all border border-white/30 backdrop-blur-sm flex items-center justify-center gap-2 text-base"
                            >
                                <Sparkles size={18} />
                                <span>Explore Features</span>
                            </button>
                        </div>
                    </div>

                    {/* Feature Pillars Card */}
                    <div className="hidden lg:block bg-white/5 dark:bg-white/5 backdrop-blur-xl rounded-2xl border border-white/20 p-6 shadow-2xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-[#F17450]/20 flex items-center justify-center">
                                <CheckCircle2 size={20} className="text-[#F17450]" />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Why Store Owners Love Woopify</h3>
                                <p className="text-xs text-blue-100/70">Built for WooCommerce, designed for humans</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            {benefits.slice(0, 4).map((benefit, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <benefit.icon size={16} className="text-[#F17450] mt-0.5" />
                                    <div>
                                        <p className="text-sm font-semibold text-white">{benefit.title}</p>
                                        <p className="text-xs text-blue-100/70">{benefit.description}</p>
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

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-900/95 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-lg dark:hover:shadow-2xl transition-all hover:-translate-y-1">
                        <div className="flex items-center justify-between mb-3">
                            <div className={`p-2.5 rounded-xl bg-${stat.color.split('-')[0]}-50 dark:bg-${stat.color.split('-')[0]}-500/10`}>
                                <stat.icon size={22} className={stat.color} />
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${stat.change.startsWith('+')
                                ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20'
                                : 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20'
                                }`}>
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-gray-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider">{stat.label}</h3>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* What is Woopify? - Value Proposition Section */}
            <div className="bg-gradient-to-r from-[#2A5378]/5 to-[#F17450]/5 dark:from-[#F17450]/5 dark:to-[#2A5378]/5 p-8 rounded-3xl border border-gray-200/60 dark:border-slate-800/80">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2A5378]/10 dark:bg-[#F17450]/10 border border-[#2A5378]/20 dark:border-[#F17450]/20">
                            <Rocket size={14} className="text-[#2A5378] dark:text-[#F17450]" />
                            <span className="text-xs font-bold text-[#2A5378] dark:text-[#F17450] uppercase tracking-wider">The Vision</span>
                        </div>
                        <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
                            WooCommerce + Shopify,<br />
                            <span className="text-[#2A5378] dark:text-[#F17450]">Reimagined for 2026</span>
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            <span className="font-bold text-gray-900 dark:text-white">Woopify</span> is a Shopify-style overlay that transforms
                            WooCommerce into an all-in-one, beginner-friendly e-commerce platform with guided setup,
                            built-in business tools, and simplified store management—<span className="font-semibold text-[#2A5378] dark:text-[#F17450]">keeping WooCommerce's power while removing its complexity.</span>
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2A5378] to-[#1e3e5a] dark:from-[#F17450] dark:to-[#e06640] flex items-center justify-center text-white text-xs font-bold border-2 border-white dark:border-slate-900">
                                        {String.fromCharCode(64 + i)}
                                    </div>
                                ))}
                            </div>
                            {/* <p className="text-sm text-gray-500 dark:text-gray-400">
                                <span className="font-bold text-gray-900 dark:text-white">2,500+</span> active stores
                            </p> */}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        {benefits.map((benefit, idx) => (
                            <div key={idx} className="bg-white dark:bg-slate-900/80 p-4 rounded-xl border border-gray-200 dark:border-slate-800 shadow-sm">
                                <benefit.icon size={20} className="text-[#2A5378] dark:text-[#F17450] mb-2" />
                                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{benefit.title}</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Core Management Section */}
            <div className="space-y-5">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-[#2A5378] dark:bg-[#F17450] rounded-full"></div>
                        Core Store Management
                    </h2>
                    <button
                        onClick={() => onTabChange('products')}
                        className="text-sm font-semibold text-[#2A5378] dark:text-[#F17450] hover:text-[#1e3e5a] dark:hover:text-[#ff8b5e] flex items-center gap-1 transition-colors"
                    >
                        View All <ChevronRight size={16} />
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {coreFeatures.map((feature) => (
                        <button
                            key={feature.id}
                            onClick={() => onTabChange(feature.id)}
                            className="group p-6 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 text-left hover:border-[#2A5378] dark:hover:border-[#F17450] hover:shadow-lg dark:hover:shadow-2xl transition-all hover:-translate-y-1"
                        >
                            <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                                <feature.icon size={24} />
                            </div>
                            <h3 className="font-bold text-gray-900 dark:text-white mb-1.5">{feature.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{feature.description}</p>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 text-xs font-semibold text-[#2A5378] dark:text-[#F17450]">
                                Manage <ArrowRight size={12} />
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Conversion Tools & Roadmap */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-5">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <div className="w-1.5 h-6 bg-[#F17450] rounded-full"></div>
                            Conversion Booster Suite
                        </h2>
                        <span className="text-xs font-bold px-2.5 py-1 bg-[#F17450]/10 text-[#F17450] rounded-full border border-[#F17450]/20">
                            4 Active Tools
                        </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {conversionTools.map((tool) => (
                            <button
                                key={tool.id}
                                onClick={() => onTabChange(tool.id)}
                                className="group flex items-center justify-between p-5 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800 hover:border-[#F17450]/50 dark:hover:border-[#F17450]/50 hover:bg-gradient-to-r hover:from-[#F17450]/5 hover:to-transparent dark:hover:from-[#F17450]/10 transition-all"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#F17450]/10 text-[#F17450] flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <tool.icon size={20} />
                                    </div>
                                    <div className="text-left">
                                        <span className="font-semibold text-gray-900 dark:text-white text-sm">{tool.title}</span>
                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{tool.description}</p>
                                    </div>
                                </div>
                                <ArrowUpRight size={18} className="text-[#F17450] opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                        ))}
                    </div>

                    {/* Quick Start Guide */}
                    <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-gray-200 dark:border-slate-800 mt-4">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-[#2A5378]/10 dark:bg-[#F17450]/10 flex items-center justify-center">
                                <Rocket size={16} className="text-[#2A5378] dark:text-[#F17450]" />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white">Quick Start: Launch your first campaign</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Set up a free shipping bar in under 2 minutes</p>
                            </div>
                            <button
                                onClick={() => onTabChange('free-shipping-bar')}
                                className="px-4 py-2 text-xs font-bold bg-[#2A5378] dark:bg-[#F17450] text-white rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors"
                            >
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>

                {/* Roadmap / Upcoming Features Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 dark:from-slate-950 dark:to-black rounded-3xl p-6 text-white overflow-hidden relative border border-slate-800 shadow-2xl">
                    {/* Background Pattern */}
                    <div
                        className="absolute inset-0 opacity-30"
                        style={{ backgroundImage: `url('${trianglePattern}')` }}
                    ></div>

                    <div className="relative z-10 space-y-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-[#F17450]/20 flex items-center justify-center">
                                    <Rocket size={18} className="text-[#F17450]" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">Roadmap</h2>
                                    <p className="text-xs text-slate-400">Coming Q2 2025</p>
                                </div>
                            </div>
                            <span className="px-2.5 py-1 bg-white/10 rounded-full text-[10px] font-bold border border-white/20">
                                v2.0
                            </span>
                        </div>

                        <div className="space-y-2.5">
                            {upcomingFeatures.map((feat, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                                    <div className="w-7 h-7 rounded-lg bg-[#F17450]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <feat.icon size={14} className="text-[#F17450]" />
                                    </div>
                                    <div className="flex-1">
                                        <span className="text-sm font-semibold text-white">{feat.title}</span>
                                        <p className="text-[10px] text-slate-400 mt-0.5">{feat.description}</p>
                                    </div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-2 py-3.5 bg-gradient-to-r from-[#F17450] to-[#e06640] hover:from-[#e06640] hover:to-[#d15835] rounded-xl text-sm font-bold transition-all border border-white/20 shadow-lg flex items-center justify-center gap-2">
                            <span>Check Full Roadmap</span>
                            <ArrowRight size={14} />
                        </button>

                        <p className="text-[10px] text-slate-500 text-center mt-2">
                            ⚡ 6 new features in development
                        </p>
                    </div>

                    {/* Decorative Blur */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#F17450]/20 rounded-full blur-3xl"></div>
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#2A5378]/20 rounded-full blur-3xl"></div>
                </div>
            </div>

            {/* Footer CTA */}
            <div className="bg-white dark:bg-slate-900/95 p-6 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#2A5378]/10 dark:bg-[#F17450]/10 flex items-center justify-center">
                        <Infinity size={20} className="text-[#2A5378] dark:text-[#F17450]" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">Woopify</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Version 1.0 • Built for WooCommerce 8.5+</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-slate-800 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">
                        Documentation
                    </button>
                    <button className="px-4 py-2 text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors">
                        Get Support
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;