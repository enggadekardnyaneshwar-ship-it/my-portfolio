import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Menu, X, Code2, GraduationCap, Terminal, Sparkles, ExternalLink } from 'lucide-react';
import './style.css';

const skills = [
  { name: 'Python', level: 'Comfortable', icon: 'Py' },
  { name: 'C Programming', level: 'Learning & practicing', icon: 'C' },
  { name: 'Data Structures & Algorithms', level: 'Learning & practicing', icon: 'DSA' },
  { name: 'C++', level: 'Learning & practicing', icon: 'C++' },
  { name: 'HTML & CSS', level: 'Learning & building foundations', icon: '</>' },
  { name: 'JavaScript', level: 'Learning', icon: 'JS' },
  { name: 'React', level: 'Exploring', icon: 'Re' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Education', '#education'], ['Contact', '#contact']];
  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">DG</span><span>Dnyaneshwar<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a></nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> AVAILABLE TO LEARN & COLLABORATE</div>
          <h1>Building ideas<br/>into <span className="gradient-text">digital reality.</span></h1>
          <p className="hero-intro">Hi, I'm <strong>Dnyaneshwar Gadekar</strong> — a Computer Engineering student interested in software development, problem-solving, and creating useful things with code.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17}/></a><a className="button button-ghost" href="#contact">Get in touch</a></div>
          <div className="hero-meta"><span><MapPin size={15}/> Lonavala, Pune, Maharashtra</span><span className="meta-separator"/><span><Code2 size={15}/> Computer Engineering</span></div>
        </div>
        <div className="hero-art" aria-label="Decorative developer illustration">
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit-dot dot-a"/><div className="orbit-dot dot-b"/>
          <div className="code-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>developer.js</span><span className="window-lock">●</span></div><div className="code-content"><div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div><div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="code-green">'Dnyaneshwar'</span>,</div><div><span className="line-no">03</span>&nbsp;&nbsp;role: <span className="code-green">'Engineering Student'</span>,</div><div><span className="line-no">04</span>&nbsp;&nbsp;focus: <span className="code-green">'Building & learning'</span>,</div><div><span className="line-no">05</span>&nbsp;&nbsp;curiosity: <span className="code-orange">Infinity</span></div><div><span className="line-no">06</span>{'}'};</div><div className="code-spacer"/><div><span className="line-no">07</span><span className="code-purple">while</span> (learning) {'{'}</div><div><span className="line-no">08</span>&nbsp;&nbsp;buildSomething();</div><div><span className="line-no">09</span>{'}'}</div></div></div>
          <div className="floating-chip chip-python"><span>Py</span> Python</div><div className="floating-chip chip-code"><Code2 size={15}/> Clean code</div>
          <div className="hero-caption"><Sparkles size={14}/> Turning curiosity into code</div>
        </div>
        <a href="#about" className="scroll-cue"><span className="scroll-line"/> SCROLL TO EXPLORE <ArrowDown size={13}/></a>
      </section>

      <section className="section-wrap content-section" id="about">
        <div className="section-kicker">01 / ABOUT ME</div><div className="section-heading-row"><h2>A little about <span className="gradient-text">me.</span></h2><span className="section-note">THE PERSON BEHIND THE CODE</span></div>
        <div className="about-grid"><div className="about-main"><p className="large-copy">I'm a student who enjoys understanding how things work and turning that curiosity into practical projects.</p><p>I'm currently pursuing Computer Engineering and developing my skills in programming and web technologies. I enjoy learning by doing — exploring a concept, writing code, solving problems, and improving with every iteration.</p><p>My goal is to grow into a thoughtful software developer who builds reliable, helpful, and user-friendly digital experiences.</p></div><div className="about-facts"><div className="fact-card"><span className="fact-label">CURRENT ROLE</span><strong>Computer Engineering Student</strong><span className="fact-sub">Learning • Building • Improving</span></div><div className="fact-card"><span className="fact-label">BASED IN</span><strong>Lonavala, Maharashtra</strong><span className="fact-sub"><MapPin size={13}/> Pune district, India</span></div><div className="fact-card"><span className="fact-label">CURRENT FOCUS</span><strong>Programming & Web Development</strong><span className="fact-sub">One project at a time</span></div></div></div>
      </section>

      <section className="section-wrap content-section" id="skills">
        <div className="section-kicker">02 / TOOLKIT</div><div className="section-heading-row"><h2>Skills & <span className="gradient-text">technologies.</span></h2><span className="section-note">ALWAYS KEEPING THE TOOLKIT SHARP</span></div>
        <p className="section-description">The tools I'm working with and the technologies I'm actively exploring.</p>
        <div className="skills-grid">{skills.map((skill, i) => <div className="skill-card" key={skill.name}><div className="skill-top"><span className="skill-icon">{skill.icon}</span><span className="skill-index">0{i+1}</span></div><h3>{skill.name}</h3><span className="skill-level">{skill.level}</span></div>)}</div>
      </section>

      <section className="section-wrap content-section" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div><div className="section-heading-row"><h2>Things I'm <span className="gradient-text">building.</span></h2><span className="section-note">IDEAS IN PROGRESS</span></div>
        <div className="projects-grid">
          <article className="project-card project-featured"><div className="project-visual visual-campus"><div className="visual-grid"/><div className="campus-ui"><div className="campus-top"><span>campus<span className="brand-dot">.</span></span><span className="campus-avatar">DG</span></div><div className="campus-welcome">Your campus, connected.</div><div className="campus-tiles"><span>Timetable</span><span>Attendance</span><span>Study hub</span><span>Notices</span></div></div><span className="visual-label">CONCEPT PREVIEW</span></div><div className="project-info"><div className="project-type">PERSONAL PROJECT · IN PROGRESS</div><h3>Smart College App</h3><p>A concept for a unified college companion with timetable, attendance tracking, notices, study resources, and an AI college assistant.</p><div className="tag-row"><span>React (planned)</span><span>Web App</span><span>UI/UX</span></div><span className="project-status"><span className="status-dot"/> Planning & development</span></div></article>
          <article className="project-card project-placeholder"><div className="placeholder-art"><div className="placeholder-icon"><Terminal size={31}/></div><span className="placeholder-orbit"/></div><div className="project-info"><div className="project-type">NEXT UP</div><h3>More projects coming soon</h3><p>I'm continuously practicing and working on new ideas. This space will grow as I complete and publish more projects.</p><div className="tag-row"><span>Learning</span><span>Experimenting</span></div></div></article>
        </div>
      </section>

      <section className="section-wrap content-section" id="education">
        <div className="section-kicker">04 / EDUCATION</div><div className="section-heading-row"><h2>My learning <span className="gradient-text">journey.</span></h2><span className="section-note">FOUNDATIONS FOR WHAT'S NEXT</span></div>
        <div className="education-card"><div className="education-icon"><GraduationCap size={25}/></div><div className="education-details"><span className="project-type">UNDERGRADUATE · IN PROGRESS</span><h3>Bachelor's degree in Computer Engineering</h3><p>SKN Sinhgad Institute of Technology, Lonavala</p><span className="education-sub">Lonavala, Pune, Maharashtra</span></div><div className="education-date">Currently pursuing</div></div>
      </section>

      <section className="section-wrap contact-section" id="contact"><div className="contact-glow"/><div className="section-kicker">05 / GET IN TOUCH</div><h2>Have an idea?<br/><span className="gradient-text">Let's connect.</span></h2><p>I'm open to learning opportunities, meaningful collaborations, and conversations about technology. Feel free to reach out.</p><a className="button button-primary contact-button" href="mailto:your.email@example.com">Say hello <ArrowUpRight size={17}/></a><div className="social-links"><a href="https://github.com/enggadekardnyaneshwar-ship-it" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/dnyaneshwar-gadekar-319260386" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">DG</span><span>Dnyaneshwar<span className="brand-dot">.</span></span></a><span>Designed & built with curiosity.</span><a href="#home" className="back-top">BACK TO TOP ↑</a><span className="copyright">© {new Date().getFullYear()} Dnyaneshwar Gadekar</span></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
