import React, { useState, useEffect } from 'react'
import {
    Home,
    Package,
    ShoppingCart,
    Users,
    Settings,
    ChevronLeft,
    ChevronDown,
    Megaphone,
    Tag,
    Sun,
    Moon,
    Truck,
    Boxes,
    Timer,
    CreditCard,
    Store,
    Ticket,
    PackagePlus,
    Zap,
    TrendingUp,
    Calendar,
    Layers,
    Gift,
    Star,
    UserPlus,
    BarChart3,
    PanelLeft
} from 'lucide-react'

const WoopifyLogo = () => (
    <svg
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 2048 1494"
        className="w-7 h-7"
        preserveAspectRatio="xMidYMid meet"
    >
        <defs>
            <linearGradient id="Gradient1" gradientUnits="userSpaceOnUse" x1="984.402" y1="1074.51" x2="1222.51" y2="778.068">
                <stop offset="0" stopColor="rgb(205,73,55)" />
                <stop offset="1" stopColor="rgb(253,143,96)" />
            </linearGradient>
            <linearGradient id="Gradient2" gradientUnits="userSpaceOnUse" x1="914.483" y1="904.582" x2="667.19" y2="880.51">
                <stop offset="0" stopColor="rgb(224,99,70)" />
                <stop offset="1" stopColor="rgb(251,126,86)" />
            </linearGradient>
        </defs>
        <path fill="rgb(42,83,120)" d="M 1049.05 127.711 C 1066.88 108.387 1086.7 91.5082 1111.77 82.2274 C 1246.84 32.222 1357.74 170.464 1358.6 295.512 C 1358.78 321.391 1358.05 347.306 1357.89 373.198 L 1454.27 385.673 C 1470.63 387.793 1504.76 389.281 1516.87 399.616 C 1520.54 403.176 1521.52 404.56 1522.01 409.73 C 1524.87 439.981 1526.98 470.321 1529.36 500.618 L 1543.87 687.794 L 1592.23 1301.34 C 1575.63 1309.12 1548.09 1319.22 1530.33 1326.25 L 1409.51 1373.9 L 1310.4 1413.19 C 1289.66 1421.39 1265.3 1431.96 1243.51 1436.8 C 1239.88 1437.6 1226.27 1434.2 1221.96 1432.94 C 1184.2 1421.84 1146.36 1410.57 1108.61 1399.39 L 886.175 1333.8 L 682.648 1273.93 C 647.051 1263.45 610.715 1253.41 575.418 1242.14 C 515.601 1223.05 539.963 1144.53 546.51 1100.42 L 569.865 943.822 L 626.313 569.558 L 644.724 446.93 C 647.835 426.14 650.914 405.349 654.124 384.575 C 656.446 369.542 665.345 353.658 681.95 351.922 C 687.148 350.797 708.428 350.243 714.824 349.997 C 738.577 348.988 762.343 348.33 786.115 348.022 C 787.534 344.488 789.644 311.114 790.302 304.78 C 798.091 229.782 838.255 154.553 909.18 121.84 C 943.176 105.836 981.99 103.376 1017.73 114.959 C 1029.45 118.782 1037.92 123.687 1047.8 127.264 L 1049.05 127.711 z" />
        <path transform="translate(0,0)" fill="rgb(70,130,180)" d="M 1049.05 127.711 C 1066.88 108.387 1086.7 91.5082 1111.77 82.2274 C 1246.84 32.222 1357.74 170.464 1358.6 295.512 C 1358.78 321.391 1358.05 347.306 1357.89 373.198 L 1454.27 385.673 C 1470.63 387.793 1504.76 389.281 1516.87 399.616 C 1513.23 401.71 1402.38 418.133 1388.86 420.486 C 1392.44 477.526 1393.38 542.443 1395.47 599.942 L 1409.29 1005.81 L 1413.59 1145.63 C 1414.2 1165.38 1414.05 1194.81 1415.97 1213.34 C 1389.53 1253.93 1362.78 1294.3 1335.72 1334.47 C 1315.04 1365.15 1295.89 1394.2 1273.1 1423.61 C 1276.24 1413.5 1284.05 1402 1285.37 1390.39 C 1286.89 1376.93 1287.3 1362.82 1287.89 1349.26 L 1290.81 1278.52 L 1299.68 1035.29 L 1313.13 670.428 L 1318.24 550.641 C 1319.22 528.482 1320.43 506.315 1320.65 484.093 C 1320.74 466.748 1309.87 447.478 1292.46 442.191 C 1277.44 437.632 1257.11 436.044 1241.1 433.872 L 1155.89 422.02 C 1156.53 399.322 1159.41 370.695 1161.09 347.681 C 1161.17 274.836 1143.94 212.927 1092.4 159.329 C 1076.54 145.065 1067.33 138.149 1049.05 127.711 z" />
        <path transform="translate(0,0)" fill="rgb(255,255,255)" d="M 1092.4 159.329 C 1148.92 109.769 1216.61 120.998 1264.73 176.55 C 1313.49 232.838 1309.87 297.153 1307.17 367.102 C 1274.34 362.543 1241.47 358.174 1208.58 353.997 C 1193.93 352.094 1175.42 350.227 1161.09 347.681 C 1161.17 274.836 1143.94 212.927 1092.4 159.329 z" />
        <path transform="translate(0,0)" fill="rgb(70,130,180)" d="M 681.95 351.922 C 687.148 350.797 708.428 350.243 714.824 349.997 C 738.577 348.988 762.343 348.33 786.115 348.022 C 785.693 354.964 785.091 362.415 784.843 369.317 C 774.739 367.957 686.611 356.297 682.215 353.504 L 681.95 351.922 z" />
        <path transform="translate(0,0)" fill="rgb(70,130,180)" d="M 833.547 345.916 C 833.141 320.117 839.516 281.414 849.453 257.443 C 877.682 189.339 943.127 144.173 1017.42 175.244 C 1030.14 178.572 1050.15 194.562 1059.81 204.056 C 1095.3 238.403 1110.81 284.82 1112 333.524 C 1112.06 336.223 1112.14 338.944 1111.06 341.377 C 1113.05 345.836 1107.55 404.803 1106.88 415.234 C 1068.64 411.072 1023.36 403.583 984.916 397.992 L 831.273 376.122 C 831.63 370.528 832.396 349.358 833.547 345.916 z" />
        <path transform="translate(0,0)" fill="rgb(255,255,255)" d="M 833.547 345.916 C 833.141 320.117 839.516 281.414 849.453 257.443 C 877.682 189.339 943.127 144.173 1017.42 175.244 C 990.514 235.88 995.867 262.367 994.703 325.976 C 967.343 321.985 939.945 318.253 912.514 314.78 C 899.022 312.994 882.172 311.228 869.028 308.449 C 856.187 320.001 845.138 333.223 833.547 345.916 z" />
        <path transform="translate(0,0)" fill="rgb(255,255,255)" d="M 1059.81 204.056 C 1095.3 238.403 1110.81 284.82 1112 333.524 C 1112.06 336.223 1112.14 338.944 1111.06 341.377 C 1091.67 337.681 1061.91 334.749 1041.78 332.095 C 1041.86 283.723 1037.67 248.342 1059.81 204.056 z" />
        <path transform="translate(0,0)" fill="url(#Gradient2)" d="M 684.781 674.31 C 731.749 683.385 765.245 684.256 773.375 742.33 C 776.015 761.19 779.471 781.53 782.329 800.531 L 804.445 947.444 L 858.592 819.897 C 866.921 800.266 879.707 767.722 889.318 749.855 C 899.67 797.019 909.413 844.315 918.545 891.73 C 915.892 895.844 904.95 921.321 902.279 927.326 C 887.539 960.676 872.998 994.114 858.656 1027.64 C 856.171 1033.4 853.783 1039.29 851.167 1044.99 C 840.278 1068.71 834.7 1094.74 804.967 1100.26 C 791.749 1102.69 778.114 1099.63 767.2 1091.78 C 743.551 1075.03 742.386 1046.07 738.299 1019.82 L 728.093 954.327 C 713.409 861.978 700.476 765.976 684.781 674.31 z" />
        <path transform="translate(0,0)" fill="rgb(241,116,80)" d="M 889.318 749.855 C 906.818 711.582 965.704 721.701 976.149 760.884 C 982.977 786.497 987.023 812.766 991.806 838.862 L 1019.18 989.207 C 1027.92 1033.44 1040.09 1089.71 1050.73 1133.4 C 1043.47 1142.4 1034.87 1148.16 1023.43 1150.45 C 1009.69 1153.1 995.467 1150.06 984.004 1142.03 C 974.145 1135.16 966.512 1125.55 962.044 1114.39 C 955.898 1099.04 948.627 1052.73 945.295 1034.68 L 918.545 891.73 C 909.413 844.315 899.67 797.019 889.318 749.855 z" />
        <path transform="translate(0,0)" fill="url(#Gradient1)" d="M 1019.18 989.207 C 1027.35 978.119 1037.54 950.354 1043.37 936.485 L 1088.87 826.352 C 1094.18 813.215 1099.09 797.953 1106.12 785.789 C 1130.78 743.122 1170.26 755.33 1208.4 762.889 C 1172.33 851.227 1135.48 939.245 1097.85 1026.93 L 1069.51 1093.19 C 1065.09 1103.49 1056.52 1124.61 1050.73 1133.4 C 1040.09 1089.71 1027.92 1033.44 1019.18 989.207 z" />
        <path transform="translate(0,0)" fill="rgb(197,230,245)" d="M 1098.82 501.822 C 1102.83 505.664 1089.96 549.252 1103.51 562.655 C 1117.27 576.261 1136.9 574.553 1144.49 554.352 C 1148.67 543.21 1148.61 519.544 1149.18 506.005 C 1164.67 522.003 1169.6 536.959 1167.39 559.072 C 1155.14 627.658 1071.22 610.55 1075.01 545.496 C 1076.09 527.004 1085.19 513.776 1098.82 501.822 z" />
        <path transform="translate(0,0)" fill="rgb(197,230,245)" d="M 778.578 451.751 C 783.415 464.868 763.368 516.631 797.43 519.938 C 827.12 522.82 824.056 476.842 825.133 456.76 C 826.427 457.977 827.669 459.248 828.855 460.571 C 842.112 475.492 844.144 488.624 842.935 507.712 C 840.165 520.806 835.205 532.849 824.812 541.796 C 817.11 548.49 807.019 551.768 796.854 550.881 C 756.303 547.675 743.511 486.591 769.55 460.297 C 772.743 457.073 775.041 454.696 778.578 451.751 z" />
    </svg>
);


const allPromotionIds = [
    'coupons', 'bogo-multi-buy', 'flash-sales', 'tiered-threshold',
    'seasonal-holiday', 'volume-pricing', 'gift-with-purchase',
    'loyalty-rewards', 'referral-programs'
];

const allMarketingIds = [
    'announcement-banner', 'free-shipping-bar', 'sales-countdown', 'stock-bar', 'analytics',
    ...allPromotionIds
];

export const Layout = ({ children, currentTab, onTabChange }) => {
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem('woopify-theme');
        return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    });

    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        const saved = localStorage.getItem('woopify-sidebar-collapsed');
        return saved === 'true';
    });

    useEffect(() => {
        localStorage.setItem('woopify-sidebar-collapsed', sidebarCollapsed);
    }, [sidebarCollapsed]);

    useEffect(() => {
        localStorage.setItem('woopify-theme', darkMode ? 'dark' : 'light');
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return (
        <div className={`flex h-screen overflow-hidden ${darkMode ? 'dark' : ''}`}>
            <Sidebar
                currentTab={currentTab}
                onTabChange={onTabChange}
                darkMode={darkMode}
                isCollapsed={sidebarCollapsed}
            />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50 dark:bg-slate-950">
                <TopBar
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    toggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
                />
                <main className="flex-1 overflow-y-auto custom-scrollbar">
                    {children}
                </main>
            </div>
        </div>
    )
}

export const Sidebar = ({ currentTab, onTabChange, darkMode, isCollapsed }) => {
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
        { id: 'products', icon: Package, label: 'Products' },
        { id: 'orders', icon: ShoppingCart, label: 'Orders' },
        { id: 'customers', icon: Users, label: 'Customers' },
    ];

    const settingsSubItems = [
        { id: 'store-settings', label: 'Store', icon: Store },
        { id: 'payment-settings', label: 'Payment', icon: CreditCard },
    ];

    const marketingSubItems = [
        { id: 'announcement-banner', label: 'Announcement', icon: Megaphone },
        { id: 'free-shipping-bar', label: 'Free Shipping Badge', icon: Truck },
        { id: 'sales-countdown', label: 'Sales Count down', icon: Timer },
        { id: 'stock-bar', label: 'Stock Bar', icon: Boxes },
    ];

    const promotionSubItems = [
        { id: 'coupons', label: 'Coupons', icon: Ticket },
        { id: 'bogo-multi-buy', label: 'BOGO & Multi-Buy', icon: PackagePlus },
        { id: 'flash-sales', label: 'Flash Sales', icon: Zap },
        { id: 'tiered-threshold', label: 'Tiered/Threshold', icon: TrendingUp },
        { id: 'seasonal-holiday', label: 'Seasonal/Holiday', icon: Calendar },
        { id: 'volume-pricing', label: 'Volume Pricing', icon: Layers },
        { id: 'gift-with-purchase', label: 'Gift with Purchase (GWP)', icon: Gift },
        { id: 'loyalty-rewards', label: 'Loyalty Rewards', icon: Star },
        { id: 'referral-programs', label: 'Referral Programs', icon: UserPlus },
    ];

    return (
        <div className={`${isCollapsed ? 'w-[72px]' : 'w-64'} bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-700/80 text-gray-700 dark:text-gray-200 flex flex-col h-full shadow-lg dark:shadow-2xl transition-all duration-300`}>
            {/* Header */}
            <div className={`h-14 flex items-center ${isCollapsed ? 'justify-center' : 'px-6'} border-b border-gray-100 dark:border-slate-800 flex-shrink-0`}>
                <div className="flex items-center gap-3">
                    <div className="p-1 rounded-lg bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-gray-700">
                        <WoopifyLogo />
                    </div>
                    {!isCollapsed && <span className="text-xl font-black tracking-tight text-[#2A5378]">Wop<span className="text-[#F17450]">ify</span></span>}
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 mt-4 space-y-1 overflow-y-auto custom-scrollbar">
                {/* Main Menu Items */}
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onTabChange(item.id)}
                        className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-3 px-3'} py-2 rounded-lg transition-all duration-200 group ${currentTab === item.id
                            ? 'bg-[#2A5378] dark:bg-[#F17450] text-white shadow-lg shadow-[#2A5378]/20 dark:shadow-orange-600/30'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-gray-200'
                            }`}
                        title={isCollapsed ? item.label : ''}
                    >
                        <item.icon
                            size={18}
                            className={`transition-colors flex-shrink-0 ${currentTab === item.id
                                ? 'text-white'
                                : 'text-gray-500 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300'
                                }`}
                        />
                        {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                    </button>
                ))}

                {/* Settings Section */}

                <div className="space-y-1">
                    <button
                        onClick={() => !isCollapsed && setIsSettingsOpen(!isSettingsOpen)}
                        className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between px-3'} py-2 rounded-lg transition-all group ${currentTab.includes('settings')
                            ? 'text-[#2A5378] dark:text-white font-medium'
                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
                            }`}
                        title={isCollapsed ? 'Settings' : ''}
                    >
                        <div className="flex items-center gap-3">
                            <Settings
                                size={18}
                                className={`flex-shrink-0 ${currentTab.includes('settings')
                                    ? 'text-[#2A5378] dark:text-[#F17450]'
                                    : 'text-gray-500 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300'
                                    }`}
                            />
                            {!isCollapsed && <span className="text-sm font-medium">Settings</span>}
                        </div>
                        {!isCollapsed && (
                            <ChevronDown
                                size={14}
                                className={`transition-transform duration-200 ${isSettingsOpen ? 'rotate-180' : ''
                                    } ${currentTab.includes('settings')
                                        ? 'text-[#2A5378] dark:text-gray-300'
                                        : 'text-gray-500 dark:text-gray-500'
                                    }`}
                            />
                        )}
                    </button>

                    {isSettingsOpen && !isCollapsed && (
                        <div className="ml-9 mt-1 space-y-1 border-l border-gray-200 dark:border-gray-700/50 pl-2">
                            {settingsSubItems.map((subItem) => (
                                <button
                                    key={subItem.id}
                                    onClick={() => onTabChange(subItem.id)}
                                    className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-all ${currentTab === subItem.id
                                        ? 'text-[#2A5378] dark:text-[#F17450] font-semibold bg-[#2A5378]/10 dark:bg-[#F17450]/10'
                                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    <div className="flex items-center gap-2">
                                        <subItem.icon size={16} />
                                        <span>{subItem.label}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>


                {/* Marketing Section */}
                <div className="pt-2 pb-1">
                    {!isCollapsed && (
                        <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-500 mb-2">
                            Grow & Manage
                        </div>
                    )}
                    <div className="space-y-1">
                        <button
                            onClick={() => !isCollapsed && setIsMarketingOpen(!isMarketingOpen)}
                            className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'justify-between px-3'} py-2 rounded-lg transition-all group ${allMarketingIds.includes(currentTab)
                                ? 'text-[#2A5378] dark:text-white font-medium'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
                                }`}
                            title={isCollapsed ? 'Marketing' : ''}
                        >
                            <div className="flex items-center gap-3">
                                <Megaphone
                                    size={18}
                                    className={`flex-shrink-0 ${allMarketingIds.includes(currentTab)
                                        ? 'text-[#2A5378] dark:text-[#F17450]'
                                        : 'text-gray-500 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300'
                                        }`}
                                />
                                {!isCollapsed && <span className="text-sm font-medium">Marketing</span>}
                            </div>
                            {!isCollapsed && (
                                <ChevronDown
                                    size={14}
                                    className={`transition-transform duration-200 ${isMarketingOpen ? 'rotate-180' : ''
                                        } ${allMarketingIds.includes(currentTab)
                                            ? 'text-[#2A5378] dark:text-gray-300'
                                            : 'text-gray-500 dark:text-gray-500'
                                        }`}
                                />
                            )}
                        </button>

                        {isMarketingOpen && (
                            <div className="ml-9 mt-1 space-y-1 border-l border-gray-200 dark:border-gray-700/50 pl-2">
                                {marketingSubItems.map((subItem) => (
                                    <button
                                        key={subItem.id}
                                        onClick={() => onTabChange(subItem.id)}
                                        className={`w-full text-left px-3 py-1.5 rounded-md text-sm transition-all ${currentTab === subItem.id
                                            ? 'text-[#2A5378] dark:text-[#F17450] font-semibold bg-[#2A5378]/10 dark:bg-[#F17450]/10'
                                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <subItem.icon className={`w-4 h-4 ${currentTab === subItem.id
                                                ? 'text-[#2A5378] dark:text-[#F17450]'
                                                : 'text-gray-500 dark:text-gray-500'
                                                }`} />
                                            <span>{subItem.label}</span>
                                        </div>
                                    </button>
                                ))}

                                {/* Promotion Sub-section */}
                                <div className="space-y-1 mt-2">
                                    <button
                                        onClick={() => setIsPromotionOpen(!isPromotionOpen)}
                                        className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-sm transition-all ${allPromotionIds.includes(currentTab)
                                            ? 'text-[#2A5378] dark:text-[#F17450] font-semibold'
                                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <Tag size={14} className={
                                                allPromotionIds.includes(currentTab)
                                                    ? 'text-[#2A5378] dark:text-[#F17450]'
                                                    : 'text-gray-500 dark:text-gray-500'
                                            } />
                                            <span>Promotion</span>
                                        </div>
                                        <ChevronDown
                                            size={12}
                                            className={`transition-transform duration-200 ${isPromotionOpen ? 'rotate-180' : ''
                                                } ${allPromotionIds.includes(currentTab)
                                                    ? 'text-[#2A5378] dark:text-[#F17450]'
                                                    : 'text-gray-500 dark:text-gray-500'
                                                }`}
                                        />
                                    </button>

                                    {isPromotionOpen && (
                                        <div className="ml-4 mt-1 space-y-0.5 border-l border-gray-200 dark:border-gray-700/50 pl-2">
                                            {promotionSubItems.map((subItem) => (
                                                <button
                                                    key={subItem.id}
                                                    onClick={() => onTabChange(subItem.id)}
                                                    className={`w-full text-left px-3 py-1.5 rounded-md text-xs transition-all ${currentTab === subItem.id
                                                        ? 'text-[#2A5378] dark:text-[#F17450] font-semibold bg-[#2A5378]/5 dark:bg-[#F17450]/5'
                                                        : 'text-gray-500 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-2">
                                                        <subItem.icon className="w-4 h-4 mr-2" />
                                                        <span>{subItem.label}</span>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                        <button
                            onClick={() => onTabChange('analytics')}
                            className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-3 px-3'} py-2 rounded-lg transition-all duration-200 group ${currentTab === 'analytics'
                                ? 'bg-[#2A5378] dark:bg-[#F17450] text-white shadow-lg shadow-[#2A5378]/20 dark:shadow-orange-600/30'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-gray-200'
                                }`}
                            title={isCollapsed ? 'Analytics' : ''}
                        >
                            <BarChart3
                                size={18}
                                className={`flex-shrink-0 transition-colors ${currentTab === 'analytics'
                                    ? 'text-white'
                                    : 'text-gray-500 dark:text-gray-500 group-hover:text-gray-700 dark:group-hover:text-gray-300'
                                    }`}
                            />
                            {!isCollapsed && <span className="text-sm font-medium">Analytics</span>}
                        </button>
                    </div>
                </div>
            </nav>

            {/* User Profile Footer */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700/50 bg-gray-50/80 dark:bg-slate-800/40 mt-auto">
                <div className="flex items-center gap-3 px-3 py-2">
                    <div className="w-9 h-9 rounded-full overflow-hidden shadow-lg border border-white/20 dark:border-white/10 flex-shrink-0">
                        {(window.wopifyData || window.woopifyData)?.userData?.avatar ? (
                            <img
                                src={(window.wopifyData || window.woopifyData).userData.avatar}
                                alt={(window.wopifyData || window.woopifyData).userData.name}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#F17450] to-orange-600 flex items-center justify-center text-xs font-bold text-white">
                                {(window.wopifyData || window.woopifyData)?.userData?.name?.substring(0, 2).toUpperCase() || 'WP'}
                            </div>
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        {!isCollapsed && (
                            <>
                                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                    {(window.wopifyData || window.woopifyData)?.userData?.name || 'Admin'}
                                </p>
                                <p className="text-[10px] uppercase font-bold tracking-wider text-gray-500 dark:text-gray-500 truncate">
                                    {(window.wopifyData || window.woopifyData)?.userData?.role || 'Store Manager'}
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export const TopBar = ({ darkMode, setDarkMode, toggleSidebar }) => {
    return (
        <header className="h-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 sm:px-8 sticky top-0 z-10 transition-colors shadow-sm">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="p-2 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-800"
                    title="Toggle Sidebar"
                >
                    <PanelLeft size={20} />
                </button>
                <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>
                <a href="index.php" className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50 rounded-lg transition-all group border border-slate-200 dark:border-slate-800">
                    <ChevronLeft size={16} className="text-slate-500 group-hover:-translate-x-0.5 transition-transform dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200" />
                    <span className="hidden sm:inline text-sm font-medium text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-200">Back to WordPress</span>
                </a>
            </div>

            <div className="flex items-center gap-3">
                <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="w-10 h-10 flex items-center justify-center text-slate-500 hover:text-[#F17450] dark:text-slate-400 dark:hover:text-[#F17450] rounded-xl hover:bg-orange-50 dark:hover:bg-slate-800 transition-all border border-transparent hover:border-orange-100 dark:hover:border-slate-700"
                    title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                    {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1"></div>

                <a href="index.php" className="p-2 transition-all hover:scale-105" title="Exit to WordPress Admin">
                    <img
                        src={`${(window.wopifyData || window.woopifyData)?.pluginUrl || ''}assets/images/wordpress.png`}
                        alt="WordPress"
                        className="w-6 h-6 object-contain grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100"
                    />
                </a>
            </div>
        </header>
    )
}
