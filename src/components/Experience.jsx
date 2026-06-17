import { FiBriefcase, FiCalendar, FiCheckCircle, FiClock } from "react-icons/fi";
import { experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="section exp-section">
      <div className="container">
        <p className="section-label">My Journey</p>
        <h2 className="section-title animate-on-scroll">
          Training &amp; <span className="gradient-text">Experience</span>
        </h2>
        <p className="section-subtitle animate-on-scroll delay-1">
          Intensive, hands-on training that bridged the gap between theory and production-ready code.
        </p>

        <div className="timeline">
          {experience.map((item, i) => (
            <div
              key={item.id}
              className={`timeline-item animate-on-scroll delay-${i + 1}`}
            >
              <div className="timeline-marker">
                <div className={`marker-dot${item.current ? " active" : ""}`}>
                  {item.current ? <FiBriefcase size={14} /> : <FiClock size={14} />}
                </div>
                {i < experience.length - 1 && <div className="timeline-line" />}
              </div>

              <div className={`timeline-card${item.current ? " current" : ""}`}>
                <div className="timeline-card-header">
                  <div className="timeline-meta">
                    <div className="timeline-type-badge">{item.type}</div>
                    <div className="timeline-period">
                      <FiCalendar size={13} />
                      {item.period}
                    </div>
                  </div>
                  {item.current && (
                    <span className="current-badge">
                      <span className="pulse-dot" />
                      Current
                    </span>
                  )}
                </div>

                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-company">@ {item.company}</div>
                <p className="timeline-desc">{item.description}</p>

                {item.highlights && (
                  <ul className="timeline-highlights">
                    {item.highlights.map((hl, j) => (
                      <li key={j} className="highlight-item">
                        <FiCheckCircle size={14} className="check-icon" />
                        {hl}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .exp-section { background: var(--bg-secondary); }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: 0;
          max-width: 820px;
        }

        .timeline-item {
          display: grid;
          grid-template-columns: 56px 1fr;
          gap: 24px;
          position: relative;
        }

        .timeline-marker {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 24px;
        }

        .marker-dot {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: var(--bg-card);
          border: 2px solid var(--border-light);
          display: flex; align-items: center; justify-content: center;
          color: var(--text-muted);
          flex-shrink: 0;
          z-index: 1;
          transition: var(--transition);
        }
        .marker-dot.active {
          background: var(--accent-dim);
          border-color: var(--accent);
          color: var(--accent);
          box-shadow: 0 0 0 6px var(--accent-dim), var(--shadow-glow);
        }

        .timeline-line {
          flex: 1;
          width: 2px;
          background: linear-gradient(to bottom, var(--accent), transparent);
          margin-top: 8px;
          opacity: 0.3;
          min-height: 40px;
        }

        .timeline-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 28px;
          margin-bottom: 24px;
          transition: var(--transition);
          position: relative;
          overflow: hidden;
        }
        .timeline-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--gradient-card);
          opacity: 0;
          transition: opacity var(--transition);
        }
        .timeline-card:hover { border-color: var(--border); transform: translateX(4px); }
        .timeline-card:hover::before { opacity: 1; }
        .timeline-card.current {
          border-color: rgba(108,99,255,0.3);
          background: linear-gradient(135deg, var(--bg-card) 0%, rgba(108,99,255,0.05) 100%);
        }

        .timeline-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 16px;
          flex-wrap: wrap;
          gap: 10px;
        }
        .timeline-meta { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }

        .timeline-type-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 12px;
          background: var(--accent-dim);
          color: var(--accent);
          border-radius: 50px;
          border: 1px solid rgba(108,99,255,0.2);
        }
        .timeline-period {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .current-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--green);
          background: rgba(16,185,129,0.1);
          padding: 4px 12px;
          border-radius: 50px;
          border: 1px solid rgba(16,185,129,0.2);
        }
        .pulse-dot {
          width: 6px; height: 6px;
          background: var(--green);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .timeline-role {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 4px;
        }
        .timeline-company {
          font-size: 0.88rem;
          color: var(--accent);
          font-weight: 500;
          margin-bottom: 14px;
        }
        .timeline-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.8;
          margin-bottom: 18px;
        }

        .timeline-highlights { display: flex; flex-direction: column; gap: 8px; }
        .highlight-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
        .check-icon { color: var(--accent); flex-shrink: 0; margin-top: 2px; }

        @media (max-width: 600px) {
          .timeline-item { grid-template-columns: 40px 1fr; gap: 14px; }
          .marker-dot { width: 32px; height: 32px; }
        }
      `}</style>
    </section>
  );
}
