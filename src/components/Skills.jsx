import { FiCode, FiLayers, FiTool } from "react-icons/fi";
import { skills } from "../data/portfolioData";

const iconMap = {
  FaCode: <FiCode size={22} />,
  FaReact: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 9.861A2.139 2.139 0 1 0 12 14.139 2.139 2.139 0 1 0 12 9.861zM6.008 16.255l-.472-.12C2.018 15.246 0 13.737 0 11.996s2.018-3.25 5.536-4.139l.472-.12.127.468a23.53 23.53 0 0 0 1.363 3.578l.101.213-.101.213a23.307 23.307 0 0 0-1.363 3.578l-.127.468zM5.317 8.95c-2.674.751-4.315 1.9-4.315 3.046 0 1.145 1.641 2.294 4.315 3.046a24.95 24.95 0 0 1 1.182-3.046A24.752 24.752 0 0 1 5.317 8.95zM17.992 16.255l-.127-.468a23.307 23.307 0 0 0-1.363-3.578l-.101-.213.101-.213a23.53 23.53 0 0 0 1.363-3.578l.127-.468.472.12c3.518.889 5.536 2.398 5.536 4.139s-2.018 3.25-5.536 4.139l-.472.12zM18.683 8.95a24.75 24.75 0 0 1-1.182 3.046 24.95 24.95 0 0 1 1.182 3.046c2.674-.752 4.315-1.901 4.315-3.046 0-1.146-1.641-2.294-4.315-3.046zM5.051 11.021l-.127-.468a23.338 23.338 0 0 0-1.363-3.578l-.101-.213.101-.213a23.53 23.53 0 0 0 1.363-3.578l.127-.468.472.12c3.518.889 5.536 2.398 5.536 4.139s-2.018 3.25-5.536 4.139l-.472.12zM12 5.068c-2.816 0-5.561.741-7.6 2.014C6.439 8.355 8.126 9.643 10.18 10.64c-.033-.214-.06-.431-.06-.64 0-1.138.474-2.166 1.232-2.899A7.63 7.63 0 0 0 12 5.068z" />
    </svg>
  ),
  FaTools: <FiTool size={22} />,
};

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <p className="section-label">What I Work With</p>
        <h2 className="section-title animate-on-scroll">
          My <span className="gradient-text">Skill Set</span>
        </h2>
        <p className="section-subtitle animate-on-scroll delay-1">
          A focused stack built over a year of intensive training and real project delivery.
        </p>

        <div className="skills-grid">
          {skills.map((cat, i) => (
            <div
              key={cat.category}
              className={`skill-card animate-on-scroll delay-${i + 1}`}
              style={{ "--cat-color": cat.color }}
            >
              <div className="skill-card-header">
                <div className="skill-icon" style={{ background: `${cat.color}18`, color: cat.color }}>
                  {iconMap[cat.icon]}
                </div>
                <h3 className="skill-cat-title">{cat.category}</h3>
              </div>
              <div className="skill-tags">
                {cat.items.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
              <div className="card-glow" />
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="languages-row animate-on-scroll delay-4">
          <h3 className="lang-title">Languages</h3>
          <div className="lang-items">
            <div className="lang-item">
              <div className="lang-info">
                <span className="lang-name">Arabic</span>
                <span className="lang-level">Native</span>
              </div>
              <div className="lang-bar"><div className="lang-fill" style={{ width: "100%", background: "var(--accent)" }} /></div>
            </div>
            <div className="lang-item">
              <div className="lang-info">
                <span className="lang-name">English</span>
                <span className="lang-level">Very Good</span>
              </div>
              <div className="lang-bar"><div className="lang-fill" style={{ width: "80%", background: "var(--cyan)" }} /></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .skills-section {
          background: var(--bg-secondary);
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 48px;
        }
        .skill-card {
          position: relative;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 32px 28px;
          overflow: hidden;
          transition: var(--transition);
          cursor: default;
        }
        .skill-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: var(--cat-color);
          border-radius: var(--radius-lg) var(--radius-lg) 0 0;
        }
        .skill-card:hover {
          border-color: var(--cat-color);
          transform: translateY(-6px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.25);
        }
        .card-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top left, color-mix(in srgb, var(--cat-color) 8%, transparent), transparent 60%);
          pointer-events: none;
          opacity: 0;
          transition: opacity var(--transition);
        }
        .skill-card:hover .card-glow { opacity: 1; }

        .skill-card-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
        }
        .skill-icon {
          width: 48px; height: 48px;
          border-radius: var(--radius-sm);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .skill-cat-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .skill-tag {
          padding: 5px 12px;
          background: var(--accent-dim);
          color: var(--accent);
          border: 1px solid rgba(108,99,255,0.18);
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 500;
          font-family: 'JetBrains Mono', monospace;
          transition: var(--transition);
        }
        .skill-card:hover .skill-tag {
          background: color-mix(in srgb, var(--cat-color) 12%, transparent);
          color: var(--cat-color);
          border-color: color-mix(in srgb, var(--cat-color) 25%, transparent);
        }

        /* Languages */
        .languages-row {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 32px;
          display: flex;
          align-items: center;
          gap: 40px;
        }
        .lang-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          white-space: nowrap;
          min-width: 100px;
        }
        .lang-items {
          display: flex;
          flex-direction: column;
          gap: 16px;
          flex: 1;
        }
        .lang-item { display: flex; flex-direction: column; gap: 6px; }
        .lang-info { display: flex; justify-content: space-between; }
        .lang-name { font-size: 0.88rem; font-weight: 600; color: var(--text-primary); }
        .lang-level { font-size: 0.78rem; color: var(--text-muted); font-family: 'JetBrains Mono', monospace; }
        .lang-bar {
          height: 5px;
          background: var(--border-light);
          border-radius: 50px;
          overflow: hidden;
        }
        .lang-fill {
          height: 100%;
          border-radius: 50px;
          transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (max-width: 900px) {
          .skills-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .languages-row { flex-direction: column; gap: 20px; }
          .lang-title { min-width: auto; }
        }
      `}</style>
    </section>
  );
}
