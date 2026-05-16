import React from 'react';
import './About.css'; // Make sure it's correctly imported

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        {/* Hero Section */}
        <section className="hero-section">
          <h1>𝑺𝒑𝒍𝒂𝒔𝒉 𝑵 𝑫𝒂𝒔𝒉 𝑨𝒖𝒕𝒐𝑺𝒑𝒂</h1>
          <p>Your trusted partner in car detailing and premium car care services.</p>
        </section>

        {/* Banner */}
        <section className="image-banner">
          <img
            src="https://39678065.fs1.hubspotusercontent-na1.net/hub/39678065/hubfs/Washing%20cars.jpg?width=1920&height=845&name=Washing%20cars.jpg"
            alt="Car wash"
          />
        </section>

        {/* Who We Are */}
        <section className="content-section">
          <h2>Who We Are</h2>
          <p>
            <p>
             Splash N Dash is committed to bringing <span className="highlight">world-class car care</span> to your doorstep.
             </p>
            Whether it's a basic wash or an advanced ceramic coating, we offer flexible, eco-friendly
            packages to make your vehicle shine like new.
          </p>
        </section>

        {/* Side-by-side Services and Why Choose Us */}
        <section className="services-section">
          <div className="services-card">
            <h2>Our Services</h2>
            <ul>
              <li>✅ Normal & Premium Washing</li>
              <li>✅ Interior Detailing & Vacuuming</li>
              <li>✅ Underbody Cleaning</li>
              <li>✅ Ceramic Coating & Graphene Protection</li>
              <li>✅ Paint Protection Film (PPF)</li>
              <li>✅ Home Service Available</li>
            </ul>
          </div>

          <div className="services-card">
            <h2>Why Choose Splash N Dash?</h2>
            <p>
              🚗 On-demand doorstep service <br />
              🌱 Eco-friendly products & practices <br />
              🧽 Skilled professionals & high-end tools <br />
              ⭐ Affordable & premium packages
            </p>
          </div>
        </section>

        {/* Vision */}
        <section className="content-section">
          <h2>Our Vision</h2>
          <p>
            To be India's most trusted and innovative car care service by combining technology, convenience,
            and high-quality detailing to ensure every vehicle we touch reflects brilliance.
          </p>
        </section>

        {/* Footer */}
        <div className="footer-note">
          © 2025 Splash N Dash. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default About;
