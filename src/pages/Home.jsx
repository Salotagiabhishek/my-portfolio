import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaJs, FaReact, FaMobileAlt, FaNodeJs, FaAws, FaGitAlt } from "react-icons/fa";
import { SiTypescript, SiGraphql, SiMongodb, SiExpress, SiPostgresql, SiDocker } from "react-icons/si";
import { useNavigate } from "react-router-dom";
import developerActivity from "../assets/developerActivity.png";
import "./Home.css";

const Home = () => {
  const [selectedTech, setSelectedTech] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();

  const handleTechClick = (tech) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setSelectedTech(tech);
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  return (
    <div className="home-wrapper">
      <div className="home-content">
        {/* Left Side: Content */}
        <div className="home-main-content">
          {/* Header & Greeting */}
          <header className="home-header">
            <div className="greeting-container">
              <h1 className="greeting-text">
                <span className="greeting">Hi all, I'm</span>
                <motion.span
                  className="name-highlight"
                  initial={{ backgroundPosition: "0% 50%" }}
                  animate={{ backgroundPosition: "100% 50%" }}
                  transition={{ duration: 6, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
                >
                  Abhishek
                </motion.span>
              </h1>
              <h2 className="home-subtitle">
                <TypewriterEffect
                  strings={[
                    "Full Stack Developer",
                    "JavaScript Expert",
                    "Problem Solver",
                    "Tech Enthusiast",
                  ]}
                />
              </h2>
            </div>
          </header>
          {/* Description */}
          <section className="home-desc">
            <p>
              I architect and build exceptional digital experiences with modern web technologies.
              Specializing in the JavaScript ecosystem, I create performant, scalable solutions
              that delight users and drive business results.
            </p>
          </section>
          {/* CTA Buttons */}
          <section className="cta-group">
            <motion.button
              className="cta primary"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.open("https://github.com/Salotagiabhishek", "_blank")}
            >
              <span>View My Work</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
            <motion.button
              className="cta secondary"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/contact")}
            >
              <span>Contact Me</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M22 6l-10 7L2 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
            {/* Download Resume Button */}
            <motion.a
              className="cta resume"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href="/resume.pdf"
              download="Abhishek-Resume.pdf"   // optional: set custom download name
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Grab CV</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 16v-8M12 16l-5-5M12 16l5-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="4"
                  y="4"
                  width="16"
                  height="16"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </motion.a>

          </section>
        </div>
        {/* Right Side: Image */}
        <div className="home-image-container">
          <img
            src={developerActivity}
            alt="Developer Activity"
            className="developer-image"
          />
        </div>
      </div>
    </div>
  );
};

// Typewriter Effect Component unchanged
const TypewriterEffect = ({ strings }) => {
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentString = strings[currentStringIndex];
    let timeout;
    if (isDeleting) {
      timeout = setTimeout(() => {
        setDisplayText(currentString.substring(0, displayText.length - 1));
      }, 75);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(currentString.substring(0, displayText.length + 1));
      }, 150);
    }
    if (!isDeleting && displayText === currentString) {
      timeout = setTimeout(() => setIsDeleting(true), 1000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setCurrentStringIndex((prev) => (prev + 1) % strings.length);
    }
    return () => clearTimeout(timeout);
  }, [displayText, currentStringIndex, isDeleting, strings]);

  return (
    <span className="typewriter">
      {displayText}
      <span className="cursor">|</span>
    </span>
  );
};

export default Home;
