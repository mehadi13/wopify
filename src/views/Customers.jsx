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
    SlidersHorizontal,
    RotateCcw,
    X,
    Download
} from 'lucide-react';
import { useCustomers } from '../hooks/useCustomers';
import { useOrders } from '../hooks/useOrders';

const Customers = ({ onCustomerClick, onAddCustomer }) => {
    const [searchQuery, setSearchQuery] = useState('');

    // Filter States
    const [showFilters, setShowFilters] = useState(false);
    const [selectedRole, setSelectedRole] = useState('');
    const [orderFilter, setOrderFilter] = useState('');

    const { data: customers, isLoading, isError, error } = useCustomers({
        search: searchQuery || undefined,
        role: selectedRole || undefined
    });

    const { data: storeOrders } = useOrders({ per_page: 100 });

    const activeFilterCount = [selectedRole, orderFilter].filter(Boolean).length;

    const handleResetFilters = () => {
        setSelectedRole('');
        setOrderFilter('');
    };

    const filteredCustomers = customers?.filter(customer => {
        if (orderFilter === 'has_orders') {
            const apiOrdersCount = Number(customer.orders_count || 0);
            const matchingOrdersCount = Array.isArray(storeOrders) ? storeOrders.filter(o =>
                (o.customer_id && Number(o.customer_id) === Number(customer.id)) ||
                (o.billing?.email && customer.email && o.billing.email.toLowerCase() === customer.email.toLowerCase())
            ).length : 0;
            return (apiOrdersCount > 0 || matchingOrdersCount > 0);
        }
        if (orderFilter === 'no_orders') {
            const apiOrdersCount = Number(customer.orders_count || 0);
            const matchingOrdersCount = Array.isArray(storeOrders) ? storeOrders.filter(o =>
                (o.customer_id && Number(o.customer_id) === Number(customer.id)) ||
                (o.billing?.email && customer.email && o.billing.email.toLowerCase() === customer.email.toLowerCase())
            ).length : 0;
            return (apiOrdersCount === 0 && matchingOrdersCount === 0);
        }
        return true;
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
                {/* Filters/Search Toolbar */}
                <div className="p-4 bg-gray-50/50 dark:bg-slate-800/40 border-b border-gray-100 dark:border-slate-800 space-y-3">
                    <div className="flex flex-wrap gap-3 items-center">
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

                        {/* Standard Filter Icon Button */}
                        <button
                            type="button"
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm border ${
                                showFilters || activeFilterCount > 0
                                    ? 'bg-[#2A5378]/10 dark:bg-[#F17450]/15 text-[#2A5378] dark:text-[#F17450] border-[#2A5378]/30 dark:border-[#F17450]/30 font-semibold'
                                    : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/60'
                            }`}
                        >
                            <SlidersHorizontal size={16} />
                            Filter
                            {activeFilterCount > 0 && (
                                <span className="w-5 h-5 rounded-full bg-[#2A5378] dark:bg-[#F17450] text-white text-xs flex items-center justify-center font-bold">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Filter Options Panel */}
                    {showFilters && (
                        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150 space-y-4">
                            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
                                <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Customer Filters</h3>
                                {activeFilterCount > 0 && (
                                    <button
                                        type="button"
                                        onClick={handleResetFilters}
                                        className="flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400 hover:underline"
                                    >
                                        <RotateCcw size={12} /> Clear all filters
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                {/* Customer Role */}
                                <div>
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Customer Role</label>
                                    <select
                                        value={selectedRole}
                                        onChange={(e) => setSelectedRole(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer capitalize"
                                    >
                                        <option value="">All Roles</option>
                                        <option value="customer">Customer</option>
                                        <option value="administrator">Administrator</option>
                                        <option value="subscriber">Subscriber</option>
                                    </select>
                                </div>

                                {/* Order Activity */}
                                <div>
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Order Activity</label>
                                    <select
                                        value={orderFilter}
                                        onChange={(e) => setOrderFilter(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer"
                                    >
                                        <option value="">All Customers</option>
                                        <option value="has_orders">Has Placed Orders</option>
                                        <option value="no_orders">No Orders Placed</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Active Filters Badges */}
                    {activeFilterCount > 0 && !showFilters && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="text-xs text-gray-500 font-medium">Active Filters:</span>
                            {selectedRole && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 rounded-full text-xs font-medium border border-blue-200 dark:border-slate-700 capitalize">
                                    Role: {selectedRole}
                                    <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedRole('')} />
                                </span>
                            )}
                            {orderFilter && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 rounded-full text-xs font-medium border border-blue-200 dark:border-slate-700">
                                    Orders: {orderFilter === 'has_orders' ? 'Has Orders' : 'No Orders'}
                                    <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setOrderFilter('')} />
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={handleResetFilters}
                                className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium ml-1"
                            >
                                Clear all
                            </button>
                        </div>
                    )}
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
                    ) : filteredCustomers?.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500 text-center">
                            <Users className="w-12 h-12 text-gray-200 dark:text-slate-700 mb-4" />
                            <h3 className="text-gray-900 dark:text-white font-semibold mb-1">No customers found</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">Try adjusting your filters or add a new customer.</p>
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
                                {filteredCustomers?.map(customer => {
                                    const fullName = `${customer.first_name || ''} ${customer.last_name || ''}`.trim() || customer.username || customer.name || 'Customer';
                                    const initials = ((customer.first_name?.[0] || '') + (customer.last_name?.[0] || customer.username?.[0] || 'C')).toUpperCase();
                                    const location = customer.billing?.city ? `${customer.billing.city}, ${customer.billing.country || ''}` : 'Unknown';

                                    // Extract WooCommerce REST customer stats
                                    const apiOrdersCount = Number(customer.orders_count || 0);
                                    const apiTotalSpent = parseFloat(customer.total_spent || 0);

                                    // Match store orders by customer ID or email address
                                    const matchingOrders = Array.isArray(storeOrders) ? storeOrders.filter(o =>
                                        (o.customer_id && Number(o.customer_id) === Number(customer.id)) ||
                                        (o.billing?.email && customer.email && o.billing.email.toLowerCase() === customer.email.toLowerCase())
                                    ) : [];

                                    const computedOrdersCount = matchingOrders.length;
                                    const computedTotalSpent = matchingOrders.reduce((acc, o) => {
                                        if (o.status !== 'cancelled' && o.status !== 'refunded') {
                                            return acc + parseFloat(o.total || 0);
                                        }
                                        return acc;
                                    }, 0);

                                    const ordersCount = Math.max(apiOrdersCount, computedOrdersCount);
                                    const totalSpent = Math.max(apiTotalSpent, computedTotalSpent);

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
                                                {ordersCount}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white text-right">
                                                {formatCurrency(totalSpent)}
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
