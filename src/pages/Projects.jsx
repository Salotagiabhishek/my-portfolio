import React from "react";
import "./Projects.css";

const projects = [
  {
    name: "Portfolio Website",
    desc: "Modern developer portfolio with React, Vite, and CSS animations",
    tech: "React, Vite, CSS",
    category: "Web",
    year: "2024",
    featured: true
  },
  {
    name: "Task Manager API",
    desc: "Robust RESTful API with JWT authentication and rate limiting",
    tech: "Node.js, Express, MongoDB",
    category: "Backend",
    year: "2023",
    featured: true
  },
  {
    name: "Expense Tracker Mobile App",
    desc: "Cross-platform finance app with data visualization",
    tech: "React Native, Expo, Chart.js",
    category: "Mobile",
    year: "2023"
  },
  {
    name: "E-commerce Dashboard",
    desc: "Admin dashboard with real-time analytics and inventory management",
    tech: "React, Redux, Firebase",
    category: "Web",
    year: "2023"
  },
  {
    name: "AI Content Generator",
    desc: "GPT-3 powered tool for automated content creation",
    tech: "Python, Flask, OpenAI API",
    category: "AI",
    year: "2024",
    featured: true
  },
  {
    name: "Blockchain Voting System",
    desc: "Decentralized voting platform with smart contracts",
    tech: "Solidity, Ethereum, Web3.js",
    category: "Blockchain",
    year: "2024"
  },
  {
    name: "Fitness Tracker API",
    desc: "REST API for workout logging and progress tracking",
    tech: "Node.js, PostgreSQL, JWT",
    category: "Backend",
    year: "2022"
  },
  {
    name: "Social Media Analytics",
    desc: "Dashboard for tracking engagement across platforms",
    tech: "React, D3.js, Python",
    category: "Data Visualization",
    year: "2023"
  }
];

const Projects = () => (
  <main className="projects-main">
    <div className="projects-container">
      <header className="projects-header">
        <h1 className="projects-title">
          <span className="title-icon">🚀</span> 
          Featured Projects
          <span className="title-underline"></span>
        </h1>
        <p className="projects-subtitle">
          Cutting-edge solutions built with modern technologies
        </p>
      </header>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div 
            key={project.name}
            className={`project-card ${project.featured ? 'featured' : ''}`}
            style={{ 
              '--delay': `${index * 0.1}s`,
              '--hue': index * 40 % 360
            }}
          >
            <div className="project-badge">{project.category}</div>
            <div className="project-year">{project.year}</div>
            <h3 className="project-name">{project.name}</h3>
            <p className="project-desc">{project.desc}</p>
            <div className="project-tech">
              {project.tech.split(', ').map(tech => (
                <span key={tech} className="tech-pill">{tech}</span>
              ))}
            </div>
            <div className="project-hover-effect"></div>
          </div>
        ))}
      </div>

      <div className="projects-cta">
        <p>Want to see more? Check out my GitHub or contact me for case studies</p>
        <div className="cta-buttons">
          <button className="cta-button github">View GitHub</button>
          <button className="cta-button contact">Contact Me</button>
        </div>
      </div>
    </div>
  </main>
);

export default Projects;