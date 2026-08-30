import React, { useState, useEffect } from 'react'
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
import { WooCommerceRequired } from './components/WooCommerceRequired'
import {
    BarChart3,
    Boxes,
    Ticket
} from 'lucide-react'

function App() {
    const isWcActiveInitial = window.woopifyData?.isWooCommerceActive ?? true;
    const [isWooCommerceActive, setIsWooCommerceActive] = useState(isWcActiveInitial);

    const getInitialPage = () => {
        const hash = window.location.hash.replace(/^#\/?/, '').replace(/^\/*/, '');
        return hash || 'home';
    };

    const [currentPage, setCurrentPage] = useState(getInitialPage);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [selectedCoupon, setSelectedCoupon] = useState(null);

    if (!isWooCommerceActive) {
        return <WooCommerceRequired onActivated={() => setIsWooCommerceActive(true)} />;
    }

    const navigateTo = (page) => {
        setCurrentPage(page);
        window.location.hash = `/${page}`;
    };

    useEffect(() => {
        const handleHashChange = () => {
            const hash = window.location.hash.replace(/^#\/?/, '').replace(/^\/*/, '');
            if (hash) {
                setCurrentPage(hash);
            }
        };

        if (!window.location.hash || window.location.hash === '#' || window.location.hash === '#/') {
            window.location.hash = `/${currentPage}`;
        }

        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const handleEditProduct = (product) => {
        setSelectedProduct(product);
        navigateTo('add-product');
    };

    const handleAddProduct = () => {
        setSelectedProduct(null);
        navigateTo('add-product');
    };

    const handleOrderClick = (order) => {
        setSelectedOrder(order);
        navigateTo('order-detail');
    };

    const handleEditCustomer = (customer) => {
        setSelectedCustomer(customer);
        navigateTo('add-customer');
    };

    const handleEditCoupon = (coupon) => {
        setSelectedCoupon(coupon);
        navigateTo('add-coupon');
    };

    return (
        <Layout currentTab={currentPage} onTabChange={(tab) => {
            navigateTo(tab);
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
                    onCreateOrder={() => navigateTo('create-order')}
                />
            )}
            {currentPage === 'create-order' && (
                <CreateOrder
                    onBack={() => navigateTo('orders')}
                />
            )}
            {currentPage === 'customers' && (
                <Customers
                    onCustomerClick={handleEditCustomer}
                    onAddCustomer={() => {
                        setSelectedCustomer(null);
                        navigateTo('add-customer');
                    }}
                />
            )}
            {currentPage === 'order-detail' && (
                <OrderDetail
                    order={selectedOrder}
                    onBack={() => {
                        navigateTo('orders');
                        setSelectedOrder(null);
                    }}
                />
            )}
            {currentPage === 'add-product' && (
                <AddProduct
                    product={selectedProduct}
                    onBack={() => {
                        navigateTo('products');
                        setSelectedProduct(null);
                    }}
                />
            )}
            {currentPage === 'add-customer' && (
                <AddCustomer
                    customer={selectedCustomer}
                    onBack={() => {
                        navigateTo('customers');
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
                        navigateTo('coupons');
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
                <Home onTabChange={(tab) => navigateTo(tab)} />
            )}
            {currentPage === 'store-settings' && <StoreSettings />}
            {currentPage === 'payment-settings' && <PaymentSettings />}
        </Layout>
    )
}

export default App
