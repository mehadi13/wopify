import React, { useState } from 'react'
import { Layout } from './components/Layout'
import Products from './views/Products'
import AddProduct from './views/AddProduct'
import Orders from './views/Orders'
import OrderDetail from './views/OrderDetail'
import Customers from './views/Customers'
import AddCustomer from './views/AddCustomer'
import StoreSettings from './views/StoreSettings'
import PaymentSettings from './views/PaymentSettings'
import Discounts from './views/Discounts'
import AddDiscount from './views/AddDiscount'
import BannerSettings from './views/BannerSettings.jsx'
import SalesCountdown from './views/SalesCountdown'
import FreeShippingBar from './views/FreeShippingBar'
import StockBar from './views/StockBar'

function App() {
    const [currentPage, setCurrentPage] = useState('products'); // Default to products for now
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [selectedCoupon, setSelectedCoupon] = useState(null);

    const handleEditProduct = (product) => {
        setSelectedProduct(product);
        setCurrentPage('add-product');
    };

    const handleAddProduct = () => {
        setSelectedProduct(null);
        setCurrentPage('add-product');
    };

    const handleOrderClick = (order) => {
        setSelectedOrder(order);
        setCurrentPage('order-detail');
    };

    const handleEditCustomer = (customer) => {
        setSelectedCustomer(customer);
        setCurrentPage('add-customer');
    };

    const handleEditCoupon = (coupon) => {
        setSelectedCoupon(coupon);
        setCurrentPage('add-discount');
    };

    return (
        <Layout currentTab={currentPage} onTabChange={(tab) => {
            setCurrentPage(tab);
            setSelectedProduct(null);
            setSelectedOrder(null);
            setSelectedCustomer(null);
            setSelectedCoupon(null);
        }}>
            {currentPage === 'products' && (
                <Products
                    onAddProduct={handleAddProduct}
                    onEditProduct={handleEditProduct}
                />
            )}
            {currentPage === 'orders' && (
                <Orders onOrderClick={handleOrderClick} />
            )}
            {currentPage === 'customers' && (
                <Customers
                    onCustomerClick={handleEditCustomer}
                    onAddCustomer={() => {
                        setSelectedCustomer(null);
                        setCurrentPage('add-customer');
                    }}
                />
            )}
            {currentPage === 'order-detail' && (
                <OrderDetail
                    order={selectedOrder}
                    onBack={() => {
                        setCurrentPage('orders');
                        setSelectedOrder(null);
                    }}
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
            {currentPage === 'add-customer' && (
                <AddCustomer
                    customer={selectedCustomer}
                    onBack={() => {
                        setCurrentPage('customers');
                        setSelectedCustomer(null);
                    }}
                />
            )}
            {currentPage === 'discounts' && (
                <Discounts
                    onAddDiscount={() => {
                        setSelectedCoupon(null);
                        setCurrentPage('add-discount');
                    }}
                    onEditDiscount={handleEditCoupon}
                />
            )}
            {currentPage === 'add-discount' && (
                <AddDiscount
                    coupon={selectedCoupon}
                    onBack={() => {
                        setCurrentPage('discounts');
                        setSelectedCoupon(null);
                    }}
                />
            )}
            {currentPage === 'announcement-banner' && (
                <BannerSettings />
            )}
            {currentPage === 'free-shipping-bar' && (
                <FreeShippingBar />
            )}
            {currentPage === 'sales-countdown' && (
                <SalesCountdown />
            )}
            {currentPage === 'stock-bar' && (
                <StockBar />
            )}
            {currentPage === 'home' && (
                <div className="p-8">
                    <h1 className="text-2xl font-bold text-slate-800">Welcome to Woopify</h1>
                    <p className="text-slate-500 mt-2">Home dashboard coming soon...</p>
                </div>
            )}
            {currentPage === 'store-settings' && <StoreSettings />}
            {currentPage === 'payment-settings' && <PaymentSettings />}
        </Layout>
    )
}

export default App
