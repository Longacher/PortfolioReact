import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  { id: 1, title: 'E-Commerce App', tech: 'React, Node, MongoDB', desc: 'Full stack shopping platform.' },
  { id: 2, title: 'Task Manager', tech: 'Vue, Firebase', desc: 'Productivity tool with real-time sync.' },
  { id: 3, title: 'Portfolio v1', tech: 'HTML, SCSS, JS', desc: 'My first static website.' },
];

const Portfolio = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 style={{ marginBottom: '2rem' }}><span className="syntax-function">renderProjects</span>()</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {projects.map((project) => (
          <motion.div 
            key={project.id}
            whileHover={{ scale: 1.02 }}
            className="code-block"
            style={{ cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
              <h3 style={{ color: 'var(--accent-pink)' }}>{project.title}</h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Github size={18} />
                <ExternalLink size={18} />
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#8b949e', marginBottom: '1rem' }}>{project.desc}</p>
            <div style={{ fontSize: '0.8rem', color: 'var(--accent-blue)' }}>
              [{project.tech}]
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Portfolio;