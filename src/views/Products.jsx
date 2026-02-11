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
            case 'publish': return { label: 'Active', style: 'bg-emerald-50 text-emerald-700 border-emerald-100' };
            case 'draft': return { label: 'Draft', style: 'bg-slate-50 text-slate-600 border-slate-100' };
            case 'private': return { label: 'Archived', style: 'bg-orange-50 text-orange-700 border-orange-100' };
            case 'pending': return { label: 'Pending', style: 'bg-blue-50 text-blue-700 border-blue-100' };
            default: return { label: status, style: 'bg-slate-50 text-slate-600 border-slate-100' };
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
                <h1 className="text-2xl font-bold text-slate-900">Products</h1>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                        <Upload size={16} />
                        Import
                    </button>
                    <button
                        onClick={onAddProduct}
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm"
                    >
                        <Plus size={16} />
                        Add Product
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden text-slate-700">
                {/* Tabs */}
                <div className="flex border-b border-slate-100 px-4">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-4 text-sm font-medium border-b-2 transition-all ${activeTab === tab
                                ? 'border-blue-600 text-blue-600'
                                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-200'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Filters/Search */}
                <div className="p-4 flex flex-wrap gap-3 items-center bg-slate-50/50">
                    <div className="relative flex-1 min-w-[300px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                        <Package size={16} className="text-slate-400" />
                        Product Type
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                        <User size={16} className="text-slate-400" />
                        Vendor
                    </button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                        <Tag size={16} className="text-slate-400" />
                        Tagged with
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] flex flex-col">
                    {isLoading ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400">
                            <Loader2 className="w-8 h-8 animate-spin mb-4 text-blue-600" />
                            <p className="text-sm font-medium">Fetching your products...</p>
                        </div>
                    ) : isError ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400 text-center">
                            <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                            <h3 className="text-slate-900 font-semibold mb-1">Failed to load products</h3>
                            <p className="text-sm max-w-xs">{error.message}</p>
                        </div>
                    ) : products?.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-slate-400 text-center">
                            <Package className="w-12 h-12 text-slate-200 mb-4" />
                            <h3 className="text-slate-900 font-semibold mb-1">No products found</h3>
                            <p className="text-sm max-w-xs">Try adjusting your filters or add a new product to get started.</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100">
                                    <th className="w-12 px-6 py-4"><input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" /></th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Product</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Inventory</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Vendor</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Price</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {products?.map(product => {
                                    const statusUI = getStatusUI(product.status);
                                    const mainImage = product.images?.[0]?.src || 'https://via.placeholder.com/100?text=No+Image';

                                    return (
                                        <tr
                                            key={product.id}
                                            onClick={() => onEditProduct(product)}
                                            className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                                        >
                                            <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                                                <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-lg border border-slate-100 overflow-hidden bg-slate-50 flex-shrink-0">
                                                        <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="min-w-0">
                                                        <div className="font-semibold text-slate-900 truncate hover:text-blue-600 transition-colors cursor-pointer">{product.name}</div>
                                                        <div className="text-xs text-slate-400 mt-0.5 font-mono">SKU: {product.sku || 'N/A'}</div>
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
                                                <span className={`text-sm ${product.stock_status === 'outofstock' ? 'text-red-600 font-medium' : product.stock_quantity <= 5 ? 'text-orange-600 font-medium' : 'text-slate-600'}`}>
                                                    {product.manage_stock ? `${product.stock_quantity || 0} in stock` : product.stock_status === 'instock' ? 'In Stock' : 'Out of Stock'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-500 capitalize">{product.type}</td>
                                            <td className="px-6 py-4 text-sm text-slate-600">Store</td>
                                            <td className="px-6 py-4 text-sm font-semibold text-slate-900 text-right">{formatCurrency(product.price)}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Footer / Pagination */}
                <div className="p-4 flex items-center justify-between bg-slate-50/30 border-t border-slate-100">
                    <div className="text-sm text-slate-500">
                        {products ? (
                            <>Showing <span className="font-medium text-slate-700">1-{products.length}</span> of <span className="font-medium text-slate-700">many</span> products</>
                        ) : 'Loading...'}
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 border border-slate-200 rounded-md bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-all disabled:opacity-50" disabled>
                            <ChevronLeft size={18} />
                        </button>
                        <button className="p-2 border border-slate-200 rounded-md bg-white hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-all">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
