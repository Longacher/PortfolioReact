import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Terminal, Github, Linkedin, Mail, ExternalLink, Code, Cpu, Globe, Shield, 
  ChevronDown, Server, Database, Layers, Send, Command
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../context/translations';

const sectionVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

// Данные для проектов с реальными картинками
const projects = [
  { 
    id: 1, 
    title: 'Neon Commerce', 
    tech: ['Next.js', 'Stripe', 'Tailwind'], 
    desc: {
      en: 'High-performance e-commerce platform with real-time inventory tracking and AI recommendations.',
      ru: 'Высокопроизводительная e-commerce платформа с отслеживанием запасов в реальном времени и AI рекомендациями.'
    },
    img: 'https://media.zenfs.com/en/just_style_482/340f1eb12725bb5de39179af0f2090d8' 
  },
  { 
    id: 2, 
    title: 'Cipher Chat', 
    tech: ['Socket.io', 'Redis', 'CryptoJS'], 
    desc: {
      en: 'End-to-end encrypted messaging app with self-destructing messages and anonymous rooms.',
      ru: 'Приложение для обмена сообщениями с сквозным шифрованием, самоуничтожающимися сообщениями и анонимными комнатами.'
    },
    img: 'https://i.pinimg.com/originals/de/9f/c7/de9fc7573c6f46bac85a5c03f5ba2687.webp'
  },
  { 
    id: 3, 
    title: 'AI Vision Dashboard', 
    tech: ['Python', 'TensorFlow', 'D3.js'], 
    desc: {
      en: 'Real-time object detection dashboard processing video streams from multiple security cameras.',
      ru: 'Панель обнаружения объектов в реальном времени, обрабатывающая видеопотоки с нескольких камер безопасности.'
    },
    img: 'https://cdn.dribbble.com/userupload/15214370/file/original-fe7187297f9a4fd9f64051a0e4d7f4ce.jpg?resize=1600x1200'
  },
  { 
    id: 4, 
    title: 'Cloud Archiver', 
    tech: ['AWS', 'Node.js', 'React'], 
    desc: {
      en: 'Automated cloud backup solution with compression algorithms and version control.',
      ru: 'Автоматизированное облачное резервное копирование с алгоритмами сжатия и контролем версий.'
    },
    img: 'https://avatars.mds.yandex.net/i?id=9f20cdc71f3046cc0d8137d71391f9a695a7a6cf-5517488-images-thumbs&n=13'
  },
];

// Данные для опыта работы
const experience = [
  {
    year: '2023 - Present',
    yearRu: '2023 - Настоящее время',
    role: {
      en: 'Senior Full Stack Developer',
      ru: 'Старший Full Stack Разработчик'
    },
    company: 'TechCorp Solutions',
    desc: {
      en: 'Leading a team of 5 developers. Architected microservices infrastructure reducing latency by 40%.',
      ru: 'Руковожу командой из 5 разработчиков. Спроектировал инфраструктуру микросервисов, снизив задержки на 40%.'
    }
  },
  {
    year: '2021 - 2023',
    yearRu: '2021 - 2023',
    role: {
      en: 'Frontend Engineer',
      ru: 'Frontend Инженер'
    },
    company: 'Creative Digital Agency',
    desc: {
      en: 'Developed interactive web applications for Fortune 500 clients. Implemented complex animations using Framer Motion.',
      ru: 'Разрабатывал интерактивные веб-приложения для клиентов из списка Fortune 500. Внедрил сложные анимации с использованием Framer Motion.'
    }
  },
  {
    year: '2019 - 2021',
    yearRu: '2019 - 2021',
    role: {
      en: 'Junior Developer',
      ru: 'Младший Разработчик'
    },
    company: 'StartUp Inc.',
    desc: {
      en: 'Built REST APIs and maintained legacy codebases. Introduced automated testing pipelines.',
      ru: 'Создавал REST API и поддерживал устаревшие кодовые базы. Внедрил конвейеры автоматического тестирования.'
    }
  }
];

const Home = () => {
  const { language } = useLanguage();
  const t = translations[language];
  
  const [text, setText] = useState('');
  const fullText = t.heroSystemInit;
  const [cmdInput, setCmdInput] = useState('');
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'output', content: t.termWelcome }
  ]);
  const terminalRef = useRef(null);

  // Эффект печатной машинки
  useEffect(() => {
    let index = 0;
    setText('');
    const timer = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(timer);
    }, 80);
    return () => clearInterval(timer);
  }, [fullText]);

  // Авто-скролл терминала
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  // Обработка команд терминала
  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = cmdInput.trim().toLowerCase();
      const newHistory = [...terminalHistory, { type: 'input', content: cmdInput }];
      
      let response = '';
      switch(cmd) {
        case 'help':
          response = t.termHelp;
          break;
        case 'about':
          response = t.termAbout;
          break;
        case 'skills':
          response = t.termSkills;
          break;
        case 'contact':
          response = t.termContact;
          break;
        case 'whoami':
          response = t.termWhoami;
          break;
        case 'clear':
          setTerminalHistory([]);
          setCmdInput('');
          return;
        case '':
          response = '';
          break;
        default:
          response = `${t.termNotFound} ${cmd}. ${t.termTypeHelp}`;
      }

      if (response) {
        newHistory.push({ type: 'output', content: response });
      }
      
      setTerminalHistory(newHistory);
      setCmdInput('');
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
      
      {/* --- HERO SECTION --- */}
      <section id="home" style={{ minHeight: '95vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '2rem' }}>
        <motion.div 
          initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
          className="code-block"
          style={{ maxWidth: '800px', width: '100%', borderLeft: '4px solid var(--accent-green)', background: 'var(--code-bg)' }}
        >
          <div style={{ marginBottom: '1.5rem', color: 'var(--accent-green)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Terminal size={18} />
            <span>root@system:~$ ./init_longach.sh</span>
          </div>
          
          <div style={{ fontSize: '1.2rem', lineHeight: '1.9' }}>
            <p><span className="syntax-keyword">{t.heroClass}</span> <span className="syntax-function">Developer</span> <span className="syntax-keyword">{t.heroExtends}</span> {t.heroHuman} &#123;</p>
            <div style={{ paddingLeft: '24px' }}>
              <p>{t.heroConstructor}() &#123;</p>
              <div style={{ paddingLeft: '24px' }}>
                <p><span className="syntax-keyword">{t.heroSuper}</span>();</p>
                <p><span className="syntax-function">{t.heroName}</span> = <span className="syntax-string">'Dmitriy'</span>;</p>
                <p><span className="syntax-function">{t.heroAlias}</span> = <span className="syntax-string">'Longach'</span>;</p>
                <p><span className="syntax-function">{t.heroRole}</span> = <span className="syntax-string">'Full Stack Architect'</span>;</p>
                <p><span className="syntax-function">{t.heroStatus}</span> = <span className="syntax-string">'Online'</span>;</p>
              </div>
              <p>&#125;</p>
              <br/>
              <p><span className="syntax-function">{t.heroGetMessage}</span>() &#123;</p>
              <div style={{ paddingLeft: '24px' }}>
                <p><span className="syntax-keyword">{t.heroReturn}</span> <span className="syntax-string">"{text}"</span>;<span className="cursor-blink"></span></p>
              </div>
              <p>&#125;</p>
            </div>
            <p>&#125;</p>
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <a href="#portfolio" className="btn-code">{t.btnProjects}</a>
            <a href="#terminal-section" className="btn-code" style={{ borderColor: 'var(--accent-purple)', color: 'var(--accent-purple)' }}>{t.btnTerminal}</a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
          style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', animation: 'bounce 2s infinite' }}
        >
          <ChevronDown size={32} color="var(--text-muted)" />
        </motion.div>
      </section>

      {/* --- ABOUT SECTION WITH IMAGE --- */}
      <section id="about" style={{ padding: '8rem 0' }}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <h2 className="section-title glitch-text" data-text={language === 'en' ? "Identity_Decrypted" : "Личность_Расшифрована"}>
            <Code size={32} className="syntax-function" />
            <span>{t.aboutTitle}</span>
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem', alignItems: 'center' }}>
            <motion.div 
              whileHover={{ scale: 1.02, rotate: 1 }}
              style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--accent-blue)', boxShadow: '0 0 30px rgba(88, 166, 255, 0.2)' }}
            >
              {/* Картинка: Хакер/Разработчик */}
              <img src="https://img.freepik.com/premium-photo/back-view-hacker-hoodie-sitting-table-looking-computer-screen-with-binary-code_924727-774.jpg" alt="Dmitriy Longach" style={{ width: '100%', height: 'auto', display: 'block', filter: 'contrast(1.1) saturate(1.1)' }} />
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, var(--bg-color), transparent)', display: 'flex', alignItems: 'flex-end', padding: '20px' }}>
                <span style={{ color: 'var(--accent-green)', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                  &gt; {language === 'en' ? 'Target Identified: Longach' : 'Цель Идентифицирована: Longach'}
                </span>
              </div>
              <div style={{ position: 'absolute', top: '50%', left: 0, width: '100%', height: '2px', background: 'var(--accent-green)', opacity: 0.5, animation: 'scan 3s linear infinite' }}></div>
            </motion.div>

            <div>
              <div className="code-block" style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: 'var(--accent-blue)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Cpu size={20} /> {t.aboutCoreSystems}
                </h3>
                <p style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>
                  {t.aboutDesc1} <strong>Dmitriy</strong>, {t.aboutDesc2} <strong>Longach</strong>. {t.aboutDesc3}
                </p>
                <p style={{ color: 'var(--text-muted)' }}>
                  {t.aboutDesc4}
                </p>
              </div>

              <div className="code-block">
                <h3 style={{ color: 'var(--accent-purple)', marginBottom: '1.5rem' }}>{t.aboutTechStack}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {t.skills.map((tech) => (
                    <span key={tech} style={{ 
                      background: 'rgba(88, 166, 255, 0.1)', color: 'var(--accent-blue)', 
                      padding: '6px 12px', borderRadius: '4px', fontSize: '0.85rem', border: '1px solid rgba(88, 166, 255, 0.2)'
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- EXPERIENCE TIMELINE --- */}
      <section id="experience" style={{ padding: '8rem 0' }}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <h2 className="section-title glitch-text" data-text={language === 'en' ? "Career_Log" : "Карьера"}>
            <Layers size={32} className="syntax-function" />
            <span>{t.expTitle}</span>
          </h2>
          
          <div style={{ position: 'relative', paddingLeft: '30px', borderLeft: '2px dashed var(--border)' }}>
            {experience.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                style={{ marginBottom: '3rem', position: 'relative' }}
              >
                {/* Точка на линии времени */}
                <div style={{ 
                  position: 'absolute', left: '-36px', top: '0', width: '14px', height: '14px', 
                  borderRadius: '50%', background: 'var(--bg-color)', border: '2px solid var(--accent-green)',
                  boxShadow: '0 0 10px var(--accent-green)'
                }}></div>
                
                <div className="code-block">
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '1rem' }}>
                    <h3 style={{ color: 'var(--accent-pink)', fontSize: '1.2rem' }}>{exp.role[language]}</h3>
                    <span style={{ color: 'var(--accent-green)', fontFamily: 'monospace', background: 'rgba(126, 231, 135, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>
                      {language === 'en' ? exp.year : exp.yearRu}
                    </span>
                  </div>
                  <h4 style={{ color: 'var(--accent-blue)', marginBottom: '1rem' }}>{exp.company}</h4>
                  <p style={{ color: 'var(--text-main)' }}>{exp.desc[language]}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* --- PORTFOLIO SECTION --- */}
      <section id="portfolio" style={{ padding: '8rem 0' }}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <h2 className="section-title glitch-text" data-text={language === 'en' ? "Projects_Loaded" : "Проекты_Загружены"}>
            <Globe size={32} className="syntax-function" />
            <span>{t.portTitle}</span>
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2.5rem' }}>
            {projects.map((project) => (
              <motion.div key={project.id} whileHover={{ y: -10 }} className="code-block" style={{ padding: 0, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                  <img src={project.img} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'} onMouseOut={(e) => e.target.style.transform = 'scale(1)'} />
                  <div style={{ position: 'absolute', top: 10, right: 10, display: 'flex', gap: '8px' }}>
                    <div style={{ background: 'rgba(0,0,0,0.7)', padding: '5px', borderRadius: '4px', cursor: 'pointer', backdropFilter: 'blur(4px)' }}><Github size={16} color="white"/></div>
                    <div style={{ background: 'rgba(0,0,0,0.7)', padding: '5px', borderRadius: '4px', cursor: 'pointer', backdropFilter: 'blur(4px)' }}><ExternalLink size={16} color="white"/></div>
                  </div>
                </div>
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 style={{ color: 'var(--accent-pink)', fontSize: '1.3rem', marginBottom: '0.8rem' }}>{project.title}</h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--text-main)', marginBottom: '1.5rem', flex: 1, lineHeight: '1.7' }}>{project.desc[language]}</p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {project.tech.map(t => <span key={t} style={{ background: 'rgba(88, 166, 255, 0.1)', padding: '2px 8px', borderRadius: '4px' }}>{t}</span>)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* --- INTERACTIVE TERMINAL SECTION --- */}
      <section id="terminal-section" style={{ padding: '8rem 0' }}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <h2 className="section-title glitch-text" data-text={language === 'en' ? "System_Access" : "Доступ_к_Системе"}>
            <Command size={32} className="syntax-function" />
            <span>{t.termTitle}</span>
          </h2>
          
          <div className="code-block" style={{ maxWidth: '800px', margin: '0 auto', minHeight: '400px', display: 'flex', flexDirection: 'column', background: '#000', border: '1px solid #333' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
              <span style={{ marginLeft: '10px', color: '#666', fontSize: '0.8rem' }}>bash — longach@server:~</span>
            </div>
            
            <div ref={terminalRef} style={{ flex: 1, overflowY: 'auto', fontFamily: 'Fira Code', fontSize: '0.9rem', color: '#27c93f', maxHeight: '300px' }}>
              {terminalHistory.map((line, i) => (
                <div key={i} style={{ marginBottom: '5px' }}>
                  {line.type === 'input' && <span style={{ color: '#fff' }}>➜ ~ </span>}
                  <span>{line.content}</span>
                </div>
              ))}
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px', borderTop: '1px solid #333', paddingTop: '10px' }}>
              <span style={{ color: '#fff', marginRight: '10px' }}>➜ ~</span>
              <input 
                type="text" 
                value={cmdInput}
                onChange={(e) => setCmdInput(e.target.value)}
                onKeyDown={handleCommand}
                autoFocus
                style={{ 
                  background: 'transparent', border: 'none', color: '#27c93f', 
                  fontFamily: 'inherit', fontSize: '0.9rem', flex: 1, outline: 'none' 
                }}
                placeholder={t.termPlaceholder}
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" style={{ padding: '8rem 0', paddingBottom: '10rem' }}>
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <h2 className="section-title glitch-text" data-text={language === 'en' ? "Connection_Established" : "Соединение_Установлено"}>
            <Shield size={32} className="syntax-function" />
            <span>{t.contactTitle}</span>
          </h2>
          
          <div className="code-block" style={{ maxWidth: '800px', margin: '0 auto', border: '1px solid var(--accent-purple)' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <p style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>
                {t.contactDesc} <br/>
                <span style={{ color: 'var(--accent-green)' }}>{t.contactSecure}</span>
              </p>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
              <a href="mailto:dmitriy@longach.dev" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-main)', textDecoration: 'none', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-blue)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-main)'}>
                <div style={{ padding: '15px', background: 'rgba(88, 166, 255, 0.1)', borderRadius: '50%' }}><Mail size={24} /></div>
                <span>Email</span>
              </a>
              <a href="#" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-main)', textDecoration: 'none', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-blue)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-main)'}>
                <div style={{ padding: '15px', background: 'rgba(88, 166, 255, 0.1)', borderRadius: '50%' }}><Linkedin size={24} /></div>
                <span>LinkedIn</span>
              </a>
              <a href="#" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-main)', textDecoration: 'none', transition: 'color 0.3s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-blue)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-main)'}>
                <div style={{ padding: '15px', background: 'rgba(88, 166, 255, 0.1)', borderRadius: '50%' }}><Github size={24} /></div>
                <span>GitHub</span>
              </a>
            </div>

            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <input 
                  type="text" 
                  placeholder={t.contactNamePlaceholder} 
                  style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border)', padding: '14px', color: 'var(--text-main)', fontFamily: 'inherit', borderRadius: '6px', outline: 'none' }} 
                />
                <input 
                  type="email" 
                  placeholder={t.contactEmailPlaceholder} 
                  style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border)', padding: '14px', color: 'var(--text-main)', fontFamily: 'inherit', borderRadius: '6px', outline: 'none' }} 
                />
              </div>
              <textarea 
                rows="5" 
                placeholder={t.contactMessagePlaceholder} 
                style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--border)', padding: '14px', color: 'var(--text-main)', fontFamily: 'inherit', resize: 'none', borderRadius: '6px', outline: 'none' }} 
              />
              <button className="btn-code" type="submit" style={{ alignSelf: 'center', minWidth: '200px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Send size={18} /> {t.btnSend}
              </button>
            </form>
          </div>
        </motion.div>
      </section>

      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {transform: translateY(0) translateX(-50%);}
          40% {transform: translateY(-10px) translateX(-50%);}
          60% {transform: translateY(-5px) translateX(-50%);}
        }
      `}</style>
    </div>
  );
};

export default Home;