import React, { useState, useEffect } from 'react';
import { Sun, Moon, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isDark, setIsDark] = useState(true);
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language];

  // Переключение темы
  const toggleTheme = () => {
    const body = document.body;
    body.classList.toggle('light-theme');
    setIsDark(!body.classList.contains('light-theme'));
    localStorage.setItem('theme', body.classList.contains('light-theme') ? 'light' : 'dark');
  };

  // Проверка сохраненной темы при загрузке
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      document.body.classList.add('light-theme');
      setIsDark(false);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.navHome },
    { id: 'about', label: t.navAbout },
    { id: 'portfolio', label: t.navPortfolio },
    { id: 'contact', label: t.navContact },
  ];

  return (
    <nav style={{ 
      position: 'sticky', top: 0, zIndex: 1000, height: '70px',
      borderBottom: '1px solid var(--border)', padding: '0 2rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      backgroundColor: 'var(--nav-bg)', backdropFilter: 'blur(12px)'
    }}>
      <div style={{ fontWeight: 'bold', color: 'var(--accent-pink)', fontSize: '1.2rem' }}>
        &lt;Longach /&gt;
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '20px' }}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a 
                href={`#${item.id}`}
                style={{ 
                  color: activeSection === item.id ? 'var(--accent-green)' : 'var(--text-main)',
                  textDecoration: 'none', fontSize: '0.9rem',
                  fontWeight: activeSection === item.id ? '600' : '400',
                  transition: 'color 0.3s'
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        
        <button 
          onClick={toggleLanguage} 
          className="language-toggle" 
          aria-label="Toggle Language"
          style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            padding: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            color: 'var(--text-main)',
            transition: 'all 0.3s'
          }}
        >
          <Languages size={20} />
          <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>
            {language === 'en' ? 'EN' : 'RU'}
          </span>
        </button>
        
        <button 
          onClick={toggleTheme} 
          className="theme-toggle" 
          aria-label="Toggle Theme"
          style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: '4px',
            padding: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            color: 'var(--text-main)',
            transition: 'all 0.3s'
          }}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;