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
    Plus
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '../utils/api';

const AddProduct = ({ onBack, product = null }) => {
    const isEditing = !!product;
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [images, setImages] = useState(product?.images?.map(img => ({
        id: img.id,
        src: img.src,
        name: img.name || 'Product Image'
    })) || []);
    const [isUploading, setIsUploading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);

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
            shipping_required: product?.shipping_required !== false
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
                type: data.type,
                status: data.status,
                description: data.description,
                regular_price: data.price.toString(),
                sale_price: data.sale_price ? data.sale_price.toString() : '',
                sku: data.sku,
                manage_stock: data.manage_stock,
                stock_quantity: data.stock_quantity ? parseInt(data.stock_quantity) : undefined,
                weight: data.weight?.toString(),
                images: images.map(img => ({ id: img.id }))
            };

            if (isEditing) {
                await api.put(`products/${product.id}`, productData);
                alert('Product updated successfully!');
            } else {
                await api.post('products', productData);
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
                            onClick={onBack}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-gray-500 dark:text-gray-400"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                            {isEditing ? 'Edit product' : 'Add product'}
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
                                            {...register('compare_price')}
                                            type="number"
                                            step="0.01"
                                            placeholder="0.00"
                                            className="w-full pl-8 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-100 dark:border-slate-800">
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cost per item</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-sm">$</span>
                                    <input
                                        {...register('cost')}
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        className="w-full pl-8 pr-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                    />
                                </div>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">Customers won't see this</p>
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
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Barcode (ISBN, UPC, GTIN, etc.)</label>
                                    <input
                                        {...register('barcode')}
                                        className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <input
                                    {...register('manage_stock')}
                                    type="checkbox"
                                    id="manage_stock"
                                    className="w-4 h-4 text-[#2A5378] dark:text-[#F17450] border-gray-300 dark:border-slate-600 rounded focus:ring-[#2A5378] dark:focus:ring-[#F17450] bg-white dark:bg-slate-800"
                                />
                                <label htmlFor="manage_stock" className="text-sm text-gray-700 dark:text-gray-300">Track quantity</label>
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
                                <option value="publish">Active</option>
                                <option value="draft">Draft</option>
                                <option value="private">Archived</option>
                            </select>
                        </div>

                        {/* Product Organization */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl space-y-4">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Product Organization</h2>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
                                <input
                                    {...register('product_type_label')}
                                    placeholder="e.g. Shoes"
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Vendor</label>
                                <input
                                    {...register('vendor_label')}
                                    placeholder="e.g. Nike"
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Collections</label>
                                <select
                                    {...register('collection')}
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none cursor-pointer"
                                >
                                    <option value="homepage">Homepage</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tags</label>
                                <div className="flex flex-wrap gap-2 p-2 border border-gray-200 dark:border-slate-700 rounded-lg min-h-[42px] bg-white dark:bg-slate-800">
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 rounded text-xs font-medium">
                                        Unisex <X size={12} className="cursor-pointer hover:text-red-500 dark:hover:text-red-400" />
                                    </span>
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 rounded text-xs font-medium">
                                        Vintage <X size={12} className="cursor-pointer hover:text-red-500 dark:hover:text-red-400" />
                                    </span>
                                    <input
                                        placeholder="Add..."
                                        className="flex-1 outline-none text-sm bg-transparent border-none min-w-[50px] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Online Store */}
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-200 dark:border-slate-700/80 shadow-sm dark:shadow-2xl">
                            <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Online Store</h2>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Theme Template</label>
                                <select
                                    {...register('template')}
                                    className="w-full px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-[#2A5378] dark:focus:ring-[#F17450] focus:border-[#2A5378] dark:focus:border-[#F17450] outline-none cursor-pointer"
                                >
                                    <option value="default">Default Product</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default AddProduct;
