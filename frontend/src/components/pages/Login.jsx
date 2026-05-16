import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/api/login', formData);
      const user = res.data.user;

      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/services");
      }

      window.location.reload();
      alert('Login successful!');
    } catch (err) {
      alert(err.response?.data?.message || 'Email or password is incorrect');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-4"
      style={{
        backgroundColor: 'rgba(245, 245, 245, 0.95)',
        backgroundBlendMode: 'lighten',
        backgroundImage: 'url("https://source.unsplash.com/featured/?porsche,car")'
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="max-w-md w-full text-center border border-gray-300 rounded-2xl px-8 bg-white shadow-lg"
      >
        <h1 className="text-black text-3xl mt-10 font-bold"></h1>
        <p className="text-gray-600 text-sm mt-2">Please sign in to continue</p>

        {/* Email */}
        <div className="flex items-center w-full mt-10 bg-gray-100 border border-gray-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
          </svg>
          <input
            type="email"
            name="email"
            placeholder="Email id"
            value={formData.email}
            onChange={handleChange}
            className="bg-transparent text-gray-800 placeholder-gray-500 outline-none text-sm w-full h-full"
            required
          />
        </div>

        {/* Password */}
        <div className="flex items-center mt-4 w-full bg-gray-100 border border-gray-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
          </svg>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="bg-transparent text-gray-800 placeholder-gray-500 outline-none text-sm w-full h-full"
            required
          />
        </div>

        {/* Forgot Password */}
        <div className="mt-5 text-left text-blue-600">
          <a className="text-sm" href="#">Forgot password?</a>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="mt-4 w-full h-11 rounded-full bg-black text-white hover:opacity-90 transition-opacity"
        >
          Login        
        </button>

        {/* Sign up Redirect */}
        <div className="text-gray-600 text-sm mt-3 mb-10 text-center">
          Don’t have an account?
          <Link to="/signup">
            <br /><br />
            <button className="bg-black text-white px-8 py-2.5 rounded-full ml-4 transition-all duration-500 hover:opacity-90">
              Sign Up
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
