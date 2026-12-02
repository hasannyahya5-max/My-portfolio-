'use client';

import { useEffect, useState } from 'react';

const interests = [
  ['01', 'Software engineering', 'Understanding how software is designed, built, and improved.'],
  ['02', 'Web development', 'Exploring the ideas and tools behind useful websites.'],
  ['03', 'Programming', 'Practising the fundamentals and learning new ways to solve problems.'],
  ['04', 'Technology & innovation', 'Following how technology changes the way people work and connect.'],
  ['05', 'Problem-solving', 'Taking time to understand a problem before working toward a solution.'],
  ['06', 'Practical projects', 'Applying what I learn through assignments and independent practice.'],
];

const skills = ['HTML', 'CSS', 'Git', 'GitHub', 'Visual Studio Code'];
const traits = ['Disciplined', 'Thoughtful', 'Observant', 'Analytical', 'Friendly', 'Goal-focused'];

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M4 10h11M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function StudentPortfolio({ initialSection = '' }: { initialSection?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('js-ready');
    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
    if (initialSection) {
      window.requestAnimationFrame(() => document.getElementById(initialSection)?.scrollIntoView({ behavior: 'auto', block: 'start' }));
    }

    return () => {
      revealObserver.disconnect();
      document.documentElement.classList.remove('js-ready');
    };
  }, [initialSection]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="top" className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Yehya Hasan, back to top">
          <span className="wordmark-mark">Y</span><span>yehya<span className="wordmark-dot">.</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span>{menuOpen ? 'Close' : 'Menu'}</span><span className="menu-toggle-icon" aria-hidden="true">{menuOpen ? '−' : '+'}</span>
        </button>
        <nav id="main-navigation" className={`main-navigation${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#interests" onClick={closeMenu}>Interests</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#goals" onClick={closeMenu}>Goals</a>
          <a className="nav-contact" href="https://github.com/hasannyahya5-max" target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub <ArrowIcon /></a>
        </nav>
      </header>

      <section className="hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Software Engineering student <span className="eyebrow-separator">·</span> Ethiopia</p>
          <h1 id="hero-title">Yehya<br />Hasan<span className="hero-period">.</span></h1>
          <p className="hero-subtitle">Third-year student, learning how thoughtful software gets made.</p>
          <p className="hero-intro">I’m developing my knowledge through university studies, practical assignments, and independent learning. I’m interested in how digital systems work—and how to build useful things with them.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#interests">Explore my interests <ArrowIcon /></a>
            <a className="text-link" href="https://github.com/hasannyahya5-max" target="_blank" rel="noreferrer">GitHub profile <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <aside className="focus-card" aria-label="Student profile">
          <div className="focus-card-top"><span>ABOUT ME</span><span>ETHIOPIA</span></div>
          <div className="profile-photo-stage">
            <div className="profile-photo-frame" role="img" aria-label="Profile photo placeholder for Yehya Hasan">
              <span className="photo-frame-label">PROFILE PHOTO</span>
              <svg className="photo-silhouette" aria-hidden="true" viewBox="0 0 180 200" fill="none">
                <circle cx="90" cy="62" r="34" />
                <path d="M28 184c4-42 27-64 62-64s58 22 62 64" />
                <path d="M48 184v-12m84 12v-12" />
              </svg>
              <span className="photo-frame-caption">Your portrait can go here</span>
            </div>
            <span className="photo-stage-spark" aria-hidden="true">✳</span>
          </div>
          <div className="focus-card-bottom"><span className="focus-label">CURRENTLY</span><p>Year 03 <span>→</span> Software Engineering</p></div>
        </aside>
        <a className="scroll-cue" href="#about"><span className="scroll-cue-line" /> Scroll to explore</a>
      </section>

      <section id="about" className="about-section section-wrap section-anchor" aria-labelledby="about-title">
        <div className="section-heading reveal">
          <p className="eyebrow">A little about me</p>
          <h2 id="about-title">Learning with<br /><em>intention.</em></h2>
        </div>
        <div className="about-copy reveal">
          <p>I’m a third-year Software Engineering student from Ethiopia with a strong interest in programming, technology, and software development.</p>
          <p>I like to observe, understand a situation, and think it through before deciding what to do. I value respect, honesty, trust, and meaningful communication.</p>
          <a className="text-link" href="#interests">Things I’m interested in <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section id="interests" className="interests-section section-wrap section-anchor" aria-labelledby="interests-title">
        <div className="section-title-row reveal">
          <div><p className="eyebrow">Areas I’m drawn to</p><h2 id="interests-title">Curiosity, in <em>practice.</em></h2></div>
          <span className="section-index">01 — 06</span>
        </div>
        <div className="interest-grid">
          {interests.map(([number, title, description]) => (
            <article className="interest-card reveal" key={title}>
              <div className="interest-meta"><span>{number}</span><span className="interest-spark" aria-hidden="true">✳</span></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="skills-section section-wrap section-anchor" aria-labelledby="skills-title">
        <div className="learning-intro reveal"><p className="eyebrow">My technical foundation</p><h2 id="skills-title">Learning,<br /><em>one step at a time.</em></h2><p>I’m building my technical abilities through coursework and practice. These are tools I’ve worked with so far, and I’m continuing to improve.</p></div>
        <div className="toolkit-card reveal">
          <div className="toolkit-header"><span>EXPERIENCE WITH</span><span className="toolkit-spark" aria-hidden="true">✳</span></div>
          <ul className="tool-list">{skills.map((skill, index) => <li key={skill}><span className="tool-number">0{index + 1}</span><span>{skill}</span><span className="tool-check" aria-hidden="true">↗</span></li>)}</ul>
          <p className="toolkit-footnote">Still learning. Still building.</p>
        </div>
      </section>

      <section className="personality-section section-wrap" aria-labelledby="personality-title">
        <div className="personality-copy reveal"><p className="eyebrow">Beyond the code</p><h2 id="personality-title">Thoughtful in how<br /><em>I move forward.</em></h2><p>I’m disciplined about my goals, calm when I’m thinking things through, and friendly in the way I work with others. I believe in keeping good boundaries and letting consistent effort speak for itself.</p></div>
        <div className="personality-card reveal"><p className="quote-mark" aria-hidden="true">“</p><blockquote>I can be friendly with everyone, but not everyone gets to know me deeply.</blockquote><span>— A personal philosophy</span><ul className="trait-list" aria-label="Personal qualities">{traits.map((trait) => <li key={trait}>{trait}</li>)}</ul></div>
      </section>

      <section id="goals" className="goals-section section-wrap section-anchor" aria-labelledby="goals-title">
        <div className="section-title-row reveal"><div><p className="eyebrow">Looking ahead</p><h2 id="goals-title">A direction, not a <em>finish line.</em></h2></div></div>
        <div className="goals-content reveal"><p>I want to become a capable Software Engineer by building strong knowledge, gaining practical experience, developing meaningful projects, and improving how I solve problems.</p><div className="goal-tags"><span>Continuous learning</span><span>Discipline</span><span>Independence</span><span>Personal growth</span></div></div>
      </section>

      <section id="contact" className="contact-section section-wrap section-anchor" aria-labelledby="contact-title">
        <div className="contact-card reveal">
          <div><p className="eyebrow">Connect with me</p><h2 id="contact-title">Let’s keep<br /><em>learning.</em></h2><p className="contact-copy">For now, the best place to find what I’m learning and working on is GitHub.</p></div>
          <div className="contact-links"><a href="https://github.com/hasannyahya5-max" target="_blank" rel="noreferrer"><span>Visit my GitHub</span><span className="contact-link-icon">↗</span></a></div>
        </div>
      </section>

      <footer className="site-footer section-wrap"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">Y</span><span>yehya<span className="wordmark-dot">.</span></span></a><span>Learning, building, and moving forward.</span><a href="#top" className="back-to-top">Back to top ↑</a></footer>
    </main>
  );
}
