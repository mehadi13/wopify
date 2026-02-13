import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    Save,
    Loader2,
    Package,
    Palette,
    MessageSquare,
    Settings,
    TrendingUp
} from 'lucide-react';
import { useMarketingSettings, useUpdateMarketingSettings } from '../hooks/useMarketing';

const StockBar = () => {
    const { data: settings, isLoading } = useMarketingSettings();
    const updateSettings = useUpdateMarketingSettings();
    const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm();

    const currentSettings = settings?.stock_bar || {};

    useEffect(() => {
        if (settings) {
            reset({
                enabled: currentSettings.enabled || false,
                display_on: currentSettings.display_on || 'product', // 'product', 'shop', 'both'
                low_stock_threshold: currentSettings.low_stock_threshold || 10,
                show_total_sold: currentSettings.show_total_sold || true,
                show_available: currentSettings.show_available || true,
                show_progress_bar: currentSettings.show_progress_bar || true,
                in_stock_message: currentSettings.in_stock_message || '{quantity} in stock',
                low_stock_message: currentSettings.low_stock_message || 'Only {quantity} left!',
                out_of_stock_message: currentSettings.out_of_stock_message || 'Out of stock',
                border_color: currentSettings.border_color || '#e5e7eb',
                bg_color: currentSettings.bg_color || '#f9fafb',
                text_color: currentSettings.text_color || '#374151',
                in_stock_icon_color: currentSettings.in_stock_icon_color || '#10b981',
                low_stock_icon_color: currentSettings.low_stock_icon_color || '#f59e0b',
                progress_bar_color: currentSettings.progress_bar_color || '#10b981',
                progress_bar_bg_color: currentSettings.progress_bar_bg_color || '#e5e7eb',
            });
        }
    }, [settings, reset]);

    const onSubmit = (data) => {
        updateSettings.mutate({
            stock_bar: {
                ...data,
                enabled: data.enabled,
                low_stock_threshold: parseInt(data.low_stock_threshold)
            }
        }, {
            onSuccess: () => {
                alert('Stock Bar settings saved successfully!');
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

    // Preview Variables
    const borderColor = watch('border_color');
    const bgColor = watch('bg_color');
    const textColor = watch('text_color');
    const inStockIconColor = watch('in_stock_icon_color');
    const lowStockIconColor = watch('low_stock_icon_color');
    const progressBarColor = watch('progress_bar_color');
    const progressBarBgColor = watch('progress_bar_bg_color');
    const showTotalSold = watch('show_total_sold');
    const showAvailable = watch('show_available');
    const showProgressBar = watch('show_progress_bar');
    const inStockMessage = watch('in_stock_message');
    const lowStockMessage = watch('low_stock_message');

    const [previewStatus, setPreviewStatus] = React.useState('in_stock'); // 'in_stock' or 'low_stock'

    const getPreviewMessage = () => {
        const msg = previewStatus === 'in_stock' ? inStockMessage : lowStockMessage;
        const qty = previewStatus === 'in_stock' ? '06' : '02';
        return msg?.replace('{quantity}', qty) || (previewStatus === 'in_stock' ? '06 in stock' : 'Only 02 left!');
    };

    const previewIconColor = previewStatus === 'in_stock' ? inStockIconColor : lowStockIconColor;

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Stock Bar</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Show real-time stock updates to motivate purchases and create urgency.</p>
                </div>
                <button
                    onClick={handleSubmit(onSubmit)}
                    disabled={updateSettings.isPending}
                    className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm disabled:opacity-70"
                >
                    {updateSettings.isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Settings */}
                <div className="lg:col-span-2 space-y-6">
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
                                    <Package size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Enable Stock Bar</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Display stock information on product pages.</p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-[#2A5378] dark:ring-[#F17450] focus:ring-2 bg-gray-200 dark:bg-slate-700">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="stock-toggle"
                                />
                                <label
                                    htmlFor="stock-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white dark:bg-slate-900 transition-transform cursor-pointer shadow-md ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Stock Configuration */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                            <Settings size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Stock Configuration</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Low Stock Threshold */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                                    Low Stock Threshold
                                </label>
                                <input
                                    {...register('low_stock_threshold', { required: true, min: 1 })}
                                    type="number"
                                    min="1"
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all"
                                    placeholder="10"
                                />
                                <p className="text-[10px] text-gray-400 dark:text-gray-500">
                                    When stock falls below this number, show low stock warning.
                                </p>
                            </div>

                            {/* Display Location */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                                    Display Location
                                </label>
                                <select
                                    {...register('display_on')}
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all cursor-pointer"
                                >
                                    <option value="product">Product Page Only</option>
                                    <option value="shop">Shop Page Only</option>
                                    <option value="both">Both Product & Shop Pages</option>
                                </select>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500">
                                    Choose where to display the stock bar.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
                                <input
                                    {...register('show_total_sold')}
                                    type="checkbox"
                                    id="show-sold"
                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                />
                                <label htmlFor="show-sold" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                                    Show total sold count
                                </label>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
                                <input
                                    {...register('show_available')}
                                    type="checkbox"
                                    id="show-available"
                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                />
                                <label htmlFor="show-available" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                                    Show available item count
                                </label>
                            </div>
                            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
                                <input
                                    {...register('show_progress_bar')}
                                    type="checkbox"
                                    id="show-progress"
                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                />
                                <label htmlFor="show-progress" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                                    Show progress bar
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                            <MessageSquare size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Messages</h2>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">In Stock Message</label>
                            <input
                                {...register('in_stock_message')}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all"
                                placeholder="{quantity} in stock"
                            />
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Use {'{quantity}'} for stock count.</p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Low Stock Message</label>
                            <input
                                {...register('low_stock_message')}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all"
                                placeholder="Only {quantity} left!"
                            />
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Shown when stock is below threshold.</p>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Out of Stock Message</label>
                            <input
                                {...register('out_of_stock_message')}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all"
                                placeholder="Out of stock"
                            />
                        </div>
                    </div>

                    {/* Appearance */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                            <Palette size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Appearance</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Border Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('border_color') || '#e5e7eb'}
                                        onChange={(e) => setValue('border_color', e.target.value)}
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('border_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all font-mono"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Background Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('bg_color') || '#f9fafb'}
                                        onChange={(e) => setValue('bg_color', e.target.value)}
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('bg_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all font-mono"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Text Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('text_color') || '#374151'}
                                        onChange={(e) => setValue('text_color', e.target.value)}
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('text_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all font-mono"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">In Stock Icon Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('in_stock_icon_color') || '#10b981'}
                                        onChange={(e) => setValue('in_stock_icon_color', e.target.value)}
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('in_stock_icon_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all font-mono"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Low Stock Icon Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('low_stock_icon_color') || '#f59e0b'}
                                        onChange={(e) => setValue('low_stock_icon_color', e.target.value)}
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('low_stock_icon_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all font-mono"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Progress Bar Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('progress_bar_color') || '#10b981'}
                                        onChange={(e) => setValue('progress_bar_color', e.target.value)}
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('progress_bar_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all font-mono"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Progress Bar Background</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('progress_bar_bg_color') || '#e5e7eb'}
                                        onChange={(e) => setValue('progress_bar_bg_color', e.target.value)}
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('progress_bar_bg_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all font-mono"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Preview */}
                <div className="space-y-6">
                    <div className="sticky top-24">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">Live Preview</h3>
                            <div className="flex bg-gray-100 dark:bg-slate-800 p-1 rounded-lg">
                                <button
                                    onClick={() => setPreviewStatus('in_stock')}
                                    className={`px-3 py-1 text-[10px] font-bold uppercase rounded-md transition-all ${previewStatus === 'in_stock'
                                        ? 'bg-white dark:bg-slate-700 text-[#2A5378] dark:text-[#F17450] shadow-sm'
                                        : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                                        }`}
                                >
                                    In Stock
                                </button>
                                <button
                                    onClick={() => setPreviewStatus('low_stock')}
                                    className={`px-3 py-1 text-[10px] font-bold uppercase rounded-md transition-all ${previewStatus === 'low_stock'
                                        ? 'bg-white dark:bg-slate-700 text-[#2A5378] dark:text-[#F17450] shadow-sm'
                                        : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                                        }`}
                                >
                                    Low Stock
                                </button>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700/80 rounded-xl shadow-lg dark:shadow-2xl overflow-hidden p-6">
                            {/* Simulated Product Info */}
                            <div className="space-y-3 mb-6 opacity-30">
                                <div className="h-4 bg-gray-100 dark:bg-slate-800 rounded w-3/4"></div>
                                <div className="h-6 bg-gray-100 dark:bg-slate-800 rounded w-1/2"></div>
                            </div>

                            {/* Stock Bar Preview */}
                            <div
                                className="rounded-xl p-4 border-2 shadow-sm dark:shadow-2xl transition-all duration-300"
                                style={{
                                    borderColor: borderColor,
                                    backgroundColor: bgColor,
                                    color: textColor
                                }}
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <div
                                        className="w-2.5 h-2.5 rounded-full animate-pulse"
                                        style={{ backgroundColor: previewIconColor }}
                                    ></div>
                                    <span className="text-sm font-bold">{getPreviewMessage()}</span>
                                </div>

                                {showTotalSold && (
                                    <div className="text-xs mb-2 flex justify-between items-center">
                                        <span className="opacity-70">Total Sold: </span>
                                        <span className="font-bold">220</span>
                                    </div>
                                )}

                                {showAvailable && (
                                    <div className="text-xs mb-3 flex justify-between items-center">
                                        <span className="opacity-70">Available Item: </span>
                                        <span className="font-bold">{previewStatus === 'in_stock' ? '06' : '02'}</span>
                                    </div>
                                )}

                                {showProgressBar && (
                                    <div className="w-full rounded-full h-2.5 mt-2" style={{ backgroundColor: progressBarBgColor }}>
                                        <div
                                            className="h-2.5 rounded-full transition-all duration-500 ease-out"
                                            style={{
                                                width: previewStatus === 'low_stock' ? '92%' : '75%',
                                                backgroundColor: progressBarColor
                                            }}
                                        ></div>
                                    </div>
                                )}
                            </div>

                            {/* Simulated Add to Cart */}
                            <div className="mt-6 space-y-3 opacity-30">
                                <div className="h-10 bg-gray-100 dark:bg-slate-800 rounded-lg w-full"></div>
                            </div>
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 text-center">Preview of the stock bar on product page.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StockBar;
