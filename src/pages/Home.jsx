import React, { useEffect, useState } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import "./Home.css";
import { useNavigate } from "react-router-dom";

const techStack = [
  { name: "JavaScript", icon: "⚡", color: "#f7df1e" },
  { name: "React", icon: "⚛️", color: "#61dafb" },
  { name: "Node.js", icon: "🟢", color: "#68a063" },
  { name: "React Native", icon: "📱", color: "#38bdf8" },
  { name: "MongoDB", icon: "🗄️", color: "#47a248" },
  { name: "TypeScript", icon: "📘", color: "#3178c6" },
  { name: "GraphQL", icon: "🔷", color: "#e535ab" },
  { name: "AWS", icon: "☁️", color: "#ff9900" },
];

const Home = () => {
  const [currentTechIndex, setCurrentTechIndex] = useState(0);
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: false });
  const navigate = useNavigate();

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTechIndex((prev) => (prev + 1) % techStack.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, when: "beforeChildren" } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const techVariants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <motion.main
      ref={ref}
      className="home-main"
      initial="hidden"
      animate={controls}
      variants={containerVariants}
    >
      <div className="home-wrapper">
        {/* Header & Greeting */}
        <motion.header className="home-header" variants={itemVariants}>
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
            <motion.h2 className="home-subtitle">
              <TypewriterEffect
                strings={[
                  "Full Stack Developer",
                  "JavaScript Expert",
                  "Problem Solver",
                  "Tech Enthusiast",
                ]}
              />
            </motion.h2>
          </div>
        </motion.header>

        {/* Description */}
        <motion.section className="home-desc" variants={itemVariants}>
          <p>
            I architect and build exceptional digital experiences with modern web technologies.
            Specializing in the JavaScript ecosystem, I create performant, scalable solutions
            that delight users and drive business results.
          </p>
        </motion.section>

        {/* CTA Buttons */}
        <motion.section className="cta-group">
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
        </motion.section>

        {/* Tech Stack */}
        <motion.section className="stack-section" variants={itemVariants}>
          <h3>My Tech Stack</h3>
          <div className="stack-grid">
            {techStack.map(({ icon, name, color }) => (
              <motion.div
                className="stack-card"
                key={name}
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="stack-icon-container">
                  <span
                    className="stack-icon"
                    style={{ color, textShadow: `0 0 10px ${color}40` }}
                  >
                    {icon}
                  </span>
                </div>
                <span className="stack-name">{name}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Featured Technology */}
        <motion.section className="featured-tech" variants={itemVariants}>
          <h3>Currently Working With</h3>
          <div className="featured-tech-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={techStack[currentTechIndex].name}
                variants={techVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5 }}
                className="featured-tech-card"
              >
                <div
                  className="featured-icon"
                  style={{ color: techStack[currentTechIndex].color }}
                >
                  {techStack[currentTechIndex].icon}
                </div>
                <h4>{techStack[currentTechIndex].name}</h4>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.section>
      </div>
    </motion.main>
  );
};

// Typewriter Effect Component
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
