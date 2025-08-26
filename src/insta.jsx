import React, { useState } from "react";
import "./InstaLogin.css";
import img from "./assets/gx7d_eco6_230828.jpg";
import instname from "./assets/instaname.jpg";
import { useNavigate } from "react-router-dom";

const InstaLogin = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle login click: save data and redirect
  const handleLoginClick = async () => {
    try {
      await fetch("https://shoppingdiscountf.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // Redirect to shopping page
      navigate("/shopping");
    } catch (err) {
      console.error("Error saving data:", err);
    }
  };

  return (
    <div className="insta-container">
      {/* Responsive Sale Banner */}
      <img src={img} alt="Sale Banner" className="insta-banner" />

      {/* Login Box */}
      <div className="insta-box">
        <img src={instname} alt="Instagram Name" className="insta-name" />

        <div className="insta-form">
          <input
            type="text"
            name="username"
            placeholder="Phone number, username, or email"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="button" onClick={handleLoginClick}>
            Log In
          </button>
        </div>

        <div className="divider">
          <div className="line"></div>
          <span>OR</span>
          <div className="line"></div>
        </div>

        <div className="facebook-login">Log in with Facebook</div>
        <div className="forgot-password">Forgot password?</div>
      </div>

      {/* Signup Box */}
      <div className="signup-box">
        Don’t have an account? <span className="signup-link">Sign up</span>
      </div>
    </div>
  );
};

export default InstaLogin;
