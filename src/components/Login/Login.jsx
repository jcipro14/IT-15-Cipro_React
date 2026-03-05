import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Authenticating:', formData.email);
    // Redirect to the dashboard route
    navigate('/dashboard'); 
  };

  return (
    <div className="val-login-container">
      <form className="val-login-form" onSubmit={handleSubmit}>
        <div className="form-corner-cut"></div>
        
        <div className="system-status">SYSTEM ONLINE // SECURE PORTAL</div>
        <h2>WELCOME BACK // AGENT</h2>
        <p>ENTER CREDENTIALS TO ACCESS RADIANITE NETWORK.</p>
        
        <div className="val-input-group">
          <label htmlFor="email">[ EMAIL IDENTIFIER ]</label>
          <input
            type="email"
            id="JAYSON@RADIANITE.CORP"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="val-input-group">
          <label htmlFor="password">[ CLEARANCE CODE ]</label>
          <input
            type="password"
            id="12345678"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="val-auth-btn">
          AUTHENTICATE <span className="btn-decor"></span>
        </button>

        <div className="val-form-footer">
          <span>NO CLEARANCE? <a href="#">REQUEST ACCESS</a></span>
        </div>
      </form>
    </div>
  );
};

export default Login;