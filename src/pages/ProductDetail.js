import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function ProductDetails({ products }) {
  const { id } = useParams();
  const product = products[id];
  const navigate = useNavigate();

  if (!product) return <p>Product not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={() => navigate("/")}>⬅ Back</button>
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} width="200" />
      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price}</p>
      <p>Status: {product.status}</p>
      <p>Seller: {product.seller}</p>
    </div>
  );
}

export default ProductDetails;
