import { FiMapPin, FiBook, FiZap } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

const highlights = [
  { icon: <FiMapPin size={15} />, label: "Egypt", sub: "Cairo Area" },
  { icon: <FiBook size={15} />, label: "HTI — CS", sub: "3rd Year · 2027" },
  { icon: <FiZap size={15} />, label: "Open to Work", sub: "Junior Frontend" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          {/* Left — Visual Card */}
          <div className="about-visual animate-on-scroll">
            <div className="avatar-card">
              <div className="avatar-ring">
                <div className="avatar-inner">
                  <span className="avatar-monogram">AS</span>
                </div>
              </div>
              <div className="avatar-glow" />
            </div>

            <div className="highlight-chips">
              {highlights.map((h, i) => (
                <div key={i} className="highlight-chip">
                  <span className="chip-icon">{h.icon}</span>
                  <div>
                    <div className="chip-label">{h.label}</div>
                    <div className="chip-sub">{h.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="code-snippet">
              <div className="snippet-dots">
                <span /><span /><span />
              </div>
              <pre className="snippet-code">{`const ahmed = {
  role: "Frontend Dev",
  loves: ["React", "Clean UI"],
  coffee: "essential ☕",
  status: "open_to_work"
};`}</pre>
            </div>
          </div>

          {/* Right — Text */}
          <div className="about-text">
            <p className="section-label">About Me</p>
            <h2 className="section-title animate-on-scroll">
              A developer who cares about<br />
              <span className="gradient-text">the details.</span>
            </h2>

            {personalInfo.about.map((para, i) => (
              <p key={i} className={`about-para animate-on-scroll delay-${i + 1}`}>
                {para}
              </p>
            ))}

            <div className="about-stats animate-on-scroll delay-3">
              <div className="stat-item">
                <span className="stat-num gradient-text">4+</span>
                <span className="stat-label">Projects shipped</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num gradient-text">1+</span>
                <span className="stat-label">Year of learning</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num gradient-text">2</span>
                <span className="stat-label">Certifications</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 420px 1fr;
          gap: 80px;
          align-items: start;
        }

        /* ── Visual Side ── */
        .about-visual {
          display: flex;
          flex-direction: column;
          gap: 20px;
          position: sticky;
          top: 100px;
        }

        .avatar-card {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px;
          background: var(--gradient-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
          overflow: hidden;
        }
        .avatar-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, var(--accent-glow) 0%, transparent 70%);
          pointer-events: none;
        }
        .avatar-ring {
          width: 140px; height: 140px;
          border-radius: 50%;
          background: conic-gradient(var(--accent), var(--cyan), var(--accent));
          padding: 3px;
          animation: spin 8s linear infinite;
          position: relative;
          z-index: 1;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        .avatar-inner {
          width: 100%; height: 100%;
          border-radius: 50%;
          background: var(--bg-card);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .avatar-monogram {
          font-family: 'Syne', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          background: var(--gradient-hero);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .highlight-chips {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .highlight-chip {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 18px;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          transition: var(--transition);
        }
        .highlight-chip:hover {
          border-color: var(--accent);
          background: var(--accent-dim);
        }
        .chip-icon {
          color: var(--accent);
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }
        .chip-label { font-size: 0.9rem; font-weight: 600; color: var(--text-primary); }
        .chip-sub { font-size: 0.75rem; color: var(--text-muted); font-family: 'JetBrains Mono', monospace; }

        .code-snippet {
          background: #0d0d1a;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          overflow: hidden;
        }
        [data-theme="light"] .code-snippet { background: #1a1a2e; }
        .snippet-dots {
          display: flex;
          gap: 6px;
          padding: 10px 14px;
          border-bottom: 1px solid var(--border-light);
        }
        .snippet-dots span {
          width: 10px; height: 10px;
          border-radius: 50%;
        }
        .snippet-dots span:nth-child(1) { background: #ff5f57; }
        .snippet-dots span:nth-child(2) { background: #febc2e; }
        .snippet-dots span:nth-child(3) { background: #28c840; }
        .snippet-code {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.78rem;
          line-height: 1.7;
          color: #a0a8c8;
          padding: 16px 20px;
          white-space: pre;
          overflow-x: auto;
        }

        /* ── Text Side ── */
        .about-text { padding-top: 8px; }
        .about-para {
          color: var(--text-secondary);
          font-size: 1rem;
          line-height: 1.85;
          margin-bottom: 18px;
        }

        .about-stats {
          display: flex;
          align-items: center;
          gap: 28px;
          margin-top: 40px;
          padding: 28px;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
        }
        .stat-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
          align-items: center;
          text-align: center;
        }
        .stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
        }
        .stat-label {
          font-size: 0.78rem;
          color: var(--text-muted);
          font-weight: 500;
        }
        .stat-divider {
          width: 1px;
          height: 40px;
          background: var(--border-light);
        }

        @media (max-width: 1024px) {
          .about-grid { grid-template-columns: 1fr; gap: 50px; }
          .about-visual { position: static; }
        }
        @media (max-width: 600px) {
          .about-stats { flex-direction: column; gap: 20px; }
          .stat-divider { width: 60px; height: 1px; }
        }
      `}</style>
    </section>
  );
}
