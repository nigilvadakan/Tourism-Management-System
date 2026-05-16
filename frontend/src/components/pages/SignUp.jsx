import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './SignUp.css';


const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:3000/api/signup", formData);
      alert("Signed up successfully!");
      navigate("/login");
    } catch (err) {
      setError(err.response.data.message || "Sign up failed");
    }
  };
return (
  <div className="SignUp-container">
    <form onSubmit={handleSubmit} className="SignUp-form">
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input name="name" onChange={handleChange} value={formData.name} required placeholder="Name" />
      <input name="email" type="email" onChange={handleChange} value={formData.email} required placeholder="Email" />
      <input name="password" type="password" onChange={handleChange} value={formData.password} required placeholder="Password" />
      <input name="confirmPassword" type="password" onChange={handleChange} value={formData.confirmPassword} required placeholder="Confirm Password" />
      <button type="submit">Sign Up</button>
    </form>
  </div>
);

};

export default SignUp;

