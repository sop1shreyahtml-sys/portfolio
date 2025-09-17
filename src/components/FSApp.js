import React from "react";
import { Link } from "react-router-dom";
import ring from "./ring.jpg";
import necklace from "./necklace.jpg";
import bracelet from "./bracelet.webp";

export default function FSApp() {
  const products = [
    { name: "Gold Ring", price: "$250", img: ring },
    { name: "Diamond Necklace", price: "$1500", img: necklace },
    { name: "Silver Bracelet", price: "$120", img: bracelet }
  ];

  return (
    <div style={{
      background: "linear-gradient(135deg, #f3e5f5, #fce4ec)",
      minHeight: "100vh",
      width: "100vw",
      padding: "60px 20px",
      textAlign: "center",
      fontFamily: "Poppins, sans-serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }}>
      <h1 style={{ fontSize: "3rem", color: "#4a148c", marginBottom: "20px" }}>
        💎 Jewelry Store
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#2c2c3a", marginBottom: "40px" }}>
        Explore our exclusive jewelry collection!
      </p>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "30px",
        width: "100%",
        maxWidth: "1200px"
      }}>
        {products.map((prod, index) => (
          <div key={index} style={{
            background: "#fff",
            borderRadius: "20px",
            padding: "30px",
            flex: "1 1 220px",
            maxWidth: "250px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
            transition: "transform 0.3s",
            textAlign: "center"
          }}
          onMouseEnter={e => e.currentTarget.style.transform="translateY(-5px)"}
          onMouseLeave={e => e.currentTarget.style.transform="translateY(0px)"}
          >
            <img 
              src={prod.img} 
              alt={prod.name} 
              style={{ width: "100%", borderRadius: "15px", marginBottom: "15px" }}
            />
            <h3 style={{ color: "#4a148c", marginBottom: "10px" }}>{prod.name}</h3>
            <p style={{ fontWeight: "bold", color: "#2c2c3a" }}>Price: {prod.price}</p>
          </div>
        ))}
      </div>

      <Link to="/portfolio" style={{ textDecoration: "none" }}>
        <button style={{
          marginTop: "50px",
          padding: "14px 35px",
          background: "linear-gradient(135deg, #8e24aa, #d81b60)",
          color: "#ffffff",
          fontWeight: "bold",
          fontSize: "1.1rem",
          borderRadius: "25px",
          cursor: "pointer",
          transition: "transform 0.2s"
        }}
        onMouseEnter={e => e.currentTarget.style.transform="scale(1.05)"}
        onMouseLeave={e => e.currentTarget.style.transform="scale(1)"}
        >
          ⬅ Back to Portfolio
        </button>
      </Link>
    </div>
  );
}
