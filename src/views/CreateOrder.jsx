import React, { useState } from 'react';
import {
    ChevronLeft,
    Search,
    Plus,
    X,
    User,
    ShoppingBag,
    CreditCard,
    Save,
    Loader2,
    Check,
    MapPin,
    FileText
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '../utils/api';
import { useCreateOrder } from '../hooks/useOrders';
import { useProducts } from '../hooks/useProducts';
import { useCustomers } from '../hooks/useCustomers';

const CreateOrder = ({ onBack }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [productSearch, setProductSearch] = useState('');
    const [lineItems, setLineItems] = useState([]);
    const [sameAsBilling, setSameAsBilling] = useState(true);

    const createOrderMutation = useCreateOrder();

    // Query products for line items selection
    const { data: productsData } = useProducts({ search: productSearch || undefined, per_page: 10 });
    const products = productsData?.data || (Array.isArray(productsData) ? productsData : []);

    // Query existing customers
    const { data: customersData } = useCustomers({ per_page: 20 });
    const customers = customersData || [];

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
        defaultValues: {
            status: 'processing',
            payment_method: 'cod',
            set_paid: true,
            first_name: '',
            last_name: '',
            email: '',
            phone: '',
            address_1: '',
            city: '',
            state: '',
            postcode: '',
            country: 'US',
            customer_note: ''
        }
    });

    const handleSelectCustomer = (customerIdStr) => {
        const id = Number(customerIdStr);
        if (!id) {
            setSelectedCustomer(null);
            return;
        }
        const cust = customers.find(c => c.id === id);
        if (cust) {
            setSelectedCustomer(cust);
            setValue('first_name', cust.first_name || cust.name?.split(' ')[0] || '');
            setValue('last_name', cust.last_name || cust.name?.split(' ').slice(1).join(' ') || '');
            setValue('email', cust.email || '');
            setValue('phone', cust.billing?.phone || '');
            setValue('address_1', cust.billing?.address_1 || '');
            setValue('city', cust.billing?.city || '');
            setValue('state', cust.billing?.state || '');
            setValue('postcode', cust.billing?.postcode || '');
            setValue('country', cust.billing?.country || 'US');
        }
    };

    const handleAddProductToOrder = (prod) => {
        const existingIndex = lineItems.findIndex(item => item.product_id === prod.id);
        if (existingIndex > -1) {
            const updated = [...lineItems];
            updated[existingIndex].quantity += 1;
            setLineItems(updated);
        } else {
            const image = prod.images?.[0]?.src || 'https://via.placeholder.com/80?text=No+Image';
            setLineItems([
                ...lineItems,
                {
                    product_id: prod.id,
                    name: prod.name,
                    price: parseFloat(prod.price || prod.regular_price || 0),
                    quantity: 1,
                    image: image
                }
            ]);
        }
        setProductSearch('');
    };

    const handleQuantityChange = (productId, newQty) => {
        if (newQty <= 0) {
            handleRemoveItem(productId);
            return;
        }
        setLineItems(lineItems.map(item =>
            item.product_id === productId ? { ...item, quantity: newQty } : item
        ));
    };

    const handleRemoveItem = (productId) => {
        setLineItems(lineItems.filter(item => item.product_id !== productId));
    };

    const subtotal = lineItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    const onSubmit = async (data) => {
        if (lineItems.length === 0) {
            alert('Please add at least one product to the order.');
            return;
        }

        setIsSubmitting(true);
        try {
            const paymentTitles = {
                'cod': 'Cash on Delivery',
                'bacs': 'Direct Bank Transfer',
                'cheque': 'Check Payments',
                'manual': 'Manual Payment'
            };

            const orderPayload = {
                customer_id: selectedCustomer ? selectedCustomer.id : 0,
                status: data.status,
                payment_method: data.payment_method,
                payment_method_title: paymentTitles[data.payment_method] || 'Manual Payment',
                set_paid: data.set_paid,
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
                shipping: sameAsBilling ? {
                    first_name: data.first_name,
                    last_name: data.last_name,
                    address_1: data.address_1,
                    city: data.city,
                    state: data.state,
                    postcode: data.postcode,
                    country: data.country
                } : {
                    first_name: data.shipping_first_name || data.first_name,
                    last_name: data.shipping_last_name || data.last_name,
                    address_1: data.shipping_address_1 || data.address_1,
                    city: data.shipping_city || data.city,
                    state: data.shipping_state || data.state,
                    postcode: data.shipping_postcode || data.postcode,
                    country: data.shipping_country || data.country
                },
                line_items: lineItems.map(item => ({
                    product_id: item.product_id,
                    quantity: item.quantity
                })),
                customer_note: data.customer_note
            };

            await createOrderMutation.mutateAsync(orderPayload);
            alert('Order created successfully!');
            onBack();
        } catch (err) {
            console.error('Error creating order:', err);
            alert('Failed to create order: ' + err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950">
            {/* Top Bar */}
            <div className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 px-8 py-4 sticky top-0 z-10">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            onClick={onBack}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                                Create Order
                            </h1>
                            <p className="text-xs text-gray-400 dark:text-gray-500">Create an order on behalf of a customer</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={onBack}
                            className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors"
                        >
                            Discard
                        </button>
                        <button
                            type="button"
                            onClick={handleSubmit(onSubmit)}
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#2A5378] dark:bg-[#F17450] rounded-lg hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm disabled:opacity-50"
                        >
                            {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                            Save Order
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Form */}
            <main className="flex-1 p-8 overflow-y-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column (Line Items & Payment) */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Products Selection */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
                                <h2 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    <ShoppingBag size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                    Order Items
                                </h2>
                                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                                    {lineItems.length} {lineItems.length === 1 ? 'item' : 'items'}
                                </span>
                            </div>

                            {/* Product Search Input */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search products to add..."
                                    value={productSearch}
                                    onChange={(e) => setProductSearch(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none"
                                />
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />

                                {/* Search Results Dropdown */}
                                {productSearch.trim() && (
                                    <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl shadow-xl z-20 max-h-60 overflow-y-auto divide-y divide-gray-100 dark:divide-slate-800">
                                        {products.length > 0 ? (
                                            products.map(prod => (
                                                <div
                                                    key={prod.id}
                                                    onClick={() => handleAddProductToOrder(prod)}
                                                    className="p-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-800/80 cursor-pointer transition-colors"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <img
                                                            src={prod.images?.[0]?.src || 'https://via.placeholder.com/40'}
                                                            alt=""
                                                            className="w-10 h-10 rounded object-cover bg-gray-100 border border-gray-100 dark:border-slate-800"
                                                        />
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900 dark:text-white">{prod.name}</div>
                                                            <div className="text-xs text-gray-400 dark:text-gray-500">SKU: {prod.sku || 'N/A'}</div>
                                                        </div>
                                                    </div>
                                                    <div className="text-sm font-bold text-gray-900 dark:text-white">
                                                        ${prod.price || prod.regular_price || 0}
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="p-4 text-center text-xs text-gray-400">No products found</div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Added Products Table */}
                            {lineItems.length > 0 ? (
                                <div className="divide-y divide-gray-100 dark:divide-slate-800 border-t border-gray-100 dark:border-slate-800 pt-2">
                                    {lineItems.map((item) => (
                                        <div key={item.product_id} className="py-3 flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-12 h-12 rounded-lg object-cover bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 flex-shrink-0"
                                                />
                                                <div className="min-w-0">
                                                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">{item.name}</h4>
                                                    <p className="text-xs text-gray-400 dark:text-gray-500">${item.price.toFixed(2)} each</p>
                                                </div>
                                            </div>

                                            {/* Quantity Controls */}
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleQuantityChange(item.product_id, item.quantity - 1)}
                                                    className="w-7 h-7 rounded border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center justify-center transition-colors"
                                                >
                                                    -
                                                </button>
                                                <span className="w-8 text-center text-sm font-semibold text-gray-900 dark:text-white">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleQuantityChange(item.product_id, item.quantity + 1)}
                                                    className="w-7 h-7 rounded border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center justify-center transition-colors"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            <div className="w-20 text-right text-sm font-bold text-gray-900 dark:text-white">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => handleRemoveItem(item.product_id)}
                                                className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                                            >
                                                <X size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-xl bg-gray-50/50 dark:bg-slate-800/30">
                                    <ShoppingBag className="mx-auto w-10 h-10 text-gray-300 dark:text-slate-700 mb-2" />
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">No items added yet</p>
                                    <p className="text-xs text-gray-400 dark:text-gray-500">Search above to add products to this order.</p>
                                </div>
                            )}
                        </div>

                        {/* Payment & Order Status */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <CreditCard size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                Payment & Status
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Payment Method</label>
                                    <select
                                        {...register('payment_method')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer"
                                    >
                                        <option value="cod">Cash on Delivery (COD)</option>
                                        <option value="bacs">Direct Bank Transfer</option>
                                        <option value="cheque">Check Payments</option>
                                        <option value="manual">Manual Payment</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Order Status</label>
                                    <select
                                        {...register('status')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer"
                                    >
                                        <option value="processing">Processing (Paid)</option>
                                        <option value="pending">Pending Payment</option>
                                        <option value="on-hold">On Hold</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 pt-2">
                                <input
                                    type="checkbox"
                                    id="set_paid"
                                    {...register('set_paid')}
                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800 cursor-pointer"
                                />
                                <label htmlFor="set_paid" className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                                    Mark as Paid immediately
                                </label>
                            </div>
                        </div>

                        {/* Customer Note */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <FileText size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                Order Note
                            </h2>
                            <textarea
                                {...register('customer_note')}
                                placeholder="Add optional note for customer or admin reference..."
                                rows={3}
                                className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none resize-none"
                            />
                        </div>
                    </div>

                    {/* Right Column (Customer & Addresses & Summary) */}
                    <div className="space-y-6">
                        {/* Customer Selection */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <User size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                Customer
                            </h2>

                            <div>
                                <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Select Existing Customer</label>
                                <select
                                    onChange={(e) => handleSelectCustomer(e.target.value)}
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer"
                                >
                                    <option value="">Guest Customer / New</option>
                                    {Array.isArray(customers) && customers.map(c => (
                                        <option key={c.id} value={c.id}>
                                            {c.first_name ? `${c.first_name} ${c.last_name}` : c.name || c.email} ({c.email})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-100 dark:border-slate-800">
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">First Name *</label>
                                    <input
                                        {...register('first_name', { required: true })}
                                        placeholder="John"
                                        className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                    />
                                    {errors.first_name && <span className="text-[10px] text-red-500">Required</span>}
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Last Name *</label>
                                    <input
                                        {...register('last_name', { required: true })}
                                        placeholder="Doe"
                                        className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                    />
                                    {errors.last_name && <span className="text-[10px] text-red-500">Required</span>}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label>
                                <input
                                    {...register('email', { required: true })}
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                />
                                {errors.email && <span className="text-[10px] text-red-500">Email is required</span>}
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                                <input
                                    {...register('phone')}
                                    placeholder="+1 555-019-2834"
                                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                />
                            </div>
                        </div>

                        {/* Billing Address */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <MapPin size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                Billing Address
                            </h2>

                            <div>
                                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Address Line 1</label>
                                <input
                                    {...register('address_1')}
                                    placeholder="123 Main Street"
                                    className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">City</label>
                                    <input
                                        {...register('city')}
                                        placeholder="City"
                                        className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">State / Region</label>
                                    <input
                                        {...register('state')}
                                        placeholder="State"
                                        className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Postcode</label>
                                    <input
                                        {...register('postcode')}
                                        placeholder="10001"
                                        className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Country</label>
                                    <input
                                        {...register('country')}
                                        placeholder="US"
                                        className="w-full px-3 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Order Summary</h2>

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                                    <span>Shipping</span>
                                    <span className="font-medium text-emerald-600 dark:text-emerald-400">Free</span>
                                </div>
                                <div className="border-t border-gray-100 dark:border-slate-800 pt-2 flex justify-between text-base font-bold text-gray-900 dark:text-white">
                                    <span>Total</span>
                                    <span className="text-[#2A5378] dark:text-[#F17450]">${subtotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleSubmit(onSubmit)}
                                disabled={isSubmitting || lineItems.length === 0}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#2A5378] dark:bg-[#F17450] rounded-xl hover:bg-[#1e3e5a] dark:hover:bg-[#e06640] transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />}
                                {isSubmitting ? 'Creating Order...' : 'Create Order'}
                            </button>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default CreateOrder;
