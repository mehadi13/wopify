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
    ExternalLink,
    Download
} from 'lucide-react';
import { usePaymentGateways, useUpdatePaymentGateway } from '../hooks/useSettings';
import { useInstallPlugin } from '../hooks/useInstallPlugin';

const StripeSettings = ({ onBack }) => {
    const { data: gateways, isLoading } = usePaymentGateways();
    const updateGateway = useUpdatePaymentGateway();
    const installPlugin = useInstallPlugin();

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
                <Loader2 className="animate-spin text-[#2A5378] dark:text-[#F17450]" size={32} />
            </div>
        );
    }

    if (!stripeGateway) {
        return (
            <div className="p-8 max-w-4xl mx-auto text-center">
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl inline-block max-w-md">
                    <AlertCircle size={48} className="text-amber-500 dark:text-amber-400 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Stripe Plugin Not Found</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm leading-relaxed">
                        The official WooCommerce Stripe Gateway plugin needs to be installed and activated to configure it here.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <button
                            onClick={() => {
                                installPlugin.mutate('woocommerce-gateway-stripe', {
                                    onSuccess: () => {
                                        window.location.reload();
                                    },
                                    onError: (err) => {
                                        alert(err.message || 'Failed to install plugin.');
                                    }
                                });
                            }}
                            disabled={installPlugin.isPending}
                            className="w-full sm:w-auto px-6 py-2.5 bg-[#2A5378] dark:bg-[#F17450] text-white rounded-xl text-sm font-semibold hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-70"
                        >
                            {installPlugin.isPending ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />}
                            {installPlugin.isPending ? 'Installing & Activating...' : 'Install & Activate Plugin'}
                        </button>
                        <button
                            onClick={onBack}
                            className="w-full sm:w-auto px-6 py-2.5 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-semibold hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors border border-gray-200 dark:border-slate-700"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const isTestMode = watch('testmode');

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
                            <div className="w-10 h-10 bg-[#2A5378]/10 dark:bg-[#F17450]/10 text-[#2A5378] dark:text-[#F17450] rounded-xl flex items-center justify-center text-xl shadow-sm dark:shadow-2xl border border-[#2A5378]/20 dark:border-[#F17450]/20">
                                💳
                            </div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Stripe Checkout</h1>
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
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm disabled:opacity-70"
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
                    <div className={`p-6 rounded-2xl border transition-all duration-300 ${watch('enabled')
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-500/30 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700/80'
                        }`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl transition-colors ${watch('enabled')
                                    ? 'bg-emerald-500 text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-gray-500'
                                    }`}>
                                    <CreditCard size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Enable Stripe</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Accept credit cards and digital wallets securely.</p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-[#2A5378] dark:ring-[#F17450] focus:ring-2 bg-gray-200 dark:bg-slate-700">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="stripe-toggle"
                                />
                                <label
                                    htmlFor="stripe-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white dark:bg-slate-900 transition-transform cursor-pointer shadow-md ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* API Keys Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Key size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <h2 className="font-semibold text-gray-900 dark:text-white text-sm">API Credentials</h2>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg">
                                <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Test Mode</span>
                                <div className="relative inline-flex h-4 w-8 items-center rounded-full bg-gray-200 dark:bg-slate-700">
                                    <input
                                        {...register('testmode')}
                                        type="checkbox"
                                        className="sr-only peer"
                                        id="testmode-toggle"
                                    />
                                    <label
                                        htmlFor="testmode-toggle"
                                        className={`inline-block h-3 w-3 transform rounded-full bg-white dark:bg-slate-900 transition-transform cursor-pointer shadow-sm ${watch('testmode') ? 'translate-x-4' : 'translate-x-1'
                                            }`}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {isTestMode ? (
                                <>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Test Publishable Key</label>
                                        <input
                                            {...register('test_publishable_key')}
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                            placeholder="pk_test_..."
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Test Secret Key</label>
                                        <input
                                            {...register('test_secret_key')}
                                            type="password"
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                            placeholder="sk_test_..."
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Live Publishable Key</label>
                                        <input
                                            {...register('publishable_key')}
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                            placeholder="pk_live_..."
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Live Secret Key</label>
                                        <input
                                            {...register('secret_key')}
                                            type="password"
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                            placeholder="sk_live_..."
                                        />
                                    </div>
                                </>
                            )}

                            <a
                                href="https://dashboard.stripe.com/apikeys"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs text-[#2A5378] dark:text-[#F17450] hover:text-[#1e3e5a] dark:hover:text-[#ff8b5e] font-medium transition-colors"
                            >
                                Get your API keys from Stripe Dashboard
                                <ExternalLink size={12} />
                            </a>
                        </div>
                    </div>

                    {/* Appearance Card */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                            <Globe size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                            <h2 className="font-semibold text-gray-900 dark:text-white text-sm">Checkout Appearance</h2>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Method Title</label>
                            <input
                                {...register('title', { required: 'Title is required' })}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                            />
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Shown to customers in the payment list.</p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Description</label>
                            <textarea
                                {...register('description')}
                                rows={2}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
                            />
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default StripeSettings;