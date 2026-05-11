import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiArrowDown } from 'react-icons/fi';
import './Hero.css';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function Hero({ darkMode }) {
  return (
    <section id="home" className={`hero ${darkMode ? 'dark' : 'light'}`}>
      <div className="hero-content container">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            👋 Hello, I'm
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Varad <span className="name-highlight">Vaidya</span>
          </motion.h1>

          <div className="hero-role">
            <TypeAnimation
              sequence={[
                'Backend Developer', 2000,
                'Spring Boot Developer', 2000,
                'AI/ML Engineer', 2000,
                'LLM Engineer', 2000,
                'Microservices Developer', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="typed-text"
            />
          </div>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Building scalable backends & intelligent AI-powered systems.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.button
              className="btn-primary"
              onClick={() => scrollTo('projects')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
            </motion.button>
            <motion.button
              className="btn-secondary"
              onClick={() => scrollTo('contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.button>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <motion.a
              href="https://github.com/varadvaidya382005"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2, y: -3 }}
              className="social-icon"
            >
              <FiGithub size={22} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/varadvaidya382005/"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2, y: -3 }}
              className="social-icon"
            >
              <FiLinkedin size={22} />
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-avatar"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <div className="avatar-ring">
            <div className="avatar-inner">
              <img src="/image.png" alt="Varad Vaidya" className="avatar-photo" />
            </div>
          </div>
          <div className="orbit orbit-1">
            <div className="orbit-dot" style={{ background: '#38bdf8' }} />
          </div>
          <div className="orbit orbit-2">
            <div className="orbit-dot" style={{ background: '#fbbf24' }} />
          </div>
          <div className="orbit orbit-3">
            <div className="orbit-dot" style={{ background: '#a78bfa' }} />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        onClick={() => scrollTo('about')}
        style={{ cursor: 'pointer' }}
      >
        <FiArrowDown size={24} className="scroll-arrow" />
      </motion.div>
    </section>
  );
}
