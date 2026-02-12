import React, { useState } from 'react';
import {
    ChevronLeft,
    MoreHorizontal,
    Printer,
    Truck,
    Package,
    Mail,
    Phone,
    MapPin,
    CreditCard,
    ExternalLink,
    Loader2,
    CheckCircle
} from 'lucide-react';
import api from '../utils/api';

const OrderDetail = ({ order, onBack }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentStatus, setCurrentStatus] = useState(order.status);

    const handleFulfill = async () => {
        setIsSubmitting(true);
        try {
            const response = await api.put(`orders/${order.id}`, {
                status: 'completed'
            });
            setCurrentStatus(response.status);
            alert('Order marked as fulfilled!');
        } catch (error) {
            console.error('Fulfillment failed:', error);
            alert('Failed to fulfill order: ' + error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatCurrency = (amount, currency = order.currency) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: currency,
        }).format(amount || 0);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusUI = (status) => {
        switch (status) {
            case 'completed': return { label: 'Fulfilled', style: 'bg-emerald-50 text-emerald-700 border-emerald-100' };
            case 'processing': return { label: 'In progress', style: 'bg-blue-50 text-blue-700 border-blue-100' };
            case 'pending': return { label: 'Unpaid', style: 'bg-orange-50 text-orange-700 border-orange-100' };
            case 'on-hold': return { label: 'On hold', style: 'bg-slate-100 text-slate-700 border-slate-200' };
            default: return { label: status, style: 'bg-slate-50 text-slate-600 border-slate-100' };
        }
    };

    const statusUI = getStatusUI(currentStatus);

    return (
        <div className="flex flex-col min-h-screen bg-[#f6f6f7]">
            {/* Header */}
            <div className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-10 text-slate-700">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold text-slate-900">#{order.id}</h1>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${statusUI.style}`}>
                                    <span className="w-1 h-1 rounded-full bg-current mr-1.5" />
                                    {statusUI.label}
                                </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-0.5">{formatDate(order.date_created)}</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                            <MoreHorizontal size={18} />
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                            <Printer size={16} />
                            Print
                        </button>
                    </div>
                </div>
            </div>

            <main className="flex-1 p-8 overflow-y-auto">
                <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column (Line Items) */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Fulfillment Card */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-slate-700">
                            <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-200 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <Package size={18} className="text-slate-400" />
                                    <h2 className="text-sm font-bold text-slate-900">Unfulfilled ({order.line_items?.length})</h2>
                                </div>
                                {currentStatus !== 'completed' && (
                                    <button
                                        onClick={handleFulfill}
                                        disabled={isSubmitting}
                                        className="flex items-center gap-2 px-4 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-50"
                                    >
                                        {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle size={14} />}
                                        Mark as fulfilled
                                    </button>
                                )}
                            </div>
                            <div className="divide-y divide-slate-100">
                                {order.line_items?.map((item) => (
                                    <div key={item.id} className="p-6 flex gap-4">
                                        <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-center text-slate-300">
                                            <Package size={20} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <h3 className="text-sm font-medium text-blue-600 hover:underline cursor-pointer truncate mr-4">
                                                    {item.name}
                                                </h3>
                                                <div className="text-sm text-slate-900 font-medium whitespace-nowrap">
                                                    {formatCurrency(item.total)}
                                                </div>
                                            </div>
                                            <div className="text-xs text-slate-400 mt-1">
                                                SKU: <span className="font-mono">{item.sku || 'N/A'}</span> • {item.quantity} × {formatCurrency(item.price)}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Payment Card */}
                        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-slate-700">
                            <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-200">
                                <div className="flex items-center gap-2">
                                    <CreditCard size={18} className="text-slate-400" />
                                    <h2 className="text-sm font-bold text-slate-900">Payment Summary</h2>
                                </div>
                            </div>
                            <div className="p-6 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Subtotal</span>
                                    <span className="text-slate-900">{formatCurrency(order.total - order.total_tax)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Shipping</span>
                                    <span className="text-slate-900">{formatCurrency(order.shipping_total)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Tax</span>
                                    <span className="text-slate-900">{formatCurrency(order.total_tax)}</span>
                                </div>
                                <div className="pt-3 border-t border-slate-100 flex justify-between font-bold text-slate-900">
                                    <span>Total</span>
                                    <span>{formatCurrency(order.total)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Customer Info) */}
                    <div className="space-y-6">
                        {/* Customer Overview */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h2 className="text-sm font-bold text-slate-900 mb-4">Customer</h2>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
                                        {order.billing?.first_name?.[0]}{order.billing?.last_name?.[0]}
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-blue-600 hover:underline cursor-pointer">
                                            {order.billing?.first_name} {order.billing?.last_name}
                                        </div>
                                        <div className="text-xs text-slate-400">12 orders</div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-slate-100">
                                <div>
                                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Contact Information</h3>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-blue-600 hover:underline cursor-pointer">
                                            <Mail size={14} className="text-slate-400" />
                                            {order.billing?.email}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Phone size={14} className="text-slate-400" />
                                            {order.billing?.phone || 'No phone number'}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Shipping Address</h3>
                                    <div className="text-sm text-slate-600 space-y-1">
                                        <div>{order.shipping?.first_name} {order.shipping?.last_name}</div>
                                        <div>{order.shipping?.address_1}</div>
                                        <div>{order.shipping?.city}, {order.shipping?.state} {order.shipping?.postcode}</div>
                                        <div>{order.shipping?.country}</div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Billing Address</h3>
                                    <div className="text-sm text-slate-600 space-y-1">
                                        <div>{order.billing?.first_name} {order.billing?.last_name}</div>
                                        <div>{order.billing?.address_1}</div>
                                        <div>{order.billing?.city}, {order.billing?.state} {order.billing?.postcode}</div>
                                        <div>{order.billing?.country}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Conversion Summary */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h2 className="text-sm font-bold text-slate-900 mb-2">Conversion Summary</h2>
                            <p className="text-xs text-slate-500">Customer's first visit was from a direct link.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default OrderDetail;
