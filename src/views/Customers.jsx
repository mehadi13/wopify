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
                <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                        <Download size={16} />
                        Export
                    </button>
                    <button
                        onClick={onAddCustomer}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm"
                    >
                        <UserPlus size={16} />
                        Add customer
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Filters/Search */}
                <div className="p-4 flex flex-wrap gap-3 items-center bg-slate-50/50 border-b border-slate-100">
                    <div className="relative flex-1 min-w-[300px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Filter customers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                        <Filter size={16} className="text-slate-400" />
                        More filters
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] flex flex-col">
                    {isLoading ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400">
                            <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-600" />
                            <p className="text-sm font-medium">Loading customers...</p>
                        </div>
                    ) : isError ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400 text-center">
                            <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                            <h3 className="text-slate-900 font-semibold mb-1">Failed to load customers</h3>
                            <p className="text-sm max-w-xs">{error.message}</p>
                        </div>
                    ) : customers?.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400 text-center">
                            <Users className="w-12 h-12 text-slate-200 mb-4" />
                            <h3 className="text-slate-900 font-semibold mb-1">No customers found</h3>
                            <p className="text-sm max-w-xs">Your store doesn't have any customers yet.</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100">
                                    <th className="w-12 px-6 py-4"><input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" /></th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Customer name</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Email subscription</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Location</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Orders</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Amount spent</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {customers?.map(customer => {
                                    const fullName = `${customer.first_name} ${customer.last_name}`.trim() || customer.username;
                                    const initials = ((customer.first_name?.[0] || '') + (customer.last_name?.[0] || customer.username?.[0] || 'U')).toUpperCase();
                                    const location = customer.billing?.city ? `${customer.billing.city}, ${customer.billing.country}` : 'Unknown';

                                    return (
                                        <tr
                                            key={customer.id}
                                            onClick={() => onCustomerClick?.(customer)}
                                            className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                                        >
                                            <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                                <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-xs">
                                                        {initials}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{fullName}</div>
                                                        <div className="text-xs text-slate-400">{customer.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                                                    Subscribed
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-500 text-center">
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <MapPin size={14} className="text-slate-400" />
                                                    {location}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-600 text-center font-medium">
                                                {customer.orders_count || 0}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-bold text-slate-900 text-right">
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
                <div className="p-4 flex items-center justify-between bg-slate-50/30 border-t border-slate-100">
                    <div className="text-sm text-slate-500">
                        {customers ? (
                            <>Showing <span className="font-medium text-slate-700">1-{customers.length}</span> of <span className="font-medium text-slate-700">many</span> customers</>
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

export default Customers;
