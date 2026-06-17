import { useState, useEffect } from "react";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}${menuOpen ? " menu-open" : ""}`}>
      <div className="container navbar-inner">
        <a href="#hero" className="navbar-logo" onClick={() => handleNav("#hero")}>
          <span className="logo-bracket">&lt;</span>
          <span className="logo-name">AS</span>
          <span className="logo-bracket">/&gt;</span>
        </a>

        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav-link${active === link.href.slice(1) ? " active" : ""}`}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <button
            className="theme-btn"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
          </button>
          <a href="#contact" className="btn btn-primary btn-sm" onClick={(e) => { e.preventDefault(); handleNav("#contact"); }}>
            Hire Me
          </a>
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-nav-link"
            onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="btn btn-primary w-full" onClick={(e) => { e.preventDefault(); handleNav("#contact"); }}>
          Hire Me
        </a>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          height: var(--navbar-h);
          transition: var(--transition);
        }
        .navbar.scrolled {
          background: rgba(8, 8, 16, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-light);
          box-shadow: 0 4px 32px rgba(0,0,0,0.3);
        }
        [data-theme="light"] .navbar.scrolled {
          background: rgba(248, 248, 255, 0.88);
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }
        .navbar-logo {
          font-family: 'JetBrains Mono', monospace;
          font-size: 1.25rem;
          font-weight: 600;
          letter-spacing: -0.01em;
        }
        .logo-bracket { color: var(--accent); }
        .logo-name { color: var(--text-primary); padding: 0 2px; }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .nav-link {
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 0.88rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition);
          position: relative;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--accent);
          background: var(--accent-dim);
        }
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .theme-btn {
          width: 40px; height: 40px;
          border-radius: 50%;
          border: 1.5px solid var(--border-light);
          color: var(--text-secondary);
          display: flex; align-items: center; justify-content: center;
          transition: var(--transition);
          background: var(--bg-card);
        }
        .theme-btn:hover { border-color: var(--accent); color: var(--accent); }
        .btn-sm { padding: 9px 20px; font-size: 0.84rem; }
        .hamburger {
          display: none;
          width: 40px; height: 40px;
          border-radius: 8px;
          border: 1.5px solid var(--border-light);
          color: var(--text-primary);
          align-items: center; justify-content: center;
          background: var(--bg-card);
        }
        .mobile-menu {
          display: none;
          position: fixed;
          inset: var(--navbar-h) 0 0 0;
          background: var(--bg-primary);
          padding: 32px 24px;
          flex-direction: column;
          gap: 8px;
          border-top: 1px solid var(--border-light);
          z-index: 999;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .mobile-menu.open { transform: translateX(0); }
        .mobile-nav-link {
          padding: 14px 20px;
          border-radius: var(--radius-md);
          font-size: 1rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition);
          display: block;
        }
        .mobile-nav-link:hover { background: var(--accent-dim); color: var(--accent); }
        .w-full { width: 100%; justify-content: center; margin-top: 16px; }

        @media (max-width: 768px) {
          .navbar-links { display: none; }
          .hamburger { display: flex; }
          .mobile-menu { display: flex; }
          .btn-sm { display: none; }
        }
      `}</style>
    </nav>
  );
}
