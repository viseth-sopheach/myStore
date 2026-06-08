// src/App.tsx (or wherever your routes are configured)
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home"; // This is where you import your Home page
import Products from "./pages/Products";
import Cart from "./pages/Cart";

export default function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          {/* This matches the to="/" from your Navbar Logo */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </main>
    </Router>
  );
}
