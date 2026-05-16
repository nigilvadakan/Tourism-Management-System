import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Service.css";

const Service = () => {
  const [packages, setPackages] = useState([]);
  const navigate = useNavigate();

  // Fetch packages from backend
  useEffect(() => {
    fetch("http://localhost:3000/api/packages") // ✅ Using port 3000 as you said
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch packages");
        return res.json();
      })
      .then((data) => setPackages(data))
      .catch((err) => console.error("Error fetching packages:", err));
  }, []);

  // Handle booking
  const handleBookNow = (pkg) => {
    navigate("/payment", {
      state: {
        serviceName: pkg.name,
        price: pkg.price,
      },
    });
  };

  return (
    <section className="services-container">
      <h2 className="section-title">Tourism Packages</h2>

      <div className="services-list">
        {packages.length > 0 ? (
          packages.map((pkg, idx) => (
            <div key={idx} className="service-card">
              <div className="card-overlay">
                <h3 className="service-name">{pkg.name}</h3>
                <p className="service-intro">{pkg.description}</p>

                {pkg.highlights && (
                  <div className="service-info">
                    <h4>Highlights</h4>
                    <p>{pkg.highlights}</p>
                  </div>
                )}

                <div className="service-price">₹{pkg.price}/-</div>

                <button className="book-btn" onClick={() => handleBookNow(pkg)}>
                  Book Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-services">No packages available yet.</p>
        )}
      </div>
    </section>
  );
};

export default Service;



