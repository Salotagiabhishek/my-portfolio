// src/App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ChatBotWidget from "./components/ChatBotWidget";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <Router>
      <div className="portfolio-layout">
        <Sidebar onChatbotOpen={() => setShowChatbot(true)} />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        <ChatBotWidget open={showChatbot} onClose={() => setShowChatbot(false)} />
      </div>
    </Router>
  );
}

export default App;
