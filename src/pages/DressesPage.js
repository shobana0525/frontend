import React from "react";
import { useNavigate } from "react-router-dom";

const DressesPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Dresses</h1>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginTop: "30px",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => navigate("/kurti")}
          style={{ padding: "12px 24px", borderRadius: 10, width: 220 }}
        >
          Kurtis
        </button>

        <button
          onClick={() => navigate("/traditional")}
          style={{ padding: "12px 24px", borderRadius: 10, width: 220 }}
        >
          Traditional Wear
        </button>

        <button
          onClick={() => navigate("/western")}
          style={{ padding: "12px 24px", borderRadius: 10, width: 220 }}
        >
          Western Wear
        </button>
      </div>
    </div>
  );
};

export default DressesPage;
