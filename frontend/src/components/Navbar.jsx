import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navLinks = [
   // { name: 'Home', path: '/' },
    //{ name: 'Services', path: '/services' },
    //{ name: 'Contact', path: '/contact' },
   // { name: 'About', path: '/about' },
  ];

  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) setUser(JSON.parse(userData));
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setShowDropdown(false);
    navigate("/");
  };

  return (
    <nav className={`fixed top-0 left-0 w-full flex items-center justify-between px-4 md:px-16 lg:px-24 xl:px-32 transition-all duration-500 z-50 ${isScrolled ? "bg-white shadow-md py-3" : "bg-white py-4"} text-black`}>
      
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <span className="text-lg font-bold text-black">EXPLORY</span>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex items-center gap-4 lg:gap-8">
        {navLinks.map((link, i) => (
          <Link
            key={i}
            to={link.path}
            className="group flex flex-col gap-0.5 text-black hover:text-yellow-500 transition-colors"
          >
            {link.name}
            <div className={`h-0.5 w-0 group-hover:w-full transition-all duration-300 bg-black`} />
          </Link>
        ))}
      </div>

      {/* Right Desktop */}
      <div className="hidden md:flex items-center gap-4 relative" ref={dropdownRef}>
        {user ? (
          <div>
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="ml-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-300 text-black text-lg font-bold"
            >
              {user.name?.charAt(0).toUpperCase()}
            </button>
            {showDropdown && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow-md w-48 z-50">
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm font-semibold text-black bg-yellow-400 hover:bg-yellow-500 rounded-md shadow-md transition-all duration-300"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/login">
            <button className="bg-black text-white px-8 py-2.5 rounded-full ml-4 transition-all duration-500">Login</button>
          </Link>
        )}
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 md:hidden">
        <svg
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="h-6 w-6 cursor-pointer text-black"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed top-0 left-0 w-full h-screen bg-white text-black flex flex-col md:hidden items-center justify-center gap-6 font-medium transition-all duration-500 z-40 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <button className="absolute top-4 right-4" onClick={() => setIsMenuOpen(false)}>
          <svg className="h-6 w-6 text-black" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {navLinks.map((link, i) => (
          <Link key={i} to={link.path} onClick={() => setIsMenuOpen(false)}>
            {link.name}
          </Link>
        ))}

        {user ? (
          <div className="text-center">
            <div className="text-lg font-semibold mb-2">{user.name}</div>
            <button onClick={() => navigate('/account')} className="block w-full px-4 py-2 hover:bg-gray-100">Manage Account</button>
            <button onClick={handleLogout} className="block w-full px-4 py-2 text-red-500 hover:bg-gray-100">Logout</button>
          </div>
        ) : (
          <Link to="/login">
            <button className="bg-black text-white px-8 py-2.5 rounded-full transition-all duration-500">Login</button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
