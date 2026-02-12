import React from 'react'
import {
    Home,
    Package,
    ShoppingCart,
    Users,
    Settings,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    Megaphone,
    Tag
} from 'lucide-react'

const allPromotionIds = [
    'coupons', 'bogo-multi-buy', 'flash-sales', 'tiered-threshold',
    'seasonal-holiday', 'volume-pricing', 'gift-with-purchase',
    'loyalty-rewards', 'referral-programs'
];

const allMarketingIds = [
    'announcement-banner', 'free-shipping-bar', 'sales-countdown', 'stock-bar',
    ...allPromotionIds
];

export const Layout = ({ children, currentTab, onTabChange }) => {
    return (
        <div className="flex h-screen bg-[#f6f6f7] overflow-hidden">
            <Sidebar currentTab={currentTab} onTabChange={onTabChange} />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <TopBar />
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    )
}

export const Sidebar = ({ currentTab, onTabChange }) => {
    const [isSettingsOpen, setIsSettingsOpen] = React.useState(
        currentTab === 'store-settings' || currentTab === 'payment-settings'
    );

    const [isMarketingOpen, setIsMarketingOpen] = React.useState(
        allMarketingIds.includes(currentTab)
    );

    const [isPromotionOpen, setIsPromotionOpen] = React.useState(
        allPromotionIds.includes(currentTab)
    );

    const menuItems = [
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'orders', icon: ShoppingCart, label: 'Orders' },
        { id: 'products', icon: Package, label: 'Products' },
        { id: 'customers', icon: Users, label: 'Customers' },
    ];

    const settingsSubItems = [
        { id: 'store-settings', label: 'Store' },
        { id: 'payment-settings', label: 'Payment' },
    ];

    const marketingSubItems = [
        { id: 'announcement-banner', label: 'Announcement Banner' },
        { id: 'free-shipping-bar', label: 'Free Shipping Bar' },
        { id: 'sales-countdown', label: 'Sales Count down Timer' },
        { id: 'stock-bar', label: 'Stock Bar' },
    ];

    const promotionSubItems = [
        { id: 'coupons', label: 'Coupons' },
        { id: 'bogo-multi-buy', label: 'BOGO & Multi-Buy' },
        { id: 'flash-sales', label: 'Flash Sales' },
        { id: 'tiered-threshold', label: 'Tiered/Threshold' },
        { id: 'seasonal-holiday', label: 'Seasonal/Holiday' },
        { id: 'volume-pricing', label: 'Volume Pricing' },
        { id: 'gift-with-purchase', label: 'Gift with Purchase (GWP)' },
        { id: 'loyalty-rewards', label: 'Loyalty Rewards' },
        { id: 'referral-programs', label: 'Referral Programs' },
    ];

    return (
        <div className="w-64 bg-[#1a1c1d] text-white flex flex-col">
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-emerald-600 rounded-md flex items-center justify-center">
                    <span className="font-bold text-xl text-white">W</span>
                </div>
                <span className="font-bold text-xl tracking-tight">Woopify</span>
            </div>

            <nav className="flex-1 px-3 mt-4 space-y-1 overflow-y-auto">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${currentTab === item.id
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <item.icon size={20} />
                        <span className="text-sm font-medium">{item.label}</span>
                    </button>
                ))}

                {/* Expandable Marketing */}
                <div className="space-y-1">
                    <button
                        onClick={() => setIsMarketingOpen(!isMarketingOpen)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors ${allMarketingIds.includes(currentTab)
                            ? 'text-white'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <Megaphone size={20} />
                            <span className="text-sm font-medium">Marketing</span>
                        </div>
                        {isMarketingOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>

                    {isMarketingOpen && (
                        <div className="ml-9 space-y-1">
                            {marketingSubItems.map((subItem) => (
                                <button
                                    key={subItem.id}
                                    onClick={() => onTabChange(subItem.id)}
                                    className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${currentTab === subItem.id
                                        ? 'text-blue-400 font-semibold'
                                        : 'text-slate-500 hover:text-white hover:bg-slate-800'
                                        }`}
                                >
                                    {subItem.label}
                                </button>
                            ))}

                            {/* Nested Promotion submenu */}
                            <div className="space-y-1">
                                <button
                                    onClick={() => setIsPromotionOpen(!isPromotionOpen)}
                                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-sm transition-colors ${allPromotionIds.includes(currentTab)
                                        ? 'text-blue-400 font-semibold'
                                        : 'text-slate-500 hover:text-white hover:bg-slate-800'
                                        }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <Tag size={14} />
                                        <span>Promotion</span>
                                    </div>
                                    {isPromotionOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                                </button>

                                {isPromotionOpen && (
                                    <div className="ml-6 space-y-0.5">
                                        {promotionSubItems.map((subItem) => (
                                            <button
                                                key={subItem.id}
                                                onClick={() => onTabChange(subItem.id)}
                                                className={`w-full text-left px-3 py-1.5 rounded-md text-xs transition-colors ${currentTab === subItem.id
                                                    ? 'text-blue-400 font-semibold'
                                                    : 'text-slate-500 hover:text-white hover:bg-slate-800'
                                                    }`}
                                            >
                                                {subItem.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Expandable Settings */}
                <div className="space-y-1">
                    <button
                        onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors ${currentTab.includes('settings')
                            ? 'text-white'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <Settings size={20} />
                            <span className="text-sm font-medium">Settings</span>
                        </div>
                        {isSettingsOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>

                    {isSettingsOpen && (
                        <div className="ml-9 space-y-1">
                            {settingsSubItems.map((subItem) => (
                                <button
                                    key={subItem.id}
                                    onClick={() => onTabChange(subItem.id)}
                                    className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-colors ${currentTab === subItem.id
                                        ? 'text-blue-400 font-semibold'
                                        : 'text-slate-500 hover:text-white hover:bg-slate-800'
                                        }`}
                                >
                                    {subItem.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 px-3 py-2 text-slate-400">
                    <div className="w-8 h-8 bg-slate-700 rounded-full"></div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">Admin</p>
                        <p className="text-xs truncate">Store Manager</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export const TopBar = () => {
    return (
        <header className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-8">
            <div className="flex items-center gap-4">
                <a href="index.php" className="flex items-center gap-2 p-1 hover:bg-slate-100 rounded transition-colors group">
                    <ChevronLeft size={20} className="text-slate-500 group-hover:text-slate-700" />
                    <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700">Back to WordPress</span>
                </a>
            </div>

            <div className="flex items-center gap-4">
                <a href="index.php" className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-xs">
                    W
                </a>
            </div>
        </header>
    )
}
