import { FiAward, FiBook } from "react-icons/fi";
import { certifications, education } from "../data/portfolioData";

export default function Certifications() {
  return (
    <section id="certifications" className="section cert-section">
      <div className="container">
        <div className="cert-edu-grid">
          {/* Certifications */}
          <div>
            <p className="section-label">Achievements</p>
            <h2 className="section-title animate-on-scroll">
              <span className="gradient-text">Certifications</span>
            </h2>
            <div className="cert-list">
              {certifications.map((cert, i) => (
                <div
                  key={cert.id}
                  className={`cert-card animate-on-scroll delay-${i + 1}`}
                  style={{ "--cert-color": cert.color }}
                >
                  <div className="cert-icon-wrap">
                    <FiAward size={26} />
                  </div>
                  <div className="cert-info">
                    <h3 className="cert-title">{cert.title}</h3>
                    <div className="cert-meta">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <span className="cert-dot">·</span>
                      <span className="cert-year">{cert.year}</span>
                    </div>
                  </div>
                  <div className="cert-badge">Verified</div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <p className="section-label">Academic</p>
            <h2 className="section-title animate-on-scroll">
              <span className="gradient-text">Education</span>
            </h2>
            {education.map((edu, i) => (
              <div key={i} className={`edu-card animate-on-scroll delay-${i + 1}`}>
                <div className="edu-icon-wrap">
                  <FiBook size={26} />
                </div>
                <div className="edu-content">
                  <div className="edu-status">{edu.status} · {edu.year}</div>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <div className="edu-institution">{edu.institution}</div>
                  <div className="edu-location">{edu.location}</div>
                  <div className="edu-period">{edu.period}</div>
                </div>
                <div className="edu-gpa-badge">
                  <span className="gpa-label">CS</span>
                  <span className="gpa-sub">Major</span>
                </div>
              </div>
            ))}

            {/* Info card */}
            <div className="info-card animate-on-scroll delay-2">
              <div className="info-icon">🎯</div>
              <div className="info-text">
                <strong>Combining academics with real-world practice.</strong>
                <p>While studying CS at HTI, I've been simultaneously completing intensive frontend training at Route Academy — because theory alone doesn't ship products.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cert-section { background: var(--bg-primary); }
        .cert-edu-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }

        /* ── Certs ── */
        .cert-list { display: flex; flex-direction: column; gap: 16px; }

        .cert-card {
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 22px 24px;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          transition: var(--transition);
          position: relative;
          overflow: hidden;
        }
        .cert-card::before {
          content: '';
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 3px;
          background: var(--cert-color);
          border-radius: 0 2px 2px 0;
        }
        .cert-card:hover {
          border-color: var(--cert-color);
          transform: translateX(4px);
          box-shadow: var(--shadow-md);
        }

        .cert-icon-wrap {
          width: 50px; height: 50px;
          border-radius: var(--radius-md);
          background: color-mix(in srgb, var(--cert-color) 12%, transparent);
          color: var(--cert-color);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .cert-info { flex: 1; }
        .cert-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 5px;
        }
        .cert-meta {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .cert-issuer { font-weight: 500; color: var(--text-secondary); }
        .cert-dot { color: var(--text-muted); }

        .cert-badge {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 10px;
          background: rgba(16,185,129,0.1);
          color: var(--green);
          border: 1px solid rgba(16,185,129,0.2);
          border-radius: 50px;
          flex-shrink: 0;
        }

        /* ── Education ── */
        .edu-card {
          display: flex;
          gap: 18px;
          padding: 28px;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          margin-bottom: 20px;
          transition: var(--transition);
          position: relative;
          overflow: hidden;
        }
        .edu-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--gradient-card);
          opacity: 0;
          transition: opacity var(--transition);
        }
        .edu-card:hover { border-color: var(--accent); box-shadow: var(--shadow-md); }
        .edu-card:hover::after { opacity: 1; }

        .edu-icon-wrap {
          width: 52px; height: 52px;
          background: var(--accent-dim);
          color: var(--accent);
          border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .edu-content { flex: 1; position: relative; z-index: 1; }
        .edu-status {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          color: var(--accent);
          font-weight: 600;
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .edu-degree {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 6px;
        }
        .edu-institution {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 3px;
        }
        .edu-location, .edu-period {
          font-size: 0.78rem;
          color: var(--text-muted);
          font-family: 'JetBrains Mono', monospace;
        }
        .edu-gpa-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 52px; height: 52px;
          background: var(--gradient-hero);
          border-radius: var(--radius-md);
          flex-shrink: 0;
          position: relative; z-index: 1;
        }
        .gpa-label {
          font-family: 'Syne', sans-serif;
          font-size: 0.9rem;
          font-weight: 800;
          color: #fff;
          line-height: 1;
        }
        .gpa-sub { font-size: 0.55rem; color: rgba(255,255,255,0.7); }

        .info-card {
          display: flex;
          gap: 16px;
          padding: 22px;
          background: var(--accent-dim);
          border: 1px solid rgba(108,99,255,0.2);
          border-radius: var(--radius-md);
        }
        .info-icon { font-size: 1.4rem; flex-shrink: 0; }
        .info-text strong { display: block; font-size: 0.88rem; color: var(--text-primary); margin-bottom: 6px; }
        .info-text p { font-size: 0.82rem; color: var(--text-secondary); line-height: 1.7; }

        @media (max-width: 900px) {
          .cert-edu-grid { grid-template-columns: 1fr; gap: 60px; }
        }
      `}</style>
    </section>
  );
}
