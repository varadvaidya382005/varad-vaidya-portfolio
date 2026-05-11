import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiMessageCircle } from 'react-icons/fi';
import './Contact.css';

const contactLinks = [
  {
    icon: <FiLinkedin size={24} />,
    label: 'LinkedIn',
    sublabel: 'Direct message me',
    href: 'https://www.linkedin.com/messaging/compose/?recipient=varadvaidya382005',
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.1)',
  },
  {
    icon: <FiGithub size={24} />,
    label: 'GitHub',
    sublabel: 'varadvaidya382005',
    href: 'https://github.com/varadvaidya382005',
    color: '#38bdf8',
    bg: 'rgba(56,189,248,0.1)',
  },
  {
    icon: <FiMail size={24} />,
    label: 'Email',
    sublabel: 'Drop me a mail',
    href: 'mailto:vaidyavarad8@gmail.com',
    color: '#fbbf24',
    bg: 'rgba(251,191,36,0.1)',
  },
];

export default function Contact({ darkMode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className={`contact ${darkMode ? "dark" : "light"}`} ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          Contact Me
        </motion.h2>

        <motion.p
          className="contact-subtitle"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
        >
          Have a project in mind or want to collaborate? I would love to hear from you.
        </motion.p>

        <div className="contact-grid">
          {contactLinks.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={`contact-card ${darkMode ? "dark" : "light"}`}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="contact-icon-wrap" style={{ background: link.bg, color: link.color }}>
                {link.icon}
              </div>
              <div>
                <div className="contact-label">{link.label}</div>
                <div className="contact-sublabel">{link.sublabel}</div>
              </div>
              <div className="contact-arrow" style={{ color: link.color }}>→</div>
            </motion.a>
          ))}
        </div>

        <motion.div
          className={`contact-cta ${darkMode ? "dark" : "light"}`}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <FiMessageCircle size={28} className="cta-icon" />
          <div>
            <h3>Open to opportunities</h3>
            <p>Currently working at UST Global as AI Engineer. Open to interesting projects and collaborations.</p>
          </div>
        </motion.div>

        <motion.footer
          className="footer"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          <p>Built with React and Framer Motion · Varad Vaidya © 2025</p>
        </motion.footer>
      </div>
    </section>
  );
}
