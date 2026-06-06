"use client";
import { useState, useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";

const skills = [
  { name: "HTML", level: 95, icon: "🌐" },
  { name: "CSS", level: 90, icon: "🎨" },
  { name: "JavaScript", level: 88, icon: "⚡" },
  { name: "React.js", level: 85, icon: "⚛️" },
  { name: "Node.js", level: 80, icon: "🟢" },
  { name: "MongoDB", level: 78, icon: "🍃" },
  { name: "Express.js", level: 80, icon: "🚀" },
  { name: "PHP", level: 75, icon: "🐘" },
  { name: "MySQL", level: 82, icon: "🗄️" },
];

const projects = [
  {
    title: "E-Learning Website",
    desc: "A full-featured e-learning platform built with PHP and MySQL, providing quality education and seamless learning experience.",
    tags: ["PHP", "MySQL", "HTML", "CSS"],
    github: "https://github.com/jainchirag123419/E-Learning-Website",
    color: "#00d4ff",
  },
];

const certificates = [
  {
    title: "C++ Complete Training",
    issuer: "LinkedIn Learning",
    img: "a.jpg",
    color: "#ff6b6b",
  },
  {
    title: "Generative Adversarial Network",
    issuer: "Coursera",
    img: "b.jpg",
    color: "#ffd93d",
  },
  {
    title: "Azure Fundamentals",
    issuer: "Microsoft",
    img: "c.jpg",
    color: "#00d4ff",
  },
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const skillsRef = useRef(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });
    window.lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sections = [
        "hero",
        "about",
        "skills",
        "projects",
        "certificates",
        "contact",
      ];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSkillsVisible(true);
      },
      { threshold: 0.2 },
    );
    if (skillsRef.current) observer.observe(skillsRef.current);
    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
      if (window.lenis) window.lenis.destroy();
    };
  }, []);

  const scrollTo = (id) => {
    if (window.lenis) {
      window.lenis.scrollTo(`#${id}`);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

        :root {
          --bg: #3E2723; /* rich dark brown background */
          --surface: rgba(186, 140, 113, 0.25); /* light brown surface */
          --surface2: rgba(186, 140, 113, 0.45);
          --border: rgba(255, 255, 255, 0.15);
          --text: #fef3c7; /* light amber/warm white */
          --muted: #d6d3d1; /* stone 300 */
          --accent: #f59e0b; /* amber */
          --accent2: #fb923c;
          --accent3: #d97706;
        }

        * { margin:0; padding:0; box-sizing:border-box; }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
        }


        /* Cursor glow */
        .cursor-glow {
          position: fixed;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
          transform: translate(-50%, -50%);
          transition: transform 0.1s ease;
        }

        /* Noise overlay */
        body::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1;
          opacity: 0.4;
        }

        /* Nav */
        nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          padding: 1.2rem 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(8,12,16,0.8);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          transition: all 0.3s;
        }

        .nav-logo {
          font-family: 'Bebas Neue', cursive;
          font-size: 1.8rem;
          color: var(--accent);
          letter-spacing: 2px;
        }

        .nav-links { display: flex; gap: 0.5rem; }

        .nav-link {
          background: none;
          border: none;
          color: var(--muted);
          font-family: 'DM Mono', monospace;
          font-size: 0.78rem;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .nav-link:hover, .nav-link.active {
          color: var(--accent);
          background: rgba(245,158,11,0.08);
        }

        /* Hero */
        #hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 0 clamp(1.5rem, 8vw, 8rem);
          position: relative;
          overflow: hidden;
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(245,158,11,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(245,158,11,0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 900px;
        }

        .hero-tag {
          font-family: 'DM Mono', monospace;
          font-size: 0.8rem;
          color: var(--accent);
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
          opacity: 0;
          animation: fadeUp 0.6s ease 0.2s forwards;
        }

        .hero-name {
          font-family: 'Bebas Neue', cursive;
          font-size: clamp(2.5rem, 6vw, 6rem);
          line-height: 0.9;
          letter-spacing: -2px;
          margin-bottom: 1.5rem;
          opacity: 0;
          animation: fadeUp 0.6s ease 0.4s forwards;
        }

        .hero-name .line1 { color: var(--text); display: block; }
        .hero-name .line2 {
          display: block;
          -webkit-text-stroke: 2px var(--accent);
          color: transparent;
        }

        .hero-sub {
          font-size: 1.2rem;
          color: var(--muted);
          font-weight: 300;
          max-width: 500px;
          line-height: 1.7;
          margin-bottom: 2.5rem;
          opacity: 0;
          animation: fadeUp 0.6s ease 0.6s forwards;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          opacity: 0;
          animation: fadeUp 0.6s ease 0.8s forwards;
        }

        .btn-primary {
          background: var(--accent);
          color: #080c10;
          border: none;
          padding: 0.9rem 2rem;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 600;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          display: inline-block;
        }

        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(245,158,11,0.3); }

        .btn-ghost {
          background: transparent;
          color: var(--text);
          border: 1px solid var(--border);
          padding: 0.9rem 2rem;
          border-radius: 8px;
          font-family: 'DM Sans', sans-serif;
          font-weight: 500;
          font-size: 0.95rem;
          cursor: pointer;
          transition: all 0.2s;
          text-decoration: none;
          display: inline-block;
        }

        .btn-ghost:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }

        .hero-scroll {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: var(--muted);
          font-size: 0.75rem;
          font-family: 'DM Mono', monospace;
          letter-spacing: 2px;
          opacity: 0;
          animation: fadeUp 0.6s ease 1.2s forwards;
        }

        .scroll-line {
          width: 1px;
          height: 50px;
          background: linear-gradient(to bottom, var(--accent), transparent);
          animation: scrollPulse 2s ease infinite;
        }

        /* Sections */
        section {
          padding: clamp(4rem, 8vw, 8rem) clamp(1.5rem, 8vw, 8rem);
          position: relative;
          z-index: 2;
        }

        .section-header {
          display: flex;
          align-items: baseline;
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .section-num {
          font-family: 'DM Mono', monospace;
          font-size: 0.8rem;
          color: var(--accent);
        }

        .section-title {
          font-family: 'Bebas Neue', cursive;
          font-size: clamp(2.5rem, 6vw, 5rem);
          letter-spacing: 2px;
          color: var(--text);
        }

        .section-line {
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        /* About */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .about-text {
          font-size: 1.15rem;
          line-height: 1.9;
          color: var(--muted);
        }

        .about-text strong { color: var(--text); }

        .about-highlight {
          color: var(--accent);
          font-family: 'DM Mono', monospace;
        }

        .about-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .stat-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.5rem;
          transition: all 0.3s;
        }

        .stat-card:hover { border-color: var(--accent); transform: translateY(-4px); }

        .stat-num {
          font-family: 'Bebas Neue', cursive;
          font-size: 3rem;
          color: var(--accent);
          line-height: 1;
        }

        .stat-label {
          font-size: 0.85rem;
          color: var(--muted);
          margin-top: 0.3rem;
        }

        /* Skills */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .skill-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.5rem;
          transition: all 0.3s;
          position: relative;
          overflow: hidden;
        }

        .skill-card::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          height: 2px;
          width: 0;
          background: var(--accent);
          transition: width 1s ease;
        }

        .skill-card.visible::before { width: var(--skill-width); }
        .skill-card:hover { border-color: rgba(245,158,11,0.3); transform: translateY(-4px); }

        .skill-icon { font-size: 1.8rem; margin-bottom: 0.8rem; }
        .skill-name { font-weight: 600; margin-bottom: 0.5rem; }
        .skill-level {
          font-family: 'DM Mono', monospace;
          font-size: 0.8rem;
          color: var(--accent);
        }

        .skill-bar-bg {
          height: 3px;
          background: var(--border);
          border-radius: 2px;
          margin-top: 0.8rem;
          overflow: hidden;
        }

        .skill-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--accent3));
          border-radius: 2px;
          width: 0;
          transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .skill-card.visible .skill-bar-fill { width: var(--skill-width); }

        /* Projects */
        .project-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s;
          display: grid;
          grid-template-columns: 1fr 1fr;
        }

        .project-card:hover { border-color: rgba(245,158,11,0.3); transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.4); }

        .project-img-wrapper {
          position: relative;
          overflow: hidden;
          height: 300px;
          background: var(--surface2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .project-img-placeholder {
          font-size: 4rem;
          opacity: 0.3;
        }

        .project-info { padding: 2.5rem; display: flex; flex-direction: column; justify-content: space-between; }

        .project-tags { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .tag {
          font-family: 'DM Mono', monospace;
          font-size: 0.72rem;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
          background: rgba(245,158,11,0.08);
          color: var(--accent);
          border: 1px solid rgba(245,158,11,0.2);
        }

        .project-title { font-family: 'Bebas Neue', cursive; font-size: 2rem; letter-spacing: 1px; margin-bottom: 0.8rem; }
        .project-desc { font-size: 0.95rem; color: var(--muted); line-height: 1.7; margin-bottom: 2rem; }

        .project-links { display: flex; gap: 1rem; }

        /* Certificates */
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .cert-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s;
          cursor: pointer;
        }

        .cert-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }

        .cert-img-area {
          height: 180px;
          background: var(--surface2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          position: relative;
          overflow: hidden;
        }

        .cert-glow {
          position: absolute;
          inset: 0;
          opacity: 0;
          transition: opacity 0.3s;
        }

        .cert-card:hover .cert-glow { opacity: 1; }

        .cert-body { padding: 1.5rem; }
        .cert-title { font-weight: 600; margin-bottom: 0.3rem; }
        .cert-issuer { font-size: 0.82rem; color: var(--muted); margin-bottom: 1rem; }

        .cert-link {
          font-family: 'DM Mono', monospace;
          font-size: 0.78rem;
          color: var(--accent);
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          transition: gap 0.2s;
        }

        .cert-link:hover { gap: 0.8rem; }

        /* Contact */
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .contact-info h3 {
          font-family: 'Bebas Neue', cursive;
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .contact-desc { color: var(--muted); line-height: 1.7; margin-bottom: 2.5rem; }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.2rem;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 10px;
          margin-bottom: 1rem;
          text-decoration: none;
          color: var(--text);
          transition: all 0.2s;
        }

        .contact-item:hover { border-color: var(--accent); transform: translateX(4px); }

        .contact-icon {
          width: 42px; height: 42px;
          background: rgba(245,158,11,0.08);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.1rem;
          flex-shrink: 0;
        }

        .contact-label { font-size: 0.8rem; color: var(--muted); }
        .contact-value { font-weight: 500; font-size: 0.95rem; }

        .contact-form-wrapper {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 2rem;
        }

        .form-group { margin-bottom: 1.5rem; }

        .form-label {
          display: block;
          font-family: 'DM Mono', monospace;
          font-size: 0.78rem;
          color: var(--muted);
          margin-bottom: 0.6rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .form-input {
          width: 100%;
          background: var(--bg);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.9rem 1.2rem;
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-size: 0.95rem;
          transition: border-color 0.2s;
          outline: none;
        }

        .form-input:focus { border-color: var(--accent); }
        .form-input::placeholder { color: var(--muted); }

        textarea.form-input { resize: vertical; min-height: 120px; }

        /* Footer removed, using Tailwind */

        /* Animations */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes scrollPulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.1); }
        }

        /* Responsive */
        @media (max-width: 768px) {
          nav { padding: 1rem 1.5rem; }
          .nav-links { display: none; }
          .about-grid, .project-card, .contact-grid { grid-template-columns: 1fr; }
          .skills-grid, .certs-grid { grid-template-columns: repeat(2, 1fr); }
          .about-stats { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 480px) {
          .skills-grid, .certs-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* Cursor glow */}
      <div
        className="cursor-glow"
        style={{ left: mousePos.x, top: mousePos.y }}
      />

      {/* Nav */}
      <nav
        style={{
          borderBottomColor:
            scrollY > 50 ? "rgba(245,158,11,0.1)" : "transparent",
        }}
      >
        <div className="nav-logo">JC.</div>
        <div className="nav-links">
          {[
            "hero",
            "about",
            "skills",
            "projects",
            "certificates",
            "contact",
          ].map((s) => (
            <button
              key={s}
              className={`nav-link ${activeSection === s ? "active" : ""}`}
              onClick={() => scrollTo(s)}
            >
              {s === "hero" ? "home" : s}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section
        id="hero"
        className="relative flex items-center min-h-screen px-6 md:px-24 overflow-hidden pt-24 pb-12"
      >
        <div className="hero-grid" />
        <div
          className="relative z-10 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12"
          style={{ opacity: isLoaded ? 1 : 0, transition: "opacity 0.3s" }}
        >
          {/* Text Content (Left) */}
          <div className="flex-1 max-w-[700px]">
            <div className="hero-tag mb-4 text-[var(--accent)] font-['DM_Mono'] text-sm tracking-widest uppercase">
              Web Developer · MCA Student
            </div>
            <div className="font-['Bebas_Neue'] text-[4.5rem] md:text-[6rem] leading-[0.9] mb-6 tracking-tight">
              <span className="block text-[var(--text)]">JAIN</span>
              <span
                className="block text-transparent"
                style={{ WebkitTextStroke: "2px var(--accent)" }}
              >
                CHIRAG
              </span>
            </div>
            <p className="text-lg text-[var(--muted)] font-light leading-relaxed mb-10 max-w-[500px]">
              Building modern, responsive web applications with the MERN stack.
              Passionate about clean code and exceptional user experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                className="btn-primary"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("projects");
                }}
              >
                View Projects
              </a>
              <a
                className="btn-ghost"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Image Content (Right) */}
          <div className="flex-1 flex justify-center md:justify-end items-center relative">
            <div className="relative w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden border-4 border-[var(--accent)] shadow-[0_0_40px_rgba(245,158,11,0.2)]">
              {/* Profile Image */}
              <img
                src="/profile.png"
                alt="Chirag Jain"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Glow behind image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-[var(--accent)] rounded-full blur-[100px] opacity-20 -z-10"></div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about">
        <div className="section-header">
          <h2 className="section-title">About</h2>
          <div className="section-line" />
        </div>
        <div className="about-grid">
          <div>
            <p className="about-text">
              Hello! I'm <strong>Chirag Jain</strong>, an MCA student at{" "}
              <strong>VNSGU</strong> and a passionate web developer. I love
              building{" "}
              <span className="about-highlight">
                modern, responsive websites
              </span>{" "}
              and web applications.
              <br />
              <br />
              My focus is on delivering clean, performant, and beautifully
              crafted digital experiences using the <strong>
                MERN stack
              </strong>{" "}
              and other cutting-edge technologies.
            </p>
          </div>
          <div className="about-stats">
            {[
              { num: "3+", label: "Projects Completed" },
              { num: "9+", label: "Technologies" },
              { num: "3", label: "Certifications" },
            ].map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-num">{stat.num}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" ref={skillsRef}>
        <div className="section-header">
          <h2 className="section-title">Skills</h2>
          <div className="section-line" />
        </div>
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              className={`skill-card ${skillsVisible ? "visible" : ""}`}
              style={{
                "--skill-width": `${skill.level}%`,
                transitionDelay: `${i * 0.07}s`,
              }}
            >
              <div className="skill-icon">{skill.icon}</div>
              <div className="skill-name">{skill.name}</div>
              <div className="skill-level">{skill.level}%</div>
              <div className="skill-bar-bg">
                <div
                  className="skill-bar-fill"
                  style={{ transitionDelay: `${i * 0.07 + 0.2}s` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <div className="section-header">
          <h2 className="section-title">Projects</h2>
          <div className="section-line" />
        </div>
        <div
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          {projects.map((project) => (
            <div key={project.title} className="project-card">
              <div className="project-img-wrapper">
                <div className="project-img-placeholder">🎓</div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(135deg, ${project.color}11, transparent)`,
                  }}
                />
              </div>
              <div className="project-info">
                <div>
                  <div className="project-tags">
                    {project.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="project-title">{project.title}</div>
                  <p className="project-desc">{project.desc}</p>
                </div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More on Netlify Button */}
        <div style={{ marginTop: "3rem", textAlign: "center" }}>
          <a 
            href="https://app.netlify.com/teams/chirag-zyrxlg4/projects" 
            target="_blank" 
            rel="noreferrer"
            className="btn-ghost"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
          >
            <span>View More Projects on Netlify</span>
            <span style={{ fontSize: "1.2rem" }}>🚀</span>
          </a>
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates">
        <div className="section-header">
          <h2 className="section-title">Certificates</h2>
          <div className="section-line" />
        </div>
        <div className="certs-grid">
          {certificates.map((cert, i) => (
            <div key={cert.title} className="cert-card">
              <div className="cert-img-area">
                <div
                  className="cert-glow"
                  style={{
                    background: `radial-gradient(circle, ${cert.color}22, transparent)`,
                  }}
                />
                <span style={{ fontSize: "3rem" }}>
                  {i === 0 ? "💻" : i === 1 ? "🤖" : "☁️"}
                </span>
              </div>
              <div className="cert-body">
                <div className="cert-title">{cert.title}</div>
                <div className="cert-issuer">{cert.issuer}</div>
                <a
                  href="https://www.linkedin.com/in/chirag-jain700/details/certifications/"
                  target="_blank"
                  rel="noreferrer"
                  className="cert-link"
                >
                  View Certificate →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div className="section-header">
          <h2 className="section-title">Contact</h2>
          <div className="section-line" />
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <h3>
              Let's Work
              <br />
              Together
            </h3>
            <p className="contact-desc">
              I'm currently open to new opportunities. Whether you have a
              project in mind or just want to say hi, my inbox is always open.
            </p>
            {[
              {
                icon: "✉️",
                label: "Email",
                value: "chiragjain7698@gmail.com",
                href: "mailto:chiragjain7698@gmail.com",
              },
              {
                icon: "🐙",
                label: "GitHub",
                value: "github.com/jainchirag1234",
                href: "https://github.com/jainchirag1234",
              },
              {
                icon: "💼",
                label: "LinkedIn",
                value: "linkedin.com/in/chirag-jain700",
                href: "https://www.linkedin.com/in/chirag-jain700/",
              },
              {
                icon: "📞",
                label: "Phone",
                value: "+91 9574568218",
                href: "tel:+919574568218",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={
                  item.label !== "Email" && item.label !== "Phone"
                    ? "_blank"
                    : undefined
                }
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-icon">{item.icon}</div>
                <div>
                  <div className="contact-label">{item.label}</div>
                  <div className="contact-value">{item.value}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="contact-form-wrapper">
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Your name"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                placeholder="your@email.com"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea
                className="form-input"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              className="btn-primary"
              style={{ width: "100%", textAlign: "center" }}
            >
              Send Message →
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col md:flex-row justify-around items-center md:items-start gap-12 md:gap-8 py-12 px-6 md:px-24 border-t border-[var(--border)] relative z-10">
        {/* Left part: Logo */}
        <div className="footer-logo text-4xl text-[var(--accent)] font-['Bebas_Neue'] text-center md:text-left">
          JC.
        </div>

        {/* Middle part: Navigation Links (Vertical Stack) */}
        <div className="flex flex-col items-center md:items-start gap-4">
          {[
            "hero",
            "about",
            "skills",
            "projects",
            "certificates",
            "contact",
          ].map((s) => (
            <a
              key={s}
              href={`#${s}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(s);
              }}
              className="bg-transparent border-none text-[var(--muted)] hover:text-[var(--accent)] font-serif text-base capitalize tracking-wide no-underline transition-colors text-center"
            >
              {s === "hero" ? "Home" : s}
            </a>
          ))}
        </div>

        {/* Right part: Social & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-center">
            {["GitHub", "LinkedIn", "Netlify"].map((s) => (
              <a
                key={s}
                href={
                  s === "GitHub"
                    ? "https://github.com/jainchirag1234"
                    : s === "LinkedIn"
                    ? "https://www.linkedin.com/in/chirag-jain700/"
                    : "https://app.netlify.com/teams/chirag-zyrxlg4/projects"
                }
                target="_blank"
                rel="noreferrer"
                className="text-[var(--muted)] hover:text-[var(--accent)] text-base font-serif no-underline transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
          <div className="text-[var(--muted)] text-xs text-center md:text-left mt-2 md:mt-4 font-serif">
            © {new Date().getFullYear()} Chirag Jain <br className="hidden md:block" /> Built with
            passion
          </div>
        </div>
      </footer>
    </>
  );
}
