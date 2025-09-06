import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Context
import { CartProvider } from "./pages/CartContext";

// Auth
import Login from "./pages/Login";
import Signup from "./pages/Signup";

// Shop
import Feed from "./pages/Feed";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./pages/AddProduct";

// Profile
import ProfilePage from "./pages/ProfilePage";
import MyListings from "./pages/MyListings";


// Landing and Cart
import LandingPage from "./pages/LandingPage";
import CartPage from "./pages/CartPage";

// Collections
import MensCollection from "./pages/MensCollection";
import WomensCollection from "./pages/WomensCollection";
import KidsCollection from "./pages/KidsCollection";
import HomeCollection from "./pages/HomeCollection";

// Women Subcategories
import DressesPage from "./pages/DressesPage";
import KurtiPage from "./pages/KurtiPage";
import TraditionalPage from "./pages/TraditionalPage";
import WesternPage from "./pages/WesternPage";
import AccessoriesPage from "./pages/AccessoriesProducts";

function App() {
  // keep product state here so MyListings + AddProduct + ProductDetail share it
  const [products, setProducts] = useState([]);

  const addProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  return (
    <CartProvider>
      <BrowserRouter>
        <main style={{ padding: 20 }}>
          <Routes>
            {/* Default route goes to login */}
            <Route path="/" element={<Navigate to="/login" />} />

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            {/* Feed / Product */}
            <Route path="/feed" element={<Feed />} />
            <Route path="/product/:id" element={<ProductDetail />} />

            {/* Listings flow */}
            <Route path="/mylistings" element={<MyListings products={products} />} />
            <Route path="/add" element={<AddProduct addProduct={addProduct} />} />
            <Route path="/productdetails/:id" element={<ProductDetail products={products} />} />
            <Route path="/mylistings/:userId" element={<MyListings />} />

            {/* Profile */}
            <Route path="/profile" element={<ProfilePage />} />

            {/* Landing and Cart */}
            <Route path="/landing" element={<LandingPage />} />
            <Route path="/cart" element={<CartPage />} />

            {/* Collections */}
            <Route path="/mens" element={<MensCollection />} />
            <Route path="/womens" element={<WomensCollection />} />
            <Route path="/kids" element={<KidsCollection />} />
            <Route path="/home" element={<HomeCollection />} />

            {/* Women Subcategories */}
            <Route path="/dresses" element={<DressesPage />} />
            <Route path="/kurti" element={<KurtiPage />} />
            <Route path="/western" element={<WesternPage />} />
            <Route path="/traditional" element={<TraditionalPage />} />
            <Route path="/accessories" element={<AccessoriesPage />} />
          </Routes>
        </main>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
