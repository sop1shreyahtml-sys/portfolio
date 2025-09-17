import React from "react";
import { Link } from "react-router-dom";

function Project({ title, description, type, domain, tech, link }) {
  const isInternal = link.startsWith("/"); // internal route check

  const cardStyle = {
    backgroundColor: "#e6f988eb",
    color: "#1a1a2e",
    borderRadius: "20px",
    padding: "40px",
    width: "100%",
    maxWidth: "600px",
    textAlign: "center",
    boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
    marginBottom: "30px",
    flex: "0 1 600px",
    transition: "transform 0.3s, box-shadow 0.3s"
  };

  const buttonStyle = {
    display: "inline-block",
    marginTop: "20px",
    padding: "12px 30px",
    backgroundColor: "#2c2c3a",
    color: "#ffffff",
    fontWeight: "bold",
    borderRadius: "12px",
    textDecoration: "none"
  };

  return (
    <div 
      style={cardStyle}
      onMouseEnter={e => e.currentTarget.style.transform="translateY(-5px)"}
      onMouseLeave={e => e.currentTarget.style.transform="translateY(0px)"}
    >
      <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>{title}</h2>
      <p style={{ fontSize: "1.1rem", marginBottom: "12px" }}>
        <strong style={{ color: "#2c2c3a" }}>Description:</strong> {description}
      </p>
      <p style={{ fontSize: "1.1rem", marginBottom: "12px" }}>
        <strong style={{ color: "#2c2c3a" }}>Type:</strong> {type}
      </p>
      <p style={{ fontSize: "1.1rem", marginBottom: "12px" }}>
        <strong style={{ color: "#2c2c3a" }}>Domain:</strong> {domain}
      </p>
      <p style={{ fontSize: "1.1rem", marginBottom: "12px" }}>
        <strong style={{ color: "#2c2c3a" }}>Tech:</strong> {tech}
      </p>

      {isInternal ? (
        <Link to={link} style={buttonStyle}>View Project</Link>
      ) : (
        <a href={link} target="_blank" rel="noreferrer" style={buttonStyle}>View Project</a>
      )}
    </div>
  );
}

export default Project;
