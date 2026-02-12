import React, { useState } from 'react';
import {
    ChevronLeft,
    Loader2,
    Save,
    User,
    Mail,
    Phone,
    MapPin,
    ArrowLeft
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useCreateCustomer, useUpdateCustomer } from '../hooks/useCustomers';

const AddCustomer = ({ onBack, customer = null }) => {
    const isEditing = !!customer;
    const createCustomer = useCreateCustomer();
    const updateCustomer = useUpdateCustomer();

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            first_name: customer?.first_name || '',
            last_name: customer?.last_name || '',
            email: customer?.email || '',
            phone: customer?.billing?.phone || '',
            address_1: customer?.billing?.address_1 || '',
            city: customer?.billing?.city || '',
            state: customer?.billing?.state || '',
            postcode: customer?.billing?.postcode || '',
            country: customer?.billing?.country || 'US',
            note: customer?.note || ''
        }
    });

    const isPending = createCustomer.isPending || updateCustomer.isPending;

    const onSubmit = (data) => {
        const payload = {
            email: data.email,
            first_name: data.first_name,
            last_name: data.last_name,
            billing: {
                first_name: data.first_name,
                last_name: data.last_name,
                email: data.email,
                phone: data.phone,
                address_1: data.address_1,
                city: data.city,
                state: data.state,
                postcode: data.postcode,
                country: data.country
            },
            shipping: {
                first_name: data.first_name,
                last_name: data.last_name,
                address_1: data.address_1,
                city: data.city,
                state: data.state,
                postcode: data.postcode,
                country: data.country
            }
        };

        if (isEditing) {
            updateCustomer.mutate({ id: customer.id, ...payload }, {
                onSuccess: () => onBack()
            });
        } else {
            createCustomer.mutate({
                ...payload,
                username: data.email.split('@')[0] + Math.floor(Math.random() * 1000)
            }, {
                onSuccess: () => onBack()
            });
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950">
            {/* Top Navigation */}
            <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-8 py-4 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                            {isEditing ? 'Edit Customer' : 'Add Customer'}
                        </h1>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onBack}
                            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors"
                        >
                            Discard
                        </button>
                        <button
                            onClick={handleSubmit(onSubmit)}
                            disabled={isPending}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm disabled:opacity-50"
                        >
                            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            {isEditing ? 'Update Customer' : 'Save Customer'}
                        </button>
                    </div>
                </div>
            </div>

            <main className="flex-1 p-8 overflow-y-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column (70%) */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Basic Information */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                            <div className="flex items-center gap-2 text-gray-900 dark:text-white border-b border-gray-100 dark:border-slate-800 pb-4">
                                <User size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Basic Information</label>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">First Name</label>
                                    <input
                                        {...register('first_name', { required: 'First name is required' })}
                                        className={`w-full px-4 py-2 bg-white dark:bg-slate-800 border ${errors.first_name
                                            ? 'border-red-300 dark:border-red-500/50 focus:ring-red-500/30 dark:focus:ring-red-500/30'
                                            : 'border-gray-200 dark:border-slate-700 focus:ring-[#2A5378] dark:focus:ring-[#F17450]'
                                            } rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-all focus:ring-2`}
                                        placeholder="Jane"
                                    />
                                    {errors.first_name && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.first_name.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Last Name</label>
                                    <input
                                        {...register('last_name', { required: 'Last name is required' })}
                                        className={`w-full px-4 py-2 bg-white dark:bg-slate-800 border ${errors.last_name
                                            ? 'border-red-300 dark:border-red-500/50 focus:ring-red-500/30 dark:focus:ring-red-500/30'
                                            : 'border-gray-200 dark:border-slate-700 focus:ring-[#2A5378] dark:focus:ring-[#F17450]'
                                            } rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-all focus:ring-2`}
                                        placeholder="Doe"
                                    />
                                    {errors.last_name && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.last_name.message}</p>}
                                </div>
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                                        <Mail size={12} /> Email Address
                                    </label>
                                    <input
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                                        })}
                                        className={`w-full px-4 py-2 bg-white dark:bg-slate-800 border ${errors.email
                                            ? 'border-red-300 dark:border-red-500/50 focus:ring-red-500/30 dark:focus:ring-red-500/30'
                                            : 'border-gray-200 dark:border-slate-700 focus:ring-[#2A5378] dark:focus:ring-[#F17450]'
                                            } rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none transition-all focus:ring-2`}
                                        placeholder="jane.doe@example.com"
                                    />
                                    {errors.email && <p className="text-xs text-red-500 dark:text-red-400 mt-1">{errors.email.message}</p>}
                                </div>
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider flex items-center gap-1">
                                        <Phone size={12} /> Phone Number
                                    </label>
                                    <input
                                        {...register('phone')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none transition-all"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Address Details */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                            <div className="flex items-center gap-2 text-gray-900 dark:text-white border-b border-gray-100 dark:border-slate-800 pb-4">
                                <MapPin size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address Details</label>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Street Address</label>
                                    <input
                                        {...register('address_1')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none transition-all"
                                        placeholder="123 Main St"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">City</label>
                                    <input
                                        {...register('city')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none transition-all"
                                        placeholder="New York"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Postcode</label>
                                    <input
                                        {...register('postcode')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none transition-all"
                                        placeholder="10001"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">State / Province</label>
                                    <input
                                        {...register('state')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none transition-all"
                                        placeholder="NY"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Country</label>
                                    <select
                                        {...register('country')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none transition-all cursor-pointer"
                                    >
                                        <option value="US">United States</option>
                                        <option value="CA">Canada</option>
                                        <option value="GB">United Kingdom</option>
                                        <option value="AU">Australia</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column (30%) */}
                    <div className="space-y-6">
                        {/* Note */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Customer Note</h2>
                            <textarea
                                {...register('note')}
                                rows={4}
                                placeholder="Add a note about this customer..."
                                className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none resize-none transition-all"
                            />
                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">Only you and other staff can see this.</p>
                        </div>

                        {/* Status/Subscription */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Email Marketing</h2>
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="marketing"
                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                />
                                <label htmlFor="marketing" className="text-sm text-gray-700 dark:text-gray-300">
                                    Customer agreed to receive marketing emails.
                                </label>
                            </div>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default AddCustomer;
