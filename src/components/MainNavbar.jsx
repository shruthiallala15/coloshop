import React from "react";

const MainNavbar = () => {
  const navLinks = ["Home", "Shop", "Category", "Blog", "Contact"];

  return (
    <div
      className="main-navbar"
      style={{
        backgroundColor: "#fff",
        borderBottom: "1px solid #ddd",
        padding: "10px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div className="logo" style={{ fontSize: "24px", fontWeight: "bold" }}>
        ColoShop
      </div>

      <div className="nav-links" style={{ display: "flex" }}>
        {navLinks.map((link) => (
          <a
            key={link}
            href={"#" + link.toLowerCase()}
            style={{
              marginRight: "20px",
              color: "#333",
              fontWeight: "500",
            }}
          >
            {link}
          </a>
        ))}
      </div>

      <div className="actions" style={{ display: "flex" }}>
        <a href="#search" style={{ marginRight: "20px" }}>
          🔍
        </a>
        <a href="#cart">🛒 (0)</a>
      </div>
    </div>
  );
};

export default MainNavbar;
