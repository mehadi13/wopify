import React, { useState } from 'react'
import { Layout } from './components/Layout'
import Products from './views/Products'
import AddProduct from './views/AddProduct'
import Orders from './views/Orders'
import OrderDetail from './views/OrderDetail'
import CreateOrder from './views/CreateOrder'
import Customers from './views/Customers'
import AddCustomer from './views/AddCustomer'
import StoreSettings from './views/StoreSettings'
import PaymentSettings from './views/PaymentSettings'
import Coupons from './views/Coupons'
import AddCoupon from './views/AddCoupon'
import BannerSettings from './views/BannerSettings.jsx'
import SalesCountdown from './views/SalesCountdown'
import FreeShippingBar from './views/FreeShippingBar'
import StockBar from './views/StockBar'
import Home from './views/Home'
import Analytics from './views/Analytics'
import FlashSales from './views/FlashSales'
import TieredThreshold from './views/TieredThreshold'
import BogoMultiBuy from './views/BogoMultiBuy'
import SeasonalHoliday from './views/SeasonalHoliday'
import VolumePricing from './views/VolumePricing'
import GiftWithPurchase from './views/GiftWithPurchase'
import LoyaltyRewards from './views/LoyaltyRewards'
import ReferralPrograms from './views/ReferralPrograms'
import ComingSoon from './views/ComingSoon'
import {
    BarChart3,
    Boxes,
    Ticket
} from 'lucide-react'

function App() {
    const [currentPage, setCurrentPage] = useState('home');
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
        setCurrentPage('add-coupon');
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
                <Orders
                    onOrderClick={handleOrderClick}
                    onCreateOrder={() => setCurrentPage('create-order')}
                />
            )}
            {currentPage === 'create-order' && (
                <CreateOrder
                    onBack={() => setCurrentPage('orders')}
                />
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
            {currentPage === 'coupons' && (
                <ComingSoon title="Coupons" icon={Ticket} />
            )}
            {currentPage === 'add-coupon' && (
                <AddCoupon
                    coupon={selectedCoupon}
                    onBack={() => {
                        setCurrentPage('coupons');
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
                <ComingSoon title="Stock Bar" icon={Boxes} />
            )}

            {/* Coming Soon Pages */}
            {currentPage === 'bogo-multi-buy' && (
                <BogoMultiBuy />
            )}
            {currentPage === 'flash-sales' && (
                <FlashSales />
            )}
            {currentPage === 'tiered-threshold' && (
                <TieredThreshold />
            )}
            {currentPage === 'seasonal-holiday' && (
                <SeasonalHoliday />
            )}
            {currentPage === 'volume-pricing' && (
                <VolumePricing />
            )}
            {currentPage === 'gift-with-purchase' && (
                <GiftWithPurchase />
            )}
            {currentPage === 'loyalty-rewards' && (
                <LoyaltyRewards />
            )}
            {currentPage === 'referral-programs' && (
                <ReferralPrograms />
            )}
            {currentPage === 'analytics' && (
                <Analytics />
            )}

            {currentPage === 'home' && (
                <Home onTabChange={(tab) => setCurrentPage(tab)} />
            )}
            {currentPage === 'store-settings' && <StoreSettings />}
            {currentPage === 'payment-settings' && <PaymentSettings />}
        </Layout>
    )
}

export default App
