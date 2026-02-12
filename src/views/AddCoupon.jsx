import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    ChevronLeft,
    Save,
    Loader2,
    Ticket,
    Calendar,
    Settings,
    ShieldAlert,
    Users,
    Percent,
    DollarSign,
    Package
} from 'lucide-react';
import { useCreateCoupon, useUpdateCoupon } from '../hooks/useCoupons';

const AddCoupon = ({ onBack, coupon = null }) => {
    const isEditing = !!coupon;
    const createCoupon = useCreateCoupon();
    const updateCoupon = useUpdateCoupon();

    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

    useEffect(() => {
        if (coupon) {
            reset({
                code: coupon.code,
                amount: coupon.amount,
                discount_type: coupon.discount_type,
                description: coupon.description,
                expiry_date: coupon.date_expires ? coupon.date_expires.split('T')[0] : '',
                usage_limit: coupon.usage_limit || '',
                usage_limit_per_user: coupon.usage_limit_per_user || '',
                free_shipping: coupon.free_shipping,
                individual_use: coupon.individual_use,
                exclude_sale_items: coupon.exclude_sale_items,
                minimum_amount: coupon.minimum_amount || '',
                maximum_amount: coupon.maximum_amount || ''
            });
        }
    }, [coupon, reset]);

    const isPending = createCoupon.isPending || updateCoupon.isPending;

    const onSubmit = (data) => {
        const payload = {
            ...data,
            code: data.code.toUpperCase()
        };

        if (isEditing) {
            updateCoupon.mutate({ id: coupon.id, ...payload }, {
                onSuccess: () => onBack()
            });
        } else {
            createCoupon.mutate(payload, {
                onSuccess: () => onBack()
            });
        }
    };

    const generateCode = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let result = '';
        for (let i = 0; i < 8; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        reset({ ...watch(), code: result });
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950">
            {/* Top Navigation */}
            <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-8 py-4 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                            {isEditing ? 'Edit Coupon' : 'Create Coupon'}
                        </h1>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onBack}
                            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors"
                        >
                            Discard
                        </button>
                        <button
                            onClick={handleSubmit(onSubmit)}
                            disabled={isPending}
                            className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm disabled:opacity-50"
                        >
                            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            {isEditing ? 'Update Coupon' : 'Save Coupon'}
                        </button>
                    </div>
                </div>
            </div>

            <main className="flex-1 p-8 overflow-y-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Coupon Code Card */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4">
                                <div className="flex items-center gap-2">
                                    <Ticket size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                    <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Coupon Code</h2>
                                </div>
                                {!isEditing && (
                                    <button
                                        type="button"
                                        onClick={generateCode}
                                        className="text-xs font-bold text-[#2A5378] dark:text-[#F17450] hover:text-[#1e3e5a] dark:hover:text-[#ff8b5e] uppercase tracking-wider transition-colors"
                                    >
                                        Generate Code
                                    </button>
                                )}
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Code</label>
                                    <input
                                        {...register('code', { required: 'Code is required' })}
                                        className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-lg font-bold tracking-widest uppercase text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all"
                                        placeholder="E.G. SUMMER2024"
                                    />
                                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Customers will enter this code at checkout.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Type</label>
                                        <select
                                            {...register('discount_type')}
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="percent">Percentage discount</option>
                                            <option value="fixed_cart">Fixed cart discount</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Value</label>
                                        <div className="relative">
                                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                                                {watch('discount_type') === 'percent' ? <Percent size={14} /> : <DollarSign size={14} />}
                                            </div>
                                            <input
                                                {...register('amount', { required: 'Value is required' })}
                                                type="number"
                                                step="0.01"
                                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all font-semibold"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Usage Limits Card */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                                <ShieldAlert size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Usage Limits</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Total Limit</label>
                                    <input
                                        {...register('usage_limit')}
                                        type="number"
                                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-all focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450]"
                                        placeholder="Unlimited"
                                    />
                                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Times this coupon can be used globally.</p>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Limit per Customer</label>
                                    <input
                                        {...register('usage_limit_per_user')}
                                        type="number"
                                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-all focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450]"
                                        placeholder="Unlimited"
                                    />
                                    <p className="text-[10px] text-gray-400 dark:text-gray-500">Times a single customer can use this.</p>
                                </div>
                            </div>
                        </div>

                        {/* Usage Restrictions */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                                <Settings size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Usage Restrictions</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Minimum Spend</label>
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                                            <DollarSign size={14} />
                                        </div>
                                        <input
                                            {...register('minimum_amount')}
                                            type="number"
                                            step="0.01"
                                            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450]"
                                            placeholder="No minimum"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Maximum Spend</label>
                                    <div className="relative">
                                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500">
                                            <DollarSign size={14} />
                                        </div>
                                        <input
                                            {...register('maximum_amount')}
                                            type="number"
                                            step="0.01"
                                            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450]"
                                            placeholder="No maximum"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4">
                                <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <input
                                        {...register('individual_use')}
                                        type="checkbox"
                                        id="individual_use"
                                        className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                    />
                                    <label htmlFor="individual_use" className="text-sm text-gray-700 dark:text-gray-300 font-medium cursor-pointer">
                                        Individual use only (cannot be combined with other coupons)
                                    </label>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <input
                                        {...register('exclude_sale_items')}
                                        type="checkbox"
                                        id="exclude_sale_items"
                                        className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                    />
                                    <label htmlFor="exclude_sale_items" className="text-sm text-gray-700 dark:text-gray-300 font-medium cursor-pointer">
                                        Exclude sales items
                                    </label>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <input
                                        {...register('free_shipping')}
                                        type="checkbox"
                                        id="free_shipping"
                                        className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                    />
                                    <label htmlFor="free_shipping" className="text-sm text-gray-700 dark:text-gray-300 font-medium cursor-pointer">
                                        Allow free shipping (requires free shipping method enabled)
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        {/* Expiration Card */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <div className="flex items-center gap-2 text-gray-900 dark:text-white border-b border-gray-100 dark:border-slate-800 pb-4">
                                <Calendar size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <h2 className="text-sm font-semibold">Active Dates</h2>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Expiration Date</label>
                                <input
                                    {...register('expiry_date')}
                                    type="date"
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all shadow-inner"
                                />
                                <p className="text-[10px] text-gray-400 dark:text-gray-500">Coupon will expire at midnight on this date.</p>
                            </div>
                        </div>

                        {/* Summary Card */}
                        <div className="bg-[#2A5378] dark:bg-slate-900 text-white p-6 rounded-2xl shadow-xl shadow-gray-200/50 dark:shadow-2xl dark:shadow-slate-950/50 relative overflow-hidden group border border-gray-200/20 dark:border-slate-700/50">
                            <div className="absolute top-0 right-0 -tr-y-4 tr-x-4 opacity-10 group-hover:rotate-12 transition-transform">
                                <Ticket size={120} />
                            </div>
                            <h2 className="text-xs font-bold uppercase tracking-[2px] text-gray-300 dark:text-slate-400 mb-6">Coupon Summary</h2>

                            <div className="space-y-6 relative z-10">
                                <div className="space-y-1">
                                    <p className="text-2xl font-black text-white">
                                        {watch('code') || 'NEW_CODE'}
                                    </p>
                                    <p className="text-sm text-blue-300 dark:text-[#F17450] font-medium">
                                        {watch('discount_type') === 'percent'
                                            ? `${watch('amount') || 0}% Off Entire Order`
                                            : `$${watch('amount') || 0} Off Entire Order`
                                        }
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-white/20 dark:border-slate-700 space-y-3">
                                    <div className="flex items-center gap-2 text-xs text-gray-300 dark:text-slate-400">
                                        <Package size={12} />
                                        <span>Active for all products</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-300 dark:text-slate-400">
                                        <Users size={12} />
                                        <span>{watch('usage_limit') ? `Limited to ${watch('usage_limit')} uses` : 'Unlimited usage'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default AddCoupon;
