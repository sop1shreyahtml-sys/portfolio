import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import Blog from "./components/Blog";
import FSApp from "./components/FSApp"; // ✅ import FSApp

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Profile />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/fsapp" element={<FSApp />} />  {/* ✅ FSApp route */}
        <Route path="/Blog" element={<Blog />} />   
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
