import { FiExternalLink, FiGithub, FiArrowRight } from "react-icons/fi";
import { projects } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="section-label">What I've Built</p>
        <h2 className="section-title animate-on-scroll">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle animate-on-scroll delay-1">
          Real-world applications built during my training — shipped, deployed, and live.
        </p>

        <div className="projects-grid">
          {projects.map((proj, i) => (
            <article
              key={proj.id}
              className={`project-card animate-on-scroll delay-${(i % 2) + 1}`}
              style={{ "--proj-color": proj.color, "--proj-accent": proj.accent }}
            >
              {/* Top visual area */}
              <div className="proj-visual">
                <div className="proj-mockup">
                  <div className="mockup-bar">
                    <div className="mockup-dots"><span/><span/><span/></div>
                    <div className="mockup-url">
                      <span className="url-lock">🔒</span>
                      <span>{proj.live.replace("https://", "")}</span>
                    </div>
                  </div>
                  <div className="mockup-screen">
                    <div className="screen-lines">
                      {[...Array(5)].map((_, li) => (
                        <div key={li} className="screen-line" style={{ width: `${60 + Math.random() * 40}%`, opacity: 0.6 - li * 0.08 }} />
                      ))}
                    </div>
                    <div className="screen-icon" style={{ color: proj.color }}>
                      {proj.id === 1 && "⚡"}
                      {proj.id === 2 && "🚀"}
                      {proj.id === 3 && "⚽"}
                      {proj.id === 4 && "🛒"}
                    </div>
                  </div>
                </div>
                <div className="proj-glow" />
              </div>

              {/* Content */}
              <div className="proj-content">
                <div className="proj-header">
                  <span className="proj-num" style={{ color: proj.color }}>0{proj.id}</span>
                  <h3 className="proj-title">{proj.title}</h3>
                </div>

                <p className="proj-desc">{proj.description}</p>

                <div className="proj-tech">
                  {proj.tech.map((t) => (
                    <span key={t} className="proj-tag" style={{
                      background: `${proj.color}14`,
                      color: proj.color,
                      borderColor: `${proj.color}28`
                    }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="proj-links">
                  <a href={proj.live} target="_blank" rel="noopener noreferrer" className="proj-link-btn primary" style={{ background: proj.color }}>
                    <FiExternalLink size={15} />
                    Live Demo
                  </a>
                  <a href={proj.github} target="_blank" rel="noopener noreferrer" className="proj-link-btn ghost">
                    <FiGithub size={15} />
                    Source
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-footer animate-on-scroll delay-3">
          <p className="footer-text">More projects on my GitHub</p>
          <a
            href="https://github.com/a7medsab3"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <FiGithub size={16} />
            View GitHub Profile
            <FiArrowRight size={16} />
          </a>
        </div>
      </div>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
          margin-bottom: 60px;
        }

        .project-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-xl);
          overflow: hidden;
          transition: transform var(--transition), box-shadow var(--transition), border-color var(--transition);
          display: flex;
          flex-direction: column;
          position: relative;
        }
        .project-card:hover {
          transform: translateY(-8px);
          border-color: var(--proj-color);
          box-shadow: 0 24px 60px rgba(0,0,0,0.3), 0 0 0 1px color-mix(in srgb, var(--proj-color) 20%, transparent);
        }

        /* ── Mockup Visual ── */
        .proj-visual {
          position: relative;
          background: var(--bg-secondary);
          height: 180px;
          overflow: hidden;
          border-bottom: 1px solid var(--border-light);
        }
        .proj-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 30% 50%, color-mix(in srgb, var(--proj-color) 20%, transparent), transparent 70%);
          transition: opacity var(--transition);
          opacity: 0.6;
        }
        .project-card:hover .proj-glow { opacity: 1; }

        .proj-mockup {
          position: absolute;
          top: 16px; left: 50%; transform: translateX(-50%);
          width: 85%;
          background: #0d0d1a;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        }
        [data-theme="light"] .proj-mockup { background: #fff; border-color: rgba(0,0,0,0.1); }

        .mockup-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 10px;
          background: rgba(255,255,255,0.04);
          border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        [data-theme="light"] .mockup-bar { background: #f5f5f5; border-color: rgba(0,0,0,0.07); }
        .mockup-dots { display: flex; gap: 4px; }
        .mockup-dots span {
          width: 7px; height: 7px; border-radius: 50%;
        }
        .mockup-dots span:nth-child(1) { background: #ff5f57; }
        .mockup-dots span:nth-child(2) { background: #febc2e; }
        .mockup-dots span:nth-child(3) { background: #28c840; }
        .mockup-url {
          display: flex;
          align-items: center;
          gap: 4px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.58rem;
          color: var(--text-muted);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .url-lock { font-size: 0.65rem; }
        .mockup-screen {
          padding: 10px 12px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .screen-lines { flex: 1; display: flex; flex-direction: column; gap: 5px; }
        .screen-line {
          height: 4px;
          background: var(--border-light);
          border-radius: 2px;
        }
        .screen-icon { font-size: 1.8rem; flex-shrink: 0; }

        /* ── Content ── */
        .proj-content { padding: 28px; flex: 1; display: flex; flex-direction: column; gap: 14px; }

        .proj-header { display: flex; align-items: center; gap: 12px; }
        .proj-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
        }
        .proj-title { font-size: 1.2rem; font-weight: 700; color: var(--text-primary); }
        .proj-desc { font-size: 0.88rem; color: var(--text-secondary); line-height: 1.75; flex: 1; }

        .proj-tech { display: flex; flex-wrap: wrap; gap: 6px; }
        .proj-tag {
          padding: 4px 11px;
          border-radius: 50px;
          font-size: 0.72rem;
          font-weight: 500;
          border: 1px solid;
          font-family: 'JetBrains Mono', monospace;
        }

        .proj-links { display: flex; gap: 10px; margin-top: auto; padding-top: 6px; }
        .proj-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 18px;
          border-radius: 50px;
          font-size: 0.82rem;
          font-weight: 600;
          transition: var(--transition);
        }
        .proj-link-btn.primary {
          color: #fff;
        }
        .proj-link-btn.primary:hover { opacity: 0.85; transform: translateY(-2px); }
        .proj-link-btn.ghost {
          border: 1.5px solid var(--border-light);
          color: var(--text-secondary);
          background: transparent;
        }
        .proj-link-btn.ghost:hover {
          border-color: var(--proj-color);
          color: var(--proj-color);
          background: color-mix(in srgb, var(--proj-color) 10%, transparent);
          transform: translateY(-2px);
        }

        /* ── Footer ── */
        .projects-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 16px;
          text-align: center;
        }
        .footer-text { font-size: 0.9rem; color: var(--text-muted); }

        @media (max-width: 768px) {
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
