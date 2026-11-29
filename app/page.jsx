 "use client";

import { useEffect, useRef, useState } from "react";

const experience = [
  {
    company: "Pried.in",
    role: "Software Development Intern",
    period: "May 2024 — August 2024",
    year: "2024",
    location: "Remote",
    points: [
      <>Revamped website architecture using <strong>React.js</strong>, improving component reusability and state management. Achieved a <strong>33% increase in user engagement</strong> through optimized interactivity and reduced load times.</>,
      <>Optimized performance using <strong>lazy loading, memoization and code-splitting</strong>, improving FCP and LCP scores.</>,
      <>Engineered a fully responsive, <strong>mobile-first design</strong>, ensuring seamless performance across all screen sizes. Enhanced user engagement by 40% and reduced bounce rates by 25% with intuitive UI/UX improvements.</>,
      <>Implemented advanced React features, including Hooks, React Router and Redux for complex state management. Ensured efficient client-server communication via <strong>REST API integration</strong>.</>,
    ],
  },
  {
    company: "R3S Technology",
    year: "2025",
    role: "Software Developer Intern",
    period: "August 2025 — April 2026",
    location: "Pune, India",
    points: [
      <>Revamped website architecture using <strong>React.js</strong>, improving component reusability and state management, contributing to a 33% increase in user engagement.</>,
      <>Engineered a responsive, mobile-first design and improved user engagement by 25% while reducing bounce rates by 25% through UI/UX improvements.</>,
      <>Implemented React Hooks, React Router and Redux for complex state management; integrated REST APIs for client-server communication.</>,
      <>Optimized performance using lazy loading, memoization and code-splitting to improve FCP and LCP scores.</>,
    ],
  },
  {
    company: "HawkVision AI Pvt. Ltd.",
    role: "Software Engineer",
    period: "June 2026 — Present",
    year: "2026",
    location: "Jaipur, India",
    current: true,
    points: [
      <>Resolved <strong>78 application bugs</strong> with a 7-day median resolution time, closing 75% within 10 days; implemented user-activity monitoring across customer and admin applications and enhanced compatibility across Safari, Firefox and Chrome.</>,
      <>Streamlined release workflows through <strong>Azure CI/CD</strong> pipeline updates, independently merged 47 pull requests and created 67 QA and release handover documents.</>,
      <>Built <strong>Python REST APIs</strong> for the Label Registry, implementing CRUD operations and business validations, with 25 Pytest cases covering API routes and service-layer logic.</>,
    ],
  },
];

const projects = [
  {
    number: "01",
    name: "DermaScanAI",
    type: "AI · Computer Vision",
    description: "An AI-powered skin analysis experience that detects multiple facial skin concerns from a single photograph and turns predictions into a unified visual report.",
    stack: ["React.js", "Python", "Flask", "YOLOv8", "Computer Vision"],
    detail: "Fine-tuned YOLOv8 on a custom annotated dataset to identify acne, dark circles, under-eye bags and other skin abnormalities. Connected the model to a React frontend through Flask APIs.",
    visual: "derma",
    mark: "DS",
  },
  {
    number: "02",
    name: "Glide",
    type: "Full-stack · Real-time",
    description: "A ride-booking platform focused on responsive matching, real-time ride tracking and a scalable experience under high concurrency.",
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Socket.io"],
    detail: "Improved ride matching and reduced wait times by 27% through load balancing. Reduced query latency by 20% using Redis caching and database indexing, with WebSockets for real-time updates.",
    visual: "glide",
    mark: "G",
  },
];

const skillGroups = [
  { label: "Frontend", items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML & CSS", "Driver.js"] },
  { label: "Backend & Data", items: ["Node.js", "Express.js", "Python", "MongoDB", "PostgreSQL", "Firebase"] },
  { label: "Tools & Workflow", items: ["Git", "GitHub", "Azure CI/CD", "Postman", "Jupyter Notebook"] },
  { label: "Foundations", items: ["Data Structures", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];

const skillNotes = {
  "React.js": "Pried.in · R3S Technology · DermaScanAI · Glide",
  "Next.js": "This portfolio — you're looking at it",
  "JavaScript": "Pried.in · R3S Technology · Glide",
  "HTML & CSS": "Responsive, mobile-first UIs at Pried.in and R3S · this site",
  "Node.js": "Glide — real-time ride booking backend",
  "Express.js": "Glide — REST APIs and WebSockets",
  "Python": "HawkVision Label Registry APIs · DermaScanAI (Flask + YOLOv8)",
  "MongoDB": "Glide — indexed queries for lower latency",
  "Git": "47 pull requests merged independently at HawkVision",
  "GitHub": "Hacktoberfest 2024 — 5+ open-source PRs merged",
  "Azure CI/CD": "HawkVision — streamlined release pipelines",
  "Data Structures": "LeetCode Biweekly 150 — rank 972 of 30,000+",
};
const foundationNote = "Core of my B.Tech in Computer Science at Jabalpur Engineering College";

const achievements = [
  ["972", "LeetCode Biweekly Contest 150", "Ranked among 30,000+ participants"],
  ["05+", "Hacktoberfest 2024", "Open-source pull requests merged"],
  ["01", "Research publication", "Co-authored research on Artificial Insurance"],
];

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function SectionHeading({ index, eyebrow, title, note }) {
  return (
    <div className="section-heading reveal">
      <div>
        <div className="eyebrow"><span>{index}</span>{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

export default function Home() {
  const [theme, setTheme] = useState("light");
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [clock, setClock] = useState("");
  const [activeSkill, setActiveSkill] = useState(null);
  const rootRef = useRef(null);
  const lightRef = useRef(null);
  const journeyRef = useRef(null);
  const vehicleTagRef = useRef(null);

  useEffect(() => {
    const light = lightRef.current;
    if (!light || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      raf = 0;
      light.style.setProperty("--mx", `${x}px`);
      light.style.setProperty("--my", `${y}px`);
    };
    const onMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      light.classList.add("on");
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const onLeave = () => light.classList.remove("on");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;
    const stops = [...journey.querySelectorAll(".journey-stop")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = journey.getBoundingClientRect();
      const travelled = Math.min(Math.max(window.innerHeight * 0.55 - rect.top, 0), rect.height);
      journey.style.setProperty("--travel", `${travelled}px`);
      let docked = null;
      stops.forEach((stop) => {
        const station = stop.offsetTop + 46;
        stop.classList.toggle("arrived", travelled >= station - 4);
        if (Math.abs(travelled - station) < 36) docked = stop;
      });
      journey.classList.toggle("docked", Boolean(docked));
      if (docked && vehicleTagRef.current) vehicleTagRef.current.textContent = `STOP · ${docked.dataset.year}`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const saved = window.localStorage.getItem("naina-theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
    const updateClock = () => setClock(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date()));
    updateClock();
    const timer = window.setInterval(updateClock, 30000);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.id) setActive(entry.target.dataset.nav || entry.target.id);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

    const nodes = document.querySelectorAll(".reveal, .section-watch");
    nodes.forEach((node) => observer.observe(node));

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("naina-theme", theme);
  }, [theme]);

  const goTo = (id, label) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(label);
    setMenuOpen(false);
  };

  const handleTilt = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
    card.style.setProperty("--ry", `${(x - 0.5) * 11}deg`);
  };

  const resetTilt = (event) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  const handleGlow = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--gx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--gy", `${event.clientY - rect.top}px`);
  };

  const navItems = [["Home", "home"], ["About", "about"], ["Experience", "experience"], ["Projects", "projects"], ["Skills", "skills"], ["Contact", "contact"]];

  return (
    <main ref={rootRef} className="site-shell">
      <div className="grain" aria-hidden="true" />
      <div ref={lightRef} className="cursor-light" aria-hidden="true" />
      <header className="topbar">
        <button className="wordmark" onClick={() => goTo("home", "Home")} aria-label="Go to home">
          NB<span className="wordmark-dot">.</span>
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {navItems.map(([label, id]) => (
            <button key={id} className={active === label ? "nav-link active" : "nav-link"} onClick={() => goTo(id, label)}>{label}</button>
          ))}
        </nav>
        <div className="top-actions">
          <span className="local-time">{clock || "IST"}</span>
          <button className="theme-toggle" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            <span className="toggle-icon">{theme === "light" ? "☾" : "☼"}</span>
            <span className="toggle-label">{theme === "light" ? "Dark" : "Light"}</span>
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
        </div>
      </header>

      <section id="home" data-nav="Home" className="hero section-watch">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="availability reveal"><span className="availability-dot" /> SOFTWARE ENGINEER <span className="availability-line" /> JAIPUR, IN</div>
            <p className="hero-kicker reveal">Thoughtful interfaces. Practical engineering.</p>
            <h1 className="hero-title reveal">Naina<br /><em>Bandil</em><span className="hero-period">.</span></h1>
            <div className="hero-bottom reveal">
              <p>I build digital experiences at the intersection of <strong>frontend engineering</strong>, product thinking and AI-powered ideas.</p>
              <button className="text-link" onClick={() => goTo("projects", "Projects")}>Explore my work <Arrow /></button>
            </div>
          </div>
          <div className="hero-art reveal" onMouseMove={handleTilt} onMouseLeave={resetTilt}>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-monogram">
              <span className="monogram-small">PORTFOLIO / 2026</span>
              <span className="monogram-main">N<span>.</span>B</span>
              <span className="monogram-bottom">DESIGNING WITH<br />INTENTION</span>
            </div>
            <div className="floating-note note-top">CREATIVE<br />DEVELOPER</div>
            <div className="floating-note note-bottom">BUILD · LEARN · REPEAT</div>
            <div className="art-index">01 — 06</div>
          </div>
        </div>
        <div className="hero-footer reveal">
          <span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>BASED IN INDIA · {clock || "IST"}</span>
        </div>
      </section>

      <section id="about" data-nav="About" className="section about-section section-watch">
        <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><em>Engineer by choice.</em></>} note="A quick introduction to the person behind the pixels." />
        <div className="about-grid">
          <div className="about-stamp reveal"><span>JEC</span><small>COMPUTER SCIENCE<br />2026</small><i>✳</i></div>
          <div className="about-copy reveal">
            <p className="lead">I’m a software engineer who enjoys turning complex problems into clear, useful and intuitive experiences.</p>
            <p>My work spans frontend development, backend integrations and AI-powered applications. I care about the details users notice — performance, accessibility, responsiveness and the small interactions that make a product feel considered.</p>
            <p>Currently, I’m working at <strong>HawkVision AI</strong>, contributing to customer and admin applications, release workflows and Python-based APIs.</p>
            <div className="about-meta"><span>BASED IN <strong>JAIPUR, INDIA</strong></span><span>EDUCATION <strong>B.TECH · CSE</strong></span></div>
          </div>
        </div>
      </section>

      <section id="experience" data-nav="Experience" className="section experience-section section-watch">
        <SectionHeading index="02" eyebrow="WHERE I'VE WORKED" title={<>Experience that<br /><em>moves things forward.</em></>} note="Every stop, a lesson. Scroll down and ride along." />
        <div className="journey" ref={journeyRef}>
          <div className="journey-track" aria-hidden="true"><span className="journey-track-fill" /></div>
          <div className="journey-vehicle" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 10h14M9 3V2h6v1" /><circle cx="9" cy="13.5" r=".8" fill="currentColor" /><circle cx="15" cy="13.5" r=".8" fill="currentColor" /><path d="M8 21l2-4M16 21l-2-4" />
            </svg>
            <span className="vehicle-tag" ref={vehicleTagRef}>STOP</span>
          </div>
          <div className="journey-terminus"><span className="terminus-dot" /><small>DEPARTURE · {experience[0].year}</small></div>
          {experience.map((job, index) => (
            <article className="journey-stop" data-year={job.year} key={job.company}>
              <div className="stop-dot" aria-hidden="true" />
              <div className="stop-card job-content">
                <div className="stop-label">STOP {String(index + 1).padStart(2, "0")} <span>·</span> {job.year}</div>
                <div className="job-topline"><div><h3>{job.company}</h3><p className="job-role">{job.role}{job.current && <span className="current-pill">YOU ARE HERE</span>}</p></div><div className="job-date">{job.period}<small>{job.location}</small></div></div>
                <ul>{job.points.map((point, i) => <li key={i} style={{ "--i": i }}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
          <div className="journey-terminus end"><span className="terminus-dot" /><small>NEXT STOP · TO BE ANNOUNCED</small></div>
        </div>
      </section>

      <section id="projects" data-nav="Projects" className="section projects-section section-watch">
        <SectionHeading index="03" eyebrow="SELECTED WORK" title={<>A few things I've<br /><em>put into the world.</em></>} note="A selection of projects exploring product thinking, systems and technology." />
        <div className="project-list">
          {projects.map((project, index) => (
            <article className={`project-card ${project.visual} reveal`} key={project.name} onMouseMove={handleTilt} onMouseLeave={resetTilt}>
              <div className="project-visual">
                <div className="visual-orbit v-orbit-a" /><div className="visual-orbit v-orbit-b" />
                <div className="visual-window">
                  <div className="window-bar"><i /><i /><i /><span>{project.visual === "derma" ? "DERMASCAN / ANALYSIS" : "GLIDE / LIVE"}</span></div>
                  <div className="window-content">
                    {project.visual === "derma" ? <><div className="scan-face"><span /><i /><b /></div><div className="scan-data"><small>ANALYSIS COMPLETE</small><strong>04 <em>conditions</em></strong><div className="scan-line" /><div className="scan-line short" /><div className="scan-tags">AI VISION · YOLOv8</div></div></> : <><div className="map-grid"><span className="map-route" /><i className="map-pin pin-a">●</i><i className="map-pin pin-b">●</i><i className="map-pin pin-c">●</i></div><div className="ride-card"><small>YOUR RIDE</small><strong>On the way<span>↗</span></strong><div className="ride-progress" /></div></>}
                  </div>
                </div>
                <span className="project-visual-index">{project.number} / 02</span>
              </div>
              <div className="project-info">
                <div className="project-info-top"><span className="eyebrow">{project.type}</span><button className="expand-button" onClick={() => setExpanded(expanded === project.number ? null : project.number)} aria-expanded={expanded === project.number}>{expanded === project.number ? "−" : "+"}</button></div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {expanded === project.number && <p className="project-detail">{project.detail}</p>}
                <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" data-nav="Skills" className="section skills-section section-watch">
        <SectionHeading index="04" eyebrow="MY TOOLKIT" title={<>Tools I use to<br /><em>make things work.</em></>} note="A growing toolkit, shaped by curiosity and hands-on work." />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const selected = activeSkill?.group === group.label ? activeSkill.skill : null;
            const note = selected && (skillNotes[selected] || (group.label === "Foundations" ? foundationNote : `Part of my everyday ${group.label.toLowerCase()} toolkit`));
            return (
              <div className={selected ? "skill-group reveal has-selection" : "skill-group reveal"} key={group.label} onMouseMove={handleGlow}>
                <div className="skill-head"><div className="skill-number">0{index + 1}</div><span className="skill-count">{group.items.length} skills</span></div>
                <h3>{group.label}</h3>
                <div className="skill-chips">
                  {group.items.map((skill, i) => (
                    <button
                      type="button"
                      key={skill}
                      style={{ "--i": i }}
                      className={selected === skill ? "skill-chip active" : "skill-chip"}
                      aria-pressed={selected === skill}
                      onClick={() => setActiveSkill(selected === skill ? null : { group: group.label, skill })}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
                <div className="skill-detail" aria-live="polite">
                  {selected ? <><small>{skillNotes[selected] ? "WHERE I'VE USED IT" : "ABOUT"}</small><p><strong>{selected}</strong> — {note}</p></> : <small className="skill-hint">TAP A SKILL ↗</small>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section recognition-section">
        <SectionHeading index="05" eyebrow="MILESTONES" title={<>Small wins.<br /><em>Meaningful progress.</em></>} />
        <div className="achievement-grid">
          {achievements.map(([number, title, detail]) => <div className="achievement reveal" key={title}><strong>{number}</strong><h3>{title}</h3><p>{detail}</p></div>)}
        </div>
        <div className="education-line reveal"><span>EDUCATION</span><div><strong>Jabalpur Engineering College</strong><p>Bachelor of Technology · Computer Science · 2020 — 2026</p></div><span>JABALPUR, MP</span></div>
      </section>

      <section id="contact" data-nav="Contact" className="contact-section section-watch">
        <div className="contact-inner">
          <div className="eyebrow reveal"><span>06</span> WHAT'S NEXT?</div>
          <h2 className="reveal">Have a good<br /><em>idea?</em> Let's talk<span>.</span></h2>
          <p className="contact-intro reveal">I'm always interested in thoughtful products, interesting engineering challenges and good people to build with.</p>
          <a className="contact-email reveal" href="mailto:bandilnaina2005@gmail.com">bandilnaina2005@gmail.com <Arrow diagonal /></a>
          <div className="contact-links reveal">
            <a href="https://www.linkedin.com/in/naina-bandil/" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a>
            <a href="https://github.com/Naina22-lab" target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a>
            <a href="/Naina-Bandil-resume.pdf" target="_blank" rel="noreferrer">RESUME PDF <Arrow diagonal /></a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <button className="wordmark" onClick={() => goTo("home", "Home")}>NB<span className="wordmark-dot">.</span></button>
        <span>DESIGNED & BUILT WITH INTENTION</span>
        <span>© {new Date().getFullYear()} NAINA BANDIL</span>
      </footer>
    </main>
  );
}