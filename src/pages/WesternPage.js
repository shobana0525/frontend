import React, { useState } from "react";
import west1 from "../assets/west1.jpeg";
import west2 from "../assets/west2.jpeg";
import west3 from "../assets/west3.jpeg";

const westernProducts = [
  {
    id: "west-1",
    name: "Denim Jacket",
    description: "Stylish denim jacket perfect for casual outings.",
    price: 2200,
    image: west1,
  },
  {
    id: "west-2",
    name: "Leather Boots",
    description: "Durable leather boots ideal for all weather.",
    price: 3200,
    image: west2,
  },
  {
    id: "west-3",
    name: "Casual T-shirt",
    description: "Comfortable cotton t-shirt for everyday wear.",
    price: 900,
    image: west3,
  },
];

export default function WesternPage({ addToCart }) {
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
      <h1>Western Wear Collection</h1>

      <div
        style={{
          display: "flex",
          gap: 20,
          marginTop: 20,
          flexWrap: "wrap",
        }}
      >
        {westernProducts.map((product) => (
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
