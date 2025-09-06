import React, { useState } from "react";
import saree1 from "../assets/saree1.jpeg";
import saree2 from "../assets/saree2.jpeg";

const traditionalProducts = [
  {
    id: "trad-1",
    name: "Silk Saree",
    description: "Elegant silk saree perfect for weddings and festivals.",
    price: 3500,
    image: saree1,
  },
  {
    id: "trad-2",
    name: "Cotton Saree",
    description: "Lightweight cotton saree for casual and office wear.",
    price: 1800,
    image: saree2,
  },
];

export default function TraditionalPage({ addToCart }) {
  // fallback localCart only if no global addToCart is provided
  const [localCart, setLocalCart] = useState([]);

  const handleAddToCart = (product) => {
    if (typeof addToCart === "function") {
      addToCart(product);
      alert(`${product.name} added to cart`);
    } else {
      setLocalCart((prev) => [...prev, product]);
      alert(`${product.name} added to local cart (no global addToCart provided)`);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Traditional Wear Collection</h1>

      <div
        style={{
          display: "flex",
          gap: 20,
          marginTop: 20,
          flexWrap: "wrap",
        }}
      >
        {traditionalProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #e6e6e6",
              borderRadius: 10,
              padding: 15,
              width: 260,
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: 200,
                objectFit: "cover",
                borderRadius: 8,
              }}
            />
            <h3 style={{ margin: "10px 0 6px" }}>{product.name}</h3>
            <p style={{ margin: "0 0 8px", color: "#555" }}>{product.description}</p>
            <p style={{ fontWeight: 700, margin: "0 0 10px" }}>₹{product.price}</p>

            <button
              onClick={() => handleAddToCart(product)}
              style={{
                padding: "10px 16px",
                backgroundColor: "#ff6f61",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
