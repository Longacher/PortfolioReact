import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const skills = ['JavaScript', 'React', 'Node.js', 'CSS3', 'Git', 'Python'];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
    >
      <h2 style={{ marginBottom: '2rem' }}><span className="syntax-keyword">import</span> &#123; About &#125; from <span className="syntax-string">'./me'</span>;</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="code-block">
          <h3 style={{ color: 'var(--accent-blue)', marginBottom: '1rem' }}>// Who am I?</h3>
          <p>Passionate developer focused on creating clean, efficient, and user-friendly applications. I love solving complex problems with simple code.</p>
        </div>

        <div className="code-block">
          <h3 style={{ color: 'var(--accent-green)', marginBottom: '1rem' }}>// Tech Stack</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {skills.map(skill => (
              <span key={skill} style={{ 
                background: 'rgba(88, 166, 255, 0.1)', 
                color: 'var(--accent-blue)', 
                padding: '5px 10px', 
                borderRadius: '4px',
                fontSize: '0.9rem'
              }}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;