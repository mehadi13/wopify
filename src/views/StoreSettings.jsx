import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    Store,
    Mail,
    Phone,
    MapPin,
    Save,
    Loader2
} from 'lucide-react';
import { useSettings, useUpdateSettings } from '../hooks/useSettings';

const StoreSettings = () => {
    const { data: settings, isLoading } = useSettings('general');
    const updateSettings = useUpdateSettings('general');

    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    // Map WC settings to form fields when data loads
    useEffect(() => {
        if (settings) {
            const getVal = (id) => settings.find(s => s.id === id)?.value;
            reset({
                address: getVal('woocommerce_store_address') || '',
                city: getVal('woocommerce_store_city') || '',
                country: getVal('woocommerce_default_country') || 'US:NY',
                postcode: getVal('woocommerce_store_postcode') || '',
                currency: getVal('woocommerce_currency') || 'USD'
            });
        }
    }, [settings, reset]);

    const onSubmit = (data) => {
        const payload = [
            { id: 'woocommerce_store_address', value: data.address },
            { id: 'woocommerce_store_city', value: data.city },
            { id: 'woocommerce_store_postcode', value: data.postcode },
            { id: 'woocommerce_default_country', value: data.country },
            { id: 'woocommerce_currency', value: data.currency }
        ];

        updateSettings.mutate(payload, {
            onSuccess: () => alert('Store settings updated successfully!')
        });
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="animate-spin text-blue-600" size={32} />
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Store Settings</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage your store's public identity and contact Information.</p>
                </div>
                <button
                    onClick={handleSubmit(onSubmit)}
                    disabled={updateSettings.isPending}
                    className="flex items-center gap-2 px-6 py-2.5 bg-[#2A5378] dark:bg-[#F17450] text-white rounded-xl text-sm font-semibold hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-all shadow-lg shadow-gray-200/50 dark:shadow-none disabled:opacity-70"
                >
                    {updateSettings.isPending ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                    Save Changes
                </button>
            </div>

            <div className="space-y-6">
                {/* Visual Placeholder for Store Name - usually handled via WP Core settings */}
                <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 p-4 rounded-xl flex items-start gap-3">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm dark:shadow-2xl">
                        <Store size={18} className="text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-amber-900 dark:text-amber-500 uppercase tracking-wider">Note</p>
                        <p className="text-sm text-amber-800 dark:text-amber-600/90">These settings sync directly with WooCommerce. Changes will be visible on your checkout page and customer emails automatically.</p>
                    </div>
                </div>

                {/* Regional Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 flex items-center gap-2">
                        <Store size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                        <h2 className="font-semibold text-gray-900 dark:text-white text-sm">Regional Details</h2>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Currency</label>
                            <select
                                {...register('currency')}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white cursor-pointer"
                            >
                                <option value="USD">USD - US Dollar</option>
                                <option value="EUR">EUR - Euro</option>
                                <option value="GBP">GBP - British Pound</option>
                                <option value="BDT">BDT - Bangladeshi Taka</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Business Address Card */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 flex items-center gap-2">
                        <MapPin size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                        <h2 className="font-semibold text-gray-900 dark:text-white text-sm">Business Address</h2>
                    </div>
                    <div className="p-6 space-y-6">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Street Address</label>
                            <input
                                {...register('address')}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                placeholder="e.g. 123 Main St"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">City</label>
                                <input
                                    {...register('city')}
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                    placeholder="e.g. Dhaka"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Postcode</label>
                                <input
                                    {...register('postcode')}
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                    placeholder="e.g. 1212"
                                />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Country/State</label>
                                <input
                                    {...register('country')}
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                    placeholder="e.g. BD:DH (Country:State)"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoreSettings;
