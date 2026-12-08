import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StorefrontLayout from './layouts/StorefrontLayout';
import Home from './views/storefront/Home';
import Collections from './views/storefront/Collections';
import ProductDetail from './views/storefront/ProductDetail';
import Contact from './views/storefront/Contact';
import OrderConfirmation from './views/storefront/OrderConfirmation';
import Checkout from './views/storefront/Checkout';
import Account from './views/storefront/Account';
import ShippingReturns from './views/storefront/ShippingReturns';
import SizeGuide from './views/storefront/SizeGuide';
import FAQ from './views/storefront/FAQ';
import CareInstructions from './views/storefront/CareInstructions';
import PrivacyPolicy from './views/storefront/PrivacyPolicy';
import TermsOfService from './views/storefront/TermsOfService';
import Catalog from './views/storefront/Catalog';
import OurStory from './views/storefront/OurStory';
import TrackOrder from './views/storefront/TrackOrder';
import Wishlist from './views/storefront/Wishlist';
import AdminLayout from './layouts/AdminLayout';
import Dashboard from './views/admin/Dashboard';
import Products from './views/admin/Products';
import AddProduct from './views/admin/AddProduct';
import EditProduct from './views/admin/EditProduct';
import Categories from './views/admin/Categories';
import Merchandising from './views/admin/Merchandising';
import CatalogueExport from './views/admin/CatalogueExport';
import AdminCollections from './views/admin/Collections';
import Orders from './views/admin/Orders';
import DiscountCodes from './views/admin/DiscountCodes';
import AdminLogin from './views/admin/AdminLogin';
import AdminSignup from './views/admin/AdminSignup';
import Customers from './views/admin/Customers';
import Analytics from './views/admin/Analytics';
import Settings from './views/admin/Settings';
import Newsletter from './views/admin/Newsletter';
import Login from './views/storefront/Login';
import AuthError from './views/storefront/AuthError';
import { AuthProvider } from './context/AuthContext';

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex-1 p-10 flex items-center justify-center bg-background-light dark:bg-background-dark">
    <div className="text-center">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{title}</h1>
      <p className="text-slate-500 dark:text-slate-400">This page is under construction.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <Routes>
      {/* Storefront Routes */}
      <Route element={<StorefrontLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/shop" element={<Catalog />} />
        <Route path="/shop/:category" element={<Catalog />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
        <Route path="/login" element={<Login />} />
        <Route path="/shipping-returns" element={<ShippingReturns />} />
        <Route path="/size-guide" element={<SizeGuide />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/care-instructions" element={<CareInstructions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/auth/auth-code-error" element={<AuthError />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/invite/:token" element={<AdminSignup />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="products/new" element={<AddProduct />} />
        <Route path="products/:id/edit" element={<EditProduct />} />
        <Route path="categories" element={<Categories />} />
        <Route path="collections" element={<AdminCollections />} />
        <Route path="merchandising" element={<Merchandising />} />
        <Route path="export" element={<CatalogueExport />} />
        <Route path="orders" element={<Orders />} />
        <Route path="discount-codes" element={<DiscountCodes />} />
        <Route path="customers" element={<Customers />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="newsletter" element={<Newsletter />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
