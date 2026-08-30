import React, { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import {
    Save,
    Loader2,
    Truck,
    Gift,
    Tag,
    Package,
    Star,
    Sparkles,
    Zap,
    ShieldCheck,
    Heart,
    Target,
    MessageSquare,
    Palette,
    FileText,
    FolderTree,
    ShoppingBag,
    Check,
    ChevronDown,
    Search
} from 'lucide-react';
import { useMarketingSettings, useUpdateMarketingSettings } from '../hooks/useMarketing';
import { usePages } from '../hooks/usePages';
import { useProducts, useProductCategories } from '../hooks/useProducts';

const ICON_MAP = {
    truck: { icon: Truck, label: 'Truck' },
    gift: { icon: Gift, label: 'Gift' },
    tag: { icon: Tag, label: 'Tag' },
    package: { icon: Package, label: 'Package' },
    star: { icon: Star, label: 'Star' },
    sparkles: { icon: Sparkles, label: 'Sparkles' },
    zap: { icon: Zap, label: 'Flash' },
    shield: { icon: ShieldCheck, label: 'Shield' },
    heart: { icon: Heart, label: 'Heart' }
};

const COLOR_PRESETS = [
    { name: 'Soft Blue', bg: '#e0e7ff', text: '#1e3a8a', border: '#bfdbfe' },
    { name: 'Emerald', bg: '#d1fae5', text: '#065f46', border: '#a7f3d0' },
    { name: 'Sunset', bg: '#ffedd5', text: '#9a3412', border: '#fed7aa' },
    { name: 'Purple', bg: '#f3e8ff', text: '#6b21a8', border: '#e9d5ff' },
    { name: 'Dark Mode', bg: '#0f172a', text: '#f8fafc', border: '#334155' }
];

const PRESET_MESSAGES = [
    'Free shipping available on this item!',
    'Free shipping on all orders over $50!',
    'Eligible for FREE Express Shipping!',
    'Order now & get FREE Standard Shipping!'
];

const MultiSelectDropdown = ({ label, icon: Icon, options, selectedValues = [], onChange }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const isAllSelected = selectedValues.includes('all') || selectedValues.length === 0;

    const filteredOptions = options.filter(opt =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleOption = (val) => {
        if (val === 'all') {
            onChange(['all']);
            return;
        }

        let newSelected = selectedValues.filter(v => v !== 'all');
        if (newSelected.includes(val)) {
            newSelected = newSelected.filter(v => v !== val);
        } else {
            newSelected.push(val);
        }

        if (newSelected.length === 0) {
            newSelected = ['all'];
        }

        onChange(newSelected);
    };

    const itemNoun = label.replace('Target ', '');

    return (
        <div className="space-y-1.5 relative" ref={dropdownRef}>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                {Icon && <Icon size={14} className="text-gray-400" />}
                {label}
            </label>

            {/* Trigger Button */}
            <div
                onClick={() => setIsOpen(!isOpen)}
                className="w-full min-h-[42px] px-3 py-1.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-medium text-gray-900 dark:text-white outline-none cursor-pointer flex items-center justify-between gap-2 transition-all hover:border-gray-300 dark:hover:border-slate-600"
            >
                <div className="flex flex-wrap gap-1 items-center flex-1 min-w-0 py-0.5">
                    {isAllSelected ? (
                        <span className="px-2 py-0.5 bg-[#2A5378]/10 dark:bg-[#F17450]/10 text-[#2A5378] dark:text-[#F17450] rounded-md font-semibold text-[11px]">
                            All {itemNoun}s
                        </span>
                    ) : (
                        selectedValues.map(val => {
                            const opt = options.find(o => String(o.value) === String(val));
                            if (!opt) return null;
                            return (
                                <span key={val} className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-md text-[11px] font-medium">
                                    <span className="truncate max-w-[110px]">{opt.label}</span>
                                    <span
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleOption(val);
                                        }}
                                        className="hover:text-red-500 cursor-pointer font-bold ml-0.5"
                                    >
                                        ×
                                    </span>
                                </span>
                            );
                        })
                    )}
                </div>
                <ChevronDown size={14} className={`text-gray-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* Menu */}
            {isOpen && (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl shadow-xl z-50 p-2 space-y-2 max-h-60 overflow-hidden flex flex-col">
                    <div className="relative">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder={`Search ${itemNoun.toLowerCase()}s...`}
                            className="w-full pl-8 pr-3 py-1.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-xs text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-[#2A5378]"
                        />
                        <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    </div>

                    <div className="overflow-y-auto custom-scrollbar flex-1 space-y-0.5 pr-1">
                        <button
                            type="button"
                            onClick={() => toggleOption('all')}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${isAllSelected
                                ? 'bg-[#2A5378]/10 dark:bg-[#F17450]/10 text-[#2A5378] dark:text-[#F17450] font-bold'
                                : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300'
                                }`}
                        >
                            <span>All {itemNoun}s</span>
                            {isAllSelected && <Check size={14} />}
                        </button>

                        <div className="my-1 border-t border-gray-100 dark:border-slate-800" />

                        {filteredOptions.length === 0 ? (
                            <div className="p-3 text-center text-xs text-gray-400">No matching items</div>
                        ) : (
                            filteredOptions.map((opt) => {
                                const isChecked = !isAllSelected && selectedValues.includes(String(opt.value));
                                return (
                                    <button
                                        type="button"
                                        key={opt.value}
                                        onClick={() => toggleOption(String(opt.value))}
                                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors ${isChecked
                                            ? 'bg-[#2A5378]/10 dark:bg-[#F17450]/10 text-[#2A5378] dark:text-[#F17450] font-bold'
                                            : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300'
                                            }`}
                                    >
                                        <span className="truncate">{opt.label}</span>
                                        {isChecked && <Check size={14} />}
                                    </button>
                                );
                            })
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

const FreeShippingBar = () => {
    const { data: settings, isLoading: isLoadingSettings } = useMarketingSettings();
    const { data: pages = [] } = usePages();
    const { data: categories = [] } = useProductCategories();
    const { data: productsData } = useProducts({ per_page: 100 });
    const products = Array.isArray(productsData?.data) ? productsData.data : (Array.isArray(productsData) ? productsData : []);

    const updateSettings = useUpdateMarketingSettings();
    const { register, handleSubmit, reset, watch, setValue } = useForm();

    const currentSettings = settings?.free_shipping_progress_bar || {};

    useEffect(() => {
        if (settings) {
            let targetCats = currentSettings.target_categories;
            if (!Array.isArray(targetCats)) {
                targetCats = currentSettings.target_category ? [String(currentSettings.target_category)] : ['all'];
            }

            let targetProds = currentSettings.target_products;
            if (!Array.isArray(targetProds)) {
                targetProds = currentSettings.target_product ? [String(currentSettings.target_product)] : ['all'];
            }

            reset({
                enabled: currentSettings.enabled ?? true,
                display_on: currentSettings.display_on || 'all',
                target_categories: targetCats,
                target_products: targetProds,
                icon: currentSettings.icon || 'truck',
                message: currentSettings.message || currentSettings.initial_message || 'Free shipping available on this item!',
                bg_color: currentSettings.bg_color || '#e0e7ff',
                text_color: currentSettings.text_color || '#1e3a8a',
                border_color: currentSettings.border_color || '#bfdbfe',
            });
        }
    }, [settings, reset]);

    const onSubmit = (data) => {
        const targetCats = data.target_categories || ['all'];
        const targetProds = data.target_products || ['all'];

        updateSettings.mutate({
            free_shipping_progress_bar: {
                ...data,
                enabled: data.enabled,
                target_categories: targetCats,
                target_products: targetProds,
                target_category: targetCats[0] || 'all',
                target_product: targetProds[0] || 'all'
            }
        }, {
            onSuccess: () => {
                alert('Settings saved successfully!');
            }
        });
    };

    if (isLoadingSettings) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="animate-spin text-[#2A5378] dark:text-[#F17450]" size={36} />
            </div>
        );
    }

    const isEnabled = watch('enabled');
    const bgColor = watch('bg_color') || '#e0e7ff';
    const textColor = watch('text_color') || '#1e3a8a';
    const borderColor = watch('border_color') || '#bfdbfe';
    const selectedIconKey = watch('icon') || 'truck';
    const badgeMessage = watch('message') || 'Free shipping available on this item!';
    const SelectedIcon = ICON_MAP[selectedIconKey]?.icon || Truck;

    const selectedCategoryValues = watch('target_categories') || ['all'];
    const selectedProductValues = watch('target_products') || ['all'];

    const categoryOptions = categories.map(c => ({
        value: String(c.id),
        label: `${c.name} (${c.count || 0})`
    }));

    const productOptions = products.map(p => ({
        value: String(p.id),
        label: p.name
    }));

    const applyColorPreset = (preset) => {
        setValue('bg_color', preset.bg);
        setValue('text_color', preset.text);
        setValue('border_color', preset.border);
    };

    return (
        <div className="p-8 max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Free Shipping Badge</h1>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Display a customizable free shipping badge on targeted pages, categories, and products.</p>
                </div>
                <button
                    onClick={handleSubmit(onSubmit)}
                    disabled={updateSettings.isPending}
                    className="flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#2A5378] dark:bg-[#F17450] rounded-xl hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-all shadow-md hover:shadow-lg disabled:opacity-70"
                >
                    {updateSettings.isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Settings Controls */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Status Toggle Card */}
                    <div className={`p-6 rounded-2xl border transition-all duration-300 ${isEnabled
                        ? 'bg-[#2A5378]/5 dark:bg-[#F17450]/10 border-[#2A5378]/30 dark:border-[#F17450]/30 shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-700/80'
                        }`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-xl transition-colors ${isEnabled
                                    ? 'bg-[#2A5378] dark:bg-[#F17450] text-white shadow-md'
                                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-gray-500'
                                    }`}>
                                    <Truck size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 dark:text-white text-base">Enable Free Shipping Badge</h3>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Show the badge on configured pages, categories, and items.</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setValue('enabled', !isEnabled)}
                                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none ${isEnabled ? 'bg-[#2A5378] dark:bg-[#F17450]' : 'bg-gray-200 dark:bg-slate-700'
                                    }`}
                            >
                                <span
                                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform shadow-md ${isEnabled ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                />
                            </button>
                        </div>
                    </div>

                    {/* Display & Targeting Rules */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                            <Target size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                            <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Display & Targeting Rules</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {/* Target Page */}
                            <div className="space-y-1.5">
                                <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                                    <FileText size={14} className="text-gray-400" />
                                    Target Page
                                </label>
                                <select
                                    {...register('display_on')}
                                    className="w-full min-h-[42px] px-3.5 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-medium text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] transition-all cursor-pointer"
                                >
                                    <optgroup label="Standard Templates">
                                        <option value="all">All Pages</option>
                                        <option value="home">Home Page Only</option>
                                        <option value="product">Product Pages Only</option>
                                        <option value="shop">Shop Page Only</option>
                                        <option value="checkout">Cart & Checkout Pages Only</option>
                                    </optgroup>
                                    {pages.length > 0 && (
                                        <optgroup label="WordPress Pages">
                                            {pages.map((p) => {
                                                const title = p.title?.rendered
                                                    ? p.title.rendered.replace(/&#8211;/g, '-').replace(/&amp;/g, '&')
                                                    : `Page #${p.id}`;
                                                return (
                                                    <option key={p.id} value={String(p.id)}>
                                                        {title}
                                                    </option>
                                                );
                                            })}
                                        </optgroup>
                                    )}
                                </select>
                            </div>

                            {/* Multi-Select Target Category */}
                            <MultiSelectDropdown
                                label="Target Category"
                                icon={FolderTree}
                                options={categoryOptions}
                                selectedValues={selectedCategoryValues}
                                onChange={(vals) => setValue('target_categories', vals)}
                            />

                            {/* Multi-Select Target Product */}
                            <MultiSelectDropdown
                                label="Target Product"
                                icon={ShoppingBag}
                                options={productOptions}
                                selectedValues={selectedProductValues}
                                onChange={(vals) => setValue('target_products', vals)}
                            />
                        </div>
                    </div>

                    {/* Badge Content (Icon & Message) */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-4">
                            <MessageSquare size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                            <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Badge Content</h2>
                        </div>

                        {/* Icon Picker Grid */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Badge Icon</label>
                            <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
                                {Object.entries(ICON_MAP).map(([iconKey, item]) => {
                                    const IconComponent = item.icon;
                                    const isSelected = selectedIconKey === iconKey;
                                    return (
                                        <button
                                            type="button"
                                            key={iconKey}
                                            onClick={() => setValue('icon', iconKey)}
                                            className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${isSelected
                                                ? 'border-[#2A5378] dark:border-[#F17450] bg-[#2A5378]/10 dark:bg-[#F17450]/10 text-[#2A5378] dark:text-[#F17450] ring-2 ring-[#2A5378]/20 dark:ring-[#F17450]/20 font-bold shadow-sm'
                                                : 'border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/60 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700/80'
                                                }`}
                                        >
                                            <IconComponent size={20} />
                                            <span className="text-[10px] font-medium">{item.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Message Field & Quick Presets */}
                        <div className="space-y-3">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Badge Message</label>
                                <input
                                    {...register('message', { required: true })}
                                    className="w-full px-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-sm font-medium text-gray-900 dark:text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] transition-all"
                                    placeholder="Free shipping available on this item!"
                                />
                            </div>

                            {/* Preset Message Chips */}
                            <div className="space-y-1.5">
                                <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Quick Suggestions:</span>
                                <div className="flex flex-wrap gap-2">
                                    {PRESET_MESSAGES.map((msg, idx) => (
                                        <button
                                            type="button"
                                            key={idx}
                                            onClick={() => setValue('message', msg)}
                                            className="px-2.5 py-1 text-xs bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg transition-colors border border-gray-200 dark:border-slate-700"
                                        >
                                            + {msg}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Appearance & Color Customization */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-200 dark:border-slate-700/80 shadow-sm space-y-6">
                        <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4">
                            <div className="flex items-center gap-2">
                                <Palette size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <h2 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Appearance Styling</h2>
                            </div>
                            <span className="text-xs text-gray-400">Color Presets</span>
                        </div>

                        {/* Color Preset Palette Buttons */}
                        <div className="flex flex-wrap items-center gap-2">
                            {COLOR_PRESETS.map((preset, idx) => (
                                <button
                                    type="button"
                                    key={idx}
                                    onClick={() => applyColorPreset(preset)}
                                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-700 text-xs font-medium text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-slate-500 transition-all bg-white dark:bg-slate-800 shadow-sm"
                                >
                                    <span
                                        className="w-3.5 h-3.5 rounded-full border border-black/10 inline-block"
                                        style={{ backgroundColor: preset.bg }}
                                    />
                                    {preset.name}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {/* Background Color */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Background</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('bg_color') || '#e0e7ff'}
                                        onChange={(e) => setValue('bg_color', e.target.value)}
                                        className="h-10 w-12 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('bg_color')}
                                        type="text"
                                        className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-mono text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>

                            {/* Text & Icon Color */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Text & Icon</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('text_color') || '#1e3a8a'}
                                        onChange={(e) => setValue('text_color', e.target.value)}
                                        className="h-10 w-12 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('text_color')}
                                        type="text"
                                        className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-mono text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>

                            {/* Border Color */}
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Border</label>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={watch('border_color') || '#bfdbfe'}
                                        onChange={(e) => setValue('border_color', e.target.value)}
                                        className="h-10 w-12 p-0 border-0 rounded-lg cursor-pointer bg-transparent"
                                    />
                                    <input
                                        {...register('border_color')}
                                        type="text"
                                        className="flex-1 px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-mono text-gray-900 dark:text-white"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Live Preview Window */}
                <div className="space-y-6">
                    <div className="sticky top-24">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-4">Live Preview</h3>
                        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700/80 rounded-xl shadow-lg dark:shadow-2xl overflow-hidden">
                            {/* Simulated Browser Bar */}
                            <div className="bg-gray-50 dark:bg-slate-800 border-b border-gray-100 dark:border-slate-700 p-2 flex items-center gap-2">
                                <div className="flex gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-400 dark:bg-red-500/70"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400 dark:bg-amber-500/70"></div>
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-400 dark:bg-green-500/70"></div>
                                </div>
                                <div className="flex-1 bg-white dark:bg-slate-950 h-5 rounded-md border border-gray-200 dark:border-slate-700 mx-2"></div>
                            </div>

                            {/* Preview Window content */}
                            <div className="p-6 bg-gray-50/50 dark:bg-slate-950/40 space-y-4">
                                {/* Simulated Product Info */}
                                <div className="space-y-2 opacity-40">
                                    <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded w-3/4"></div>
                                    <div className="h-5 bg-gray-200 dark:bg-slate-700 rounded w-1/3"></div>
                                </div>

                                {/* Rendered Live Badge Component */}
                                <div
                                    className="rounded-xl px-4 py-3 flex items-center gap-3 border shadow-sm transition-all duration-300"
                                    style={{
                                        backgroundColor: bgColor,
                                        color: textColor,
                                        borderColor: borderColor
                                    }}
                                >
                                    <div className="p-1.5 rounded-lg bg-black/5 dark:bg-white/10 flex-shrink-0">
                                        <SelectedIcon size={18} className="text-inherit" />
                                    </div>
                                    <span className="font-semibold text-xs leading-snug">
                                        {badgeMessage}
                                    </span>
                                </div>

                                {/* Simulated Add to Cart Button */}
                                <div className="pt-2 opacity-30">
                                    <div className="h-10 bg-gray-200 dark:bg-slate-700 rounded-xl w-full"></div>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 text-center">Preview of the badge component on your store.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FreeShippingBar;
