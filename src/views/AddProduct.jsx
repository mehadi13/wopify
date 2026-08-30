import React, { useState } from 'react';
import {
    ChevronLeft,
    Upload,
    Loader2,
    Save,
    X,
    Image as ImageIcon,
    Tag,
    Package,
    Plus,
    Trash2,
    AlertTriangle,
    FolderTree,
    Star
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '../utils/api';
import {
    useCreateProduct,
    useUpdateProduct,
    useDeleteProduct,
    useProductCategories,
    useProductTags
} from '../hooks/useProducts';

const AddProduct = ({ onBack, product = null }) => {
    const isEditing = !!product;
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [images, setImages] = useState(product?.images?.map(img => ({
        id: img.id,
        src: img.src,
        name: img.name || 'Product Image'
    })) || []);
    const [isUploading, setIsUploading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

    // WooCommerce Categories & Tags
    const { data: categoriesList, isLoading: isLoadingCategories } = useProductCategories();
    const { data: tagsList, isLoading: isLoadingTags } = useProductTags();

    const [selectedCategories, setSelectedCategories] = useState(
        product?.categories?.map(c => c.id) || []
    );
    const [tags, setTags] = useState(
        product?.tags?.map(t => t.name) || []
    );
    const [tagInput, setTagInput] = useState('');

    const createMutation = useCreateProduct();
    const updateMutation = useUpdateProduct();
    const deleteMutation = useDeleteProduct();

    const toggleCategory = (catId) => {
        setSelectedCategories(prev =>
            prev.includes(catId)
                ? prev.filter(id => id !== catId)
                : [...prev, catId]
        );
    };

    const handleAddTag = (e) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const trimmed = tagInput.trim().replace(/^,|,$/g, '');
            if (trimmed && !tags.includes(trimmed)) {
                setTags([...tags, trimmed]);
                setTagInput('');
            }
        }
    };

    const handleRemoveTag = (tagToRemove) => {
        setTags(tags.filter(t => t !== tagToRemove));
    };

    const handleDeleteProduct = async () => {
        if (!product?.id) return;
        try {
            await deleteMutation.mutateAsync({ id: product.id, force: true });
            setShowDeleteModal(false);
            onBack();
        } catch (error) {
            console.error('Delete product failed:', error);
            alert('Failed to delete product: ' + error.message);
        }
    };

    const { register, handleSubmit, watch, formState: { errors }, reset } = useForm({
        defaultValues: {
            title: product?.name || '',
            description: product?.description || '',
            status: product?.status || 'publish',
            type: product?.type || 'simple',
            price: product?.regular_price || '',
            sale_price: product?.sale_price || '',
            sku: product?.sku || '',
            manage_stock: product?.manage_stock || false,
            stock_quantity: product?.stock_quantity || 0,
            weight: product?.weight || '',
            on_sale: !!product?.sale_price,
            shipping_required: product?.shipping_required !== false,
            catalog_visibility: product?.catalog_visibility || 'visible',
            featured: product?.featured || false
        }
    });

    const handleFileUpload = async (files) => {
        if (!files || files.length === 0) return;

        setIsUploading(true);
        const uploadedImages = [...images];

        for (const file of files) {
            if (!file.type.startsWith('image/')) continue;

            const formData = new FormData();
            formData.append('file', file);
            formData.append('title', file.name);

            try {
                const response = await api.fetch('wp/v2/media', {
                    method: 'POST',
                    body: formData
                });
                uploadedImages.push({
                    id: response.id,
                    src: response.source_url,
                    name: response.title.rendered
                });
            } catch (error) {
                console.error('Upload failed:', error);
                alert(`Failed to upload ${file.name}`);
            }
        }

        setImages(uploadedImages);
        setIsUploading(false);
    };

    const onDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = () => {
        setIsDragging(false);
    };

    const onDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFileUpload(e.dataTransfer.files);
    };

    const removeImage = (id) => {
        setImages(images.filter(img => img.id !== id));
    };

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            const productData = {
                name: data.title,
                type: data.type || 'simple',
                status: data.status,
                description: data.description,
                regular_price: data.price.toString(),
                sale_price: data.sale_price ? data.sale_price.toString() : '',
                sku: data.sku,
                manage_stock: data.manage_stock,
                stock_quantity: data.stock_quantity ? parseInt(data.stock_quantity) : undefined,
                weight: data.weight?.toString(),
                featured: data.featured,
                catalog_visibility: data.catalog_visibility,
                categories: selectedCategories.map(id => ({ id })),
                tags: tags.map(name => ({ name })),
                images: images.map(img => ({ id: img.id }))
            };

            if (isEditing) {
                await updateMutation.mutateAsync({ id: product.id, data: productData });
                alert('Product updated successfully!');
            } else {
                await createMutation.mutateAsync(productData);
                alert('Product added successfully!');
            }
            onBack();
        } catch (error) {
            console.error('Error saving product:', error);
            alert('Failed to save product: ' + error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950">
            {/* Top Navigation */}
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
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                            {isEditing ? 'Edit product' : 'Add product'}
                        </h1>
                    </div>
                    <div className="flex items-center gap-3">
                        {isEditing && (
                            <button
                                type="button"
                                onClick={() => setShowDeleteModal(true)}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                            >
                                <Trash2 size={16} />
                                Delete product
                            </button>
                        )}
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
                            {isEditing ? 'Update Product' : 'Save Product'}
                        </button>
                    </div>
                </div>
            </div>

            <main className="flex-1 p-8 overflow-y-auto">
                <form onSubmit={handleSubmit(onSubmit)} className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column (70%) */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Title & Description */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
                                <input
                                    {...register('title', { required: true })}
                                    placeholder="Short sleeve t-shirt"
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                />
                                {errors.title && <p className="text-xs text-red-500 dark:text-red-400 mt-1">Title is required</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                                <textarea
                                    {...register('description')}
                                    placeholder="Describe your product..."
                                    rows={8}
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none resize-none"
                                />
                            </div>
                        </div>

                        {/* Media */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Media</h2>
                                {images.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => document.getElementById('file-upload').click()}
                                        className="text-xs font-medium text-[#2A5378] dark:text-[#F17450] hover:text-[#1e3e5a] dark:hover:text-[#ff8b5e] transition-colors"
                                    >
                                        Add more
                                    </button>
                                )}
                            </div>

                            <input
                                type="file"
                                id="file-upload"
                                multiple
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFileUpload(e.target.files)}
                            />

                            {images.length > 0 ? (
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                                    {images.map((img) => (
                                        <div key={img.id} className="relative aspect-square rounded-lg border border-gray-200 dark:border-slate-700 overflow-hidden bg-gray-50 dark:bg-slate-800 group">
                                            <img src={img.src} alt="" className="w-full h-full object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => removeImage(img.id)}
                                                className="absolute top-1 right-1 p-1 bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-900 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X size={14} className="text-gray-600 dark:text-gray-400" />
                                            </button>
                                        </div>
                                    ))}
                                    {isUploading && (
                                        <div className="aspect-square rounded-lg border border-gray-200 dark:border-slate-700 border-dashed flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-800">
                                            <Loader2 size={16} className="animate-spin text-[#2A5378] dark:text-[#F17450]" />
                                        </div>
                                    )}
                                    <div
                                        onDragOver={onDragOver}
                                        onDragLeave={onDragLeave}
                                        onDrop={onDrop}
                                        onClick={() => document.getElementById('file-upload').click()}
                                        className={`aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center bg-gray-50 dark:bg-slate-800 transition-all cursor-pointer ${isDragging
                                            ? 'border-[#2A5378] dark:border-[#F17450] bg-[#2A5378]/5 dark:bg-[#F17450]/10'
                                            : 'border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700'
                                            }`}
                                    >
                                        <Plus size={20} className="text-gray-400 dark:text-gray-500" />
                                    </div>
                                </div>
                            ) : (
                                <div
                                    onDragOver={onDragOver}
                                    onDragLeave={onDragLeave}
                                    onDrop={onDrop}
                                    onClick={() => document.getElementById('file-upload').click()}
                                    className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center transition-all cursor-pointer group ${isDragging
                                        ? 'border-[#2A5378] dark:border-[#F17450] bg-[#2A5378]/5 dark:bg-[#F17450]/10'
                                        : 'border-gray-200 dark:border-slate-700 bg-gray-50/50 dark:bg-slate-800/50 hover:bg-gray-50 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    <div className="p-3 bg-white dark:bg-slate-900 rounded-lg shadow-sm mb-4 group-hover:scale-110 transition-transform">
                                        {isUploading
                                            ? <Loader2 className="text-[#2A5378] dark:text-[#F17450] animate-spin" size={24} />
                                            : <Upload className="text-emerald-600 dark:text-emerald-500" size={24} />
                                        }
                                    </div>
                                    <p className="text-sm font-medium text-[#2A5378] dark:text-[#F17450] mb-1">
                                        {isUploading ? 'Uploading...' : 'Drop files to upload'}
                                    </p>
                                    <p className="text-xs text-gray-400 dark:text-gray-500">or click to select files</p>
                                </div>
                            )}
                        </div>

                        {/* Pricing */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Pricing</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Price</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-sm">$</span>
                                        <input
                                            {...register('price', { required: true })}
                                            type="number"
                                            step="0.01"
                                            placeholder="0.00"
                                            className="w-full pl-8 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                        />
                                    </div>
                                    {errors.price && <p className="text-xs text-red-500 dark:text-red-400 mt-1">Price is required</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Compare-at price</label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-sm">$</span>
                                        <input
                                            {...register('sale_price')}
                                            type="number"
                                            step="0.01"
                                            placeholder="0.00"
                                            className="w-full pl-8 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Inventory */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-6">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Inventory</h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">SKU (Stock Keeping Unit)</label>
                                    <input
                                        {...register('sku')}
                                        placeholder="Ex. SNEAKER-001"
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Weight (kg)</label>
                                    <input
                                        {...register('weight')}
                                        type="number"
                                        step="0.01"
                                        placeholder="0.0"
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <input
                                    {...register('manage_stock')}
                                    type="checkbox"
                                    id="manage_stock"
                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800 cursor-pointer"
                                />
                                <label htmlFor="manage_stock" className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">Track quantity</label>
                            </div>
                            {watch('manage_stock') && (
                                <div className="max-w-xs">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Quantity</label>
                                    <input
                                        {...register('stock_quantity')}
                                        type="number"
                                        defaultValue="0"
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right Column (30%) */}
                    <div className="space-y-6">
                        {/* Status */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Status</h2>
                            <select
                                {...register('status')}
                                className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none cursor-pointer"
                            >
                                <option value="publish">Active (Published)</option>
                                <option value="draft">Draft</option>
                                <option value="private">Private (Archived)</option>
                            </select>
                        </div>

                        {/* WordPress / WooCommerce Standard Product Organization */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-5">
                            <div className="flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-3">
                                <FolderTree size={18} className="text-[#2A5378] dark:text-[#F17450]" />
                                <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Product Organization</h2>
                            </div>

                            {/* WooCommerce Product Type */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Type</label>
                                <select
                                    {...register('type')}
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none cursor-pointer capitalize"
                                >
                                    <option value="simple">Simple product</option>
                                    <option value="grouped">Grouped product</option>
                                    <option value="external">External / Affiliate product</option>
                                    <option value="variable">Variable product</option>
                                </select>
                            </div>

                            {/* WooCommerce Product Categories */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Product Categories</label>
                                {isLoadingCategories ? (
                                    <div className="flex items-center gap-2 text-xs text-gray-400 py-2">
                                        <Loader2 size={14} className="animate-spin" /> Loading categories...
                                    </div>
                                ) : categoriesList?.length > 0 ? (
                                    <div className="max-h-48 overflow-y-auto space-y-2 p-3 border border-gray-200 dark:border-slate-700 rounded-lg bg-gray-50/50 dark:bg-slate-800/50 custom-scrollbar">
                                        {categoriesList.map(cat => (
                                            <label
                                                key={cat.id}
                                                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedCategories.includes(cat.id)}
                                                    onChange={() => toggleCategory(cat.id)}
                                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                                />
                                                <span className="truncate">{cat.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-gray-400 dark:text-gray-500 py-2">No categories found in WooCommerce.</p>
                                )}
                            </div>

                            {/* WooCommerce Product Tags */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Tags</label>
                                <div className="flex flex-wrap gap-2 p-2.5 border border-gray-200 dark:border-slate-700 rounded-lg min-h-[46px] bg-white dark:bg-slate-800 focus-within:ring-2 focus-within:ring-[#2A5378] dark:focus-within:ring-[#F17450] focus-within:border-[#2A5378] dark:focus-within:border-[#F17450] transition-all">
                                    {tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 dark:bg-slate-700/80 text-gray-700 dark:text-gray-200 rounded-md text-xs font-medium border border-gray-200/60 dark:border-slate-600/60"
                                        >
                                            {tag}
                                            <X
                                                size={12}
                                                onClick={() => handleRemoveTag(tag)}
                                                className="cursor-pointer hover:text-red-500 dark:hover:text-red-400 transition-colors"
                                            />
                                        </span>
                                    ))}
                                    <input
                                        type="text"
                                        value={tagInput}
                                        onChange={(e) => setTagInput(e.target.value)}
                                        onKeyDown={handleAddTag}
                                        placeholder={tags.length === 0 ? "Type tag & press Enter..." : "Add tag..."}
                                        className="flex-1 outline-none text-sm bg-transparent border-none min-w-[100px] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                    />
                                </div>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">Separate tags with commas or Enter key.</p>
                            </div>

                            {/* Catalog Visibility */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Catalog Visibility</label>
                                <select
                                    {...register('catalog_visibility')}
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none cursor-pointer"
                                >
                                    <option value="visible">Shop and search results</option>
                                    <option value="catalog">Shop only</option>
                                    <option value="search">Search results only</option>
                                    <option value="hidden">Hidden</option>
                                </select>
                            </div>

                            {/* Featured Product Toggle */}
                            <div className="pt-2 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                                <div>
                                    <span className="text-sm font-medium text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                                        <Star size={14} className="text-amber-500 fill-amber-500" />
                                        Featured product
                                    </span>
                                    <p className="text-[11px] text-gray-400 dark:text-gray-500">Feature this product in store highlights</p>
                                </div>
                                <input
                                    type="checkbox"
                                    {...register('featured')}
                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800 cursor-pointer"
                                />
                            </div>
                        </div>

                        {/* Danger Zone */}
                        {isEditing && (
                            <div className="bg-red-50/50 dark:bg-red-950/20 p-6 rounded-xl border border-red-200/80 dark:border-red-900/40 shadow-sm">
                                <h2 className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2 flex items-center gap-2">
                                    <AlertTriangle size={16} />
                                    Danger Zone
                                </h2>
                                <p className="text-xs text-gray-600 dark:text-gray-400 mb-4">
                                    Permanently delete this product from your store. This action cannot be undone.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteModal(true)}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/60 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/60 transition-colors shadow-sm"
                                >
                                    <Trash2 size={16} />
                                    Delete Product
                                </button>
                            </div>
                        )}
                    </div>
                </form>
            </main>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950/60 flex items-center justify-center text-red-600 dark:text-red-400 flex-shrink-0">
                                <AlertTriangle size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Delete Product?</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                                    Are you sure you want to delete <span className="font-semibold text-gray-800 dark:text-gray-200">"{product?.name}"</span>?
                                </p>
                            </div>
                        </div>

                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-6 bg-gray-50 dark:bg-slate-800/60 p-3 rounded-lg border border-gray-100 dark:border-slate-800">
                            This will permanently remove the product and all associated media from WooCommerce. This action cannot be undone.
                        </p>

                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setShowDeleteModal(false)}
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

export default AddProduct;
