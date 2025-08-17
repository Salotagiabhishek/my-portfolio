// Projects.js
import React from "react";
import "./Projects.css";

const projects = [
  {
    name: "Village Water Supply Alert System",
    desc: "Notification of water availability timings and tanker schedules using SMS/email alerts",
    tech: "Django, SQLite/Postgres, Twilio API",
    category: "Python + Django",
    year: "2024",
    featured: true,
  },
  {
    name: "Pharmacy Expiry Tracker",
    desc: "Highlights soon-to-expire medicines and generates daily reports",
    tech: "Django REST Framework, PostgreSQL, Bootstrap UI",
    category: "Python + Django",
    year: "2024",
  },
  {
    name: "Smart Classroom Attendance",
    desc: "Automates attendance using webcam face recognition with OpenCV",
    tech: "Django, OpenCV, SQLite",
    category: "Python + Django",
    year: "2024",
  },
  {
    name: "Agriculture Crop Disease Identifier",
    desc: "AI model identifies crop diseases from images and gives suggestions",
    tech: "Django, TensorFlow, PostgreSQL",
    category: "Python + Django + AI",
    year: "2024",
    featured: true,
  },
  {
    name: "Local Event Digital Noticeboard",
    desc: "Role-based posting and viewing of community announcements and events",
    tech: "Django, Bootstrap, SQLite",
    category: "Python + Django",
    year: "2023",
  },
  {
    name: "Smart Garbage Bin Monitor",
    desc: "React dashboard displaying bin fill levels with mock IoT data",
    tech: "MERN stack, MQTT",
    category: "MERN Stack",
    year: "2024",
  },
  {
    name: "Farmer Produce Exchange",
    desc: "Platform connecting farmers and buyers with real-time chat",
    tech: "MERN, Socket.io, MongoDB",
    category: "MERN Stack",
    year: "2024",
  },
  {
    name: "Local Transport Route Finder",
    desc: "Finds cheapest and fastest bus/train routes with Google Maps API",
    tech: "MERN, Google Maps API",
    category: "MERN Stack",
    year: "2024",
  },
  {
    name: "Digital Queue Management",
    desc: "Users take digital token and view live queue updates",
    tech: "MERN, WebSockets",
    category: "MERN Stack",
    year: "2024",
  },
  {
    name: "Neighborhood Grocery Sharing App",
    desc: "Neighbors list items to temporarily lend/share in community",
    tech: "MERN, MongoDB",
    category: "MERN Stack",
    year: "2024",
  },
  // Updated: Added the two new No-Code AI Automation projects, replacing previous AI Automation projects
  {
    name: "AI-Powered Resume Classifier (No-Code Automation)",
    desc: "n8n workflow auto-processes resumes uploaded to Google Drive using OpenAI API; auto-tags candidates in Airtable/Notion reducing shortlisting time by 70%",
    tech: "n8n, OpenAI API, Airtable, Notion",
    category: "AI + Automation",
    year: "2024",
    featured: true,
  },
  {
    name: "AI Meeting Minutes Generator (No-Code Automation)",
    desc: "n8n automation for Zoom recordings with Whisper API + OpenAI for transcription and summary; auto-sends minutes to Slack/Email improving team productivity",
    tech: "n8n, Whisper API, OpenAI, Slack, Email",
    category: "AI + Automation",
    year: "2024",
  },
];

const Projects = () => {
  const openGitHub = () => {
    window.open("https://github.com/Salotagiabhishek", "_blank", "noopener");
  };

  const openContactPage = () => {
    window.location.href = "/contact"; // Your contact page route
  };

  return (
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
              className={`project-card ${project.featured ? "featured" : ""}`}
              style={{
                "--delay": `${index * 0.1}s`,
                "--hue": (index * 40) % 360,
              }}
            >
              <div className="project-badge">{project.category}</div>
              <div className="project-year">{project.year}</div>
              <h3 className="project-name">{project.name}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tech">
                {project.tech.split(", ").map((tech) => (
                  <span key={tech} className="tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-hover-effect"></div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <p>Want to see more? Check out my GitHub or contact me for case studies</p>
          <div className="cta-buttons">
            <button onClick={openGitHub} className="cta-button github">
              View GitHub
            </button>
            <button onClick={openContactPage} className="cta-button contact">
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Projects;
