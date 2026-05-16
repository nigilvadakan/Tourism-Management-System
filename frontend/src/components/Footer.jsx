import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* About Section */}
        <div className="footer-section">
          <h3>About Explory</h3>
          <p>
            Explory is dedicated to creating unforgettable travel experiences. Explore our exclusive packages, personalized tours, and local adventures designed to make every journey memorable.
          </p>

          {/* App Store Buttons */}
          <div className="store-buttons mt-4">
            <img
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/googlePlayBtnBlack.svg"
              alt="Google Play"
            />
            <img
              src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/refs/heads/main/assets/appDownload/appleStoreBtnBlack.svg"
              alt="App Store"
            />
          </div>
        </div>

        {/* Packages Section */}
        <div className="footer-section">
          <h3>Packages</h3>
          <ul>
            <li><a href="#">Adventure Tours</a></li>
            <li><a href="#">Cultural Experiences</a></li>
            <li><a href="#">Beach Holidays</a></li>
            <li><a href="#">City Breaks</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: contact@explory.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Address: 123 Travel St, Wanderlust City</p>
        </div>
      </div>

      {/* Copyright */}
      <p className="pt-4 text-center text-sm">
        Copyright © {new Date().getFullYear()} Explory. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
