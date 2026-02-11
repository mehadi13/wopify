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
                <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={16} />
                        Export
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm">
                        Create Order
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Tabs */}
                <div className="flex border-b border-slate-100 px-4">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-4 text-sm font-medium border-b-2 transition-all ${activeTab === tab
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-200'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Filters/Search */}
                <div className="p-4 flex flex-wrap gap-3 items-center bg-slate-50/50">
                    <div className="relative flex-1 min-w-[300px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Filter orders..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                        <Filter size={16} className="text-slate-400" />
                        Status
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                        <ArrowUpDown size={16} className="text-slate-400" />
                        Sort
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] flex flex-col">
                    {isLoading ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400">
                            <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-600" />
                            <p className="text-sm font-medium">Loading orders...</p>
                        </div>
                    ) : isError ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400 text-center">
                            <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                            <h3 className="text-slate-900 font-semibold mb-1">Failed to load orders</h3>
                            <p className="text-sm max-w-xs">{error.message}</p>
                        </div>
                    ) : orders?.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400 text-center">
                            <ShoppingCart className="w-12 h-12 text-slate-200 mb-4" />
                            <h3 className="text-slate-900 font-semibold mb-1">No orders found</h3>
                            <p className="text-sm max-w-xs">Your store doesn't have any orders yet.</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100">
                                    <th className="w-12 px-6 py-4"><input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" /></th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Order</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Financial Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Fulfillment Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {orders?.map(order => {
                                    const financial = getFinancialStatusUI(order.status);
                                    const fulfillment = getStatusUI(order.status);
                                    const customerName = `${order.billing?.first_name} ${order.billing?.last_name}`.trim() || 'Guest';

                                    return (
                                        <tr
                                            key={order.id}
                                            onClick={() => onOrderClick?.(order)}
                                            className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                                        >
                                            <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                                <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                            </td>
                                            <td className="px-6 py-4 font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                                                #{order.id}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600">
                                                {formatDate(order.date_created)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm font-medium text-slate-700">{customerName}</div>
                                                <div className="text-xs text-slate-400">{order.billing?.email}</div>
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
                                            <td className="px-6 py-4 text-sm font-bold text-slate-900 text-right">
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
                <div className="p-4 flex items-center justify-between bg-slate-50/30 border-t border-slate-100">
                    <div className="text-sm text-slate-500">
                        {orders ? (
                            <>Showing <span className="font-medium text-slate-700">1-{orders.length}</span> of <span className="font-medium text-slate-700">many</span> orders</>
                        ) : 'Loading...'}
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 border border-slate-200 rounded-md bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-all disabled:opacity-50" disabled>
                            <ChevronLeft size={18} />
                        </button>
                        <button className="p-2 border border-slate-200 rounded-md bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-all">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Orders;
