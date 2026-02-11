import React, { useState } from 'react'
import { Layout } from './components/Layout'
import Products from './views/Products'
import AddProduct from './views/AddProduct'
import Orders from './views/Orders'

function App() {
    const [currentPage, setCurrentPage] = useState('products'); // Default to products for now
    const [selectedProduct, setSelectedProduct] = useState(null);

    const handleEditProduct = (product) => {
        setSelectedProduct(product);
        setCurrentPage('add-product');
    };

    const handleAddProduct = () => {
        setSelectedProduct(null);
        setCurrentPage('add-product');
    };

    return (
        <Layout currentTab={currentPage} onTabChange={setCurrentPage}>
            {currentPage === 'products' && (
                <Products
                    onAddProduct={handleAddProduct}
                    onEditProduct={handleEditProduct}
                />
            )}
            {currentPage === 'add-product' && (
                <AddProduct
                    product={selectedProduct}
                    onBack={() => {
                        setCurrentPage('products');
                        setSelectedProduct(null);
                    }}
                />
            )}
            {currentPage === 'home' && (
                <div className="p-8">
                    <h1 className="text-2xl font-bold text-slate-800">Welcome to Woopify</h1>
                    <p className="text-slate-500 mt-2">Home dashboard coming soon...</p>
                </div>
            )}
        </Layout>
    )
}

export default App
