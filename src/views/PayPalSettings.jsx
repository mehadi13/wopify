import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    ChevronLeft,
    Save,
    Loader2,
    Wallet,
    AlertCircle,
    Key,
    ShieldCheck,
    Globe,
    ExternalLink,
    Info,
    Download
} from 'lucide-react';
import { usePaymentGateways, useUpdatePaymentGateway } from '../hooks/useSettings';
import { useInstallPlugin } from '../hooks/useInstallPlugin';

const PayPalSettings = ({ onBack }) => {
    const { data: gateways, isLoading } = usePaymentGateways();
    const updateGateway = useUpdatePaymentGateway();
    const installPlugin = useInstallPlugin();

    // WooCommerce PayPal Gateway IDs:
    // 'paypal' - Legacy PayPal Standard
    // 'ppcp-gateway' - Newer official PayPal Payments plugin
    const legacyGateway = gateways?.find(g => g.id === 'paypal');
    const newerGateway = gateways?.find(g => g.id === 'ppcp-gateway');

    // Determine which one to use (prioritize newer if both exist)
    const paypalGateway = newerGateway || legacyGateway;
    const isNewPlugin = paypalGateway?.id === 'ppcp-gateway';

    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

    useEffect(() => {
        if (paypalGateway) {
            if (isNewPlugin) {
                // Settings for newer "PayPal Payments" plugin
                reset({
                    enabled: paypalGateway.enabled,
                    title: paypalGateway.title,
                    description: paypalGateway.description,
                    environment: paypalGateway.settings?.environment?.value || 'sandbox',
                    client_id: paypalGateway.settings?.client_id?.value || '',
                    client_secret: paypalGateway.settings?.client_secret?.value || '',
                    sandbox_client_id: paypalGateway.settings?.sandbox_client_id?.value || '',
                    sandbox_client_secret: paypalGateway.settings?.sandbox_client_secret?.value || '',
                });
            } else {
                // Settings for legacy "PayPal Standard"
                reset({
                    enabled: paypalGateway.enabled,
                    title: paypalGateway.title,
                    description: paypalGateway.description,
                    email: paypalGateway.settings?.email?.value || '',
                    testmode: paypalGateway.settings?.testmode?.value === 'yes',
                    receiver_email: paypalGateway.settings?.receiver_email?.value || '',
                    identity_token: paypalGateway.settings?.identity_token?.value || '',
                    invoice_prefix: paypalGateway.settings?.invoice_prefix?.value || 'WC-',
                });
            }
        }
    }, [paypalGateway, reset, isNewPlugin]);

    const onSubmit = (data) => {
        const payload = {
            id: paypalGateway.id,
            enabled: data.enabled,
            title: data.title,
            description: data.description,
            settings: isNewPlugin ? {
                environment: data.environment,
                client_id: data.client_id,
                client_secret: data.client_secret,
                sandbox_client_id: data.sandbox_client_id,
                sandbox_client_secret: data.sandbox_client_secret,
            } : {
                email: data.email,
                testmode: data.testmode ? 'yes' : 'no',
                receiver_email: data.receiver_email,
                identity_token: data.identity_token,
                invoice_prefix: data.invoice_prefix,
            }
        };

        updateGateway.mutate(payload, {
            onSuccess: () => {
                alert('PayPal settings updated successfully!');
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

    if (!paypalGateway) {
        return (
            <div className="p-8 max-w-4xl mx-auto text-center">
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl inline-block max-w-md">
                    <AlertCircle size={48} className="text-amber-500 dark:text-amber-400 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">PayPal Gateway Not Found</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm leading-relaxed">
                        No supported PayPal gateway was detected. Install the official WooCommerce PayPal Payments plugin to configure it here.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <button
                            onClick={() => {
                                installPlugin.mutate('woocommerce-paypal-payments', {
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

    const isTestMode = isNewPlugin ? watch('environment') === 'sandbox' : watch('testmode');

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
                                🅿️
                            </div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                {isNewPlugin ? 'PayPal Payments' : 'PayPal Standard'}
                            </h1>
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
                    <div className={`p-6 rounded-2xl border transition-all ${watch('enabled')
                        ? 'bg-[#2A5378]/5 dark:bg-[#F17450]/10 border-[#2A5378]/20 dark:border-[#F17450]/20'
                        : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700/80'
                        }`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl bg-white dark:bg-slate-900 shadow-sm dark:shadow-2xl ${watch('enabled')
                                    ? 'text-[#2A5378] dark:text-[#F17450]'
                                    : 'text-gray-400 dark:text-gray-500'
                                    }`}>
                                    <Wallet size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Enable PayPal</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {isNewPlugin ? 'Accept payments via PayPal and credit cards with the new integration.' : 'Redirect customers to PayPal Standard for payment.'}
                                    </p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-[#2A5378] dark:ring-[#F17450] focus:ring-2 bg-gray-200 dark:bg-slate-700">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="paypal-toggle"
                                />
                                <label
                                    htmlFor="paypal-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white dark:bg-slate-900 transition-transform cursor-pointer shadow-md ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Account Settings Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-800/40 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <ShieldCheck size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <h2 className="font-semibold text-gray-900 dark:text-white text-sm">PayPal Account</h2>
                            </div>

                            {/* Environment Toggle */}
                            {isNewPlugin ? (
                                <div className="flex bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg p-0.5">
                                    <button
                                        type="button"
                                        onClick={() => reset({ ...watch(), environment: 'sandbox' })}
                                        className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${watch('environment') === 'sandbox'
                                            ? 'bg-[#2A5378] dark:bg-[#F17450] text-white shadow-sm'
                                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                            }`}
                                    >
                                        SANDBOX
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => reset({ ...watch(), environment: 'production' })}
                                        className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${watch('environment') === 'production'
                                            ? 'bg-[#2A5378] dark:bg-[#F17450] text-white shadow-sm'
                                            : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                            }`}
                                    >
                                        PRODUCTION
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg">
                                    <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sandbox Mode</span>
                                    <div className="relative inline-flex h-4 w-8 items-center rounded-full bg-gray-200 dark:bg-slate-700">
                                        <input
                                            {...register('testmode')}
                                            type="checkbox"
                                            className="sr-only peer"
                                            id="sandbox-toggle"
                                        />
                                        <label
                                            htmlFor="sandbox-toggle"
                                            className={`inline-block h-3 w-3 transform rounded-full bg-white dark:bg-slate-900 transition-transform cursor-pointer shadow-sm ${watch('testmode') ? 'translate-x-4' : 'translate-x-1'
                                                }`}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="p-6 space-y-6">
                            {isNewPlugin ? (
                                // Newer Plugin Fields
                                <div className="space-y-6">
                                    {isTestMode ? (
                                        <>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Sandbox Client ID</label>
                                                <input
                                                    {...register('sandbox_client_id')}
                                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                                    placeholder="Sandbox Client ID"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Sandbox Secret Key</label>
                                                <input
                                                    {...register('sandbox_client_secret')}
                                                    type="password"
                                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                                    placeholder="Sandbox Secret Key"
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Live Client ID</label>
                                                <input
                                                    {...register('client_id')}
                                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                                    placeholder="Production Client ID"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Live Secret Key</label>
                                                <input
                                                    {...register('client_secret')}
                                                    type="password"
                                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                                    placeholder="Production Secret Key"
                                                />
                                            </div>
                                        </>
                                    )}
                                    <div className="flex bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700 p-4 rounded-xl gap-3">
                                        <Info size={16} className="text-gray-400 dark:text-gray-500 mt-0.5 shrink-0" />
                                        <p className="text-[11px] text-gray-600 dark:text-gray-400 leading-relaxed">
                                            The official <strong className="text-gray-900 dark:text-white">PayPal Payments</strong> plugin requires a REST API app. You can create one in the <a href="https://developer.paypal.com/dashboard/applications" target="_blank" className="text-[#2A5378] dark:text-[#F17450] font-bold hover:underline">PayPal Developer Dashboard</a>.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                // Legacy Plugin Fields
                                <div className="space-y-6">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">PayPal Email</label>
                                        <input
                                            {...register('email', { required: 'PayPal email is required' })}
                                            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                            placeholder="your-paypal@example.com"
                                        />
                                    </div>

                                    <div className="pt-4 border-t border-gray-100 dark:border-slate-800 space-y-6">
                                        <div className="flex items-center gap-2">
                                            <Key size={16} className="text-gray-400 dark:text-gray-500" />
                                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Advanced Credentials</h3>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Receiver Email</label>
                                                <input
                                                    {...register('receiver_email')}
                                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                                    placeholder="Receiver email (if different)"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Identity Token</label>
                                                <input
                                                    {...register('identity_token')}
                                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm font-mono text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                                    placeholder="PDT Identity Token"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-100 dark:border-amber-500/20 p-4 rounded-xl flex items-start gap-3">
                                        <AlertCircle size={18} className="text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                                        <p className="text-xs text-amber-800 dark:text-amber-600 leading-relaxed">
                                            PayPal Standard uses legacy IPN technology. For modern features, please install the <strong className="text-amber-900 dark:text-amber-500">WooCommerce PayPal Payments</strong> plugin.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Checkout Appearance Card */}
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
                        </div>

                        {!isNewPlugin && (
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Invoice Prefix</label>
                                <input
                                    {...register('invoice_prefix')}
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                />
                            </div>
                        )}
                    </div>
                </form>
            </main>
        </div>
    );
};

export default PayPalSettings;