import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    ChevronLeft,
    Save,
    Loader2,
    CreditCard,
    AlertCircle,
    Key,
    Globe,
    ExternalLink
} from 'lucide-react';
import { usePaymentGateways, useUpdatePaymentGateway } from '../hooks/useSettings';

const StripeSettings = ({ onBack }) => {
    const { data: gateways, isLoading } = usePaymentGateways();
    const updateGateway = useUpdatePaymentGateway();

    // Official WooCommerce Stripe Gateway ID is usually 'stripe'
    const stripeGateway = gateways?.find(g => g.id === 'stripe');

    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

    useEffect(() => {
        if (stripeGateway) {
            reset({
                enabled: stripeGateway.enabled,
                title: stripeGateway.title,
                description: stripeGateway.description,
                testmode: stripeGateway.settings?.testmode?.value === 'yes',
                publishable_key: stripeGateway.settings?.publishable_key?.value || '',
                secret_key: stripeGateway.settings?.secret_key?.value || '',
                test_publishable_key: stripeGateway.settings?.test_publishable_key?.value || '',
                test_secret_key: stripeGateway.settings?.test_secret_key?.value || '',
            });
        }
    }, [stripeGateway, reset]);

    const onSubmit = (data) => {
        updateGateway.mutate({
            id: 'stripe',
            enabled: data.enabled,
            title: data.title,
            description: data.description,
            settings: {
                testmode: data.testmode ? 'yes' : 'no',
                publishable_key: data.publishable_key,
                secret_key: data.secret_key,
                test_publishable_key: data.test_publishable_key,
                test_secret_key: data.test_secret_key,
            }
        }, {
            onSuccess: () => {
                alert('Stripe settings updated successfully!');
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

    if (!stripeGateway) {
        return (
            <div className="p-8 max-w-4xl mx-auto text-center">
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm inline-block">
                    <AlertCircle size={48} className="text-amber-500 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-slate-900">Stripe Plugin Not Found</h2>
                    <p className="text-slate-500 mt-2 max-w-sm">The official WooCommerce Stripe Gateway plugin needs to be installed and activated to configure it here.</p>
                    <button onClick={onBack} className="mt-6 px-6 py-2 bg-slate-900 text-white rounded-xl text-sm font-semibold">Go Back</button>
                </div>
            </div>
        );
    }

    const isTestMode = watch('testmode');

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
                            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-xl shadow-sm border border-indigo-100/50">
                                💳
                            </div>
                            <h1 className="text-xl font-bold text-slate-900">Stripe Checkout</h1>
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
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors shadow-sm disabled:opacity-70"
                        >
                            {updateGateway.isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            Save Settings
                        </button>
                    </div>
                </div>
            </div>

            <main className="flex-1 p-8 overflow-y-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-4xl mx-auto space-y-6 pb-12">
                    {/* Status Card */}
                    <div className={`p-6 rounded-2xl border transition-all ${watch('enabled') ? 'bg-indigo-50/50 border-indigo-100' : 'bg-white border-slate-200'}`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl bg-white shadow-sm ${watch('enabled') ? 'text-indigo-600' : 'text-slate-400'}`}>
                                    <CreditCard size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Enable Stripe</h3>
                                    <p className="text-sm text-slate-500">Accept credit cards and digital wallets securely.</p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-blue-500 focus:ring-2 bg-slate-200">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="stripe-toggle"
                                />
                                <label
                                    htmlFor="stripe-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform cursor-pointer shadow-sm ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'}`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* API Keys Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Key size={18} className="text-indigo-500" />
                                <h2 className="font-semibold text-slate-900 text-sm">API Credentials</h2>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-lg">
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Test Mode</span>
                                <div className="relative inline-flex h-4 w-8 items-center rounded-full bg-slate-200">
                                    <input
                                        {...register('testmode')}
                                        type="checkbox"
                                        className="sr-only peer"
                                        id="testmode-toggle"
                                    />
                                    <label
                                        htmlFor="testmode-toggle"
                                        className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform cursor-pointer shadow-sm ${watch('testmode') ? 'translate-x-4' : 'translate-x-1'}`}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {isTestMode ? (
                                <>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Test Publishable Key</label>
                                        <input
                                            {...register('test_publishable_key')}
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 transition-all text-sm font-mono"
                                            placeholder="pk_test_..."
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Test Secret Key</label>
                                        <input
                                            {...register('test_secret_key')}
                                            type="password"
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-50/50 focus:border-indigo-500 transition-all text-sm font-mono"
                                            placeholder="sk_test_..."
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Live Publishable Key</label>
                                        <input
                                            {...register('publishable_key')}
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm font-mono"
                                            placeholder="pk_live_..."
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Live Secret Key</label>
                                        <input
                                            {...register('secret_key')}
                                            type="password"
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm font-mono"
                                            placeholder="sk_live_..."
                                        />
                                    </div>
                                </>
                            )}

                            <a
                                href="https://dashboard.stripe.com/apikeys"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                            >
                                Get your API keys from Stripe Dashboard
                                <ExternalLink size={12} />
                            </a>
                        </div>
                    </div>

                    {/* Appearance Card */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                            <Globe size={18} className="text-indigo-500" />
                            <h2 className="font-semibold text-slate-900 text-sm">Checkout Appearance</h2>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Method Title</label>
                            <input
                                {...register('title', { required: 'Title is required' })}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm"
                            />
                            <p className="text-[10px] text-slate-400">Shown to customers in the payment list.</p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Description</label>
                            <textarea
                                {...register('description')}
                                rows={2}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm resize-none"
                            />
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default StripeSettings;
