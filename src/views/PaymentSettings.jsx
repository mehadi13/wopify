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
            description: 'Accept credit cards, Apple Pay, and Google Pay.',
            logo: '💳',
            color: 'bg-indigo-50 border-indigo-100',
        },
        {
            id: 'paypal',
            name: 'PayPal',
            description: 'Accept PayPal, Venmo, and major credit cards.',
            logo: '🅿️',
            color: 'bg-blue-50 border-blue-100',
        },
        {
            id: 'cod',
            name: 'Cash on Delivery',
            description: 'Let customers pay with cash when they receive their order.',
            logo: '💵',
            color: 'bg-emerald-50 border-emerald-100',
        },
        {
            id: 'bacs',
            name: 'Direct Bank Transfer',
            description: 'Take payments manually by providing your bank details.',
            logo: '🏦',
            color: 'bg-slate-50 border-slate-100',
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
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-900">Payment Providers</h1>
                <p className="text-slate-500 text-sm mt-1">Configure how your customers pay for their orders.</p>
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
                            className={`group p-6 rounded-2xl border transition-all hover:shadow-md flex items-center justify-between ${method.color} ${(method.id === 'cod' || method.id === 'stripe' || (method.id === 'paypal' && isSupported)) ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'}`}
                        >
                            <div className="flex items-center gap-5">
                                <div className={`w-14 h-14 rounded-xl bg-white shadow-sm flex items-center justify-center text-2xl`}>
                                    {method.logo}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-slate-900">{isSupported ? gw.title : method.name}</h3>
                                        {isActive && (
                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-slate-200 text-[10px] font-bold text-emerald-600 rounded-lg uppercase tracking-wider shadow-sm">
                                                <CheckCircle2 size={10} /> Active
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-sm text-slate-500 mt-0.5">{isSupported ? gw.description : method.description}</p>
                                </div>
                            </div>
                            <button className="p-2 bg-white rounded-lg border border-slate-200 text-slate-400 group-hover:text-slate-900 group-hover:border-slate-300 transition-all shadow-sm">
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                    <Banknote className="text-amber-500" size={20} />
                    <h2 className="font-bold text-slate-900">Manual Payment Methods</h2>
                </div>
                <p className="text-sm text-slate-500 mb-6">
                    If you use manual payment methods, you'll need to manually approve orders after confirming receipt of payment.
                </p>
                <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors">
                    Add custom payment method
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    );
};

export default PaymentSettings;
