import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';
import './Experience.css';

const experiences = [
  {
    role: 'AI Engineer',
    company: 'UST Global',
    period: 'Present',
    type: 'Current',
    color: '#38bdf8',
    description: 'Working as an AI Engineer on Verilog and System-Verilog systems. Developing intelligent automation and AI-powered tooling for hardware description language workflows.',
    tags: ['AI', 'Verilog', 'System-Verilog', 'Python'],
  },
  {
    role: 'Backend Developer',
    company: 'TREVIAEV',
    period: '2026',
    type: 'Internship',
    color: '#fbbf24',
    description: 'Worked on availability system and session availability management. Built scalable REST APIs and microservices architecture for real-time session tracking and resource allocation.',
    tags: ['Spring Boot', 'Java', 'Microservices', 'REST API', 'JUnits'],
  },
  {
    role: 'ML Intern',
    company: 'Risk Guard Enterprise Solutions',
    period: '2025',
    type: 'Project',
    color: '#a78bfa',
    description: 'Worked on a hospital-based project using LangChain and LangGraph with system design. Designed intelligent workflows for ambulance real time routing  and automated hospital assigning system.',
    tags: ['LangChain', 'LangGraph', 'Python', 'System Design'],
  },
  {
    role: 'PHP Backend Developer',
    company: 'Angel Infotech Pvt. Ltd.',
    period: '2023',
    type: 'Internship',
    color: '#34d399',
    description: 'Worked as a PHP backend developer on multiple hotel integrated systems. Built and maintained backend services for hotel management, booking, and operations platforms.',
    tags: ['PHP', 'MySQL', 'REST API', 'Backend'],
  },
];

export default function Experience({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className={`experience ${darkMode ? 'dark' : 'light'}`} ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Experience
        </motion.h2>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role + exp.company}
              className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <div className={`exp-card ${darkMode ? 'dark' : 'light'}`}>
                <div className="exp-accent" style={{ background: exp.color }} />
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">
                      <FiBriefcase size={14} />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-type" style={{ color: exp.color, borderColor: `${exp.color}44` }}>
                      {exp.type}
                    </span>
                    <div className="exp-period">
                      <FiCalendar size={12} />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
                <p className="exp-desc">{exp.description}</p>
                <div className="exp-tags">
                  {exp.tags.map(tag => (
                    <span key={tag} className={`tag ${darkMode ? 'dark' : 'light'}`}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="timeline-dot" style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}` }} />
            </motion.div>
          ))}
          <div className={`timeline-line ${darkMode ? 'dark' : 'light'}`} />
        </div>
      </div>
    </section>
  );
}
