import React from "react";
import { useNavigate } from "react-router-dom";
import sareeImg from "../assets/saree1.jpeg"; // Dresses image
import ear1Img from "../assets/ear1.jpeg";    // Accessories image

const WomensCollection = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Women’s Collection</h1>
      <div style={{ display: "flex", gap: "40px", marginTop: "20px" }}>
        
        {/* Dresses */}
        <div
          style={{ textAlign: "center", cursor: "pointer" }}
          onClick={() => navigate("/dresses")}
        >
          <img
            src={sareeImg}
            alt="Dresses"
            style={{ width: "200px", borderRadius: "10px" }}
          />
          <h3>Dresses</h3>
        </div>

        {/* Accessories */}
        <div
          style={{ textAlign: "center", cursor: "pointer" }}
          onClick={() => navigate("/accessories")} // navigate to accessories page
        >
          <img
            src={ear1Img}
            alt="Accessories"
            style={{ width: "200px", borderRadius: "10px" }}
          />
          <h3>Accessories</h3>
        </div>
      </div>
    </div>
  );
};

export default WomensCollection;
