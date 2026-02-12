import React from 'react';
import { useForm } from 'react-hook-form';
import { X, Loader2, User, Mail, Phone, MapPin } from 'lucide-react';
import { useCreateCustomer } from '../hooks/useCustomers';

const CreateCustomerModal = ({ isOpen, onClose }) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const createCustomer = useCreateCustomer();

    const onSubmit = (data) => {
        createCustomer.mutate({
            email: data.email,
            first_name: data.first_name,
            last_name: data.last_name,
            username: data.email.split('@')[0] + Math.floor(Math.random() * 1000), // WP requires username or it generates one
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
        }, {
            onSuccess: () => {
                reset();
                onClose();
            }
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Add New Customer</h2>
                        <p className="text-sm text-slate-500">Create a new customer profile for your store.</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form id="create-customer-form" onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto">
                    <div className="p-6 space-y-8">
                        {/* Section: Basic Information */}
                        <section>
                            <div className="flex items-center gap-2 mb-4 text-slate-900">
                                <User size={18} className="text-blue-500" />
                                <h3 className="font-semibold">Basic Information</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">First Name</label>
                                    <input
                                        {...register('first_name', { required: 'First name is required' })}
                                        className={`w-full px-4 py-2.5 bg-slate-50 border ${errors.first_name ? 'border-red-300 ring-red-50' : 'border-slate-200 focus:border-blue-500 ring-blue-50'} rounded-xl outline-none transition-all focus:ring-4 text-sm`}
                                        placeholder="Jane"
                                    />
                                    {errors.first_name && <p className="text-xs text-red-500 font-medium">{errors.first_name.message}</p>}
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Last Name</label>
                                    <input
                                        {...register('last_name', { required: 'Last name is required' })}
                                        className={`w-full px-4 py-2.5 bg-slate-50 border ${errors.last_name ? 'border-red-300 ring-red-50' : 'border-slate-200 focus:border-blue-500 ring-blue-50'} rounded-xl outline-none transition-all focus:ring-4 text-sm`}
                                        placeholder="Doe"
                                    />
                                    {errors.last_name && <p className="text-xs text-red-500 font-medium">{errors.last_name.message}</p>}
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
                                        className={`w-full px-4 py-2.5 bg-slate-50 border ${errors.email ? 'border-red-300 ring-red-50' : 'border-slate-200 focus:border-blue-500 ring-blue-50'} rounded-xl outline-none transition-all focus:ring-4 text-sm`}
                                        placeholder="jane.doe@example.com"
                                    />
                                    {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>}
                                </div>
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider flex items-center gap-1">
                                        <Phone size={12} /> Phone Number
                                    </label>
                                    <input
                                        {...register('phone')}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all focus:ring-4 focus:ring-blue-500 focus:border-blue-500 ring-blue-50 text-sm"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Section: Address */}
                        <section>
                            <div className="flex items-center gap-2 mb-4 text-slate-900 border-t border-slate-100 pt-6">
                                <MapPin size={18} className="text-blue-500" />
                                <h3 className="font-semibold">Address Details</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5 md:col-span-2">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Street Address</label>
                                    <input
                                        {...register('address_1')}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all focus:ring-4 focus:ring-blue-500 focus:border-blue-500 ring-blue-50 text-sm"
                                        placeholder="123 Main St"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">City</label>
                                    <input
                                        {...register('city')}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all focus:ring-4 focus:ring-blue-500 focus:border-blue-500 ring-blue-50 text-sm"
                                        placeholder="New York"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Postcode</label>
                                    <input
                                        {...register('postcode')}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all focus:ring-4 focus:ring-blue-500 focus:border-blue-500 ring-blue-50 text-sm"
                                        placeholder="10001"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">State / Province</label>
                                    <input
                                        {...register('state')}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all focus:ring-4 focus:ring-blue-500 focus:border-blue-500 ring-blue-50 text-sm"
                                        placeholder="NY"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Country</label>
                                    <input
                                        {...register('country')}
                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all focus:ring-4 focus:ring-blue-500 focus:border-blue-500 ring-blue-50 text-sm"
                                        placeholder="US"
                                    />
                                </div>
                            </div>
                        </section>
                    </div>
                </form>

                {/* Footer */}
                <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 sticky bottom-0 z-10">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
                        disabled={createCustomer.isPending}
                    >
                        Cancel
                    </button>
                    <button
                        form="create-customer-form"
                        type="submit"
                        disabled={createCustomer.isPending}
                        className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 disabled:opacity-70 flex items-center gap-2"
                    >
                        {createCustomer.isPending ? (
                            <>
                                <Loader2 size={18} className="animate-spin" />
                                Creating...
                            </>
                        ) : 'Create Customer'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CreateCustomerModal;
