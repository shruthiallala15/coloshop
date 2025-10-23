import React from "react";

class Category extends React.Component {
  categoryData = [
    {
      title: "WOMEN'S",
      imageurl: "https://coloshop-template.vercel.app/images/banner_1.jpg",
    },
    {
      title: "ACCESSORIES",
      imageurl: "https://coloshop-template.vercel.app/images/banner_2.jpg",
    },
    {
      title: "MEN'S",
      imageurl: "https://coloshop-template.vercel.app/images/banner_3.jpg",
    },
  ];

  render() {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {this.categoryData.map((value, index) => (
          <div
            key={index}
            style={{
              position: "relative",
              flex: "1",
              margin: "10px",
              overflow: "hidden",
              borderRadius: "8px",
            }}
          >
            <img
              src={value.imageurl}
              alt={value.title}
              style={{
                width: "100%",
                height: "400px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <p
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                backgroundColor: "white",
                color: "black",
                padding: "10px 20px",
                fontWeight: "bold",
                fontSize: "20px",
                borderRadius: "4px",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
              }}
            >
              {value.title}
            </p>
          </div>
        ))}
      </div>
    );
  }
}

export default Category;
