import React from "react";
import "./About.css";

const About = () => {
  const experienceItems = [
    {
      period: "Present",
      role: "Software Engineer",
      company: "Techverve solutions private limited",
      description:
        "Worked on several projects handling both front-end and back-end development. Built user interfaces, managed servers, and ensured smooth functionality across applications.",
    },
  ];

  const educationItems = [
    {
      year: "2024",
      degree: "Undergraduate ECE",
      institution: "Hirasugar Institute of Technology",
      details: "CGPA: 7.23",
    },
    {
      year: "2020",
      degree: "High School P U Science",
      institution: "Sir M Vishweshwarayya P U Science Collage",
      details: "Percentage: 63%",
    },
    {
      year: "2018",
      degree: "High School",
      institution: "HMBIighschool",
      details: "Percentage: 69%",
    },
  ];

  // const projects = [
  //   {
  //     title: "Dairy Management System",
  //     description:
  //       "A web-based DBMS project for Milk storage management involving amount of milk collected and milk sold.",
  //     technologies: "MySQL, PHP, JavaScript, HTML, CSS",
  //   },
  //   {
  //     title: "Neutralizing Enemies Using Nano Drone With AI",
  //     description:
  //       "Utilizing nano drones enabled with artificial intelligence for neutralizing hostile targets with precision.",
  //     technologies: "AI, Computer Vision",
  //   },
  //   {
  //     title: "SmartTasker: AI-Powered Productivity Dashboard",
  //     description:
  //       "Built an intelligent productivity dashboard that helps users manage tasks efficiently using AI-driven prioritization.",
  //     technologies: "Flask, JavaScript, SQLite, NLP",
  //   },
  // ];

  // const skillCategories = [
  //   {
  //     name: "Frontend",
  //     skills: ["React", "JavaScript", "TypeScript", "HTML/CSS"],
  //   },
  //   {
  //     name: "Backend",
  //     skills: ["Node.js", "Python", "Java", "REST APIs"],
  //   },
  //   {
  //     name: "Databases & Tools",
  //     skills: ["PostgreSQL", "SQL", "Git", "VS Code"],
  //   },
  // ];

  const achievements = [
    "Selected for KSCST 2024 for final-year project on AI-enabled Nano Drones",
    "First prize in coding competition held at Techverve Solutions Private Limited",
    "Second prize for research paper titled 'Software World'",
  ];

  return (
    <main className="about-main">
      <div className="content-wrapper">
        <h1 className="page-title">
          <span className="title-icon">👋</span> About Me
        </h1>

        <section className="intro-section">
          <p className="intro-text">
            I'm Abhishek Salotagi, a passionate{" "}
            <strong>Software Engineer</strong> with expertise in full-stack web
            development. I specialize in building performant applications with
            great user experiences using modern technologies.
          </p>

          <div className="highlight-card">
            <div className="highlight-item">
              <div className="highlight-number">1+</div>
              <div className="highlight-label">Years Experience</div>
            </div>
            <div className="highlight-item">
              <div className="highlight-number">5+</div>
              <div className="highlight-label">Projects Completed</div>
            </div>
            <div className="highlight-item">
              <div className="highlight-number">10+</div>
              <div className="highlight-label">Skills</div>
            </div>
          </div>
        </section>

        <section className="dual-column-section">
          <div className="column">
            <h2 className="section-title">Professional Journey</h2>
            <div className="timeline">
              {experienceItems.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-period">{exp.period}</div>
                  <div className="timeline-content">
                    <h3 className="timeline-role">{exp.role}</h3>
                    <div className="timeline-company">{exp.company}</div>
                    <p className="timeline-description">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="column">
            <h2 className="section-title">Education</h2>
            <div className="timeline">
              {educationItems.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-period">{edu.year}</div>
                  <div className="timeline-content">
                    <h3 className="timeline-role">{edu.degree}</h3>
                    <div className="timeline-company">{edu.institution}</div>
                    <p className="timeline-description">{edu.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* <section className="projects-section">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-tech">{project.technologies}</p>
              </div>
            ))}
          </div>
        </section> */}

        {/* <section className="skills-section">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            {skillCategories.map((category, index) => (
              <div key={index} className="skill-category">
                <h3 className="category-title">{category.name}</h3>
                <ul className="skills-list">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="skill-item">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section> */}

        <section className="achievements-section">
          <h2 className="section-title">Achievements</h2>
          <ul className="achievements-list">
            {achievements.map((achievement, index) => (
              <li key={index} className="achievement-item">
                <span className="achievement-icon">🏆</span>
                {achievement}
              </li>
            ))}
          </ul>
        </section>

        <section className="hobbies-section">
          <h2 className="section-title">Beyond Coding</h2>
          <div className="hobbies-grid">
            <div className="hobby-card">
              <div className="hobby-icon">📚</div>
              <div className="hobby-name">Learning</div>
              <p className="hobby-description">
                Constantly exploring new technologies and AI advancements
              </p>
            </div>
            <div className="hobby-card">
              <div className="hobby-icon">👥</div>
              <div className="hobby-name">Competitions</div>
              <p className="hobby-description">
                Participating in coding challenges and tech competitions
              </p>
            </div>
            <div className="hobby-card">
              <div className="hobby-icon">🤖</div>
              <div className="hobby-name">AI Research</div>
              <p className="hobby-description">
                Exploring practical applications of artificial intelligence
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default About;