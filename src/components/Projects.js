import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiGithub, FiUsers } from "react-icons/fi";
import "./Projects.css";

const projects = [
  {
    title: "SocraTeach",
    description: "AI-powered Socratic tutor that teaches through questions, not answers. Adaptive questioning guides students to discover answers themselves with response evaluation.",
    tags: ["Python", "LangChain", "AI", "NLP"],
    github: "https://github.com/varadvaidya382005/SocraTeach1",
    category: "AI",
    color: "#38bdf8",
    collab: false,
  },
  {
    title: "Factless",
    description: "Collaborative fact-checking and knowledge platform to help users verify information and explore factual content interactively.",
    tags: ["JavaScript", "React", "Node.js", "API"],
    github: "https://github.com/HarshBothara24/Factless-",
    category: "Web",
    color: "#fbbf24",
    collab: true,
  },
  {
    title: "PDF Chat Assistant",
    description: "Spring Boot & Java based AI assistant using Spring AI that lets users chat with PDF documents. Leverages LLM capabilities to extract and answer questions from PDFs.",
    tags: ["Java", "Spring Boot", "Spring AI", "LLM"],
    github: "https://github.com/varadvaidya382005/PDF-chat-assistant",
    category: "AI",
    color: "#a78bfa",
    collab: false,
    isPrivate: true,
  },
  {
    title: "FreeScholar",
    description: "PHP-based scholarship discovery platform for students not studying in their home state. Built for Smart India Hackathon (SIH) to streamline scholarship search and applications.",
    tags: ["PHP", "MySQL", "SIH", "Web"],
    github: "https://github.com/varadvaidya382005/FreeScholarin",
    category: "Web",
    color: "#34d399",
    collab: false,
  },
  {
    title: "Glow Appointment API",
    description: "Dermatology appointment booking system connecting patients with dermatologists. Features doctor registration, patient management, emergency SOS, and video consultation support.",
    tags: ["React", "TypeScript", "Tailwind", "WebRTC"],
    github: "https://github.com/varadvaidya382005/glow-appointment-api",
    category: "Web",
    color: "#f472b6",
    collab: false,
  },
  {
    title: "BlahTherapy",
    description: "Anonymous mental health support platform. Users talk anonymously, post blogs and testimonials. Uses sentiment analysis (TextBlob) to moderate content and ensure a safe space.",
    tags: ["Flask", "Python", "Firebase", "NLP"],
    github: "https://github.com/varadvaidya382005/BlahTherapy",
    category: "AI",
    color: "#fb923c",
    collab: false,
  },
  {
    title: "Fake News Detection",
    description: "Kivy desktop app where users paste a news snippet and receive a trust assessment powered by Google Gemini. Includes voice feedback via gTTS and MongoDB for user auth.",
    tags: ["Python", "Gemini", "Kivy", "MongoDB"],
    github: "https://github.com/varadvaidya382005/fake_news_detection",
    category: "AI",
    color: "#38bdf8",
    collab: false,
  },
  {
    title: "Toxic Chat Federated Learning",
    description: "Federated learning system for detecting toxic chat messages. Privacy-preserving ML approach where models are trained locally and aggregated without sharing raw data.",
    tags: ["Python", "Federated Learning", "ML", "NLP"],
    github: "https://github.com/varadvaidya382005/Toxic-Chat-Federated-Learning",
    category: "AI",
    color: "#a78bfa",
    collab: false,
  },
  {
    title: "Cricket Scorecard Manager",
    description: "Web-based cricket scorecard manager for unofficial matches. Ball-by-ball input, 20+ outcomes, auto strike rotation, real-time stats. All formulas written manually — no AI used.",
    tags: ["HTML", "CSS", "JavaScript", "Vanilla JS"],
    github: "https://github.com/varadvaidya382005/Cricket-Scorecard-Manager",
    category: "Web",
    color: "#34d399",
    collab: false,
  },
  {
    title: "CareLink",
    description: "MERN stack social platform connecting people over social issues, similar to Reddit. Users post about social causes, engage in discussions, and build community around shared concerns.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/varadvaidya382005/Carelink-WT",
    category: "Web",
    color: "#fbbf24",
    collab: false,
  },
  {
    title: "Doc Identification Legal AI",
    description: "Legal documentation verification and drafting system using OCR and LLMs. Identifies document types, verifies authenticity, and assists in drafting legal documents.",
    tags: ["OCR", "LLM", "Python", "Legal AI"],
    github: "https://github.com/Sushant-garje/Doc-Identification-Leagal-AI",
    category: "AI",
    color: "#fb923c",
    collab: true,
  },
  {
    title: "FoodGuard",
    description: "Identifies food products that may cause allergic reactions. Uses ensemble of deep learning models — ResNet, EfficientNetB0, ViT, and YOLO — for accurate allergen detection.",
    tags: ["ResNet", "ViT", "YOLO", "EfficientNet"],
    github: "https://github.com/HarshBothara24/FoodGuard-backend",
    category: "AI",
    color: "#f472b6",
    collab: true,
  },
  {
    title: "Java Recruiter Advanced",
    description: "Advanced Java project focused on recruiter workflows. Demonstrates core Java concepts, OOP design patterns, and enterprise-level Java application architecture.",
    tags: ["Java", "OOP", "Design Patterns", "Enterprise"],
    github: "https://github.com/varadvaidya382005/Java_recruiter_advancedJavaProject",
    category: "Backend",
    color: "#38bdf8",
    collab: false,
  },
  {
    title: "Wanderland Canvas",
    description: "Frontend guidebook for exploring travel destinations around the world. Interactive canvas-based UI helping users discover places to roam and plan their journeys.",
    tags: ["Frontend", "JavaScript", "Canvas", "UI/UX"],
    github: "https://github.com/varadvaidya382005/cummins_wanderland_canvas",
    category: "Web",
    color: "#34d399",
    collab: false,
  },
];

const categories = ["All", "AI", "Web", "Backend"];
const INITIAL_COUNT = 3;

export default function Projects({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  // reset showAll when filter changes
  const handleFilter = (cat) => { setActive(cat); setShowAll(false); };

  return (
    <section id="projects" className={`projects ${darkMode ? "dark" : "light"}`} ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Projects
        </motion.h2>

        <motion.div
          className="filter-tabs"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              className={`filter-btn ${active === cat ? "active" : ""} ${darkMode ? "dark" : "light"}`}
              onClick={() => handleFilter(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.div
                key={project.title}
                className={`project-card ${darkMode ? "dark" : "light"}`}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -8 }}
              >
                <div className="card-top" style={{ background: `linear-gradient(135deg, ${project.color}22, ${project.color}08)` }}>
                  <div className="card-accent" style={{ background: project.color }} />
                  <div className="card-header">
                    <span className="project-category" style={{ color: project.color, borderColor: `${project.color}44` }}>
                      {project.category}
                    </span>
                    {project.collab && (
                      <span className="collab-badge"><FiUsers size={12} /> Collab</span>
                    )}
                    {project.isPrivate && (
                      <span className="private-badge">Private</span>
                    )}
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>
                <div className="card-bottom">
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className={`tag ${darkMode ? "dark" : "light"}`}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      style={{ color: project.color }}
                    >
                      <FiGithub size={18} /><span>Code</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > INITIAL_COUNT && (
          <motion.div
            className="show-more-wrap"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <motion.button
              className={`show-more-btn ${darkMode ? "dark" : "light"}`}
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {showAll ? "Show Less ↑" : `Show More (${filtered.length - INITIAL_COUNT} more) ↓`}
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
