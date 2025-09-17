import React from "react";
import Project from "./Project"; // your Project component

export default function Portfolio() {
  const projects = [
    { 
      title: "DBMS Project", 
      description: "Database project with SQL.", 
      type: "Academic", 
      domain: "Database", 
      tech: "MySQL, PHP", 
      link: "https://github.com/your-dbms-project" 
    },
    { 
      title: "Data Structures Project", 
      description: "Data Structures implementation.", 
      type: "Academic", 
      domain: "Algorithms", 
      tech: "C++, DSA", 
      link: "https://github.com/your-dsa-project" 
    },
    { 
      title: "FS Practical App", 
      description: "Jewelry Store website.", 
      type: "Practical", 
      domain: "E-Commerce", 
      tech: "React, CSS", 
      link: "/fsapp" // <-- changed to internal route
    }
  ];

  return (
    <div style={{
      backgroundColor: "#F5F5F5",
      minHeight: "100vh",
      padding: "60px 20px",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "3rem", color: "#1a1a2e", marginBottom: "50px" }}>My Projects</h1>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "40px"
      }}>
        {projects.map((proj, index) => <Project key={index} {...proj} />)}
      </div>
    </div>
  );
}
