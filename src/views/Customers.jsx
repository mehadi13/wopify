import React, { useState } from 'react';
import {
    Search,
    UserPlus,
    Mail,
    MapPin,
    ChevronLeft,
    ChevronRight,
    Loader2,
    AlertCircle,
    Users,
    Filter,
    Download
} from 'lucide-react';
import { useCustomers } from '../hooks/useCustomers';

const Customers = ({ onCustomerClick, onAddCustomer }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const { data: customers, isLoading, isError, error } = useCustomers({
        search: searchQuery || undefined
    });

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount || 0);
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Customers</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors shadow-sm">
                        <Download size={16} className="text-gray-500 dark:text-gray-400" />
                        Export
                    </button>
                    <button
                        onClick={onAddCustomer}
                        className="flex items-center gap-2 px-4 py-2 bg-[#2A5378] dark:bg-[#F17450] text-white rounded-lg text-sm font-medium hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm"
                    >
                        <UserPlus size={16} />
                        Add customer
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden">
                {/* Filters/Search */}
                <div className="p-4 flex flex-wrap gap-3 items-center bg-gray-50/50 dark:bg-slate-800/40 border-b border-gray-100 dark:border-slate-800">
                    <div className="relative flex-1 min-w-[300px]">

                        <input
                            type="text"
                            placeholder="Filter customers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all outline-none"
                        />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors">
                        <Filter size={16} className="text-gray-400 dark:text-gray-500" />
                        More filters
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] flex flex-col">
                    {isLoading ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500">
                            <Loader2 className="w-8 h-8 animate-spin mb-4 text-[#2A5378] dark:text-[#F17450]" />
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Loading customers...</p>
                        </div>
                    ) : isError ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500 text-center">
                            <AlertCircle className="w-12 h-12 text-red-500 dark:text-red-400 mb-4" />
                            <h3 className="text-gray-900 dark:text-white font-semibold mb-1">Failed to load customers</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">{error.message}</p>
                        </div>
                    ) : customers?.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500 text-center">
                            <Users className="w-12 h-12 text-gray-200 dark:text-slate-700 mb-4" />
                            <h3 className="text-gray-900 dark:text-white font-semibold mb-1">No customers found</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">Your store doesn't have any customers yet.</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-100 dark:border-slate-800">
                                    <th className="w-12 px-6 py-4">
                                        <input
                                            type="checkbox"
                                            className="rounded border-gray-300 dark:border-slate-600 text-[#2A5378] dark:text-[#F17450] focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                        />
                                    </th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Customer name</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Email subscription</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-center">Location</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-center">Orders</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-right">Amount spent</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                                {customers?.map(customer => {
                                    const fullName = `${customer.first_name} ${customer.last_name}`.trim() || customer.username;
                                    const initials = ((customer.first_name?.[0] || '') + (customer.last_name?.[0] || customer.username?.[0] || 'U')).toUpperCase();
                                    const location = customer.billing?.city ? `${customer.billing.city}, ${customer.billing.country}` : 'Unknown';

                                    return (
                                        <tr
                                            key={customer.id}
                                            onClick={() => onCustomerClick?.(customer)}
                                            className="hover:bg-gray-50/80 dark:hover:bg-slate-800/60 transition-colors group cursor-pointer"
                                        >
                                            <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                                <input
                                                    type="checkbox"
                                                    className="rounded border-gray-300 dark:border-slate-600 text-[#2A5378] dark:text-[#F17450] focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-[#2A5378]/10 dark:bg-[#F17450]/10 text-[#2A5378] dark:text-[#F17450] rounded-full flex items-center justify-center font-bold text-xs">
                                                        {initials}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-[#2A5378] dark:group-hover:text-[#F17450] transition-colors">
                                                            {fullName}
                                                        </div>
                                                        <div className="text-xs text-gray-400 dark:text-gray-500">{customer.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20">
                                                    Subscribed
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 text-center">
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <MapPin size={14} className="text-gray-400 dark:text-gray-500" />
                                                    {location}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400 text-center font-medium">
                                                {customer.orders_count || 0}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white text-right">
                                                {formatCurrency(customer.total_spent)}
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
                        {customers ? (
                            <>Showing <span className="font-medium text-gray-700 dark:text-gray-300">1-{customers.length}</span> of <span className="font-medium text-gray-700 dark:text-gray-300">many</span> customers</>
                        ) : 'Loading...'}
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            className="p-2 border border-gray-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700/60 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-all disabled:opacity-50"
                            disabled
                        >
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

export default Customers;
