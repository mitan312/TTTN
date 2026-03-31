import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { UserProvider } from "./context/UserContext";
import { CartProvider } from "./context/cartContext";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot"; 
import AuthModal from "./auth/AuthModal";
import Success from "./pages/Success";

// ==== PAGES ====
import Home from "./pages/Home";
import TrackOrder from "./pages/TrackOrder";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Search from "./pages/Search";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import ThankYou from "./pages/ThankYou";

// ==== COMPARE 🔥 ====
import Compare from "./pages/Compare";
import CompareSelect from "./pages/CompareSelect";

// ==== PRODUCT & CATEGORY ====
import ProductDetail from "./product/ProductDetail";
import CategoryPage from "./pages/CategoryPage";

// ==== POLICY ====
import DeliveryPolicy from "./policy/deliveryPolicy";
import RefundPolicy from "./policy/refundPolicy";
import About from "./policy/About";

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  return (
    <CartProvider>
      <UserProvider>
        <Router>
          <div className="d-flex flex-column min-vh-100">
            
            {/* ===== HEADER ===== */}
            <Header
              onLoginClick={() => {
                setAuthMode("login");
                setShowAuthModal(true);
              }}
            />

            {/* ===== AUTH MODAL ===== */}
            {showAuthModal && (
              <AuthModal
                mode={authMode}
                onClose={() => setShowAuthModal(false)}
                switchMode={setAuthMode}
              />
            )}

            {/* ===== MAIN CONTENT ===== */}
            <main className="flex-grow-1">
              <Routes>
                <Route path="/" element={<Home />} />

                {/* 🔥 COMPARE */}
                <Route path="/compare" element={<Compare />} />
                <Route path="/compare/select" element={<CompareSelect />} />

                {/* CART - ORDER */}
                <Route path="/pages/cart" element={<Cart />} />
                <Route path="/pages/checkout" element={<Checkout />} />
                <Route path="/thankyou" element={<ThankYou />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/pages/trackorder" element={<TrackOrder />} />

                {/* PAYPAL SUCCESS */}
                <Route path="/success" element={<Success />} />

                {/* CATEGORY & PRODUCT */}
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/product/:id" element={<ProductDetail />} />

                {/* SEARCH & PROFILE */}
                <Route path="/search" element={<Search />} />
                <Route path="/profile" element={<Profile />} />

                {/* POLICY */}
                <Route path="/policy/deliverypolicy" element={<DeliveryPolicy />} />
                <Route path="/policy/refundpolicy" element={<RefundPolicy />} />
                <Route path="/policy/about" element={<About />} />
              </Routes>
            </main>

            {/* ===== FOOTER ===== */}
            <Footer />

            {/* ===== CHATBOT ===== */}
            <ChatBot />

          </div>
        </Router>

        <Toaster position="top-right" toastOptions={{ duration: 2000 }} />
      </UserProvider>
    </CartProvider>
  );
}

export default App;
