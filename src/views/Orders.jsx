import React, { useState } from 'react';
import {
    Search,
    ChevronLeft,
    ChevronRight,
    Loader2,
    AlertCircle,
    ShoppingCart,
    Filter,
    ArrowUpDown,
    Download
} from 'lucide-react';
import { useOrders } from '../hooks/useOrders';

const Orders = ({ onOrderClick }) => {
    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const tabs = ['All', 'Unfulfilled', 'Unpaid', 'Open', 'Closed'];

    // Map tab to WooCommerce status or filters
    // Note: unfulfilled/unpaid might require status matching or multi-status queries
    const statusMap = {
        'All': undefined,
        'Unfulfilled': 'processing', // Woo 'processing' usually means paid but not fulfilled
        'Unpaid': 'pending',
        'Open': 'on-hold',
        'Closed': 'completed'
    };

    const { data: orders, isLoading, isError, error } = useOrders({
        status: statusMap[activeTab],
        search: searchQuery || undefined
    });

    const getStatusUI = (status) => {
        switch (status) {
            case 'completed': return { label: 'Fulfilled', style: 'bg-emerald-50 text-emerald-700 border-emerald-100' };
            case 'processing': return { label: 'In progress', style: 'bg-blue-50 text-blue-700 border-blue-100' };
            case 'pending': return { label: 'Pending', style: 'bg-orange-50 text-orange-700 border-orange-100' };
            case 'on-hold': return { label: 'On hold', style: 'bg-slate-100 text-slate-700 border-slate-200' };
            case 'cancelled': return { label: 'Cancelled', style: 'bg-red-50 text-red-700 border-red-100' };
            case 'refunded': return { label: 'Refunded', style: 'bg-slate-100 text-slate-600 border-slate-200' };
            default: return { label: status, style: 'bg-slate-50 text-slate-600 border-slate-100' };
        }
    };

    const getFinancialStatusUI = (status) => {
        // Woo doesn't have a direct "Financial Status" like Shopify, but we can infer it
        switch (status) {
            case 'completed':
            case 'processing': return { label: 'Paid', style: 'bg-emerald-50 text-emerald-700 border-emerald-100' };
            case 'pending':
            case 'on-hold': return { label: 'Pending', style: 'bg-orange-50 text-orange-700 border-orange-100' };
            case 'cancelled': return { label: 'Voided', style: 'bg-slate-100 text-slate-600 border-slate-200' };
            case 'refunded': return { label: 'Refunded', style: 'bg-slate-100 text-slate-600 border-slate-200' };
            default: return { label: 'Unknown', style: 'bg-slate-50 text-slate-600 border-slate-100' };
        }
    };

    const formatCurrency = (amount, currency = 'USD') => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
        }).format(amount || 0);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Orders</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors shadow-sm">
                        <Download size={16} className="text-gray-500 dark:text-gray-400" />
                        Export
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 dark:bg-[#F17450] text-white rounded-lg text-sm font-medium hover:bg-blue-700 dark:hover:bg-[#e06640] transition-colors shadow-sm">
                        Create Order
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-gray-100 dark:border-slate-800 px-4">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-4 text-sm font-medium border-b-2 transition-all ${activeTab === tab
                                ? 'border-blue-600 dark:border-[#F17450] text-blue-600 dark:text-[#F17450]'
                                : 'border-transparent text-gray-500 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-200 dark:hover:border-slate-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Filters/Search */}
                <div className="p-4 flex flex-wrap gap-3 items-center bg-gray-50/50 dark:bg-slate-800/40">
                    <div className="relative flex-1 min-w-[300px]">
                        <input
                            type="text"
                            placeholder="Filter orders..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#F17450] focus:border-blue-500 dark:focus:border-[#F17450] transition-all outline-none"
                        />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors">
                        <Filter size={16} className="text-gray-400 dark:text-gray-500" />
                        Status
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors">
                        <ArrowUpDown size={16} className="text-gray-400 dark:text-gray-500" />
                        Sort
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] flex flex-col">
                    {isLoading ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500">
                            <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-600 dark:text-[#F17450]" />
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Loading orders...</p>
                        </div>
                    ) : isError ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500 text-center">
                            <AlertCircle className="w-12 h-12 text-red-500 dark:text-red-400 mb-4" />
                            <h3 className="text-gray-900 dark:text-white font-semibold mb-1">Failed to load orders</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">{error.message}</p>
                        </div>
                    ) : orders?.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500 text-center">
                            <ShoppingCart className="w-12 h-12 text-gray-200 dark:text-slate-700 mb-4" />
                            <h3 className="text-gray-900 dark:text-white font-semibold mb-1">No orders found</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">Your store doesn't have any orders yet.</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-100 dark:border-slate-800">
                                    <th className="w-12 px-6 py-4">
                                        <input
                                            type="checkbox"
                                            className="rounded border-gray-300 dark:border-slate-600 text-blue-600 dark:text-[#F17450] focus:ring-blue-500 dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                        />
                                    </th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Order</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Financial Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Fulfillment Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                                {orders?.map(order => {
                                    const financial = getFinancialStatusUI(order.status);
                                    const fulfillment = getStatusUI(order.status);
                                    const customerName = `${order.billing?.first_name} ${order.billing?.last_name}`.trim() || 'Guest';

                                    return (
                                        <tr
                                            key={order.id}
                                            onClick={() => onOrderClick?.(order)}
                                            className="hover:bg-gray-50/80 dark:hover:bg-slate-800/60 transition-colors group cursor-pointer"
                                        >
                                            <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                                <input
                                                    type="checkbox"
                                                    className="rounded border-gray-300 dark:border-slate-600 text-blue-600 dark:text-[#F17450] focus:ring-blue-500 dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                                />
                                            </td>
                                            <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-[#F17450] transition-colors">
                                                #{order.id}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                                                {formatDate(order.date_created)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-gray-700 dark:text-gray-300">{customerName}</div>
                                                <div className="text-xs text-gray-400 dark:text-gray-500">{order.billing?.email}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${financial.style}`}>
                                                    <span className="w-1 h-1 rounded-full bg-current mr-1.5" />
                                                    {financial.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${fulfillment.style}`}>
                                                    <span className="w-1 h-1 rounded-full bg-current mr-1.5" />
                                                    {fulfillment.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white text-right">
                                                {formatCurrency(order.total, order.currency)}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 flex items-center justify-between bg-gray-50/30 dark:bg-slate-800/40 border-t border-gray-100 dark:border-slate-800">
                    <div className="text-sm text-gray-500 dark:text-gray-500">
                        {orders ? (
                            <>Showing <span className="font-medium text-gray-700 dark:text-gray-300">1-{orders.length}</span> of <span className="font-medium text-gray-700 dark:text-gray-300">many</span> orders</>
                        ) : 'Loading...'}
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700/60 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-all disabled:opacity-50" disabled>
                            <ChevronLeft size={18} />
                        </button>
                        <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700/60 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-all">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Orders;
