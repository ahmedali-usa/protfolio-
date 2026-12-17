import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, Workflow, Megaphone,
  ShoppingBag, MessageCircle, AudioLines, BarChart3, Sparkles,
  Menu, X, Mail, Linkedin, Github, Zap, Target, Layers3,
  Check, MoveUpRight
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Ahmed Ali",
  location: "Karachi, Pakistan",
  email: "YOUR_EMAIL_HERE",
  linkedin: "YOUR_LINKEDIN_URL",
  github: "https://github.com/ahmedali-usa",
};

const services = [
  { icon: <Megaphone />, no: "01", title: "Performance marketing", text: "Meta Ads campaign setup, audience research and marketing systems built around clear goals." },
  { icon: <Workflow />, no: "02", title: "AI workflow automation", text: "Connecting tools and automating repetitive tasks with n8n, APIs and Google Sheets." },
  { icon: <Bot />, no: "03", title: "AI agents & chatbots", text: "Practical assistants for customer questions, lead qualification and support workflows." },
  { icon: <MessageCircle />, no: "04", title: "WhatsApp automation", text: "Organized lead capture, customer conversations and follow-up workflows." },
  { icon: <AudioLines />, no: "05", title: "Voice AI", text: "Voice-agent concepts and call workflows using tools such as VAPI." },
  { icon: <ShoppingBag />, no: "06", title: "Shopify & e-commerce", text: "Clean storefront design and customer journeys for online stores." },
];

const projects = [
  {
    no: "01", type: "AUTOMATION / DEMO",
    title: "Lead capture system",
    desc: "A practical workflow concept that collects lead details, organizes them in Google Sheets and prepares the next follow-up step.",
    tools: ["n8n", "Google Sheets", "API"],
    result: "LEAD FLOW",
  },
  {
    no: "02", type: "VOICE AI / DEMO",
    title: "AI voice assistant",
    desc: "A voice-agent concept designed to answer common questions and capture useful details from incoming inquiries.",
    tools: ["VAPI", "Voice AI", "Workflows"],
    result: "VOICE AGENT",
  },
  {
    no: "03", type: "E-COMMERCE / DESIGN",
    title: "Shopify store experience",
    desc: "A storefront design concept focused on clear product presentation, simple navigation and a smoother shopping journey.",
    tools: ["Shopify", "UX", "E-commerce"],
    result: "STORE DESIGN",
  },
];

const skillGroups = [
  { title: "Marketing", icon: <Target />, items: ["Meta Ads", "Campaign setup", "Audience targeting", "Social media marketing", "Ad metrics"] },
  { title: "Automation", icon: <Workflow />, items: ["n8n", "AI agents", "WhatsApp API", "Google Sheets API", "API integrations"] },
  { title: "Platforms", icon: <Layers3 />, items: ["Shopify", "VAPI", "Canva", "CapCut", "Google Ads basics"] },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  const emailReady = profile.email !== "YOUR_EMAIL_HERE";
  const linkedinReady = profile.linkedin !== "YOUR_LINKEDIN_URL";

  return (
    <div className="app">
      <div className="grain" />
      <header className="header wrap">
        <a className="logo" href="#top" onClick={close}><span className="logo-mark">A<span>.</span></span><span>AHMED ALI</span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {[["About", "#about"], ["Services", "#services"], ["Work", "#work"], ["Skills", "#skills"]].map(([label, href]) =>
            <a key={label} href={href} onClick={close}>{label}</a>
          )}
          <a className="nav-contact" href="#contact" onClick={close}>Let's talk <MoveUpRight size={15} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> BUILDING AT THE INTERSECTION OF AI & GROWTH</div>
            <h1>Making business<br />work <em>smarter.</em></h1>
            <p className="hero-description">I'm Ahmed — an aspiring <strong>AI Automation Specialist</strong> and <strong>Performance Marketer</strong>. I build practical workflows, explore AI-powered customer experiences and help brands think smarter about growth.</p>
            <div className="hero-buttons">
              <a className="btn btn-light" href="#work">Explore my work <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#contact">Let's connect <ArrowRight size={16} /></a>
            </div>
            <div className="hero-foot"><span><span className="tiny-dot" /> {profile.location}</span><span>Curious by nature. Practical by design.</span></div>
          </div>

          <div className="hero-art">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <div className="portrait-card">
              <div className="portrait-head"><span>PERSONAL PROFILE / 001</span><span className="portrait-live">● OPEN TO OPPORTUNITIES</span></div>
              <div className="portrait-image">
                <img src="/ahmed.jpg" alt="Ahmed Ali" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                <div className="portrait-initials">A<span>.</span></div>
                <div className="portrait-overlay"><span>AHMED ALI</span><small>AI AUTOMATION · DIGITAL MARKETING</small></div>
              </div>
              <div className="portrait-bottom"><span>LEARN / BUILD / IMPROVE</span><Sparkles size={16} /></div>
            </div>
            <div className="floating-note note-top"><span className="note-icon"><Workflow size={17} /></span><span><b>Automate the repeatable.</b><small>Build systems that scale.</small></span></div>
            <div className="floating-note note-bottom"><span className="note-icon note-icon-blue"><BarChart3 size={17} /></span><span><b>Focus on what matters.</b><small>Marketing with purpose.</small></span></div>
            <div className="art-coordinate">24°51' N &nbsp; 67°00' E</div>
          </div>
          <a className="scroll-hint" href="#about"><ArrowDown size={14} /> SCROLL TO DISCOVER</a>
        </section>

        <section className="ticker"><div className="wrap ticker-inner"><span>WHAT I WORK ON</span><div>AI AUTOMATION <i /> PERFORMANCE MARKETING <i /> E-COMMERCE <i /> SMARTER WORKFLOWS</div></div></section>

        <section className="section wrap" id="about">
          <div className="section-kicker">01 <span /> A LITTLE ABOUT ME</div>
          <div className="about-layout">
            <h2>Curiosity is the<br />starting point<span className="accent">.</span></h2>
            <div className="about-text">
              <p className="large-copy">I’m building my career where <strong>artificial intelligence, automation and digital marketing</strong> meet.</p>
              <p>I enjoy understanding how businesses work and finding ways technology can make everyday processes simpler — from organizing incoming leads to improving customer communication.</p>
              <p>My focus is on learning by building: testing ideas, creating useful demos and improving through real-world practice.</p>
              <div className="principle"><Zap size={17} /><span>Less repetitive work. More room for meaningful work.</span></div>
            </div>
          </div>
        </section>

        <section className="section wrap" id="services">
          <div className="section-topline"><div><div className="section-kicker">02 <span /> WHAT I DO</div><h2>Where ideas meet<br /><span className="muted-heading">execution.</span></h2></div><p className="section-intro">A growing toolkit across marketing, automation and digital commerce — applied to practical business problems.</p></div>
          <div className="service-grid">{services.map((s) =>
            <article className="service-card" key={s.no}>
              <div className="service-meta"><span className="service-icon">{s.icon}</span><span>{s.no}</span></div>
              <h3>{s.title}</h3><p>{s.text}</p><div className="service-rule" />
            </article>
          )}</div>
        </section>

        <section className="section wrap" id="work">
          <div className="section-topline"><div><div className="section-kicker">03 <span /> SELECTED PROJECTS</div><h2>Built to learn.<br /><span className="muted-heading">Made to be useful.</span></h2></div><p className="section-intro">A few practical concepts and demos. Each item is labelled honestly — these are not presented as paid client results.</p></div>
          <div className="work-list">{projects.map((p) =>
            <article className="work-item" key={p.no}>
              <div className="work-no">{p.no}</div>
              <div className="work-main"><div className="work-type">{p.type}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="work-tags">{p.tools.map(t => <span key={t}>{t}</span>)}</div></div>
              <div className="work-visual"><div className="visual-orbit" /><div className="visual-core"><Sparkles size={23} /></div><span>{p.result}</span></div>
              <ArrowUpRight className="work-arrow" size={20} />
            </article>
          )}</div>
        </section>

        <section className="section wrap" id="skills">
          <div className="section-kicker">04 <span /> TOOLS & SKILLS</div>
          <div className="skills-heading"><h2>My current<br /><span className="muted-heading">toolkit.</span></h2><p>Skills I’m developing through structured learning and hands-on practice. Always learning, always improving.</p></div>
          <div className="skills-grid">{skillGroups.map(g =>
            <div className="skill-box" key={g.title}><div className="skill-title">{g.icon}<span>{g.title}</span></div><div className="skill-list">{g.items.map(item => <span key={item}><Check size={13} />{item}</span>)}</div></div>
          )}</div>
        </section>

        <section className="contact" id="contact"><div className="wrap contact-inner">
          <div className="section-kicker">05 <span /> START A CONVERSATION</div>
          <h2>Have something<br />in mind<span className="accent">?</span></h2>
          <p>Have an idea, a project or an opportunity to discuss? I'd be glad to hear from you.</p>
          <div className="contact-actions">
            {emailReady ? <a className="btn btn-light" href={"mailto:" + profile.email}><Mail size={16} /> Email me <ArrowUpRight size={16} /></a> : <span className="contact-note">Add your email address in src/main.jsx to activate this button.</span>}
            <a className="contact-social" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={14} /></a>
            {linkedinReady && <a className="contact-social" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} /></a>}
          </div>
        </div></section>
      </main>

      <footer className="footer wrap"><a className="logo" href="#top"><span className="logo-mark">A<span>.</span></span><span>AHMED ALI</span></a><span>Independent mind. Continuous growth.</span><span>© {new Date().getFullYear()} Ahmed Ali</span></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
