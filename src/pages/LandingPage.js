import React from "react";
import "../App.css";
import logo from "../assets/ecofind.png";
import { useNavigate } from "react-router-dom";


import homeImg from "../assets/home.jpeg";
import womenImg from "../assets/women.jpeg";
import menImg from "../assets/men.jpeg";
import kidsImg from "../assets/kids.jpeg";

function LandingPage() {
  const navigate = useNavigate();

  // Slider settings
  
  return (
    <div className="landing-container">
      {/* Navbar */}
      <header className="navbar">
        <img src={logo} alt="Ecofinds Logo" className="nav-logo" />
        <div className="cart">
          🛒 <span className="cart-count">1</span>
        </div>

        {/* Profile Button */}
        <button 
          className="profile-btn" 
          onClick={() => navigate("/profile")}
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <img 
            src={logo} 
            alt="Profile" 
            className="profile-icon" 
            style={{ width: "10px", height: "10px", borderRadius: "50%" }} 
          />
        </button>
      </header>

      {/* Search + Buttons */}
      

    {/* Banner */}
<div className="banner">
  <img 
    src={require("../assets/banner.png")} 
    alt="Banner"
    style={{ width: "50%", height: "auto", objectFit: "cover" }}
  />
</div>

      {/* Categories */}
      <h3 className="category-heading">All Categories</h3>
      <div className="categories">
        <div className="category-card">
          <img src={womenImg} alt="Women" />
          <button onClick={() => navigate("/womens")}>Women →</button>
        </div>
        <div className="category-card">
          <img src={menImg} alt="Men" />
          <button onClick={() => navigate("/mens")}>Men →</button>
        </div>
        <div className="category-card">
          <img src={kidsImg} alt="Kids" />
          <button onClick={() => navigate("/kids")}>Kids →</button>
        </div>
        <div className="category-card">
          <img src={homeImg} alt="Home & Appliances" />
          <button onClick={() => navigate("/home")}>Home →</button>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
