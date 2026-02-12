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
        <div className="flex flex-col min-h-screen bg-[#f6f6f7]">
            {/* Top Navigation */}
            <div className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onBack}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <h1 className="text-xl font-bold text-slate-900">{isEditing ? 'Edit Customer' : 'Add Customer'}</h1>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onBack}
                            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                            Discard
                        </button>
                        <button
                            onClick={handleSubmit(onSubmit)}
                            disabled={isPending}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors shadow-sm disabled:opacity-50"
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
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center gap-2 text-slate-900 border-b border-slate-100 pb-4">
                                <User size={18} className="text-blue-500" />
                                <h2 className="text-sm font-semibold">Basic Information</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">First Name</label>
                                    <input
                                        {...register('first_name', { required: 'First name is required' })}
                                        className={`w-full px-4 py-2 bg-white border ${errors.first_name ? 'border-red-300 focus:ring-red-50' : 'border-slate-200 focus:ring-blue-500'} rounded-lg text-sm outline-none transition-all focus:ring-2`}
                                        placeholder="Jane"
                                    />
                                    {errors.first_name && <p className="text-xs text-red-500 mt-1">{errors.first_name.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Last Name</label>
                                    <input
                                        {...register('last_name', { required: 'Last name is required' })}
                                        className={`w-full px-4 py-2 bg-white border ${errors.last_name ? 'border-red-300 focus:ring-red-50' : 'border-slate-200 focus:ring-blue-500'} rounded-lg text-sm outline-none transition-all focus:ring-2`}
                                        placeholder="Doe"
                                    />
                                    {errors.last_name && <p className="text-xs text-red-500 mt-1">{errors.last_name.message}</p>}
                                </div>
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider flex items-center gap-1">
                                        <Mail size={12} /> Email Address
                                    </label>
                                    <input
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                                        })}
                                        className={`w-full px-4 py-2 bg-white border ${errors.email ? 'border-red-300 focus:ring-red-50' : 'border-slate-200 focus:ring-blue-500'} rounded-lg text-sm outline-none transition-all focus:ring-2`}
                                        placeholder="jane.doe@example.com"
                                    />
                                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                                </div>
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider flex items-center gap-1">
                                        <Phone size={12} /> Phone Number
                                    </label>
                                    <input
                                        {...register('phone')}
                                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Address Details */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
                            <div className="flex items-center gap-2 text-slate-900 border-b border-slate-100 pb-4">
                                <MapPin size={18} className="text-blue-500" />
                                <h2 className="text-sm font-semibold">Address Details</h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Street Address</label>
                                    <input
                                        {...register('address_1')}
                                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="123 Main St"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">City</label>
                                    <input
                                        {...register('city')}
                                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="New York"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Postcode</label>
                                    <input
                                        {...register('postcode')}
                                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="10001"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">State / Province</label>
                                    <input
                                        {...register('state')}
                                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                                        placeholder="NY"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Country</label>
                                    <select
                                        {...register('country')}
                                        className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer"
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
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h2 className="text-sm font-semibold text-slate-900 mb-4">Customer Note</h2>
                            <textarea
                                {...register('note')}
                                rows={4}
                                placeholder="Add a note about this customer..."
                                className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                            />
                            <p className="text-xs text-slate-400 mt-2">Only you and other staff can see this.</p>
                        </div>

                        {/* Status/Subscription */}
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                            <h2 className="text-sm font-semibold text-slate-900">Email Marketing</h2>
                            <div className="flex items-center gap-3">
                                <input
                                    type="checkbox"
                                    id="marketing"
                                    className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor="marketing" className="text-sm text-slate-700">Customer agreed to receive marketing emails.</label>
                            </div>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default AddCustomer;
