import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";
import profileImg from "../assets/profile.jpg";
import { SiHackerrank, SiLeetcode } from "react-icons/si"; // Added SiLeetcode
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

function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    { name: "Home", icon: <FiHome />, path: "/" },
    { name: "About", icon: <FiUser />, path: "/about" },
    { name: "Skills", icon: <FiCode />, path: "/skills" },
    { name: "Projects", icon: <FiFolder />, path: "/projects" },
    { name: "Contact", icon: <FiMail />, path: "/contact" },
  ];

  const skillsIcons = [
    <FaReact className="react-icon" />,
    <SiJavascript className="js-icon" />,
    <FaNodeJs className="node-icon" />,
    <SiMongodb className="mongo-icon" />,
  ];

  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"} professional-theme`}>
      <button className="toggle-btn" onClick={toggleSidebar}>
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      <div className="profile-section">
        <div className="profile-img-container">
          <img src={profileImg} alt="Profile" className="profile-img" />
          {isOpen && <div className="active-dot"></div>}
        </div>
        {isOpen && (
          <>
            <h2>Abhishek Salotagi</h2>
            <p className="title">Full Stack Developer</p>
            <div className="skills-badges">
              {skillsIcons.map((icon, index) => (
                <span key={index} className="skill-badge">
                  {icon}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      <nav className="main-nav">
        <ul>
          {menuItems.map((item) => (
            <li
              key={item.name}
              className={`nav-item ${
                location.pathname === item.path ? "active" : ""
              }`}
            >
              <Link to={item.path} className="nav-link">
                <span className="nav-icon">{item.icon}</span>
                {isOpen && (
                  <>
                    <span className="nav-text">{item.name}</span>
                    {location.pathname === item.path && (
                      <div className="active-indicator"></div>
                    )}
                  </>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        {isOpen ? (
          <div className="social-links">
            <a
              href="https://github.com/Salotagiabhishek"
              className="social-link"
              title="GitHub"
            >
              <FiGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/abhishek-salotagi-9aa455219/"
              className="social-link"
              title="LinkedIn"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href="https://www.instagram.com/codemind.ai404/"
              className="social-link"
              title="Instagram"
            >
              <FiInstagram size={20} />
            </a>
            <a
              href="https://www.hackerrank.com/profile/salotagiabhishek"
              className="social-link"
              title="HackerRank"
            >
              <SiHackerrank size={20} />
            </a>
            {/* Added LeetCode Link */}
            <a
              href="https://leetcode.com/u/AbhishekSalotagi/"
              className="social-link"
              title="LeetCode"
            >
              <SiLeetcode size={20} />
            </a>
          </div>
        ) : (
          <div className="collapsed-social">
            <a href="https://github.com/Salotagiabhishek">
              <FiGithub size={18} />
            </a>
            <a href="https://www.linkedin.com/in/abhishek-salotagi-9aa455219/">
              <FiLinkedin size={18} />
            </a>
            <a href="https://www.hackerrank.com/profile/salotagiabhishek">
              <SiHackerrank size={18} />
            </a>
            {/* Added LeetCode in collapsed view */}
            <a href="https://leetcode.com/u/AbhishekSalotagi/">
              <SiLeetcode size={18} />
            </a>
          </div>
        )}
        {isOpen && (
          <div className="hire-me">
            <button className="hire-btn">Available for Hire</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;