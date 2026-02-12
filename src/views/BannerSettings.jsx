import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    Save,
    Loader2,
    Megaphone,
    LayoutTemplate,
    Palette,
    MessageSquare,
    DollarSign,
    ArrowRight
} from 'lucide-react';
import { useMarketingSettings, useUpdateMarketingSettings } from '../hooks/useMarketing';

const BannerSettings = () => {
    const { data: settings, isLoading } = useMarketingSettings();
    const updateSettings = useUpdateMarketingSettings();
    const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();

    const currentSettings = settings?.announcement_banner || {};
    // console.log('Banner Settings:', currentSettings); // Removed debug log

    useEffect(() => {
        if (settings) {
            reset({
                enabled: currentSettings.enabled,
                goal_amount: currentSettings.goal_amount || 100,
                position: currentSettings.position || 'top',
                bg_color: currentSettings.bg_color || '#000000',
                text_color: currentSettings.text_color || '#ffffff',
                initial_message: currentSettings.initial_message || 'Free shipping on orders over {amount}!',
                progress_message: currentSettings.progress_message || 'Only {amount} left for free shipping!',
                achieved_message: currentSettings.achieved_message || 'Congratulations! You\'ve got free shipping!',
            });
        }
    }, [settings, reset]);

    const onSubmit = (data) => {
        updateSettings.mutate({
            announcement_banner: {
                ...data,
                // Ensure enabled is boolean or consistent
                enabled: data.enabled
            }
        }, {
            onSuccess: () => {
                alert('Settings saved successfully!');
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
    const initialMessage = watch('initial_message')?.replace('{amount}', '$' + watch('goal_amount'));

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Announcement Banner</h1>
                    <p className="text-slate-500 text-sm mt-1">Motivate customers to spend more by displaying a free shipping goal.</p>
                </div>
                <button
                    onClick={handleSubmit(onSubmit)}
                    disabled={updateSettings.isPending}
                    className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors shadow-sm disabled:opacity-70"
                >
                    {updateSettings.isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Settings */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Status Card */}
                    <div className={`p-6 rounded-2xl border transition-all ${watch('enabled') ? 'bg-blue-50/50 border-blue-100' : 'bg-white border-slate-200'}`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl bg-white shadow-sm ${watch('enabled') ? 'text-blue-600' : 'text-slate-400'}`}>
                                    <Megaphone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Enable Announcement Banner</h3>
                                    <p className="text-sm text-slate-500">Show the bar on your store frontend.</p>
                                </div>
                            </div>
                            <div className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ring-offset-2 ring-blue-500 focus:ring-2 bg-slate-200">
                                <input
                                    {...register('enabled')}
                                    type="checkbox"
                                    className="sr-only peer"
                                    id="fsb-toggle"
                                />
                                <label
                                    htmlFor="fsb-toggle"
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform cursor-pointer shadow-sm ${watch('enabled') ? 'translate-x-6' : 'translate-x-1'}`}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Goal & Position */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                            <LayoutTemplate size={18} className="text-blue-500" />
                            <h2 className="text-sm font-semibold">General Configuration</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Free Shipping Goal</label>
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                        <DollarSign size={14} />
                                    </div>
                                    <input
                                        {...register('goal_amount', { required: true })}
                                        type="number"
                                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all font-semibold"
                                        placeholder="100.00"
                                    />
                                </div>
                                <p className="text-[10px] text-slate-400">Cart total required for free shipping.</p>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Position</label>
                                <select
                                    {...register('position')}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all cursor-pointer"
                                >
                                    <option value="top">Top of Page</option>
                                    <option value="bottom">Bottom of Page</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                            <MessageSquare size={18} className="text-blue-500" />
                            <h2 className="text-sm font-semibold">Messages</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Initial Message</label>
                                <input
                                    {...register('initial_message')}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all"
                                    placeholder="Free shipping over {amount}!"
                                />
                                <p className="text-[10px] text-slate-400">Shown when cart is empty or low. Use <code>{'{amount}'}</code> for the goal.</p>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Progress Message</label>
                                <input
                                    {...register('progress_message')}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all"
                                    placeholder="Only {amount} left for free shipping!"
                                />
                                <p className="text-[10px] text-slate-400">Shown when customer adds items. Use <code>{'{amount}'}</code> for remaining amount.</p>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Achieved Message</label>
                                <input
                                    {...register('achieved_message')}
                                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all"
                                    placeholder="You've got free shipping!"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Appearance */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                            <Palette size={18} className="text-blue-500" />
                            <h2 className="text-sm font-semibold">Appearance</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Background Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        {...register('bg_color')}
                                        type="color"
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer"
                                    />
                                    <input
                                        {...register('bg_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all font-mono"
                                    />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Text Color</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        {...register('text_color')}
                                        type="color"
                                        className="h-10 w-14 p-0 border-0 rounded-lg cursor-pointer"
                                    />
                                    <input
                                        {...register('text_color')}
                                        type="text"
                                        className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-blue-50 focus:border-blue-500 transition-all font-mono"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Preview */}
                <div className="space-y-6">
                    <div className="sticky top-24">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Live Preview</h3>
                        <div className="bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
                            <div className="bg-slate-50 border-b border-slate-100 p-2 flex items-center gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                                </div>
                                <div className="flex-1 bg-white h-5 rounded-md border border-slate-200 mx-2"></div>
                            </div>

                            {/* Preview Window content */}
                            <div className="relative h-64 bg-slate-100 flex flex-col">
                                {/* The Bar */}
                                <div
                                    className={`w-full p-3 text-center text-sm font-bold shadow-md transition-all duration-300 absolute left-0 ${watch('position') === 'bottom' ? 'bottom-0' : 'top-0'}`}
                                    style={{ backgroundColor: bgColor, color: textColor }}
                                >
                                    {initialMessage}
                                </div>

                                {/* Placeholder Content */}
                                <div className="flex-1 p-6 flex flex-col justify-center items-center opacity-50 space-y-4">
                                    <div className="w-32 h-6 bg-slate-200 rounded-lg"></div>
                                    <div className="w-full max-w-xs h-32 bg-slate-200 rounded-xl"></div>
                                    <div className="w-2/3 h-4 bg-slate-200 rounded-lg"></div>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-slate-400 mt-4 text-center">Preview of how the bar will appear on your store.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BannerSettings;
