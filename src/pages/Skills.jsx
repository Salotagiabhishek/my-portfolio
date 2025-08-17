import React, { useState } from "react";
import "./Skills.css";

const topSkills = [
  { name: "React.js", tag: "Frontend", level: "Expert", description: "Building complex web apps, custom hooks, optimizations" },
  { name: "Node.js", tag: "Backend", level: "Advanced", description: "Back-end APIs, architecture, performance" },
  { name: "TypeScript", tag: "Frontend", level: "Advanced", description: "Type-safe scalable JS codebases" },
  { name: "Express.js", tag: "Backend", level: "Advanced", description: "Middleware, routing, REST APIs" },
  { name: "MongoDB", tag: "Database", level: "Intermediate", description: "Schema design, aggregation, scalability" },
  { name: "Tailwind CSS", tag: "Styling", level: "Advanced", description: "Utility-first, responsive design systems" },
  { name: "Redux", tag: "State", level: "Advanced", description: "State management across React apps" },
  { name: "Python", tag: "Backend", level: "Expert", description: "Automation, scripting, web, data, ML" },
  { name: "Django", tag: "Backend", level: "Advanced", description: "Rapid web dev, REST APIs, ORM" },
  { name: "SQL", tag: "Database", level: "Intermediate", description: "Query design, relational modeling" },
  { name: "AI Automation Agent", tag: "AI/Automation", level: "Intermediate", description: "Building automations and workflow agents" },
];

const skillsSections = [
  {
    title: "Core Frontend Languages",
    items: [
      { name: "HTML", desc: "Structure of web pages" },
      { name: "CSS", desc: "Styling and layout" },
      { name: "JavaScript (ES6+)", desc: "Logic, interactivity" },
      { name: "TypeScript", desc: "Typed JavaScript for fewer bugs" },
    ],
  },
  {
    title: "Frontend Frameworks & Libraries",
    items: [
      { name: "React.js" },
      { name: "jQuery" },
      { name: "Angular" },
      { name: "Vue.js" },
      { name: "Svelte" },
      { name: "Next.js" },
      { name: "Nuxt.js" },
      { name: "Remix" },
    ],
  },
  {
    title: "CSS Frameworks & Libraries",
    items: [
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
      { name: "Material UI" },
      { name: "Chakra UI" },
      { name: "Ant Design" },
    ],
  },
  {
    title: "State Management",
    items: [
      { name: "Redux" },
      { name: "MobX" },
      { name: "Zustand" },
      { name: "Pinia" },
      { name: "NgRx" },
    ],
  },
  {
    title: "UI Animation & Styling",
    items: [
      { name: "Framer Motion" },
      { name: "GSAP" },
      { name: "Anime.js" },
      { name: "Styled Components" },
      { name: "Emotion" },
    ],
  },
  {
    title: "Build Tools & Bundlers",
    items: [
      { name: "Vite" },
      { name: "Webpack" },
      { name: "Parcel" },
      { name: "Snowpack" },
    ],
  },
  {
    title: "Backend Languages",
    items: [
      { name: "Node.js" },
      { name: "Python" },
    ],
  },
  {
    title: "Backend Frameworks",
    items: [
      { name: "Express.js" },
      { name: "NestJS" },
      { name: "Hapi.js" },
      { name: "Koa.js" },
      { name: "Fastify" },
      { name: "Django" },
      { name: "Flask" },
      { name: "FastAPI" },
      { name: "Tornado" },
    ],
  },
  {
    title: "Database Integration",
    items: [
      { name: "Sequelize" },
      { name: "Prisma" },
      { name: "TypeORM" },
      { name: "Mongoose" },
      { name: "Knex.js" },
      { name: "Django ORM" },
      { name: "SQLAlchemy" },
      { name: "Tortoise ORM" },
      { name: "Peewee" },
    ],
  },
  {
    title: "Authentication & Security",
    items: [
      { name: "Passport.js" },
      { name: "JWT" },
      { name: "Bcrypt" },
      { name: "Django Auth" },
      { name: "Flask-JWT-Extended" },
      { name: "FastAPI-JWT-Auth" },
      { name: "Passlib" },
    ],
  },
  {
    title: "APIs & Communication",
    items: [
      { name: "REST APIs" },
      { name: "GraphQL (Apollo Server, Graphene)" },
      { name: "WebSockets (Socket.io, Django Channels)" },
    ],
  },
  {
    title: "Servers & Deployment",
    items: [
      { name: "PM2" },
      { name: "Nginx" },
      { name: "Gunicorn" },
      { name: "uWSGI" },
      { name: "Systemd" },
      { name: "SSH" },
    ],
  },
  {
    title: "AI Automation & No/Low-Code",
    items: [
      { name: "n8n" },
      { name: "Zapier" },
      { name: "Flowise" },
      { name: "Node-RED" },
      { name: "LangChain" },
      { name: "Dify.ai" },
      { name: "Make" },
    ],
  },
];

const tagColors = {
  Frontend: "#38bdf8",
  Backend: "#0ea5e9",
  Database: "#7dd3fc",
  Styling: "#60a5fa",
  State: "#fbbf24",
  "AI/Automation": "#a7f3d0",
};

const levelDefs = {
  Beginner: {
    color: "#64748b",
    label: "Beginner",
    desc: "Learning fundamentals",
    icon: "🌱",
  },
  Intermediate: {
    color: "#94a3b8",
    label: "Intermediate",
    desc: "Can implement with some guidance",
    icon: "📈",
  },
  Advanced: {
    color: "#0ea5e9",
    label: "Advanced",
    desc: "Can build complex features independently",
    icon: "🚀",
  },
  Expert: {
    color: "#38bdf8",
    label: "Expert",
    desc: "Can solve complex problems and architect systems",
    icon: "🏆",
  },
};

const SkillsMini = () => {
  const [popupSkill, setPopupSkill] = useState(null);

  return (
    <main className="skills-mini-main">
      <section className="skills-hero">
        <h1 className="skills-hero-title">🚀 Top Skills Overview</h1>
        <div className="skills-tags-row">
          {topSkills.map((s) => (
            <span
              key={s.name}
              className="skills-tag"
              style={{ background: tagColors[s.tag] || "#64748b" }}
              onClick={() => setPopupSkill(s)}
              title="Click to see skill level"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setPopupSkill(s);
              }}
            >
              {s.name}
              <span className="skills-tag-type">{s.tag}</span>
              <span
                className="skills-tag-level"
                style={{ color: levelDefs[s.level]?.color }}
              >
                {levelDefs[s.level]?.icon} {s.level}
              </span>
            </span>
          ))}
        </div>
      </section>

      {popupSkill && (
        <div
          className="skills-popup-overlay"
          onClick={() => setPopupSkill(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="popup-title"
        >
          <div
            className="skills-popup-card"
            onClick={(e) => e.stopPropagation()}
            tabIndex={-1}
          >
            <div className="skills-popup-title" id="popup-title">
              {popupSkill.name}
              <span
                className="skills-popup-tag"
                style={{ background: tagColors[popupSkill.tag] }}
              >
                {popupSkill.tag}
              </span>
            </div>
            <div
              className="skills-popup-level"
              style={{ background: levelDefs[popupSkill.level].color }}
            >
              {levelDefs[popupSkill.level].icon} {popupSkill.level}
            </div>
            <div className="skills-popup-desc">
              {levelDefs[popupSkill.level].desc}
            </div>
            {popupSkill.description && (
              <div className="skills-popup-detail">{popupSkill.description}</div>
            )}
            <button
              className="skills-popup-close"
              onClick={() => setPopupSkill(null)}
              aria-label="Close skill details"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="skills-card-grid">
        {skillsSections.map((section) => (
          <div className="skills-card-section" key={section.title}>
            <div className="skills-card-title">{section.title}</div>
            <ul className="skills-card-list">
              {section.items.map((item) => (
                <li key={item.name} className="skills-card-item">
                  <span className="skills-card-tech">{item.name}</span>
                  {item.desc && (
                    <span className="skills-card-desc"> — {item.desc}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
};

export default SkillsMini;
