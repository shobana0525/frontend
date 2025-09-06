import React from "react";
import m1 from "../assets/m1.jpeg";
import m2 from "../assets/m2.jpeg";
import m3 from "../assets/m3.jpeg";

const mensProducts = [
  {
    id: "m-1",
    name: "Casual Shirt",
    description: "Comfortable cotton casual shirt for everyday wear.",
    price: 1200,
    image: m1,
  },
  {
    id: "m-2",
    name: "Formal Shirt",
    description: "Elegant formal shirt perfect for office and meetings.",
    price: 1800,
    image: m2,
  },
  {
    id: "m-3",
    name: "Denim Jacket",
    description: "Stylish denim jacket for casual outings.",
    price: 2500,
    image: m3,
  },
];

export default function MensCollection({ addToCart }) {
  const handleAddToCart = (product) => {
    if (typeof addToCart === "function") {
      addToCart(product);
      alert(`${product.name} added to cart`);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Men's Collection</h1>

      <div
        style={{
          display: "flex",
          gap: 20,
          marginTop: 20,
          flexWrap: "wrap",
        }}
      >
        {mensProducts.map((product) => (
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
            <p style={{ margin: "0 0 8px", color: "#555" }}>
              {product.description}
            </p>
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
