import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";
import Ofertas from "./pages/Ofertas";
import Envios from "./pages/Envios";
import LoNuevo from "./pages/LoNuevo";
import GiftCard from "./pages/GiftCard";
import VendeEnKemik from "./pages/VendeEnKemik";
import { ToastToaster } from "./components/ui";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categoria/:categorySlug" element={<ProductList />} />
          <Route path="/producto/:slug" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/login" element={<Login />} />
          <Route path="/my-account" element={<Login />} />
          <Route path="/ofertas" element={<Ofertas />} />
          <Route path="/envios" element={<Envios />} />
          <Route path="/lo-nuevo" element={<LoNuevo />} />
          <Route path="/gift-card" element={<GiftCard />} />
          <Route path="/vende-en-kemik" element={<VendeEnKemik />} />
        </Routes>
        <Footer />
        <ToastToaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
