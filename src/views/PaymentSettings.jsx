import React, { useState } from 'react';
import {
    CreditCard,
    Wallet,
    Truck,
    Banknote,
    ChevronRight,
    CheckCircle2,
    Loader2
} from 'lucide-react';
import { usePaymentGateways } from '../hooks/useSettings';
import CODSettings from './CODSettings';
import StripeSettings from './StripeSettings';
import PayPalSettings from './PayPalSettings';

const PaymentSettings = () => {
    const { data: gateways, isLoading } = usePaymentGateways();
    const [selectedGateway, setSelectedGateway] = useState(null);

    if (selectedGateway === 'cod') {
        return <CODSettings onBack={() => setSelectedGateway(null)} />;
    }

    if (selectedGateway === 'stripe') {
        return <StripeSettings onBack={() => setSelectedGateway(null)} />;
    }

    if (selectedGateway === 'paypal') {
        return <PayPalSettings onBack={() => setSelectedGateway(null)} />;
    }

    const paymentMethods = [
        {
            id: 'stripe',
            name: 'Stripe',
            description: 'Credit cards, Apple Pay, Google Pay',
            logo: '💳',
            bgLight: 'bg-gradient-to-br from-purple-50 to-indigo-50',
            borderLight: 'border-purple-200',
            bgDark: 'dark:from-purple-500/10 dark:to-indigo-500/10',
            borderDark: 'dark:border-purple-500/20',
            color: 'bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-500/10 dark:to-indigo-500/10 border-purple-200 dark:border-purple-500/20'
        },
        {
            id: 'paypal',
            name: 'PayPal',
            description: 'PayPal, Venmo, credit cards',
            logo: '🅿️',
            bgLight: 'bg-gradient-to-br from-blue-50 to-cyan-50',
            borderLight: 'border-blue-200',
            bgDark: 'dark:from-blue-500/10 dark:to-cyan-500/10',
            borderDark: 'dark:border-blue-500/20',
            color: 'bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-500/10 dark:to-cyan-500/10 border-blue-200 dark:border-blue-500/20'
        },
        {
            id: 'cod',
            name: 'Cash on Delivery',
            description: 'Pay when you receive your order',
            logo: '💵',
            bgLight: 'bg-gradient-to-br from-emerald-50 to-teal-50',
            borderLight: 'border-emerald-200',
            bgDark: 'dark:from-emerald-500/10 dark:to-teal-500/10',
            borderDark: 'dark:border-emerald-500/20',
            color: 'bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-500/10 dark:to-teal-500/10 border-emerald-200 dark:border-emerald-500/20'
        }
    ];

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
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Payment Providers</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Configure how your customers pay for their orders.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {paymentMethods.map((method) => {
                    // Support both legacy 'paypal' and newer 'ppcp-gateway'
                    const gw = method.id === 'paypal'
                        ? (gateways?.find(g => g.id === 'ppcp-gateway') || gateways?.find(g => g.id === 'paypal'))
                        : gateways?.find(g => g.id === method.id);

                    const isActive = gw?.enabled;
                    const isSupported = !!gw;

                    return (
                        <div
                            key={method.id}
                            onClick={() => (method.id === 'cod' || method.id === 'stripe' || (method.id === 'paypal' && isSupported)) && setSelectedGateway(method.id)}
                            className={`group p-6 rounded-2xl border transition-all hover:shadow-lg dark:hover:shadow-2xl flex items-center justify-between ${method.color
                                } ${(method.id === 'cod' || method.id === 'stripe' || (method.id === 'paypal' && isSupported))
                                    ? 'cursor-pointer'
                                    : 'cursor-not-allowed opacity-60 dark:opacity-50'
                                }`}
                            style={{
                                backgroundColor: method.bgLight || '',
                                borderColor: method.borderLight || ''
                            }}
                        >
                            <div className="flex items-center gap-5">
                                <div className="w-14 h-14 rounded-xl bg-white dark:bg-slate-900 shadow-sm dark:shadow-2xl flex items-center justify-center text-2xl dark:text-white">
                                    {method.logo}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-gray-900 dark:text-white">
                                            {isSupported ? gw.title : method.name}
                                        </h3>
                                        {isActive && (
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 rounded-lg uppercase tracking-wider shadow-sm dark:shadow-2xl">
                                                <CheckCircle2 size={10} /> Active
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                                        {isSupported ? gw.description : method.description}
                                    </p>
                                </div>
                            </div>
                            <button className="p-2 bg-white dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700 text-gray-400 dark:text-gray-500 group-hover:text-[#2A5378] dark:group-hover:text-[#F17450] group-hover:border-gray-300 dark:group-hover:border-slate-600 transition-all shadow-sm dark:shadow-2xl">
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700/80 rounded-2xl shadow-sm dark:shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                    <Banknote size={20} className="text-amber-500 dark:text-amber-400" />
                    <h2 className="font-bold text-gray-900 dark:text-white">Manual Payment Methods</h2>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                    If you use manual payment methods, you'll need to manually approve orders after confirming receipt of payment.
                </p>
                <button className="text-sm font-semibold text-[#2A5378] dark:text-[#F17450] hover:text-[#1e3e5a] dark:hover:text-[#ff8b5e] flex items-center gap-1 transition-colors">
                    Add custom payment method
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
};

export default PaymentSettings;
