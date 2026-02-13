import React, { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    Ticket,
    Copy,
    Trash2,
    ExternalLink,
    Loader2,
    ChevronLeft,
    ChevronRight,
    Tag as TagIcon
} from 'lucide-react';
import { useCoupons, useDeleteCoupon } from '../hooks/useCoupons';

const Coupons = ({ onAddCoupon, onEditCoupon }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const { data: coupons, isLoading, error } = useCoupons({ search: searchQuery });
    const deleteCoupon = useDeleteCoupon();

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this coupon?')) {
            deleteCoupon.mutate(id);
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
                <Loader2 className="animate-spin text-blue-600" size={40} />
                <p className="text-slate-500 font-medium">Loading coupons...</p>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Coupons</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage coupon codes and automatic coupons.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors shadow-sm">
                        Export
                    </button>
                    <button
                        onClick={onAddCoupon}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm"
                    >
                        <Plus size={16} />
                        Create coupon
                    </button>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden">
                {/* Filters/Search Bar */}
                <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex flex-col md:flex-row gap-4 bg-gray-50/50 dark:bg-slate-800/40">
                    <div className="relative flex-1">

                        <input
                            type="text"
                            placeholder="Search coupons..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none transition-all"
                        />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 dark:bg-slate-800/60 border-b border-gray-100 dark:border-slate-800">
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Coupon Code</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Type</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Value</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Usage</th>
                                <th className="px-6 py-4 text-xs font-bold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                            {coupons?.length > 0 ? (
                                coupons.map((coupon) => (
                                    <tr
                                        key={coupon.id}
                                        className="hover:bg-gray-50/80 dark:hover:bg-slate-800/60 transition-colors cursor-pointer group"
                                        onClick={() => onEditCoupon(coupon)}
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-[#2A5378]/10 dark:bg-[#F17450]/10 rounded-lg flex items-center justify-center text-[#2A5378] dark:text-[#F17450]">
                                                    <Ticket size={16} />
                                                </div>
                                                <span className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-[#2A5378] dark:group-hover:text-[#F17450] transition-colors uppercase tracking-tight">
                                                    {coupon.code}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold rounded-md border border-emerald-100 dark:border-emerald-500/20 uppercase tracking-wider">
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                                                {coupon.discount_type.replace(/_/g, ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-semibold text-gray-900 dark:text-white">
                                                {coupon.discount_type.includes('percent') ? `${coupon.amount}%` : `$${coupon.amount}`}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-sm text-gray-900 dark:text-white font-medium">{coupon.usage_count} used</span>
                                                {coupon.usage_limit && (
                                                    <div className="w-24 h-1 bg-gray-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-[#2A5378] dark:bg-[#F17450] rounded-full"
                                                            style={{ width: `${Math.min((coupon.usage_count / coupon.usage_limit) * 100, 100)}%` }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg text-gray-500 dark:text-gray-400 transition-colors"
                                                    title="Copy Code"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        navigator.clipboard.writeText(coupon.code);
                                                    }}
                                                >
                                                    <Copy size={16} />
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleDelete(coupon.id);
                                                    }}
                                                    className="p-2 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center">
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <div className="w-16 h-16 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-gray-300 dark:text-gray-600">
                                                <Ticket size={32} />
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-gray-900 dark:text-white font-semibold">No coupons found</p>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm">Create your first coupon to reward your customers.</p>
                                            </div>
                                            <button
                                                onClick={onAddCoupon}
                                                className="mt-4 px-4 py-2 bg-[#2A5378] dark:bg-[#F17450] text-white text-sm font-medium rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors"
                                            >
                                                Create coupon
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Placeholder */}
                <div className="p-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between bg-gray-50/50 dark:bg-slate-800/40">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Showing {coupons?.length || 0} coupons</p>
                    <div className="flex gap-2">
                        <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-lg text-gray-400 dark:text-gray-500 bg-white dark:bg-slate-800 cursor-not-allowed opacity-50">
                            <ChevronLeft size={18} />
                        </button>
                        <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-lg text-gray-400 dark:text-gray-500 bg-white dark:bg-slate-800 cursor-not-allowed opacity-50">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Coupons;
