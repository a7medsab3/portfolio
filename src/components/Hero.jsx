import { useEffect, useRef, useState } from "react";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown, FiDownload } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

const roles = ["Frontend Developer", "React Specialist", "UI/UX Enthusiast"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef(null);

  useEffect(() => {
    const current = roles[roleIndex];
    if (!deleting && displayed.length < current.length) {
      timeout.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout.current = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout.current = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout.current);
  }, [displayed, deleting, roleIndex]);

  return (
    <section id="hero" className="hero-section">
      {/* Animated mesh background */}
      <div className="hero-bg">
        <div className="mesh-blob blob-1" />
        <div className="mesh-blob blob-2" />
        <div className="mesh-blob blob-3" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-content">
        <div className="hero-badge animate-on-scroll">
          <span className="badge-dot" />
          Available for opportunities
        </div>

        <h1 className="hero-name animate-on-scroll delay-1">
          Hi, I'm <span className="gradient-text">Ahmed Saba</span>
        </h1>

        <div className="hero-role animate-on-scroll delay-2">
          <span className="role-prefix">I'm a </span>
          <span className="role-text">{displayed}</span>
          <span className="cursor" />
        </div>

        <p className="hero-tagline animate-on-scroll delay-3">
          {personalInfo.tagline}
          <br />
          <span className="text-muted">Based in Egypt · Open to remote & hybrid roles.</span>
        </p>

        <div className="hero-cta animate-on-scroll delay-4">
          <a
            href="#projects"
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View My Work
            <FiArrowDown size={16} />
          </a>
          <a
            href="mailto:a7medsab3777@gmail.com"
            className="btn btn-outline"
          >
            <FiMail size={16} />
            Get in Touch
          </a>
        </div>

        <div className="hero-socials animate-on-scroll delay-5">
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <FiGithub size={20} />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <FiLinkedin size={20} />
          </a>
          <a href={`mailto:${personalInfo.email}`} className="social-link" aria-label="Email">
            <FiMail size={20} />
          </a>
          <div className="social-line" />
        </div>
      </div>

      <a
        href="#about"
        className="scroll-indicator"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
        aria-label="Scroll down"
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>scroll</span>
      </a>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          padding-top: var(--navbar-h);
        }

        /* ── Animated Background ── */
        .hero-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .mesh-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.18;
          animation: float 8s ease-in-out infinite;
        }
        .blob-1 {
          width: 600px; height: 600px;
          background: var(--accent);
          top: -150px; left: -100px;
          animation-delay: 0s;
        }
        .blob-2 {
          width: 500px; height: 500px;
          background: var(--cyan);
          top: 100px; right: -100px;
          animation-delay: -3s;
          opacity: 0.12;
        }
        .blob-3 {
          width: 400px; height: 400px;
          background: #f59e0b;
          bottom: -100px; left: 40%;
          animation-delay: -5s;
          opacity: 0.08;
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -40px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.98); }
        }
        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px);
          background-size: 50px 50px;
          mask-image: radial-gradient(ellipse at center, black 30%, transparent 80%);
        }

        /* ── Content ── */
        .hero-content {
          position: relative;
          z-index: 1;
          padding-top: 40px;
          padding-bottom: 40px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.25);
          border-radius: 50px;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--green);
          margin-bottom: 28px;
          width: fit-content;
        }
        .badge-dot {
          width: 8px; height: 8px;
          background: var(--green);
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.5); }
          50% { box-shadow: 0 0 0 6px rgba(16,185,129,0); }
        }

        .hero-name {
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 20px;
          letter-spacing: -0.03em;
        }

        .hero-role {
          font-size: clamp(1.2rem, 3vw, 1.8rem);
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 24px;
          height: 2.2rem;
          display: flex;
          align-items: center;
        }
        .role-prefix { color: var(--text-muted); margin-right: 8px; }
        .role-text {
          color: var(--cyan);
          font-family: 'Syne', sans-serif;
          font-weight: 700;
        }
        .cursor {
          display: inline-block;
          width: 3px;
          height: 1.4em;
          background: var(--accent);
          margin-left: 3px;
          border-radius: 2px;
          animation: blink 1s step-end infinite;
          vertical-align: middle;
        }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

        .hero-tagline {
          font-size: 1.08rem;
          color: var(--text-secondary);
          margin-bottom: 40px;
          line-height: 1.8;
          max-width: 500px;
        }
        .text-muted { color: var(--text-muted); font-size: 0.95rem; }

        .hero-cta {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
          margin-bottom: 52px;
        }

        /* ── Socials ── */
        .hero-socials {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .social-link {
          width: 42px; height: 42px;
          border-radius: 50%;
          border: 1.5px solid var(--border-light);
          color: var(--text-muted);
          display: flex; align-items: center; justify-content: center;
          transition: var(--transition);
          background: var(--bg-card);
        }
        .social-link:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: var(--accent-dim);
          transform: translateY(-3px);
          box-shadow: var(--shadow-glow);
        }
        .social-line {
          width: 60px; height: 1.5px;
          background: var(--border-light);
          margin-left: 10px;
        }

        /* ── Scroll indicator ── */
        .scroll-indicator {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          animation: bounce 2.5s ease-in-out infinite;
          transition: color var(--transition);
        }
        .scroll-indicator:hover { color: var(--accent); }
        .scroll-mouse {
          width: 24px; height: 38px;
          border: 2px solid currentColor;
          border-radius: 12px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }
        .scroll-wheel {
          width: 3px; height: 8px;
          background: currentColor;
          border-radius: 2px;
          animation: scroll-anim 2.5s ease-in-out infinite;
        }
        @keyframes scroll-anim {
          0% { transform: translateY(0); opacity: 1; }
          80% { transform: translateY(14px); opacity: 0; }
          100% { transform: translateY(0); opacity: 0; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-6px); }
        }

        @media (max-width: 600px) {
          .hero-cta { gap: 10px; }
          .hero-cta .btn { flex: 1; justify-content: center; }
          .scroll-indicator { display: none; }
        }
      `}</style>
    </section>
  );
}
