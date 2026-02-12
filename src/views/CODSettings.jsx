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
                <Loader2 className="animate-spin text-blue-600" size={32} />
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#f6f6f7]">
            {/* Top Navigation */}
            <div className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-10">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-xl">
                                💵
                            </div>
                            <h1 className="text-xl font-bold text-slate-900">Cash on Delivery</h1>
                        </div>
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
                            disabled={updateGateway.isPending}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors shadow-sm disabled:opacity-50"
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
                    <div className={`p-6 rounded-2xl border transition-all ${watch('enabled') ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-200'}`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl bg-white shadow-sm ${watch('enabled') ? 'text-emerald-600' : 'text-slate-400'}`}>
                                    <Banknote size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Enable Cash on Delivery</h3>
                                    <p className="text-sm text-slate-500">Allow customers to pay with cash upon delivery.</p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-blue-500 focus:ring-2 bg-slate-200">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="cod-toggle"
                                />
                                <label
                                    htmlFor="cod-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform cursor-pointer shadow-sm ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'}`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Card */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Method Title</label>
                            <input
                                {...register('title', { required: 'Title is required' })}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all text-sm"
                                placeholder="Cash on Delivery"
                            />
                            <p className="text-[10px] text-slate-400">This is what customers see during checkout.</p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Customer Description</label>
                            <textarea
                                {...register('description')}
                                rows={3}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all text-sm resize-none"
                                placeholder="Pay with cash upon delivery."
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Instructions</label>
                            <textarea
                                {...register('instructions')}
                                rows={4}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all text-sm resize-none"
                                placeholder="Add instructions, e.g. 'Please have exact change ready.'"
                            />
                            <p className="text-[10px] text-slate-400">Shown on the thank you page and in order emails.</p>
                        </div>
                    </div>

                    {/* Help Card */}
                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-3">
                        <AlertCircle className="text-blue-500 mt-0.5" size={18} />
                        <div>
                            <p className="text-sm font-semibold text-blue-900">How it works</p>
                            <p className="text-xs text-blue-800 mt-1 leading-relaxed">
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
