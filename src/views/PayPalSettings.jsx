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
    Info
} from 'lucide-react';
import { usePaymentGateways, useUpdatePaymentGateway } from '../hooks/useSettings';

const PayPalSettings = ({ onBack }) => {
    const { data: gateways, isLoading } = usePaymentGateways();
    const updateGateway = useUpdatePaymentGateway();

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
                <Loader2 className="animate-spin text-blue-600" size={32} />
            </div>
        );
    }

    if (!paypalGateway) {
        return (
            <div className="p-8 max-w-4xl mx-auto text-center">
                <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm inline-block">
                    <AlertCircle size={48} className="text-amber-500 mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-slate-900">PayPal Gateway Not Found</h2>
                    <p className="text-slate-500 mt-2 max-w-sm">No supported PayPal gateway was detected. Please ensure a PayPal plugin is active in your WordPress dashboard.</p>
                    <button onClick={onBack} className="mt-6 px-6 py-2 bg-slate-900 text-white rounded-xl text-sm font-semibold">Go Back</button>
                    {gateways && (
                        <div className="mt-8 pt-8 border-t border-slate-100">
                            <p className="text-xs text-slate-400 font-mono">Available Gateways: {gateways.map(g => g.id).join(', ')}</p>
                        </div>
                    )}
                </div>
            </div>
        );
    }

    const isTestMode = isNewPlugin ? watch('environment') === 'sandbox' : watch('testmode');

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
                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-xl shadow-sm border border-blue-100/50">
                                🅿️
                            </div>
                            <h1 className="text-xl font-bold text-slate-900">{isNewPlugin ? 'PayPal Payments' : 'PayPal Standard'}</h1>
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
                    <div className={`p-6 rounded-2xl border transition-all ${watch('enabled') ? 'bg-blue-50/50 border-blue-100' : 'bg-white border-slate-200'}`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl bg-white shadow-sm ${watch('enabled') ? 'text-blue-600' : 'text-slate-400'}`}>
                                    <Wallet size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Enable PayPal</h3>
                                    <p className="text-sm text-slate-500">{isNewPlugin ? 'Accept payments via PayPal and credit cards with the new integration.' : 'Redirect customers to PayPal Standard for payment.'}</p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-blue-500 focus:ring-2 bg-slate-200">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="paypal-toggle"
                                />
                                <label
                                    htmlFor="paypal-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform cursor-pointer shadow-sm ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'}`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Account Settings Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <ShieldCheck size={18} className="text-blue-500" />
                                <h2 className="font-semibold text-slate-900 text-sm">PayPal Account</h2>
                            </div>

                            {/* Environment Toggle */}
                            {isNewPlugin ? (
                                <div className="flex bg-white border border-slate-200 rounded-lg p-0.5">
                                    <button
                                        type="button"
                                        onClick={() => reset({ ...watch(), environment: 'sandbox' })}
                                        className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${watch('environment') === 'sandbox' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                    >
                                        SANDBOX
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => reset({ ...watch(), environment: 'production' })}
                                        className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${watch('environment') === 'production' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                                    >
                                        PRODUCTION
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-lg">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Sandbox Mode</span>
                                    <div className="relative inline-flex h-4 w-8 items-center rounded-full bg-slate-200">
                                        <input
                                            {...register('testmode')}
                                            type="checkbox"
                                            className="sr-only peer"
                                            id="sandbox-toggle"
                                        />
                                        <label
                                            htmlFor="sandbox-toggle"
                                            className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform cursor-pointer shadow-sm ${watch('testmode') ? 'translate-x-4' : 'translate-x-1'}`}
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
                                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Sandbox Client ID</label>
                                                <input
                                                    {...register('sandbox_client_id')}
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all text-sm font-mono"
                                                    placeholder="Sandbox Client ID"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Sandbox Secret Key</label>
                                                <input
                                                    {...register('sandbox_client_secret')}
                                                    type="password"
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all text-sm font-mono"
                                                    placeholder="Sandbox Secret Key"
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Live Client ID</label>
                                                <input
                                                    {...register('client_id')}
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm font-mono"
                                                    placeholder="Production Client ID"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Live Secret Key</label>
                                                <input
                                                    {...register('client_secret')}
                                                    type="password"
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm font-mono"
                                                    placeholder="Production Secret Key"
                                                />
                                            </div>
                                        </>
                                    )}
                                    <div className="flex bg-slate-50 border border-slate-200 p-4 rounded-xl gap-3">
                                        <Info className="text-slate-400 mt-0.5 shrink-0" size={16} />
                                        <p className="text-[11px] text-slate-600 leading-relaxed">
                                            The official **PayPal Payments** plugin requires a REST API app. You can create one in the <a href="https://developer.paypal.com/dashboard/applications" target="_blank" className="text-blue-600 font-bold hover:underline">PayPal Developer Dashboard</a>.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                // Legacy Plugin Fields
                                <div className="space-y-6">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">PayPal Email</label>
                                        <input
                                            {...register('email', { required: 'PayPal email is required' })}
                                            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all text-sm"
                                            placeholder="your-paypal@example.com"
                                        />
                                    </div>

                                    <div className="pt-4 border-t border-slate-50 space-y-6">
                                        <div className="flex items-center gap-2">
                                            <Key size={16} className="text-slate-400" />
                                            <h3 className="text-sm font-semibold text-slate-900">Advanced Credentials</h3>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Receiver Email</label>
                                                <input
                                                    {...register('receiver_email')}
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all text-sm"
                                                    placeholder="Receiver email (if different)"
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Identity Token</label>
                                                <input
                                                    {...register('identity_token')}
                                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-50/50 focus:border-blue-500 transition-all text-sm font-mono"
                                                    placeholder="PDT Identity Token"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl flex items-start gap-3">
                                        <AlertCircle size={18} className="text-amber-600 mt-0.5" />
                                        <p className="text-xs text-amber-800 leading-relaxed">
                                            PayPal Standard uses legacy IPN technology. For modern features, please install the **WooCommerce PayPal Payments** plugin.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Checkout Appearance Card */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                            <Globe size={18} className="text-blue-500" />
                            <h2 className="font-semibold text-slate-900 text-sm">Checkout Appearance</h2>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Method Title</label>
                            <input
                                {...register('title', { required: 'Title is required' })}
                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm"
                            />
                        </div>

                        {!isNewPlugin && (
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Invoice Prefix</label>
                                <input
                                    {...register('invoice_prefix')}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all text-sm"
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
