import React, { useState, useEffect } from 'react';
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
    AlertCircle,
    Trash2,
    AlertTriangle,
    SlidersHorizontal,
    RotateCcw,
    X
} from 'lucide-react';
import { useProducts, useDeleteProduct, useProductCategories } from '../hooks/useProducts';

const Products = ({ onAddProduct, onEditProduct }) => {
    const [activeTab, setActiveTab] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [deletingProduct, setDeletingProduct] = useState(null);

    // Standard Filter States
    const [showFilters, setShowFilters] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [selectedStockStatus, setSelectedStockStatus] = useState('');
    const [selectedFeatured, setSelectedFeatured] = useState('');

    const { data: categoriesList } = useProductCategories();
    const deleteMutation = useDeleteProduct();

    // Calculate active filters count
    const activeFilterCount = [
        selectedCategory,
        selectedType,
        selectedStockStatus,
        selectedFeatured
    ].filter(Boolean).length;

    const handleResetFilters = () => {
        setSelectedCategory('');
        setSelectedType('');
        setSelectedStockStatus('');
        setSelectedFeatured('');
    };

    // Debounce search query to prevent spamming API & blinking on every keystroke
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchQuery);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchQuery]);

    // Reset to page 1 on tab, search, or filter change
    useEffect(() => {
        setPage(1);
    }, [activeTab, debouncedSearch, perPage, selectedCategory, selectedType, selectedStockStatus, selectedFeatured]);

    const tabs = ['All', 'Active', 'Draft', 'Archived'];

    // Map tab to WooCommerce status
    const statusMap = {
        'All': undefined, // 'All' tab doesn't filter by status
        'Active': 'publish',
        'Draft': 'draft',
        'Archived': 'private' // WooCommerce doesn't have "Archived", typically private or draft
    };

    const { data: responseData, isLoading, isFetching, isError, error } = useProducts({
        status: statusMap[activeTab],
        search: debouncedSearch || undefined,
        category: selectedCategory || undefined,
        type: selectedType || undefined,
        stock_status: selectedStockStatus || undefined,
        featured: selectedFeatured ? (selectedFeatured === 'true') : undefined,
        page,
        per_page: perPage
    });

    const products = responseData?.data || [];
    const total = responseData?.total || 0;
    const totalPages = responseData?.totalPages || 1;

    const startItem = total === 0 ? 0 : (page - 1) * perPage + 1;
    const endItem = Math.min(page * perPage, total);

    const handleDeleteProduct = async () => {
        if (!deletingProduct?.id) return;
        try {
            await deleteMutation.mutateAsync({ id: deletingProduct.id, force: true });
            setDeletingProduct(null);
        } catch (err) {
            console.error('Failed to delete product:', err);
            alert('Failed to delete product: ' + err.message);
        }
    };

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

                {/* Filters/Search Toolbar */}
                <div className="p-4 bg-gray-50/50 dark:bg-slate-800/40 space-y-3">
                    <div className="flex flex-wrap gap-3 items-center">
                        <div className="relative flex-1 min-w-[300px]">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-10 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#F17450] focus:border-blue-500 dark:focus:border-[#F17450] transition-all outline-none"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                                {isFetching ? (
                                    <Loader2 className="w-4 h-4 animate-spin text-blue-600 dark:text-[#F17450]" />
                                ) : (
                                    <Search className="text-gray-400 dark:text-gray-500" size={18} />
                                )}
                            </div>
                        </div>

                        {/* Standard Filter Icon Button */}
                        <button
                            type="button"
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm border ${
                                showFilters || activeFilterCount > 0
                                    ? 'bg-[#2A5378]/10 dark:bg-[#F17450]/15 text-[#2A5378] dark:text-[#F17450] border-[#2A5378]/30 dark:border-[#F17450]/30 font-semibold'
                                    : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/60'
                            }`}
                        >
                            <SlidersHorizontal size={16} />
                            Filter
                            {activeFilterCount > 0 && (
                                <span className="w-5 h-5 rounded-full bg-[#2A5378] dark:bg-[#F17450] text-white text-xs flex items-center justify-center font-bold">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Standard Filter Options Panel */}
                    {showFilters && (
                        <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-700 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150 space-y-4">
                            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3">
                                <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Standard WooCommerce Filters</h3>
                                {activeFilterCount > 0 && (
                                    <button
                                        type="button"
                                        onClick={handleResetFilters}
                                        className="flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400 hover:underline"
                                    >
                                        <RotateCcw size={12} /> Clear all filters
                                    </button>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                                {/* Category Filter */}
                                <div>
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Category</label>
                                    <select
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer"
                                    >
                                        <option value="">All Categories</option>
                                        {categoriesList?.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Product Type Filter */}
                                <div>
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Product Type</label>
                                    <select
                                        value={selectedType}
                                        onChange={(e) => setSelectedType(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer capitalize"
                                    >
                                        <option value="">All Product Types</option>
                                        <option value="simple">Simple product</option>
                                        <option value="grouped">Grouped product</option>
                                        <option value="external">External / Affiliate</option>
                                        <option value="variable">Variable product</option>
                                    </select>
                                </div>

                                {/* Stock Status Filter */}
                                <div>
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Stock Status</label>
                                    <select
                                        value={selectedStockStatus}
                                        onChange={(e) => setSelectedStockStatus(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer"
                                    >
                                        <option value="">All Stock Status</option>
                                        <option value="instock">In Stock</option>
                                        <option value="outofstock">Out of Stock</option>
                                        <option value="onbackorder">On Backorder</option>
                                    </select>
                                </div>

                                {/* Featured Filter */}
                                <div>
                                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Featured</label>
                                    <select
                                        value={selectedFeatured}
                                        onChange={(e) => setSelectedFeatured(e.target.value)}
                                        className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] outline-none cursor-pointer"
                                    >
                                        <option value="">All Products</option>
                                        <option value="true">Featured Products</option>
                                        <option value="false">Non-featured Products</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Active Filters Badges */}
                    {activeFilterCount > 0 && !showFilters && (
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="text-xs text-gray-500 font-medium">Active Filters:</span>
                            {selectedCategory && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 rounded-full text-xs font-medium border border-blue-200 dark:border-slate-700">
                                    Category: {categoriesList?.find(c => c.id === Number(selectedCategory))?.name || selectedCategory}
                                    <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedCategory('')} />
                                </span>
                            )}
                            {selectedType && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 rounded-full text-xs font-medium border border-blue-200 dark:border-slate-700 capitalize">
                                    Type: {selectedType}
                                    <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedType('')} />
                                </span>
                            )}
                            {selectedStockStatus && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 rounded-full text-xs font-medium border border-blue-200 dark:border-slate-700 capitalize">
                                    Stock: {selectedStockStatus}
                                    <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedStockStatus('')} />
                                </span>
                            )}
                            {selectedFeatured && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 rounded-full text-xs font-medium border border-blue-200 dark:border-slate-700">
                                    {selectedFeatured === 'true' ? 'Featured Only' : 'Non-featured'}
                                    <X size={12} className="cursor-pointer hover:text-red-500" onClick={() => setSelectedFeatured('')} />
                                </span>
                            )}
                            <button
                                type="button"
                                onClick={handleResetFilters}
                                className="text-xs text-red-600 dark:text-red-400 hover:underline font-medium ml-1"
                            >
                                Clear all
                            </button>
                        </div>
                    )}
                </div>

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] flex flex-col">
                    {isLoading && !products ? (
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
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Product</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Inventory</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider">Vendor</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-right">Price</th>
                                    <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase tracking-wider text-right">Actions</th>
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
                                            <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                                                <button
                                                    type="button"
                                                    title="Delete Product"
                                                    onClick={() => setDeletingProduct(product)}
                                                    className="p-2 text-gray-400 hover:text-red-600 dark:text-gray-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Footer / Pagination */}
                <div className="p-4 flex flex-wrap items-center justify-between gap-4 bg-gray-50/30 dark:bg-slate-800/40 border-t border-gray-100 dark:border-slate-800">
                    <div className="flex items-center gap-4">
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                            Showing <span className="font-medium text-gray-700 dark:text-gray-200">{startItem}-{endItem}</span> of <span className="font-medium text-gray-700 dark:text-gray-200">{total}</span> products
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <span>Show:</span>
                            <select
                                value={perPage}
                                onChange={(e) => setPerPage(Number(e.target.value))}
                                className="px-2 py-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-md text-xs font-medium text-gray-700 dark:text-gray-300 focus:outline-none cursor-pointer"
                            >
                                <option value={10}>10 per page</option>
                                <option value={20}>20 per page</option>
                                <option value={50}>50 per page</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            Page <span className="text-gray-800 dark:text-gray-200">{page}</span> of <span className="text-gray-800 dark:text-gray-200">{totalPages}</span>
                        </span>
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page <= 1 || isFetching}
                                className="p-2 border border-gray-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700/60 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                                title="Previous Page"
                            >
                                <ChevronLeft size={18} />
                            </button>
                            <button
                                type="button"
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page >= totalPages || isFetching}
                                className="p-2 border border-gray-200 dark:border-slate-700 rounded-md bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700/60 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                                title="Next Page"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            {deletingProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/60 flex items-center justify-center text-red-600 dark:text-red-400 flex-shrink-0">
                                <AlertTriangle size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Delete Product?</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                                    Are you sure you want to delete <span className="font-semibold text-gray-800 dark:text-gray-200">"{deletingProduct.name}"</span>?
                                </p>
                            </div>
                        </div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-6 bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg border border-gray-100 dark:border-slate-800">
                            This will permanently delete the product from WooCommerce. This action cannot be undone.
                        </p>

                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setDeletingProduct(null)}
                                disabled={deleteMutation.isPending}
                                className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700/60 transition-colors disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleDeleteProduct}
                                disabled={deleteMutation.isPending}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500 rounded-lg transition-colors shadow-sm disabled:opacity-50"
                            >
                                {deleteMutation.isPending ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                                {deleteMutation.isPending ? 'Deleting...' : 'Delete Product'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
