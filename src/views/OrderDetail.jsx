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
            case 'completed':
                return {
                    label: 'Fulfilled',
                    style: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
                };
            case 'processing':
                return {
                    label: 'In progress',
                    style: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20'
                };
            case 'pending':
                return {
                    label: 'Unpaid',
                    style: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20'
                };
            case 'on-hold':
                return {
                    label: 'On hold',
                    style: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-300 dark:border-slate-500/20'
                };
            default:
                return {
                    label: status,
                    style: 'bg-slate-50 text-slate-600 border-slate-100 dark:bg-slate-500/5 dark:text-slate-300 dark:border-slate-500/20'
                };
        }
    };

    const statusUI = getStatusUI(currentStatus);

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950">
            {/* Header */}
            <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-8 py-4 sticky top-0 z-10 text-gray-700 dark:text-gray-300">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold text-gray-900 dark:text-white">#{order.id}</h1>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${statusUI.style}`}>
                                    <span className="w-1 h-1 rounded-full bg-current mr-1.5" />
                                    {statusUI.label}
                                </span>
                            </div>
                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{formatDate(order.date_created)}</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors text-gray-500 dark:text-gray-400">
                            <MoreHorizontal size={18} />
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors text-gray-700 dark:text-gray-300">
                            <Printer size={16} className="text-gray-400 dark:text-gray-500" />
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
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden text-gray-700 dark:text-gray-300">
                            <div className="px-6 py-4 bg-gray-50/50 dark:bg-slate-800/40 border-b border-gray-200 dark:border-slate-700/80 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <Package size={18} className="text-gray-400 dark:text-gray-500" />
                                    <h2 className="text-sm font-bold text-gray-900 dark:text-white">
                                        {currentStatus === 'completed' ? 'Fulfilled' : 'Unfulfilled'} ({order.line_items?.length})
                                    </h2>
                                </div>
                                {currentStatus !== 'completed' && (
                                    <button
                                        onClick={handleFulfill}
                                        disabled={isSubmitting}
                                        className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 dark:bg-[#F17450] text-white rounded-lg text-xs font-semibold hover:bg-blue-700 dark:hover:bg-[#e06640] transition-colors disabled:opacity-50"
                                    >
                                        {isSubmitting ? <Loader2 size={14} className="animate-spin" /> : <CheckCircle size={14} />}
                                        Mark as fulfilled
                                    </button>
                                )}
                            </div>
                            <div className="divide-y divide-gray-100 dark:divide-slate-800">
                                {order.line_items?.map((item) => (
                                    <div key={item.id} className="p-6 flex gap-4">
                                        <div className="w-12 h-12 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg flex items-center justify-center text-gray-300 dark:text-gray-600">
                                            <Package size={20} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start">
                                                <h3 className="text-sm font-medium text-blue-600 dark:text-[#F17450] hover:underline cursor-pointer truncate mr-4">
                                                    {item.name}
                                                </h3>
                                                <div className="text-sm text-gray-900 dark:text-white font-medium whitespace-nowrap">
                                                    {formatCurrency(item.total)}
                                                </div>
                                            </div>
                                            <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                                SKU: <span className="font-mono">{item.sku || 'N/A'}</span> • {item.quantity} × {formatCurrency(item.price)}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Payment Card */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden text-gray-700 dark:text-gray-300">
                            <div className="px-6 py-4 bg-gray-50/50 dark:bg-slate-800/40 border-b border-gray-200 dark:border-slate-700/80">
                                <div className="flex items-center gap-2">
                                    <CreditCard size={18} className="text-gray-400 dark:text-gray-500" />
                                    <h2 className="text-sm font-bold text-gray-900 dark:text-white">Payment Summary</h2>
                                </div>
                            </div>
                            <div className="p-6 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                                    <span className="text-gray-900 dark:text-white">{formatCurrency(order.total - order.total_tax)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 dark:text-gray-400">Shipping</span>
                                    <span className="text-gray-900 dark:text-white">{formatCurrency(order.shipping_total)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500 dark:text-gray-400">Tax</span>
                                    <span className="text-gray-900 dark:text-white">{formatCurrency(order.total_tax)}</span>
                                </div>
                                <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex justify-between font-bold text-gray-900 dark:text-white">
                                    <span>Total</span>
                                    <span>{formatCurrency(order.total)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Customer Info) */}
                    <div className="space-y-6">
                        {/* Customer Overview */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl">
                            <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-4">Customer</h2>
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 rounded-full flex items-center justify-center font-bold">
                                        {order.billing?.first_name?.[0]}{order.billing?.last_name?.[0]}
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-blue-600 dark:text-[#F17450] hover:underline cursor-pointer">
                                            {order.billing?.first_name} {order.billing?.last_name}
                                        </div>
                                        <div className="text-xs text-gray-400 dark:text-gray-500">12 orders</div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-slate-800">
                                <div>
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">Contact Information</h3>
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-[#F17450] hover:underline cursor-pointer">
                                            <Mail size={14} className="text-gray-400 dark:text-gray-500" />
                                            {order.billing?.email}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <Phone size={14} className="text-gray-400 dark:text-gray-500" />
                                            {order.billing?.phone || 'No phone number'}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">Shipping Address</h3>
                                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                        <div>{order.shipping?.first_name} {order.shipping?.last_name}</div>
                                        <div>{order.shipping?.address_1}</div>
                                        <div>{order.shipping?.city}, {order.shipping?.state} {order.shipping?.postcode}</div>
                                        <div>{order.shipping?.country}</div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">Billing Address</h3>
                                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                        <div>{order.billing?.first_name} {order.billing?.last_name}</div>
                                        <div>{order.billing?.address_1}</div>
                                        <div>{order.billing?.city}, {order.billing?.state} {order.billing?.postcode}</div>
                                        <div>{order.billing?.country}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Conversion Summary */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl">
                            <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Conversion Summary</h2>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Customer's first visit was from a direct link.</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default OrderDetail;