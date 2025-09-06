import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function MyListings() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Listings</h2>
      <button onClick={() => navigate("/add")}>+ Add New</button>
      <div style={{ marginTop: "20px" }}>
        {products.length === 0 ? (
          <p>No products yet</p>
        ) : (
          products.map((p) => (
            <div 
              key={p._id} 
              onClick={() => navigate(`/product/${p._id}`)} 
              style={{ border: "1px solid #ddd", margin: "10px 0", padding: "10px", cursor: "pointer" }}
            >
              <img src={p.image} alt={p.title} width="100" />
              <h4>{p.title}</h4>
              <p>Category: {p.category}</p>
              <p>Price: ₹{p.price}</p>
              <p>Status: {p.status}</p>
              <p>Seller: {p.seller}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyListings;
