import React from "react";

const products = [
  {
    id: 1,
    title: "Fujifilm X100T 16 MP Digital Camera (Silver)",
    image: "https://coloshop-template.vercel.app/images/product_1.png",
    price: 520,
    // oldPrice: 590,
    badge: "-$20",
    badgeColor: "#f44336", // red
  },
  {
    id: 2,
    title: "Samsung CF591 Series Curved 27-Inch FHD Monitor",
    image: "https://coloshop-template.vercel.app/images/product_2.png",
    price: 610,
    badge: "NEW",
    badgeColor: "#4CAF50", // green
  },
  {
    id: 3,
    title: "Blue Yeti USB Microphone Blackout Edition",
    image: "https://coloshop-template.vercel.app/images/product_3.png",
    price: 120,
  },
  {
    id: 4,
    title: "DYMO LabelWriter 450 Turbo Thermal Label Printer",
    image: "https://coloshop-template.vercel.app/images/product_4.png",
    price: 410,
    badge: "SALE",
    badgeColor: "#f44336",
  },
  {
    id: 5,
    title: "Pryma Headphones, Rose Gold & Grey",
    image: "https://coloshop-template.vercel.app/images/product_5.png",
    price: 180,
  },
];

const BestSellers = () => {
  return (
    <div style={{ textAlign: "center", padding: "40px 20px" }}>
      <h2 style={{ fontSize: "36px", fontWeight: "bold", marginBottom: "10px" }}>
        Best Sellers
      </h2>
      <div
        style={{
          width: "60px",
          height: "4px",
          backgroundColor: "#f44336",
          margin: "0 auto 40px auto",
        }}
      ></div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "30px",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              width: "200px",
              textAlign: "center",
              position: "relative",
              borderRight: "1px solid #eee",
              paddingRight: "20px",
            }}
          >
            {/* Badge */}
            {product.badge && (
              <span
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  backgroundColor: product.badgeColor || "#000",
                  color: "#fff",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
              >
                {product.badge}
              </span>
            )}

            <img
              src={product.image}
              alt={product.title}
              style={{ width: "100%", height: "auto", marginBottom: "15px" }}
            />

            <p style={{ fontWeight: "500", fontSize: "14px", minHeight: "50px" }}>
              {product.title}
            </p>

            <div style={{ marginTop: "10px" }}>
              <span
                style={{
                  fontWeight: "bold",
                  color: "#f44336",
                  fontSize: "16px",
                }}
              >
                ${product.price.toFixed(2)}
              </span>
              {product.oldPrice && (
                <span
                  style={{
                    textDecoration: "line-through",
                    color: "#999",
                    marginLeft: "10px",
                    fontSize: "14px",
                  }}
                >
                  ${product.oldPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSellers;
