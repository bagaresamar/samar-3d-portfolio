
"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type TouchEvent,
  type WheelEvent,
} from "react";

const greetings = ["HOLA", "नमस्ते", "HELLO", "BONJOUR", "CIAO"];

const accentColors = [
  "#ff5733",
  "#ffc247",
  "#32b8ff",
  "#ff4fa3",
  "#b5f34d",
];

const GITHUB_URL = "https://github.com/bagaresamar";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/bagare-samar-6040742b6/";
const EMAIL = "bagaresamar@gmail.com";
const RESUME_URL = "/Samar_Bagare_Resume_Updated-1-1.pdf";

const toolkit = [
  {
    title: "Artificial Intelligence",
    description: "Intelligent applications that make technology useful.",
    skills: ["AI Engineering", "Machine Learning", "Python"],
  },
  {
    title: "Web Scraping",
    description: "Turning web data into useful information.",
    skills: ["Python", "Data Extraction", "Automation"],
  },
  {
    title: "Frontend Development",
    description: "Building modern and responsive digital experiences.",
    skills: ["React", "Next.js", "TypeScript"],
  },
  {
    title: "Creative Development",
    description: "Ideas transformed into interactive digital worlds.",
    skills: ["3D Visuals", "Scroll Motion", "Experiments"],
  },
];

const skills = [
  { name: "Artificial Intelligence", level: "EXPLORING", width: "88%" },
  { name: "Python", level: "DEVELOPING", width: "82%" },
  { name: "Machine Learning", level: "EXPLORING", width: "76%" },
  { name: "React / Next.js", level: "BUILDING", width: "84%" },
  { name: "TypeScript", level: "BUILDING", width: "72%" },
  { name: "Web Scraping", level: "PRACTICING", width: "80%" },
];

const projects = [
  {
    number: "01",
    title: "NexaAI",
    category: "AI / DEVELOPMENT",
    description:
      "Exploring intelligent applications and building useful AI-powered digital experiences.",
    tags: ["AI", "Python", "Automation"],
    visual: "project-visual-ai",
    symbol: "N",
  },
  {
    number: "02",
    title: "3D Portfolio",
    category: "CREATIVE DEVELOPMENT",
    description:
      "An immersive personal portfolio featuring interactive 3D visuals and scroll-driven motion.",
    tags: ["Next.js", "Three.js", "Motion"],
    visual: "project-visual-3d",
    symbol: "✳",
  },
];

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Works", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const [introDone, setIntroDone] = useState(false);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const [clock, setClock] = useState("--:--:--");
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const mainRef = useRef<HTMLElement>(null);
  const playgroundRef = useRef<HTMLDivElement>(null);
  const introTouchStart = useRef<number | null>(null);
  const introWheelLock = useRef(0);
  const scrollFrame = useRef<number | null>(null);

  // CINEMATIC INTRO

  const handleIntroAdvance = (direction: number) => {
    const now = Date.now();

    if (now - introWheelLock.current < 650) return;

    introWheelLock.current = now;

    if (direction > 0) {
      if (greetingIndex < greetings.length - 1) {
        setGreetingIndex((current) =>
          Math.min(current + 1, greetings.length - 1)
        );
      } else {
        setIntroDone(true);
      }
    } else {
      setGreetingIndex((current) => Math.max(current - 1, 0));
    }
  };

  const handleIntroWheel = (event: WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();

    if (Math.abs(event.deltaY) < 8) return;

    handleIntroAdvance(event.deltaY > 0 ? 1 : -1);
  };

  const handleIntroTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    introTouchStart.current = event.touches[0]?.clientY ?? null;
  };

  const handleIntroTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (introTouchStart.current === null) return;

    const endY =
      event.changedTouches[0]?.clientY ?? introTouchStart.current;

    const difference = introTouchStart.current - endY;

    if (Math.abs(difference) > 35) {
      handleIntroAdvance(difference > 0 ? 1 : -1);
    }

    introTouchStart.current = null;
  };

  // INTRO SCROLL LOCK

  useEffect(() => {
    document.body.style.overflow = introDone ? "" : "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [introDone]);

  // CLOCK, CURSOR, SCROLL AND OBSERVERS

  useEffect(() => {
    const updateClock = () => {
      setClock(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };

    updateClock();

    const clockTimer = window.setInterval(updateClock, 1000);

    const handleMouse = (event: globalThis.MouseEvent) => {
      setCursor({
        x: event.clientX,
        y: event.clientY,
      });

      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      mainRef.current?.style.setProperty("--pointer-x", `${x * 24}px`);
      mainRef.current?.style.setProperty("--pointer-y", `${y * 24}px`);
    };

    const handleScroll = () => {
      if (scrollFrame.current !== null) return;

      scrollFrame.current = window.requestAnimationFrame(() => {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;

        const value =
          scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

        setProgress(value);
        scrollFrame.current = null;
      });
    };

    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("scroll", handleScroll, { passive: true });

    handleScroll();

    const revealElements = document.querySelectorAll(".reveal");

    revealElements.forEach((element, index) => {
      const delay = Math.min(index % 5, 4) * 90;

      (element as HTMLElement).style.setProperty(
        "--reveal-delay",
        `${delay}ms`
      );
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      }
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -50% 0px",
      }
    );

    [
      "hero",
      "about",
      "skills",
      "playground",
      "projects",
      "contact",
    ].forEach((id) => {
      const element = document.getElementById(id);

      if (element) sectionObserver.observe(element);
    });

    return () => {
      window.clearInterval(clockTimer);

      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("scroll", handleScroll);

      if (scrollFrame.current !== null) {
        window.cancelAnimationFrame(scrollFrame.current);
      }

      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  // 3D PLAYGROUND

  const handlePlaygroundMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setRotation({
      x: -y * 22,
      y: x * 28,
    });
  };

  const resetPlayground = () => {
    setRotation({ x: 0, y: 0 });
  };

  // MAGNETIC BUTTON EFFECT

  const handleMagneticMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    event.currentTarget.style.transform =
      `translate3d(${x * 0.12}px, ${y * 0.18}px, 0)`;
  };

  const handleMagneticLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.transform = "";
  };

  // PROJECT CARD 3D TILT

  const handleProjectMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 8;
    const rotateX = (0.5 - y) * 8;

    event.currentTarget.style.transform =
      `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-7px)`;
  };

  const handleProjectLeave = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.style.transform = "";
  };

  // WEBSITE

  return (
    <main
      ref={mainRef}
      style={
        {
          "--accent": accentColors[greetingIndex],
          "--pointer-x": "0px",
          "--pointer-y": "0px",
        } as CSSProperties
      }
    >
      {!introDone && (
        <div
          className={`intro-cinematic greeting-theme-${greetingIndex}`}
          onWheel={handleIntroWheel}
          onTouchStart={handleIntroTouchStart}
          onTouchEnd={handleIntroTouchEnd}
        >
          <div className="intro-noise" />
          <div className="intro-grid" />

          <div className="intro-portal">
            <div className="portal-ring portal-ring-one" />
            <div className="portal-ring portal-ring-two" />
            <div className="portal-ring portal-ring-three" />
            <div className="portal-core" />
          </div>

          <div className="intro-top">
            <span>SAMAR BAGARE</span>
            <span>PORTFOLIO · 2026</span>
          </div>

          <div className="greeting-stage" key={greetingIndex}>
            <span className="greeting-index">
              0{greetingIndex + 1} / 05
            </span>

            <h2 className="greeting-word">
              {greetings[greetingIndex]}
              <span>.</span>
            </h2>

            <span className="greeting-caption">
              A DIFFERENT LANGUAGE. ONE CREATIVE WORLD.
            </span>
          </div>

          <div className="intro-bottom">
            <span>AI ENGINEER · CREATIVE DEVELOPER</span>
            <span>SCROLL TO CONTINUE ↓</span>
          </div>

          <div className="intro-progress">
            <span
              style={{
                width: `${((greetingIndex + 1) / greetings.length) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      <div className="scroll-progress">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="liquid-bg">
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="background-overlay" />

      <div
        className="cursor-dot"
        style={{
          transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
        }}
      />

      {/* NAVIGATION */}

      <nav className="glass nav">
        <a className="nav-logo" href="#hero">
          S<span>.</span>
        </a>

        <div className="nav-links">
          {navItems.map((item) => (
            <a
              key={item.href}
              className={
                activeSection === item.href.slice(1) ? "nav-active" : ""
              }
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <span className="nav-status">
          <i /> AVAILABLE
        </span>
      </nav>

      {/* HERO */}

      <section id="hero" className="hero">
        <div className="hero-topline">
          <span className="badge glass">
            <i /> AVAILABLE FOR CREATIVE PROJECTS
          </span>

          <span className="hero-location">
            AHMEDABAD, INDIA · {clock}
          </span>
        </div>

        <div className="hero-content">
          <span className="hero-kicker reveal">
            INDEPENDENT DEVELOPER / AI ENGINEER
          </span>

          <h1 className="hero-title">
            <span className="hero-hello">HELLO, I&apos;M</span>

            <span className="hero-name">
              SAMAR<span className="hero-period">.</span>
            </span>

            <span className="hero-role">
              I BUILD <em>DIGITAL</em>
            </span>

            <span className="hero-role hero-role-last">
              <em>EXPERIENCES.</em>
            </span>
          </h1>

          <div className="hero-bottom">
            <p>
              I&apos;m Samar Bagare, an AI Engineer building intelligent
              digital experiences through technology, creativity and
              artificial intelligence.
            </p>

            <div className="hero-actions">
              <a
                className="pill glass magnetic-link"
                href="#projects"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                Explore my work <span>↘</span>
              </a>

              <a
                className="pill resume-btn magnetic-link"
                href={RESUME_URL}
                download="Samar-Bagare-Resume.pdf"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                Download Resume <span>↓</span>
              </a>

              <a
                className="pill glass magnetic-link"
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                GitHub Profile <span>↗</span>
              </a>

              <a
                className="pill glass magnetic-link"
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
              >
                LinkedIn <span>↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-meta">
          <span>SCROLL TO EXPLORE ↓</span>
          <span>INDEPENDENT DEVELOPER · INDIA / 2026</span>
        </div>

        <div className="hero-side-note">
          DESIGN · DEVELOP · EXPERIMENT
        </div>
      </section>

      {/* MARQUEE */}

      <div className="marquee">
        <div>
          {"CREATIVE TECHNOLOGY ✳ AI ENGINEERING ✳ DIGITAL EXPERIENCES ✳ ".repeat(5)}
        </div>
      </div>

      {/* ABOUT */}

      <section id="about" className="section about">
        <div className="reveal">
          <span className="eyebrow">01 / ABOUT ME</span>

          <h2>
            Curious by nature.
            <br />
            <em>Creative by choice.</em>
          </h2>

          <a
            className="resume-text-link"
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW FULL RESUME <span>↗</span>
          </a>
        </div>

        <div className="about-copy reveal">
          <p>
            I&apos;m Samar Bagare, an AI Engineer interested in the
            intersection of artificial intelligence, software engineering
            and creative technology.
          </p>

          <p>
            I enjoy experimenting with emerging technologies, solving
            problems and transforming ideas into interactive digital
            experiences. I believe great technology should be both
            intelligent and meaningful.
          </p>

          <div className="experience glass">
            <span>MAR 2026 — JUN 2026</span>
            <h3>Software Engineer Intern</h3>
            <p>Cybercom Creation</p>
            <p>Web Scraping · Ahmedabad, India</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section id="skills" className="section skills-section">
        <div className="reveal">
          <span className="eyebrow">02 / MY CAPABILITIES</span>

          <h2>
            A growing set of <em>skills.</em>
          </h2>

          <p className="section-intro">
            A combination of technology, experimentation and creative thinking.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card glass reveal" key={skill.name}>
              <div className="skill-heading">
                <span>{skill.name}</span>
                <small>0{index + 1}</small>
              </div>

              <div className="skill-track">
                <span
                  style={
                    {
                      "--skill-width": skill.width,
                    } as CSSProperties
                  }
                />
              </div>

              <div className="skill-level">{skill.level}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TOOLKIT */}

      <section id="craft" className="section craft">
        <div className="reveal">
          <span className="eyebrow">03 / MY TOOLKIT</span>

          <h2>
            A taste of my <em>toolkit.</em>
          </h2>
        </div>

        <div className="toolkit-grid">
          <div className="toolkit-list reveal">
            {toolkit.map((item, index) => (
              <button
                key={item.title}
                className={active === index ? "tool active" : "tool"}
                onClick={() => setActive(index)}
              >
                <span>0{index + 1}</span>
                {item.title}
                <b>↗</b>
              </button>
            ))}
          </div>

          <div className="toolkit-panel glass" key={active}>
            <span className="eyebrow">
              0{active + 1} / 04 — WHAT I EXPLORE
            </span>

            <h3>{toolkit[active].description}</h3>

            <div className="skill-tags">
              {toolkit[active].skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3D PLAYGROUND */}

      <section id="playground" className="section playground-section">
        <div className="reveal">
          <span className="eyebrow">04 / MADE IN MOTION</span>

          <h2>
            Play with <em>perspective.</em>
          </h2>

          <p className="section-intro">
            Move your cursor around the object. A little interactive experiment.
          </p>
        </div>

        <div
          ref={playgroundRef}
          className="playground glass reveal"
          onMouseMove={handlePlaygroundMove}
          onMouseLeave={resetPlayground}
        >
          <div className="playground-label">
            INTERACTIVE 3D PLAYGROUND
          </div>

          <div
            className="scene-3d"
            style={{
              transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            }}
          >
            <div className="cube-face cube-front">S</div>
            <div className="cube-face cube-back">✳</div>
            <div className="cube-face cube-right" />
            <div className="cube-face cube-left" />
            <div className="cube-face cube-top" />
            <div className="cube-face cube-bottom" />
          </div>

          <div className="playground-orbit orbit-a" />
          <div className="playground-orbit orbit-b" />

          <div className="playground-caption">
            <span>01 / INTERACTIVE OBJECT</span>
            <span>MOVE YOUR CURSOR ↗</span>
          </div>
        </div>
      </section>

      {/* LINKEDIN MARQUEE */}

      <section className="linkedin-section">
        <div className="linkedin-orb orb-one" />
        <div className="linkedin-orb orb-two" />

        <a
          className="linkedin-liquid-link"
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect with Samar on LinkedIn"
        >
          <div className="linkedin-topline">
            <span>LET&apos;S MAKE SOMETHING TOGETHER</span>
            <span>CONNECT / 2026 ↗</span>
          </div>

          <div className="linkedin-liquid-track">
            {[0, 1, 2, 3].map((item) => (
              <span className="linkedin-liquid-text" key={item}>
                IF YOU ARE LATE, LET&apos;S CONNECT ON LINKEDIN
                <span className="linkedin-star">✳</span>
              </span>
            ))}
          </div>

          <div className="linkedin-bottomline">
            <span>GOOD THINGS START WITH A CONVERSATION.</span>
            <span>CLICK ANYWHERE TO CONNECT ↗</span>
          </div>
        </a>
      </section>

      {/* PROJECTS */}

      <section id="projects" className="section projects">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">05 / SELECTED WORK</span>

            <h2>
              A little bit of <em>what I create.</em>
            </h2>
          </div>

          <span className="project-count">(02)</span>
        </div>

        <div className="project-gallery">
          {projects.map((project) => (
            <a
              className="project-card glass reveal"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              key={project.number}
              aria-label={`Explore ${project.title} on GitHub`}
              onMouseMove={handleProjectMove}
              onMouseLeave={handleProjectLeave}
              style={{
                transition:
                  "transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1)",
                transformStyle: "preserve-3d",
              }}
            >
              <div className={`project-visual ${project.visual}`}>
                <span className="project-visual-label">
                  {project.category}
                </span>

                <span className="project-symbol">{project.symbol}</span>

                <span className="project-visual-index">
                  {project.number} / 02
                </span>

                <span className="project-hover-open">
                  VIEW ON GITHUB ↗
                </span>
              </div>

              <div className="project-card-info">
                <div>
                  <span className="eyebrow">{project.category}</span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <span className="project-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>

        <div className="coming-soon">
          <span>MORE BUILDING IN PROGRESS</span>
          <span>COMING SOON</span>
        </div>

        <div className="github-more reveal">
          <a
            className="pill glass magnetic-link"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
          >
            Explore all repositories <span>↗</span>
          </a>
        </div>
      </section>

      {/* EXPERIENCE */}

      <section className="section experience-section">
        <div className="reveal">
          <span className="eyebrow">06 / THE JOURNEY</span>

          <h2>
            Learning by <em>building.</em>
          </h2>
        </div>

        <div className="journey-card glass reveal">
          <span className="journey-date">MAR 2026 — JUN 2026</span>

          <div>
            <h3>Software Engineer Intern</h3>
            <p>Cybercom Creation · Ahmedabad, India</p>
            <span>Web Scraping</span>
          </div>

          <span className="journey-index">01</span>
        </div>
      </section>

      {/* CONTACT */}

      <section id="contact" className="section contact">
        <span className="eyebrow">07 / GET IN TOUCH</span>

        <h2>
          Have a good idea?
          <br />
          Let&apos;s <em>talk.</em>
        </h2>

        <p>
          Have a project in mind, an interesting opportunity or just want
          to connect? I&apos;d love to hear from you.
        </p>

        <a
          className="pill glass magnetic-link"
          href={`mailto:${EMAIL}`}
          onMouseMove={handleMagneticMove}
          onMouseLeave={handleMagneticLeave}
        >
          Let&apos;s connect ↗
        </a>

        <div className="socials">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GITHUB ↗
          </a>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN ↗
          </a>

          <a href={`mailto:${EMAIL}`}>EMAIL ↗</a>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="glass footer">
        <span>© 2026 SAMAR BAGARE</span>
        <span>DESIGNED WITH CURIOSITY.</span>
        <span className="footer-clock">AHMEDABAD {clock}</span>
        <a href="#hero">BACK TO TOP ↑</a>
      </footer>

      <a className="back-to-top glass" href="#hero" aria-label="Back to top">
        ↑
      </a>
    </main>
  );
}
