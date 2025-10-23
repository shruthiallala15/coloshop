import React from "react";

const NewArrivals = () => {
  const products = [
    {
      img: "https://coloshop-template.vercel.app/images/product_1.png",
      name: "Product One",
      price: "$120",
    },
    {
      img: "https://coloshop-template.vercel.app/images/product_2.png",
      name: "Product Two",
      price: "$95",
    },
    {
      img: "https://coloshop-template.vercel.app/images/product_4.png",
      name: "Product Three",
      price: "$150",
    },
    {
      img: "https://coloshop-template.vercel.app/images/product_5.png",
      name: "Product Four",
      price: "$80",
    },
  ];

  return (
    <section
      className="new-arrivals"
      style={{
        padding: "40px 20px",
        background: "#fafafa",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        New Arrivals
      </h2>

      <div
        className="product-grid"
        style={{
          display: "flex",
          justifyContent: "space-around",
          flexWrap: "wrap",
        }}
      >
        {products.map((prod, i) => (
          <div
            key={i}
            className="product-item"
            style={{
              width: "22%",
              marginBottom: "20px",
              background: "#fff",
              padding: "15px",
              border: "1px solid #eee",
              borderRadius: "8px",
              textAlign: "center",
              transition: "0.3s",
            }}
          >
            <img
              src={prod.img}
              alt={prod.name}
              style={{ width: "100%", borderRadius: "5px" }}
            />
            <h4 style={{ margin: "15px 0 8px" }}>{prod.name}</h4>
            <p style={{ color: "#888" }}>{prod.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
