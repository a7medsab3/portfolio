import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#hero" className="footer-logo">
              <span className="logo-bracket">&lt;</span>
              <span>AS</span>
              <span className="logo-bracket">/&gt;</span>
            </a>
            <p className="footer-tagline">
              Building the web, one component at a time.
            </p>
          </div>

          <div className="footer-links-group">
            <div className="footer-col">
              <h4 className="footer-col-title">Navigation</h4>
              {["About", "Skills", "Projects", "Experience", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="footer-link"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="footer-col">
              <h4 className="footer-col-title">Connect</h4>
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="footer-link">
                GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="footer-link">
                LinkedIn
              </a>
              <a href={`mailto:${personalInfo.email}`} className="footer-link">
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {year} Ahmed Saba. Built with React & passion.
          </p>
          <div className="footer-socials">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="GitHub">
              <FiGithub size={16} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="LinkedIn">
              <FiLinkedin size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="footer-social-link" aria-label="Email">
              <FiMail size={16} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          padding: 60px 0 30px;
        }
        .footer-inner { display: flex; flex-direction: column; gap: 48px; }

        .footer-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 40px;
          flex-wrap: wrap;
        }
        .footer-brand { max-width: 280px; }
        .footer-logo {
          font-family: 'JetBrains Mono', monospace;
          font-size: 1.4rem;
          font-weight: 700;
          display: inline-flex;
          gap: 2px;
          margin-bottom: 14px;
          color: var(--text-primary);
        }
        .logo-bracket { color: var(--accent); }
        .footer-tagline { font-size: 0.88rem; color: var(--text-muted); line-height: 1.7; }

        .footer-links-group { display: flex; gap: 60px; }
        .footer-col { display: flex; flex-direction: column; gap: 10px; }
        .footer-col-title {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          font-family: 'JetBrains Mono', monospace;
          margin-bottom: 4px;
        }
        .footer-link {
          font-size: 0.88rem;
          color: var(--text-secondary);
          transition: color var(--transition);
        }
        .footer-link:hover { color: var(--accent); }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 28px;
          border-top: 1px solid var(--border-light);
          flex-wrap: wrap;
          gap: 12px;
        }
        .footer-copy { font-size: 0.8rem; color: var(--text-muted); }
        .footer-socials { display: flex; gap: 8px; }
        .footer-social-link {
          width: 34px; height: 34px;
          border-radius: 50%;
          border: 1px solid var(--border-light);
          color: var(--text-muted);
          display: flex; align-items: center; justify-content: center;
          transition: var(--transition);
        }
        .footer-social-link:hover {
          border-color: var(--accent);
          color: var(--accent);
          background: var(--accent-dim);
        }

        @media (max-width: 600px) {
          .footer-top { flex-direction: column; }
          .footer-bottom { flex-direction: column; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
