import React from 'react';

const Footer = () => (
  <footer style={{ 
    textAlign: 'center', 
    padding: '2rem', 
    borderTop: '1px solid var(--border)',
    fontSize: '0.8rem',
    color: '#8b949e'
  }}>
    <p>// End of file. Built with React & Coffee ☕</p>
    <p>© {new Date().getFullYear()} All rights reserved.</p>
  </footer>
);

export default Footer;