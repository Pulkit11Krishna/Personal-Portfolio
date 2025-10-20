import React from "react";
import { FaInstagram, FaWhatsapp, FaFacebook, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="text-center py-5"
      style={{
        backgroundColor: "#1E1E1E", // dark background
        color: "#fff",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Logo / Name */}
      <div
        style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "2rem",
          color: "#FF3B3B",
          marginBottom: "1rem",
        }}
      >
        Pulkit
      </div>

      {/* Important Links */}
      <div className="mb-4">
        <a href="#About" style={{ color: "#ccc", margin: "0 15px", textDecoration: "none" }}>About</a>
        <a href="#Timeline" style={{ color: "#ccc", margin: "0 15px", textDecoration: "none" }}>Timeline</a>
        <a href="#Projects" style={{ color: "#ccc", margin: "0 15px", textDecoration: "none" }}>Projects</a>
        <a href="#Skills" style={{ color: "#ccc", margin: "0 15px", textDecoration: "none" }}>Skills</a>
        <a href="#Contact" style={{ color: "#ccc", margin: "0 15px", textDecoration: "none" }}>Contact</a>
      </div>

      {/* Contact Info */}
      <div style={{ marginBottom: "1rem" }}>
        📞 +91-7209749002 | ✉️ pulkitkrishna2005@gmail.com
      </div>

      {/* Social Icons */}
      <div className="d-flex justify-content-center gap-4 mb-3">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#E1306C" }}>
          <FaInstagram size={28} />
        </a>
        <a href="https://wa.me/XXXXXXXXXXX" target="_blank" rel="noopener noreferrer" style={{ color: "#25D366" }}>
          <FaWhatsapp size={28} />
        </a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#1877F2" }}>
          <FaFacebook size={28} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0A66C2" }}>
          <FaLinkedin size={28} />
        </a>
      </div>

      {/* Copyright */}
      <div style={{ fontSize: "0.9rem", color: "#aaa" }}>
        © {new Date().getFullYear()} Pulkit. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
