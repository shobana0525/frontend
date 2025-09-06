import React, { useState } from "react";
import kurti1 from "../assets/kurti1.jpeg";
import kurti2 from "../assets/kurti2.jpeg";

const kurtiProducts = [
  {
    id: 1,
    name: "Cotton Kurti",
    description: "Lightweight cotton kurti, comfortable for daily wear.",
    price: 1200,
    image: kurti1,
  },
  {
    id: 2,
    name: "Designer Kurti",
    description: "Stylish designer kurti with embroidery details.",
    price: 1800,
    image: kurti2,
  },
];

const KurtiPage = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kurtis Collection</h1>
      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        {kurtiProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              width: "250px",
              textAlign: "center",
              boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: "220px", borderRadius: "10px", objectFit: "cover" }}
            />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p style={{ fontWeight: "bold" }}>₹{product.price}</p>
            <button
              onClick={() => addToCart(product)}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                backgroundColor: "#ff6f61",
                color: "white",
                border: "none",
                borderRadius: "8px",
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
};

export default KurtiPage;
