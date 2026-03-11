import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2 style={{ marginBottom: '2rem' }}>
        <span className="syntax-keyword">export default</span> Contact;
      </h2>
      
      <div className="code-block" style={{ maxWidth: '600px' }}>
        <p style={{ marginBottom: '2rem' }}>
          Ready to start a project? Let's compile some ideas together.
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
          <a href="mailto:email@example.com" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-main)', textDecoration: 'none' }}>
            <Mail className="syntax-function" size={20} /> email@example.com
          </a>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-main)', textDecoration: 'none' }}>
            <Linkedin className="syntax-function" size={20} /> linkedin.com/in/yourname
          </a>
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-main)', textDecoration: 'none' }}>
            <Github className="syntax-function" size={20} /> github.com/yourname
          </a>
        </div>

        {/* Форма исправлена: все теги input/textarea теперь самозакрывающиеся */}
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }} onSubmit={(e) => e.preventDefault()}>
          <input 
            type="text" 
            placeholder='const name = "John";' 
            style={{ 
              background: 'transparent', 
              border: '1px solid var(--border)', 
              padding: '10px', 
              color: 'white', 
              fontFamily: 'inherit',
              outline: 'none'
            }} 
          />
          <textarea 
            rows="4" 
            placeholder="// Write your message here..." 
            style={{ 
              background: 'transparent', 
              border: '1px solid var(--border)', 
              padding: '10px', 
              color: 'white', 
              fontFamily: 'inherit',
              resize: 'none',
              outline: 'none'
            }}
               
          />
          <button className="btn-code" type="submit">Send Message_</button>
        </form>
      </div>
    </motion.div>
  );
};

export default Contact;