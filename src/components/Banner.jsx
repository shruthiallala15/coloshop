import React from "react";

const Banner = () => {
  const bannerStyle = {
    width: "100vw",
    height: "600px",
    backgroundImage: `url("	https://coloshop-template.vercel.app/images/slider_1.jpg")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    alignItems: "center",       // vertically center
    justifyContent: "flex-start", // move text to right side
    color: "white",
    textShadow: "0 2px 5px rgba(0,0,0,0.5)",
    paddingRight: "60px",       // add some spacing from right edge
  };

  return (
    <div style={bannerStyle}>
      <h1 style={{ fontSize: "36px", fontWeight: "bold", textAlign: "right" }}>
        Get up to 30% Off
        <h3> New Arrivals</h3>
      </h1>
    </div>
  );
};

export default Banner;
