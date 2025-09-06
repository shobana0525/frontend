import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddProduct() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const res = await axios.post("http://localhost:5000/api/products", {
        title,
        category,
        price,
        image,
        seller: "You", // later replace with logged-in user
      });

      if (res.status === 201 || res.status === 200) {
        setSuccess("✅ Product added successfully!");
        setTitle("");
        setCategory("");
        setPrice("");
        setImage("");

        setTimeout(() => navigate("/mylistings"), 1500);
      }
    } catch (err) {
      console.error("Error adding product:", err);
      setError(err.response?.data?.message || "❌ Failed to add product!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add New Product</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <br />
        <br />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <br />
        <br />

        <button type="submit">Add Item</button>
      </form>
    </div>
  );
}

export default AddProduct;
