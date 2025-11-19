import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import ProductPage from "./pages/ProductPage"; // Import ProductPage component
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ProductDetailPage from "./pages/ProductDetailPage";
import 'bootstrap/dist/css/bootstrap.min.css';
import BecomeSellerPage from "./pages/BecomeSellerPage";
import StoreCreationPage from "./pages/StoreCreationPage";
import SellerDashboardPage from "./pages/SellerDashboardPage";
import AppWrapper from "./pages/Appwrapper";
import AnalyticsPage from "./pages/AnalyticsPage";
import RecentOrdersPage from "./pages/RecentOrdersPage";
import ProductManagementPage from "./pages/ProductManagementPage";
import ProfilePage from "./pages/SellerProfilePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ThankYouPage from "./pages/ThankYouPage";
import AccountPage from "./pages/AccountPage";
import OrderHistory from "./pages/OrderHistoryPage";
import StorePage from "./pages/StorePage";

import AdminPage from "./pages/AdminPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import SellerRegistration from "./pages/SellerRegistration";
import WishlistPage from "./pages/WishlistPage";
import { HeaderProvider } from "./components/HeaderContext";

function App() {
  return (
    <HeaderProvider>
      <BrowserRouter>
        <Routes>
          {/* Define the route for Home */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route path="/become-a-seller" element={<BecomeSellerPage />} />
          <Route path="/storecreation" element={<StoreCreationPage />} />
          <Route path="/sellerdashboard" element={<SellerDashboardPage />} />
          <Route path="/s1" element={<AppWrapper />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/recent-orders" element={<RecentOrdersPage />} />
          <Route path="/product-management" element={<ProductManagementPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/user-account" element={<AccountPage />} />
          <Route path="order-history" element={<OrderHistory />} />
          <Route path="/store/:storeId" element={<StorePage />} />
          <Route path="/admindashboard" element={<AdminPage />} />
          <Route path="/admin" element={<AdminLoginPage />} />
          <Route path="/sellerregistration" element={<SellerRegistration />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/storecreation" element={<StoreCreationPage />} />


        </Routes>
      </BrowserRouter>
    </HeaderProvider>
  );
}

export default App;
