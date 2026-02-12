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

const AddDiscount = ({ onBack, coupon = null }) => {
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
        <div className="flex flex-col min-h-screen bg-[#f6f6f7]">
            {/* Top Navigation */}
            <div className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <h1 className="text-xl font-bold text-slate-900">{isEditing ? 'Edit Discount' : 'Create Discount'}</h1>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onBack}
                            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                            Discard
                        </button>
                        <button
                            onClick={handleSubmit(onSubmit)}
                            disabled={isPending}
                            className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors shadow-sm disabled:opacity-50"
                        >
                            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            {isEditing ? 'Update Discount' : 'Save Discount'}
                        </button>
                    </div>
                </div>
            </div>

            <main className="flex-1 p-8 overflow-y-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Discount Code Card */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                                <div className="flex items-center gap-2">
                                    <Ticket size={18} className="text-blue-500" />
                                    <h2 className="text-sm font-semibold">Discount Code</h2>
                                </div>
                                {!isEditing && (
                                    <button
                                        type="button"
                                        onClick={generateCode}
                                        className="text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider"
                                    >
                                        Generate Code
                                    </button>
                                )}
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Code</label>
                                    <input
                                        {...register('code', { required: 'Code is required' })}
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-lg font-bold tracking-widest uppercase outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all"
                                        placeholder="E.G. SUMMER2024"
                                    />
                                    <p className="text-[10px] text-slate-400">Customers will enter this code at checkout.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Type</label>
                                        <select
                                            {...register('discount_type')}
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                                        >
                                            <option value="percent">Percentage discount</option>
                                            <option value="fixed_cart">Fixed cart discount</option>
                                            <option value="fixed_product">Fixed product discount</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Value</label>
                                        <div className="relative">
                                            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                                {watch('discount_type') === 'percent' ? <Percent size={14} /> : <DollarSign size={14} />}
                                            </div>
                                            <input
                                                {...register('amount', { required: 'Value is required' })}
                                                type="number"
                                                step="0.01"
                                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all font-semibold"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Usage Limits Card */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                                <ShieldAlert size={18} className="text-blue-500" />
                                <h2 className="text-sm font-semibold">Usage Limits</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Total Limit</label>
                                    <input
                                        {...register('usage_limit')}
                                        type="number"
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500"
                                        placeholder="Unlimited"
                                    />
                                    <p className="text-[10px] text-slate-400">Times this discount can be used globaly.</p>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Limit per Customer</label>
                                    <input
                                        {...register('usage_limit_per_user')}
                                        type="number"
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500"
                                        placeholder="Unlimited"
                                    />
                                    <p className="text-[10px] text-slate-400">Times a single customer can use this.</p>
                                </div>
                            </div>
                        </div>

                        {/* Usage Restrictions */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                                <Settings size={18} className="text-blue-500" />
                                <h2 className="text-sm font-semibold">Usage Restrictions</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Minimum Spend</label>
                                    <input
                                        {...register('minimum_amount')}
                                        type="number"
                                        step="0.01"
                                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                                        placeholder="No minimum"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Maximum Spend</label>
                                    <input
                                        {...register('maximum_amount')}
                                        type="number"
                                        step="0.01"
                                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                                        placeholder="No maximum"
                                    />
                                </div>
                            </div>

                            <div className="space-y-4 pt-4">
                                <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                                    <input
                                        {...register('individual_use')}
                                        type="checkbox"
                                        id="individual_use"
                                        className="w-4 h-4 text-blue-600 rounded"
                                    />
                                    <label htmlFor="individual_use" className="text-sm text-slate-700 font-medium cursor-pointer">Individual use only (cannot be combined with other coupons)</label>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                                    <input
                                        {...register('exclude_sale_items')}
                                        type="checkbox"
                                        id="exclude_sale_items"
                                        className="w-4 h-4 text-blue-600 rounded"
                                    />
                                    <label htmlFor="exclude_sale_items" className="text-sm text-slate-700 font-medium cursor-pointer">Exclude sales items</label>
                                </div>
                                <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                                    <input
                                        {...register('free_shipping')}
                                        type="checkbox"
                                        id="free_shipping"
                                        className="w-4 h-4 text-blue-600 rounded"
                                    />
                                    <label htmlFor="free_shipping" className="text-sm text-slate-700 font-medium cursor-pointer">Allow free shipping (requires free shipping method enabled)</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        {/* Expiration Card */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                            <div className="flex items-center gap-2 text-slate-900 border-b border-slate-50 pb-4">
                                <Calendar size={18} className="text-blue-500" />
                                <h2 className="text-sm font-semibold">Active Dates</h2>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Expiration Date</label>
                                <input
                                    {...register('expiry_date')}
                                    type="date"
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all shadow-inner"
                                />
                                <p className="text-[10px] text-slate-400">Coupon will expire at midnight on this date.</p>
                            </div>
                        </div>

                        {/* Summary Card */}
                        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl shadow-slate-200 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 -tr-y-4 tr-x-4 opacity-10 group-hover:rotate-12 transition-transform">
                                <Ticket size={120} />
                            </div>
                            <h2 className="text-xs font-bold uppercase tracking-[2px] text-slate-400 mb-6">Discount Summary</h2>

                            <div className="space-y-6 relative z-10">
                                <div className="space-y-1">
                                    <p className="text-2xl font-black">{watch('code') || 'NEW_CODE'}</p>
                                    <p className="text-sm text-blue-400 font-medium">
                                        {watch('discount_type') === 'percent'
                                            ? `${watch('amount') || 0}% Off Entire Order`
                                            : `$${watch('amount') || 0} Off Entire Order`
                                        }
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-white/10 space-y-3">
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
                                        <Package size={12} />
                                        <span>Active for all products</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-slate-400">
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

export default AddDiscount;
