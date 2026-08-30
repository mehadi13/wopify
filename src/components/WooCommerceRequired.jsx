import React, { useState } from 'react';
import { ShoppingBag, AlertTriangle, Download, Loader2, CheckCircle2 } from 'lucide-react';
import { useInstallPlugin } from '../hooks/useInstallPlugin';

export const WooCommerceRequired = ({ onActivated }) => {
    const installPlugin = useInstallPlugin();
    const [installedSuccess, setInstalledSuccess] = useState(false);

    const handleInstall = () => {
        installPlugin.mutate('woocommerce', {
            onSuccess: () => {
                setInstalledSuccess(true);
                setTimeout(() => {
                    window.location.reload();
                }, 800);
            },
            onError: (err) => {
                alert(err.message || 'Failed to install WooCommerce. Please install WooCommerce manually from WP Plugins screen.');
            }
        });
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Glow Accents */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#2A5378]/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#F17450]/30 rounded-full blur-3xl" />

            <div className="max-w-lg w-full bg-slate-800/80 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-8 shadow-2xl relative z-10 text-center space-y-6">
                {/* Header Icon */}
                <div className="mx-auto w-20 h-20 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center border border-amber-500/30 text-amber-400 relative">
                    <ShoppingBag size={40} />
                    <div className="absolute -bottom-1 -right-1 bg-amber-500 text-slate-900 rounded-full p-1 border-2 border-slate-800">
                        <AlertTriangle size={14} className="stroke-[3]" />
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold tracking-tight text-white">WooCommerce Required</h1>
                    <p className="text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
                        Woopify is a Shopify-style administration dashboard designed specifically for WooCommerce. Please install and activate WooCommerce to unlock Woopify.
                    </p>
                </div>

                {/* Status Box */}
                {installedSuccess ? (
                    <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center gap-3 text-sm font-semibold animate-pulse">
                        <CheckCircle2 size={20} />
                        WooCommerce installed & activated! Unlocking Woopify...
                    </div>
                ) : (
                    <div className="pt-2">
                        <button
                            onClick={handleInstall}
                            disabled={installPlugin.isPending}
                            className="w-full py-3.5 px-6 bg-gradient-to-r from-[#2A5378] to-[#1e3e5a] hover:from-[#1e3e5a] hover:to-[#162f44] text-white rounded-2xl font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2.5 disabled:opacity-70 cursor-pointer"
                        >
                            {installPlugin.isPending ? (
                                <>
                                    <Loader2 size={18} className="animate-spin text-amber-400" />
                                    <span>Installing & Activating WooCommerce...</span>
                                </>
                            ) : (
                                <>
                                    <Download size={18} />
                                    <span>Install & Activate WooCommerce</span>
                                </>
                            )}
                        </button>
                    </div>
                )}

                {/* Footer Note */}
                <p className="text-xs text-slate-500">
                    This will download the official WooCommerce plugin from WordPress.org and activate it automatically.
                </p>
            </div>
        </div>
    );
};
