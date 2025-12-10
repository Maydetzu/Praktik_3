// src/App.jsx
import React from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div className="app-container">
      <h1>Daftar Produk</h1>

      <div className="product-list">
        <ProductCard name="Laptop ASUS ROG" price={15000000} isAvailable={true} />
        <ProductCard name="Headset Razer" price={1200000} isAvailable={false} />
        <ProductCard name="Keyboard Logitech" price={800000} isAvailable={true} />
      </div>
    </div>
  );
}

export default App;
