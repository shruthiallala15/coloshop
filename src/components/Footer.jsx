import React from "react";

const Footer = () => {
  return (
    <footer
      className="footer"
      style={{
        background: "#333",
        color: "#fff",
        padding: "30px 20px",
        textAlign: "center",
      }}
    >
      <p>&copy; 2025 ColoShop. All rights reserved.</p>
      <div style={{ marginTop: "10px" }}>
        <a
          href="#about"
          style={{ color: "#fff", margin: "0 10px", fontSize: "14px" }}
        >
          About
        </a>
        <a
          href="#terms"
          style={{ color: "#fff", margin: "0 10px", fontSize: "14px" }}
        >
          Terms
        </a>
        <a
          href="#privacy"
          style={{ color: "#fff", margin: "0 10px", fontSize: "14px" }}
        >
          Privacy
        </a>
      </div>
    </footer>
  );
};

export default Footer;
