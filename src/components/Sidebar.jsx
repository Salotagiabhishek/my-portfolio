// src/components/Sidebar.js
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";
import profileImg from "../assets/profile.jpg";
import { SiHackerrank, SiLeetcode } from "react-icons/si";
import {
  FiHome,
  FiUser,
  FiCode,
  FiFolder,
  FiMail,
  FiMenu,
  FiX,
  FiGithub,
  FiLinkedin,
  FiInstagram,
} from "react-icons/fi";
import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript, SiMongodb } from "react-icons/si";

const useMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return isMobile;
};

function Sidebar({ onChatbotOpen }) {
  const location = useLocation();
  const isMobile = useMobile();
  const [isOpen, setIsOpen] = useState(!isMobile);

  useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  const toggleSidebar = () => setIsOpen((open) => !open);

  const menuItems = [
    { name: "Home", icon: <FiHome />, path: "/" },
    { name: "About", icon: <FiUser />, path: "/about" },
    { name: "Skills", icon: <FiCode />, path: "/skills" },
    { name: "Projects", icon: <FiFolder />, path: "/projects" },
    { name: "Contact", icon: <FiMail />, path: "/contact" },
  ];

  const skillsIcons = [
    <FaReact className="react-icon" key="react" />,
    <SiJavascript className="js-icon" key="js" />,
    <FaNodeJs className="node-icon" key="node" />,
    <SiMongodb className="mongo-icon" key="mongo" />,
  ];

  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"} professional-theme`}>
      {isMobile && (
        <div className="mobile-top-bar">
          <div className="mobile-profile">
            <img src={profileImg} alt="Profile" className="mobile-profile-img" />
            <h2 className="mobile-profile-name">Abhishek Salotagi</h2>
          </div>
          <button className="toggle-btn" onClick={toggleSidebar} aria-label="Toggle sidebar">
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      )}

      {(!isMobile || isOpen) && (
        <>
          <div className="profile-section">
            {!isMobile && (
              <div className="profile-img-container">
                <img src={profileImg} alt="Profile" className="profile-img" />
                <div className="active-dot"></div>
              </div>
            )}
            {!isMobile ? (
              <>
                <h2>Abhishek Salotagi</h2>
                <p className="title">Full Stack Developer</p>
                <div className="skills-badges">
                  {skillsIcons.map((icon) => (
                    <span key={icon.key} className="skill-badge">
                      {icon}
                    </span>
                  ))}
                </div>
              </>
            ) : (
              <div className="skills-badges">
                {skillsIcons.map((icon) => (
                  <span key={icon.key} className="skill-badge">
                    {icon}
                  </span>
                ))}
              </div>
            )}
          </div>

          <nav className="main-nav" aria-label="Main">
            <ul>
              {menuItems.map((item) => (
                <li
                  key={item.name}
                  className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
                >
                  <Link to={item.path} className="nav-link" tabIndex={isOpen ? 0 : -1}>
                    <span className="nav-icon">{item.icon}</span>
                    {(!isMobile || isOpen) && (
                      <>
                        <span className="nav-text">{item.name}</span>
                        {location.pathname === item.path && <div className="active-indicator"></div>}
                      </>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <footer className="sidebar-footer">
            {isMobile ? (
              <div className="social-links">
                <a
                  href="https://github.com/Salotagiabhishek"
                  className="social-link"
                  title="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/abhishek-salotagi-9aa455219/"
                  className="social-link"
                  title="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiLinkedin size={20} />
                </a>
                <a
                  href="https://www.instagram.com/codemind.ai404/"
                  className="social-link"
                  title="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiInstagram size={20} />
                </a>
                <a
                  href="https://www.hackerrank.com/profile/salotagiabhishek"
                  className="social-link"
                  title="HackerRank"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiHackerrank size={20} />
                </a>
                <a
                  href="https://leetcode.com/u/AbhishekSalotagi/"
                  className="social-link"
                  title="LeetCode"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiLeetcode size={20} />
                </a>
              </div>
            ) : (
              <>
                <div className="social-links">
                  <a
                    href="https://github.com/Salotagiabhishek"
                    className="social-link"
                    title="GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/abhishek-salotagi-9aa455219/"
                    className="social-link"
                    title="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiLinkedin size={20} />
                  </a>
                  <a
                    href="https://www.instagram.com/codemind.ai404/"
                    className="social-link"
                    title="Instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiInstagram size={20} />
                  </a>
                  <a
                    href="https://www.hackerrank.com/profile/salotagiabhishek"
                    className="social-link"
                    title="HackerRank"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiHackerrank size={20} />
                  </a>
                  <a
                    href="https://leetcode.com/u/AbhishekSalotagi/"
                    className="social-link"
                    title="LeetCode"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiLeetcode size={20} />
                  </a>
                </div>
                <div className="hire-me">
                  <button
                    className="hire-btn chatbot-btn"
                    onClick={onChatbotOpen}
                    title="Open AI Chatbot"
                  >
                    Know Me
                  </button>
                </div>
              </>
            )}
          </footer>
        </>
      )}
    </aside>
  );
}

export default Sidebar;
