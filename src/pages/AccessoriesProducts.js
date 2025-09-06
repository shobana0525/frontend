import React, { useState } from "react";
import ear1 from "../assets/ear1.jpeg";
import ear2 from "../assets/ear2.jpeg";
import chain1 from "../assets/chain1.jpeg";
import chain2 from "../assets/chain2.jpeg";
import ring from "../assets/ring.jpeg";

const accessoriesProducts = [
  {
    id: "acc-1",
    name: "Gold Earrings",
    description: "Elegant gold-plated earrings for special occasions.",
    price: 1200,
    image: ear1,
  },
  {
    id: "acc-2",
    name: "Silver Earrings",
    description: "Stylish silver earrings for everyday wear.",
    price: 900,
    image: ear2,
  },
  {
    id: "acc-3",
    name: "Chain Necklace 1",
    description: "Trendy chain necklace to match any outfit.",
    price: 1500,
    image: chain1,
  },
  {
    id: "acc-4",
    name: "Chain Necklace 2",
    description: "Premium chain necklace with elegant design.",
    price: 2000,
    image: chain2,
  },
  {
    id: "acc-5",
    name: "Diamond Ring",
    description: "Beautiful diamond ring perfect for gifting.",
    price: 3500,
    image: ring,
  },
];

export default function AccessoriesPage({ addToCart }) {
  const [localCart, setLocalCart] = useState([]);

  const handleAddToCart = (product) => {
    if (typeof addToCart === "function") {
      addToCart(product);
      alert(`${product.name} added to cart`);
    } else {
      setLocalCart((prev) => [...prev, product]);
      alert(`${product.name} added to local cart`);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Accessories Collection</h1>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 20 }}>
        {accessoriesProducts.map((product) => (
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
              style={{ width: "100%", height: 200, objectFit: "cover", borderRadius: 8 }}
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
