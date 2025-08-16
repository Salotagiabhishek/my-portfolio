// src/components/SidebarAnimation/SidebarAnimation.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './SidebarAnimation.css';

const SidebarAnimation = () => {
  const [dots, setDots] = useState([]);
  const [lines, setLines] = useState([]);

  useEffect(() => {
    // Create initial dots
    const initialDots = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.5 + 0.1,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.1 + 0.03
    }));
    setDots(initialDots);

    // Create code-like lines
    const codeLines = [
      "npm start development",
      "// Building portfolio...",
      "function createAwesome() {",
      "  return <Code />;",
      "}",
      "while(coding) { innovate(); }"
    ];
    setLines(codeLines);

    // Animation loop for dots
    const interval = setInterval(() => {
      setDots(prevDots => 
        prevDots.map(dot => ({
          ...dot,
          y: (dot.y + dot.speed) % 100,
          opacity: Math.random() * 0.5 + 0.1
        }))
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="sidebar-animation-container">
      {/* Matrix-like dots background */}
      <div className="dots-background">
        {dots.map(dot => (
          <motion.div
            key={dot.id}
            className="matrix-dot"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              opacity: dot.opacity,
              backgroundColor: `rgba(56, 189, 248, ${dot.opacity})`
            }}
          />
        ))}
      </div>

      {/* Code-like text animation */}
      <div className="code-animation">
        {lines.map((line, index) => (
          <motion.div
            key={index}
            className="code-line"
            initial={{ opacity: 0, x: -20 }}
            animate={{ 
              opacity: [0, 0.7, 0.7, 0],
              x: 0,
              transition: { 
                delay: index * 0.5,
                duration: 6,
                repeat: Infinity,
                repeatDelay: lines.length * 0.5
              }
            }}
          >
            {line}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SidebarAnimation;