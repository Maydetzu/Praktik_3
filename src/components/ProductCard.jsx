// src/components/ProductCard.jsx
import React from "react";

const ProductCard = ({ name, price, isAvailable }) => {
  // Format harga menjadi Rp. 1.000.000
  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);

  return (
    <>
      <div className="product-card">
        <h2 className="product-name">{name}</h2>
        {isAvailable ? (
          <p className="product-price">{formattedPrice}</p>
        ) : (
          <p className="product-out">Stok Habis</p>
        )}
      </div>
    </>
  );
};

export default ProductCard;
