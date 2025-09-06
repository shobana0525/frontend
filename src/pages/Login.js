import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";
import logo from "../assets/ecofind.png";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // ✅ Later you can add authentication logic here
    navigate("/landing");
  };

  return (
    <div className="form-container">
      <img src={logo} alt="Ecofinds Logo" className="logo" />
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Email / Username:</label>
        <input type="text" placeholder="Enter email or username" required />

        <label>Password:</label>
        <input type="password" placeholder="Enter password" required />

        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default Login;
