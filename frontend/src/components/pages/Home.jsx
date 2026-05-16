import React from "react";
import "./Home.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            EXPLORE THE <span className="highlight">WORLD</span> WITH EXPLORY
          </h1>
          <p className="hero-description">
            Discover luxurious resorts, scenic adventures, and curated travel packages for your perfect getaway.
            Let Explory make your travel dreams come true with unmatched experiences.
          </p>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="scrollable-content">

        {/* About Section */}
{/* About Section */}
<section className="content-section about" style={{ backgroundColor: "#f9f9f9", padding: "3rem 1rem" }}>
  <h2 className="section-title" style={{ color: "#1a202c" }}>About Explory</h2>
  <div className="section-subtitle" style={{ color: "#4a5568", marginBottom: "2rem" }}>
    Who we are and what we stand for
  </div>
  <div className="about-cards" style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
    <div className="about-card" style={{ flex: "1 1 300px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h3 style={{ color: "#e53e3e" }}>Our Mission</h3>
      <p style={{ color: "#2d3748" }}>
        At Explory, we create unforgettable travel experiences. From tranquil resorts to adventurous treks, we ensure luxury, comfort, and authenticity every step of the way.
      </p>
    </div>
    <div className="about-card" style={{ flex: "1 1 300px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h3 style={{ color: "#3182ce" }}>Our Vision</h3>
      <p style={{ color: "#2d3748" }}>
        To be the leading travel partner for explorers worldwide, inspiring journeys that connect people with the world’s most beautiful destinations.
      </p>
    </div>
    <div className="about-card" style={{ flex: "1 1 300px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h3 style={{ color: "#38a169" }}>Why Choose Us?</h3>
      <p style={{ color: "#2d3748" }}>
        Personalized planning, premium resorts, guided experiences, and 24/7 support make Explory the trusted choice for travelers.
      </p>
    </div>
  </div>
</section>

{/* Contact Section */}
<section className="content-section contact" style={{ backgroundColor: "#edf2f7", padding: "3rem 1rem" }}>
  <h2 className="section-title" style={{ color: "#1a202c" }}>Get in Touch</h2>
  <div className="section-subtitle" style={{ color: "#4a5568", marginBottom: "2rem" }}>
    We’d love to hear from you
  </div>
  <div className="contact-cards" style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
    <div className="contact-card" style={{ flex: "1 1 250px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "1rem" }}>
      <span style={{ color: "#e53e3e", fontSize: "1.5rem" }}>📞</span>
      <p style={{ color: "#2d3748" }}><strong>Phone:</strong> +91 9876543210</p>
    </div>
    <div className="contact-card" style={{ flex: "1 1 250px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "1rem" }}>
      <span style={{ color: "#3182ce", fontSize: "1.5rem" }}>✉</span>
      <p style={{ color: "#2d3748" }}><strong>Email:</strong> contact@explory.com</p>
    </div>
    <div className="contact-card" style={{ flex: "1 1 250px", backgroundColor: "#fff", padding: "1.5rem", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: "1rem" }}>
      <span style={{ color: "#38a169", fontSize: "1.5rem" }}>📍</span>
      <p style={{ color: "#2d3748" }}><strong>Address:</strong> 123 Travel Lane, Wanderlust City, Country</p>
    </div>
  </div>
</section>

{/* Packages Section */}
<section className="py-20 px-4 bg-white">
  <div className="max-w-7xl mx-auto text-center mb-12">
    <h2 className="text-4xl font-bold text-gray-800 mb-3">Featured Packages</h2>
    <p className="text-lg text-gray-600">Exclusive deals crafted just for you</p>
  </div>

  <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
    {/* Card 1 */}
    <div className="bg-red-50 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 flex flex-col">
      <h3 className="text-2xl font-semibold text-red-600 mb-3">Beach Resort Getaway</h3>
      <p className="text-gray-700 flex-1">
        5 Nights, All-Inclusive at serene beachfront resorts. Relax, sunbathe, and enjoy water adventures.
      </p>
      <button className="mt-4 bg-red-200 text-red-800 rounded-full py-2 px-4 font-semibold hover:bg-red-300 transition-colors">
        Book Now
      </button>
    </div>

    {/* Card 2 */}
    <div className="bg-blue-50 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 flex flex-col">
      <h3 className="text-2xl font-semibold text-blue-600 mb-3">Mountain Adventure</h3>
      <p className="text-gray-700 flex-1">
        7 Nights trekking, guided hikes, and lodge stays in majestic mountains for the adventurous traveler.
      </p>
      <button className="mt-4 bg-blue-200 text-blue-800 rounded-full py-2 px-4 font-semibold hover:bg-blue-300 transition-colors">
        Book Now
      </button>
    </div>

    {/* Card 3 */}
    <div className="bg-green-50 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 flex flex-col">
      <h3 className="text-2xl font-semibold text-green-600 mb-3">City Explorer</h3>
      <p className="text-gray-700 flex-1">
        4 Nights of curated city tours, historical explorations, and cultural experiences guided by locals.
      </p>
      <button className="mt-4 bg-green-200 text-green-800 rounded-full py-2 px-4 font-semibold hover:bg-green-300 transition-colors">
        Book Now
      </button>
    </div>
  </div>
</section>
       
      </div>
    </div>
  );
}

export default Home;
