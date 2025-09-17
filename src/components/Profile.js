import React from "react";
import { Link } from "react-router-dom";
import "./Profile.css";
import profilePic from "./profile.jpg";

function Profile() {
  const skills = ["React", "JavaScript", "HTML", "CSS", "Java", "Python", "DBMS"];

  return (
    <div className="profile-container">
      <div className="profile-card">
        {/* Profile Image */}
        <div className="profile-img-container">
          <img src={profilePic} alt="Profile" className="profile-img" />
        </div>

        {/* Profile Info */}
        <div className="profile-info">
          <h1 className="profile-name">Shreya Singh</h1>
          <h3 className="profile-title">Full Stack Developer</h3>
          <p className="profile-bio">
            I am a <b>BCA student</b> passionate about <b>full stack development</b>, skilled in
            <b> React, Java, Python, and DBMS</b>. I enjoy building creative projects that
            solve <b>real-world problems</b>.
          </p>

          {/* Skills */}
          <div className="skills-badges">
            {skills.map((skill, index) => (
              <span key={index} className="skills-badge">{skill}</span>
            ))}
          </div>

          {/* Button */}
          <Link to="/portfolio">
            <button className="view-portfolio-btn">View Portfolio</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Profile;
