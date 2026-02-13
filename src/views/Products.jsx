import React, { useState } from 'react';
import {
    Search,
    Plus,
    Upload,
    ChevronLeft,
    ChevronRight,
    Tag,
    User,
    Package,
    Loader2,
    AlertCircle
} from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

const Products = ({ onAddProduct, onEditProduct }) => {
    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const tabs = ['All', 'Active', 'Draft', 'Archived'];

    // Map tab to WooCommerce status
    const statusMap = {
        'All': undefined, // 'All' tab doesn't filter by status
        'Active': 'publish',
        'Draft': 'draft',
        'Archived': 'private' // WooCommerce doesn't have "Archived", typically private or draft
    };

    const { data: products, isLoading, isError, error } = useProducts({
        status: statusMap[activeTab],
        search: searchQuery || undefined
    });

    const getStatusUI = (status) => {
        switch (status) {
            case 'publish':
                return {
                    label: 'Published',
                    style: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
                };
            case 'draft':
                return {
                    label: 'Draft',
                    style: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-300 dark:border-slate-500/20'
                };
            case 'pending':
                return {
                    label: 'Pending',
                    style: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/10 dark:text-orange-400 dark:border-orange-500/20'
                };
            case 'private':
                return {
                    label: 'Private',
                    style: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/10 dark:text-purple-400 dark:border-purple-500/20'
                };
            default:
                return {
                    label: status,
                    style: 'bg-gray-50 text-gray-600 border-gray-200 dark:bg-gray-500/5 dark:text-gray-300 dark:border-gray-500/20'
                };
        }
    };

    const formatCurrency = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD', // Ideally fetch from Woo settings
        }).format(price || 0);
    };

    return (
        <div className="p-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Products</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors shadow-sm">
                        <Upload size={16} className="text-gray-500 dark:text-gray-400" />
                        Import
                    </button>
                    <button
                        onClick={onAddProduct}
                        className="flex items-center gap-2 px-4 py-2 bg-[#2A5378] dark:bg-[#F17450] text-white rounded-lg text-sm font-medium hover:bg-[#2A5378]/90 dark:hover:bg-[#e06640] transition-colors shadow-sm"
                    >
                        <Plus size={16} />
                        Add Product
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl overflow-hidden text-gray-700 dark:text-gray-300">
                {/* Tabs */}
                <div className="flex border-b border-gray-100 dark:border-slate-800 px-4">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-4 text-sm font-medium border-b-2 transition-all ${activeTab === tab
                                ? 'border-blue-600 dark:border-[#F17450] text-blue-600 dark:text-[#F17450]'
                                : 'border-transparent text-gray-500 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-200 dark:hover:border-slate-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Filters/Search */}
                <div className="p-4 flex flex-wrap gap-3 items-center bg-gray-50/50 dark:bg-slate-800/40">
                    <div className="relative flex-1 min-w-[300px]">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#F17450] focus:border-blue-500 dark:focus:border-[#F17450] transition-all outline-none"
                        />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" size={18} />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors">
                        <Package size={16} className="text-gray-400 dark:text-gray-500" />
                        Product Type
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors">
                        <User size={16} className="text-gray-400 dark:text-gray-500" />
                        Vendor
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors">
                        <Tag size={16} className="text-gray-400 dark:text-gray-500" />
                        Tagged with
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] flex flex-col">
                    {isLoading ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500">
                            <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-600 dark:text-[#F17450]" />
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Fetching your products...</p>
                        </div>
                    ) : isError ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500 text-center">
                            <AlertCircle className="w-12 h-12 text-red-500 dark:text-red-400 mb-4" />
                            <h3 className="text-gray-900 dark:text-white font-semibold mb-1">Failed to load products</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">{error.message}</p>
                        </div>
                    ) : products?.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-gray-400 dark:text-gray-500 text-center">
                            <Package className="w-12 h-12 text-gray-200 dark:text-slate-700 mb-4" />
                            <h3 className="text-gray-900 dark:text-white font-semibold mb-1">No products found</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">Try adjusting your filters or add a new product to get started.</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-100 dark:border-slate-800">
                                    <th className="w-12 px-6 py-4">
                                        <input
                                            type="checkbox"
                                            className="rounded border-gray-300 dark:border-slate-600 text-blue-600 dark:text-[#F17450] focus:ring-blue-500 dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                        />
                                    </th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Product</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Inventory</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Vendor</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-right">Price</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                                {products?.map(product => {
                                    const statusUI = getStatusUI(product.status);
                                    const mainImage = product.images?.[0]?.src || 'https://via.placeholder.com/100?text=No+Image';

                                    return (
                                        <tr
                                            key={product.id}
                                            onClick={() => onEditProduct(product)}
                                            className="hover:bg-gray-50/80 dark:hover:bg-slate-800/60 transition-colors group cursor-pointer"
                                        >
                                            <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                                <input
                                                    type="checkbox"
                                                    className="rounded border-gray-300 dark:border-slate-600 text-blue-600 dark:text-[#F17450] focus:ring-blue-500 dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-lg border border-gray-100 dark:border-slate-800 overflow-hidden bg-gray-50 dark:bg-slate-800 flex-shrink-0">
                                                        <img
                                                            src={mainImage}
                                                            alt={product.name}
                                                            className="w-full h-full object-cover"
                                                            onError={(e) => e.target.src = 'https://via.placeholder.com/100?text=No+Image'}
                                                        />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="font-semibold text-gray-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-[#F17450] transition-colors cursor-pointer">
                                                            {product.name}
                                                        </div>
                                                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 font-mono">
                                                            SKU: {product.sku || 'N/A'}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusUI.style}`}>
                                                    <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
                                                    {statusUI.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`text-sm ${product.stock_status === 'outofstock'
                                                    ? 'text-red-600 dark:text-red-400 font-medium'
                                                    : product.stock_quantity <= 5 && product.stock_quantity > 0
                                                        ? 'text-orange-600 dark:text-orange-400 font-medium'
                                                        : 'text-gray-600 dark:text-gray-400'
                                                    }`}>
                                                    {product.manage_stock
                                                        ? `${product.stock_quantity || 0} in stock`
                                                        : product.stock_status === 'instock'
                                                            ? 'In Stock'
                                                            : 'Out of Stock'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400 capitalize">{product.type || 'simple'}</td>
                                            <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">Store</td>
                                            <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white text-right">
                                                {formatCurrency(product.price)}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Footer / Pagination */}
                <div className="p-4 flex items-center justify-between bg-gray-50/30 dark:bg-slate-800/40 border-t border-gray-100 dark:border-slate-800">
                    <div className="text-sm text-gray-500 dark:text-gray-500">
                        {products ? (
                            <>Showing <span className="font-medium text-gray-700 dark:text-gray-300">1-{products.length}</span> of <span className="font-medium text-gray-700 dark:text-gray-300">many</span> products</>
                        ) : 'Loading...'}
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            className="p-2 border border-gray-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700/60 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-all disabled:opacity-50"
                            disabled
                        >
                            <ChevronLeft size={18} />
                        </button>
                        <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700/60 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-all">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
