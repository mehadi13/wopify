import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    ChevronLeft,
    Save,
    Loader2,
    Banknote,
    AlertCircle,
    CheckCircle2
} from 'lucide-react';
import { usePaymentGateways, useUpdatePaymentGateway } from '../hooks/useSettings';

const CODSettings = ({ onBack }) => {
    const { data: gateways, isLoading } = usePaymentGateways();
    const updateGateway = useUpdatePaymentGateway();

    const codGateway = gateways?.find(g => g.id === 'cod');

    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

    useEffect(() => {
        if (codGateway) {
            reset({
                enabled: codGateway.enabled,
                title: codGateway.title,
                description: codGateway.description,
                instructions: codGateway.settings?.instructions?.value || ''
            });
        }
    }, [codGateway, reset]);

    const onSubmit = (data) => {
        updateGateway.mutate({
            id: 'cod',
            enabled: data.enabled,
            title: data.title,
            description: data.description,
            settings: {
                instructions: data.instructions
            }
        }, {
            onSuccess: () => {
                alert('Cash on Delivery settings updated!');
                onBack();
            }
        });
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="animate-spin text-[#2A5378] dark:text-[#F17450]" size={32} />
            </div>
        );
    }

    if (!codGateway) {
        return (
            <div className="p-8 max-w-4xl mx-auto text-center">
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl inline-block">
                    <AlertCircle size={48} className="text-amber-500 dark:text-amber-400 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">COD Gateway Not Found</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-sm">The Cash on Delivery payment method is not available. Please check your WooCommerce settings.</p>
                    <button
                        onClick={onBack}
                        className="mt-6 px-6 py-2 bg-[#2A5378] dark:bg-[#F17450] text-white rounded-xl text-sm font-semibold hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950">
            {/* Top Navigation */}
            <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-8 py-4 sticky top-0 z-10">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl flex items-center justify-center text-xl shadow-sm dark:shadow-2xl border border-emerald-100/50 dark:border-emerald-500/20">
                                💵
                            </div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Cash on Delivery</h1>
                        </div>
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
                            disabled={updateGateway.isPending}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm disabled:opacity-50"
                        >
                            {updateGateway.isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            Save Settings
                        </button>
                    </div>
                </div>
            </div>

            <main className="flex-1 p-8 overflow-y-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl mx-auto space-y-6">
                    {/* Status Card */}
                    <div className={`p-6 rounded-2xl border transition-all ${watch('enabled')
                            ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-100 dark:border-emerald-500/20'
                            : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700/80'
                        }`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl bg-white dark:bg-slate-900 shadow-sm dark:shadow-2xl ${watch('enabled')
                                        ? 'text-emerald-600 dark:text-emerald-400'
                                        : 'text-gray-400 dark:text-gray-500'
                                    }`}>
                                    <Banknote size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Enable Cash on Delivery</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Allow customers to pay with cash upon delivery.</p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-[#2A5378] dark:ring-[#F17450] focus:ring-2 bg-gray-200 dark:bg-slate-700">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="cod-toggle"
                                />
                                <label
                                    htmlFor="cod-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white dark:bg-slate-900 transition-transform cursor-pointer shadow-md ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Card */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Method Title</label>
                            <input
                                {...register('title', { required: 'Title is required' })}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                placeholder="Cash on Delivery"
                            />
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">This is what customers see during checkout.</p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Customer Description</label>
                            <textarea
                                {...register('description')}
                                rows={3}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
                                placeholder="Pay with cash upon delivery."
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Instructions</label>
                            <textarea
                                {...register('instructions')}
                                rows={4}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
                                placeholder="Add instructions, e.g. 'Please have exact change ready.'"
                            />
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Shown on the thank you page and in order emails.</p>
                        </div>
                    </div>

                    {/* Help Card */}
                    <div className="bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 p-4 rounded-xl flex items-start gap-3">
                        <AlertCircle size={18} className="text-blue-500 dark:text-blue-400 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-semibold text-blue-900 dark:text-blue-500">How it works</p>
                            <p className="text-xs text-blue-800 dark:text-blue-400/90 mt-1 leading-relaxed">
                                When enabled, Cash on Delivery will appear as a payment option for your customers. Orders placed using this method will be set to 'Processing' status until you manually mark them as 'Completed' after receiving the payment.
                            </p>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default CODSettings;