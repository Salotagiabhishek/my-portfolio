import React from "react";
import "./Skills.css";

const skills = [
  { 
    name: "JavaScript", 
    level: "Expert", 
    description: "Can architect complex applications, optimize performance, and mentor others" 
  },
  { 
    name: "React", 
    level: "Advanced", 
    description: "Can build complex applications with state management and custom hooks" 
  },
  { 
    name: "Node.js", 
    level: "Advanced", 
    description: "Can build RESTful APIs, handle authentication, and work with databases" 
  },
  { 
    name: "MongoDB", 
    level: "Intermediate", 
    description: "Can design schemas, perform CRUD operations, and basic aggregations" 
  },
  { 
    name: "TypeScript", 
    level: "Intermediate", 
    description: "Can implement types in projects and understand generics" 
  },
];

const levelDefinitions = {
  Expert: {
    description: "1+ years experience, can solve complex problems and architect systems",
    icon: "🏆",
    color: "#38bdf8"
  },
  Advanced: {
    description: "1+ years experience, can build complex features independently",
    icon: "🚀",
    color: "#0ea5e9"
  },
  Intermediate: {
    description: "1+ years experience, can implement features with some guidance",
    icon: "📈",
    color: "#94a3b8"
  },
  Beginner: {
    description: "0-1 year experience, learning fundamentals",
    icon: "🌱",
    color: "#64748b"
  }
};

const Skills = () => (
  <main className="skills-main">
    <div className="content-wrapper">
      <h1 className="page-title">⚡ Skills Overview</h1>
      
      <div className="level-guide">
        <h3>Proficiency Levels:</h3>
        <div className="level-badges">
          {Object.entries(levelDefinitions).map(([level, data]) => (
            <div key={level} className="level-badge" style={{ borderColor: data.color }}>
              <span className="level-icon">{data.icon}</span>
              <span className="level-name">{level}</span>
              <div className="level-tooltip">{data.description}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="skills-section">
        <div className="skills-list">
          {skills.map(skill => {
            const levelData = levelDefinitions[skill.level];
            return (
              <div className="skill-card" key={skill.name}>
                <div className="skill-info">
                  <div className="skill-name">{skill.name}</div>
                  <div className="skill-description">{skill.description}</div>
                </div>
                <div 
                  className={`skill-level level-${skill.level.toLowerCase()}`}
                  style={{ backgroundColor: levelData.color }}
                >
                  {levelData.icon} {skill.level}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  </main>
);

export default Skills;