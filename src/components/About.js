import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const stats = [
  { label: 'Technologies', value: '10+' },
  { label: 'Projects', value: '30+' },
  { label: 'Experience', value: '2+ yr' },
  { label: 'Companies', value: '3+' },
];

export default function About({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className={`about ${darkMode ? 'dark' : 'light'}`} ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="about-grid">
          <motion.div
            className={`about-card ${darkMode ? 'dark' : 'light'}`}
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="about-badge">Backend + AI</div>
            <p className="about-text">
              I am a backend-focused software developer with strong expertise in Java, Spring Boot, and microservices architecture,
              along with hands-on experience in Python-based AI frameworks such as LangChain and LangGraph. I specialize in building
              scalable systems and integrating intelligent features into backend services.
            </p>
            <p className="about-text">
              I have worked across multiple technologies including Python, JavaScript, and PHP, and have practical experience with
              containerization using Docker. My work involves developing RESTful APIs, managing distributed systems, and designing
              efficient workflows for AI-powered applications.
            </p>
            <p className="about-text">
              I am particularly interested in combining backend engineering with AI to build smart, adaptive, and production-ready
              solutions. I continuously explore modern tools and frameworks to enhance system performance, automation, and overall
              developer efficiency.
            </p>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className={`stat-card ${darkMode ? 'dark' : 'light'}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
