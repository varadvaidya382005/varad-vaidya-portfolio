import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./Skills.css";

const skillGroups = [
  { category: "Languages", color: "#38bdf8", skills: ["C", "C++", "Java", "Python", "JavaScript", "PHP", "Assembly (8086)"] },
  { category: "AI / ML", color: "#fbbf24", skills: ["LangChain", "Transformers", "RNN", "CNN", "Encoder-Decoder", "YOLO", "ViT", "RAG"] },
  { category: "Web / App", color: "#a78bfa", skills: ["MERN Stack", "Spring", "Spring Boot", "Android (Java)", "FlutterFlow"] },
  { category: "Databases", color: "#34d399", skills: ["MySQL", "PostgreSQL", "MongoDB", "Firestore"] },
  { category: "Tools", color: "#fb923c", skills: ["Git", "GitHub", "Docker", "Vercel", "Railway", "W&B", "MLflow"] },
];

export default function Skills({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className={`skills ${darkMode ? "dark" : "light"}`} ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Tech Stack
        </motion.h2>
        <div className="skills-grid">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              className={`skill-group ${darkMode ? "dark" : "light"}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: gi * 0.1 }}
            >
              <div className="group-header">
                <div className="group-dot" style={{ background: group.color }} />
                <h3 className="group-title" style={{ color: group.color }}>{group.category}</h3>
              </div>
              <div className="skill-tags">
                {group.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    className={`skill-tag ${darkMode ? "dark" : "light"}`}
                    style={{ borderColor: group.color + "55", color: group.color }}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: gi * 0.1 + si * 0.04 }}
                    whileHover={{ scale: 1.08, borderColor: group.color }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
