import React from 'react';
import './Contact.css';

const outlets = [
  {
    name: "Splash N Dash - Muvattupuzha",
    address: "123 MG Road, Muvattupuzha, Kerala, 686661",
    map: "https://www.google.com/maps?q=123+MG+Road,+Muvattupuzha,+Kerala",
    phone: "92070 66221",
    email: "muvattupuzha@splashndash.com",
    hours: "Mon - Sat: 9 AM - 6 PM"
  },
  {
    name: "Splash N Dash - Thodupuzha",
    address: "456 Central Street, Thodupuzha, Kerala, 685584",
    map: "https://www.google.com/maps?q=456+Central+Street,+Thodupuzha,+Kerala",
    phone: "92070 66221",
    email: "thodupuzha@splashndash.com",
    hours: "Mon - Sat: 9 AM - 6 PM"
  },
  {
    name: "Splash N Dash - Kothamangalam",
    address: "789 Main Bazaar, Kothamangalam, Kerala, 686691",
    map: "https://www.google.com/maps?q=789+Main+Bazaar,+Kothamangalam,+Kerala",
    phone: "92070 66221",
    email: "kothamangalam@splashndash.com",
    hours: "Mon - Sat: 9 AM - 6 PM"
  },
  {
    name: "Splash N Dash - Perumbavoor",
    address: "321 Town Center, Perumbavoor, Kerala, 683542",
    map: "https://www.google.com/maps?q=321+Town+Center,+Perumbavoor,+Kerala",
    phone: "92070 66221",
    email: "perumbavoor@splashndash.com",
    hours: "Mon - Sat: 9 AM - 6 PM"
  }
];

function Contact() {
  return (
    <div className="contact-container dark-theme">
      <h1></h1>
      <p className="intro-text">
        Passionate about clean rides? Visit your nearest garage or get in touch with our support team.
      </p>

      <div className="outlets-grid">
        {outlets.map((outlet) => (
          <div className="outlet-card fade-in" key={outlet.email}>
            <h2>{outlet.name}</h2>
            <p>
              <strong>Address:</strong>{" "}
              <a href={outlet.map} target="_blank" rel="noopener noreferrer">{outlet.address}</a>
            </p>
            <p><strong>Phone:</strong> <a href={`tel:${outlet.phone}`}>{outlet.phone}</a></p>
            <p><strong>Email:</strong> <a href={`mailto:${outlet.email}`}>{outlet.email}</a></p>
            <p><strong>Hours:</strong> {outlet.hours}</p>
          </div>
        ))}
      </div>

      <div className="central-contact fade-in">
        <h2>Need Help?</h2>
        <p>
          Call our support team at <a href="tel:9207066221"><strong>92070 66221</strong></a> or drop an email at{" "}
          <a href="mailto:support@splashndash.com">support@splashndash.com</a>.
        </p>
      </div>

      <div className="contact-form fade-in">
        <h2>Send Us a Message</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
