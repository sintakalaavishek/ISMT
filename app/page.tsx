'use client'

import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'

const programs = [
  { no: '01', title: 'Computing & IT', text: 'Build the systems and software shaping tomorrow.', tag: 'BSc (Hons)', color: 'peach' },
  { no: '02', title: 'Business & Management', text: 'Lead with confidence in a world that never stands still.', tag: 'BBA', color: 'sage' },
  { no: '03', title: 'Hospitality & Tourism', text: 'Create exceptional experiences, everywhere.', tag: 'BHM', color: 'blue' },
  { no: '04', title: 'Cyber Security', text: 'Protect what matters in an always-connected world.', tag: 'BSc (Hons)', color: 'yellow' },
]

const stories = [
  { category: 'STUDENT LIFE', title: 'A campus built for curious minds.', image: 'photo-1523050854058-8df90110c9f1', className: 'story-large' },
  { category: 'OUR COMMUNITY', title: 'Your people. Your place.', image: 'photo-1523240795612-9a054b0db644', className: '' },
  { category: 'CAREER READY', title: 'From classroom to the world.', image: 'photo-1516321318423-f06f85e504b3', className: '' },
]

function ArrowLink({ children, href = '#admissions' }: { children: React.ReactNode; href?: string }) {
  return <a className="arrow-link" href={href}>{children}<ArrowUpRight size={16} strokeWidth={1.7} /></a>
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <main>
      <div className="announcement"><span>YOUR FUTURE, IN FOCUS.</span><a href="#programs">Explore our 2026 programs <ArrowRight size={13} /></a></div>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="ISMT College home"><span className="brand-mark">i</span><span className="brand-type">ISMT<span>COLLEGE</span></span></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          <a onClick={() => setMenuOpen(false)} href="#programs">Study with us</a><a onClick={() => setMenuOpen(false)} href="#about">About ISMT</a><a onClick={() => setMenuOpen(false)} href="#life">Campus life</a><a onClick={() => setMenuOpen(false)} href="#stories">Student stories</a>
        </nav>
        <a href="#admissions" className="header-cta">Apply now <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light"><span className="eyebrow-dot" /> A DIFFERENT KIND OF COLLEGE</div>
          <h1>Make your<br />next move <em>matter.</em></h1>
          <p>Big ideas. Real-world skills. A future you can shape. Find your place at ISMT College.</p>
          <a href="#programs" className="hero-cta">Find your program <ArrowRight size={17} /></a>
        </div>
        <div className="hero-index"><span>01</span><i />03</div>
        <a className="hero-scroll" href="#intro"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
        <div className="hero-note">KATHMANDU, NEPAL</div>
      </section>

      <section className="intro section-pad" id="intro">
        <div className="eyebrow"><span className="eyebrow-dot" /> A PLACE TO BECOME</div>
        <div className="intro-copy"><h2>Education should open doors.<br /><em>We help you build them.</em></h2><div className="intro-aside"><p>At ISMT, learning goes beyond the lecture hall. It’s hands-on, forward-thinking, and connected to the opportunities waiting outside our doors.</p><ArrowLink href="#about">Get to know us</ArrowLink></div></div>
        <div className="stats"><div><strong>Learn</strong><small>BY DOING, EVERY DAY</small></div><div><strong>Build</strong><small>SKILLS THAT TRAVEL</small></div><div><strong>Become</strong><small>READY FOR WHAT’S NEXT</small></div><div className="stats-note">A focused education.<br />A wider horizon.</div></div>
      </section>

      <section className="programs section-pad" id="programs">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> FIND YOUR DIRECTION</div><h2>Learn what <em>moves you.</em></h2></div><p>Practical degrees for people who want to make a real difference.</p></div>
        <div className="program-grid">{programs.map((program) => <a className={`program-card ${program.color}`} href="#admissions" key={program.no}><div className="program-top"><span>{program.no} / 04</span><span className="program-tag">{program.tag}</span></div><div><h3>{program.title}</h3><p>{program.text}</p><span className="program-arrow"><ArrowUpRight size={19} /></span></div></a>)}</div>
        <div className="programs-foot"><span>NOT SURE WHERE TO START?</span><ArrowLink href="#admissions">Talk to our admissions team</ArrowLink></div>
      </section>

      <section className="feature" id="about">
        <div className="feature-image" role="img" aria-label="Students working together in a bright campus space" />
        <div className="feature-copy"><div className="eyebrow light"><span className="eyebrow-dot" /> LEARNING THAT GOES FURTHER</div><h2>Less textbook.<br /><em>More real world.</em></h2><p>Work on real briefs. Learn from people who’ve been there. Graduate with the skills and confidence to take on what comes next.</p><ArrowLink href="#life">The ISMT difference</ArrowLink><span className="feature-number">01 — 03</span></div>
      </section>

      <section className="stories section-pad" id="stories">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> LIFE AT ISMT</div><h2>Find your <em>people.</em></h2></div><ArrowLink href="#life">More stories</ArrowLink></div>
        <div className="story-grid">{stories.map((story) => <a href="#life" className={`story-card ${story.className}`} key={story.title}><div className="story-image" style={{ backgroundImage: `url(https://images.unsplash.com/${story.image}?auto=format&fit=crop&w=1200&q=85)` }} /><div className="story-meta"><span>{story.category}</span><ArrowUpRight size={17} /></div><h3>{story.title}</h3></a>)}</div>
      </section>

      <section className="admissions" id="admissions"><div className="eyebrow light"><span className="eyebrow-dot" /> YOUR STORY STARTS HERE</div><div className="admissions-row"><h2>Ready when<br /><em>you are.</em></h2><div><p>There’s a place for you at ISMT. Take the first step and let’s figure out the rest together.</p><a href="mailto:admissions@ismt.edu.np" className="admissions-cta">Start your application <ArrowUpRight size={17} /></a></div></div><div className="admissions-bottom"><span>EXPLORE YOUR STUDY OPTIONS</span><span>HAVE A QUESTION? <a href="mailto:admissions@ismt.edu.np">WE’RE HERE TO HELP ↗</a></span></div></section>

      <footer className="footer"><a className="brand footer-brand" href="#top"><span className="brand-mark">i</span><span className="brand-type">ISMT<span>COLLEGE</span></span></a><span className="footer-motto">Think bigger. Go further.</span><span className="footer-copy">© 2026 ISMT COLLEGE · KATHMANDU, NEPAL</span><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
    </main>
  )
}
