import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    Save,
    Loader2,
    Clock,
    LayoutTemplate,
    Palette,
    MessageSquare,
    Calendar,
    Zap
} from 'lucide-react';
import { useMarketingSettings, useUpdateMarketingSettings } from '../hooks/useMarketing';

const SalesCountdown = () => {
    const { data: settings, isLoading } = useMarketingSettings();
    const updateSettings = useUpdateMarketingSettings();
    const { register, handleSubmit, reset, watch, setValue, formState: { errors } } = useForm();

    const currentSettings = settings?.sales_countdown_timer || {};

    useEffect(() => {
        if (settings) {
            reset({
                enabled: currentSettings.enabled || false,
                end_date: currentSettings.end_date || '',
                end_time: currentSettings.end_time || '23:59',
                title: currentSettings.title || 'Limited Time Offer!',
                position: currentSettings.position || 'below_price', // 'below_price', 'above_cart', 'below_title'
                bg_color: currentSettings.bg_color || '#000000',
                text_color: currentSettings.text_color || '#ffffff',
                number_color: currentSettings.number_color || '#ffffff',
                show_on_sale_only: currentSettings.show_on_sale_only || false,
            });
        }
    }, [settings, reset]);

    const onSubmit = (data) => {
        updateSettings.mutate({
            sales_countdown_timer: {
                ...data,
                enabled: data.enabled
            }
        }, {
            onSuccess: () => {
                alert('Countdown Timer settings saved successfully!');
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
    const bgColor = watch('bg_color');
    const textColor = watch('text_color');
    const numberColor = watch('number_color');
    const title = watch('title');

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Sales Countdown Timer</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Create urgency and drive last-minute sales with a countdown timer.</p>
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
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white">Enable Countdown Timer</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">Show countdown on product pages.</p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-[#2A5378] dark:ring-[#F17450] focus:ring-2 bg-gray-200 dark:bg-slate-700">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="countdown-toggle"
                                />
                                <label
                                    htmlFor="countdown-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white dark:bg-slate-900 transition-transform cursor-pointer shadow-md ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Timer Configuration */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                            <Calendar size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Timer Configuration</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">End Date</label>
                                <input
                                    {...register('end_date', { required: true })}
                                    type="date"
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all"
                                />
                                <p className="text-[10px] text-gray-400 dark:text-gray-500">When should the countdown end?</p>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">End Time</label>
                                <input
                                    {...register('end_time', { required: true })}
                                    type="time"
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all"
                                />
                                <p className="text-[10px] text-gray-400 dark:text-gray-500">Time when offer ends.</p>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Position on Product Page</label>
                            <select
                                {...register('position')}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all cursor-pointer"
                            >
                                <option value="below_title">Below Product Title</option>
                                <option value="below_price">Below Product Price</option>
                                <option value="above_cart">Above Add to Cart Button</option>
                            </select>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
                            <input
                                {...register('show_on_sale_only')}
                                type="checkbox"
                                id="sale-only"
                                className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                            />
                            <label htmlFor="sale-only" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                                Show only on products with active discounts
                            </label>
                        </div>
                    </div>

                    {/* Message */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                            <MessageSquare size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Message</h2>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Timer Title</label>
                            <input
                                {...register('title')}
                                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-4 focus:ring-[#2A5378]/20 dark:focus:ring-[#F17450]/30 focus:border-[#2A5378] dark:focus:border-[#F17450] transition-all"
                                placeholder="Limited Time Offer!"
                            />
                            <p className="text-[10px] text-gray-400 dark:text-gray-500">Text shown above the countdown.</p>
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
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Background Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('bg_color') || '#000000'}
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
                                        value={watch('text_color') || '#ffffff'}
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
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Number Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('number_color') || '#ffffff'}
                                        onChange={(e) => setValue('number_color', e.target.value)}
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('number_color')}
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
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">Live Preview</h3>
                        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700/80 rounded-xl shadow-lg dark:shadow-2xl overflow-hidden p-6">
                            {/* Simulated Product Info */}
                            <div className="space-y-3 mb-6 opacity-30">
                                <div className="h-4 bg-gray-100 dark:bg-slate-800 rounded w-3/4"></div>
                                <div className="h-6 bg-gray-100 dark:bg-slate-800 rounded w-1/2"></div>
                            </div>

                            {/* Countdown Timer Preview */}
                            <div
                                className="rounded-2xl p-4 text-center shadow-sm dark:shadow-2xl"
                                style={{
                                    backgroundColor: bgColor,
                                    color: textColor
                                }}
                            >
                                <div className="text-xs font-semibold mb-3 uppercase tracking-wider opacity-90">
                                    {title || 'Limited Time Offer!'}
                                </div>
                                <div className="flex justify-center gap-2 text-sm">
                                    {['04', '14', '48', '18'].map((num, idx) => (
                                        <React.Fragment key={idx}>
                                            <div className="flex flex-col items-center">
                                                <div
                                                    className="text-2xl font-bold tabular-nums"
                                                    style={{ color: numberColor }}
                                                >
                                                    {num}
                                                </div>
                                                <div className="text-[10px] opacity-70 mt-1">
                                                    {['Days', 'Hours', 'Mins', 'Secs'][idx]}
                                                </div>
                                            </div>
                                            {idx < 3 && <div className="text-xl font-bold opacity-50 mt-1">:</div>}
                                        </React.Fragment>
                                    ))}
                                </div>
                            </div>

                            {/* Simulated Add to Cart */}
                            <div className="mt-6 space-y-3 opacity-30">
                                <div className="h-10 bg-gray-100 dark:bg-slate-800 rounded-lg w-full"></div>
                            </div>
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 text-center">Preview of the countdown timer on product page.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SalesCountdown;
