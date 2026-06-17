import { useState } from "react";
import {
  FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub,
  FiSend, FiCheckCircle
} from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = form;
    const body = `Hi Ahmed,%0A%0AMy name is ${name} (${email}).%0A%0A${message}`;
    window.open(`mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${body}`);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const contacts = [
    { icon: <FiMail size={18} />, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <FiPhone size={18} />, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, "")}` },
    { icon: <FiMapPin size={18} />, label: "Location", value: personalInfo.location, href: null },
    { icon: <FiLinkedin size={18} />, label: "LinkedIn", value: "a7med-sab3", href: personalInfo.linkedin },
    { icon: <FiGithub size={18} />, label: "GitHub", value: "a7medsab3", href: personalInfo.github },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <p className="section-label">Get In Touch</p>
        <h2 className="section-title animate-on-scroll">
          Let's <span className="gradient-text">Work Together</span>
        </h2>
        <p className="section-subtitle animate-on-scroll delay-1">
          I'm actively looking for my first role as a Junior Frontend Developer. If you have an opportunity, a project, or just want to say hi — my inbox is open.
        </p>

        <div className="contact-grid">
          {/* Left — Info */}
          <div className="contact-info animate-on-scroll">
            <div className="contact-card">
              <h3 className="contact-card-title">Contact Details</h3>
              <div className="contact-items">
                {contacts.map((c, i) => (
                  <div key={i} className="contact-item">
                    <div className="contact-item-icon">{c.icon}</div>
                    <div className="contact-item-content">
                      <div className="contact-item-label">{c.label}</div>
                      {c.href ? (
                        <a href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="contact-item-value link">
                          {c.value}
                        </a>
                      ) : (
                        <span className="contact-item-value">{c.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="availability-card animate-on-scroll delay-2">
              <div className="avail-header">
                <span className="avail-dot" />
                <span className="avail-status">Available for opportunities</span>
              </div>
              <p className="avail-text">
                Looking for a Junior Frontend Developer role — open to remote, hybrid, or on-site positions in Egypt or abroad.
              </p>
              <div className="avail-tags">
                <span className="avail-tag">Full-time</span>
                <span className="avail-tag">Remote OK</span>
                <span className="avail-tag">Junior Level</span>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="contact-form-wrap animate-on-scroll delay-2">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 className="form-title">Send a Message</h3>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Your Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="john@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-input"
                  placeholder="Job opportunity at..."
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-input form-textarea"
                  placeholder="Hi Ahmed, I came across your portfolio and wanted to..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>

              <button type="submit" className={`btn btn-primary form-submit${sent ? " sent" : ""}`}>
                {sent ? (
                  <><FiCheckCircle size={17} /> Message Sent!</>
                ) : (
                  <><FiSend size={17} /> Send Message</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section { background: var(--bg-secondary); }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 40px;
          align-items: start;
        }

        /* ── Info ── */
        .contact-card {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-lg);
          padding: 32px;
          margin-bottom: 20px;
        }
        .contact-card-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 24px;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--border-light);
        }
        .contact-items { display: flex; flex-direction: column; gap: 18px; }
        .contact-item { display: flex; align-items: flex-start; gap: 14px; }
        .contact-item-icon {
          width: 40px; height: 40px;
          border-radius: var(--radius-sm);
          background: var(--accent-dim);
          color: var(--accent);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .contact-item-content { display: flex; flex-direction: column; gap: 2px; }
        .contact-item-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); font-family: 'JetBrains Mono', monospace; }
        .contact-item-value { font-size: 0.88rem; font-weight: 500; color: var(--text-primary); }
        .contact-item-value.link { color: var(--accent); transition: var(--transition); }
        .contact-item-value.link:hover { color: var(--cyan); }

        .availability-card {
          background: linear-gradient(135deg, rgba(108,99,255,0.08), rgba(0,212,255,0.04));
          border: 1px solid rgba(108,99,255,0.2);
          border-radius: var(--radius-lg);
          padding: 24px;
        }
        .avail-header {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 10px;
        }
        .avail-dot {
          width: 8px; height: 8px;
          background: var(--green);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        .avail-status { font-size: 0.88rem; font-weight: 600; color: var(--green); }
        .avail-text { font-size: 0.83rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 14px; }
        .avail-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .avail-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          font-weight: 500;
          padding: 4px 10px;
          background: var(--accent-dim);
          color: var(--accent);
          border: 1px solid rgba(108,99,255,0.2);
          border-radius: 50px;
        }

        /* ── Form ── */
        .contact-form-wrap {
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-xl);
          padding: 36px;
        }
        .form-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 28px;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }
        .form-group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 18px; }
        .form-label { font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); }
        .form-input {
          padding: 13px 16px;
          background: var(--bg-secondary);
          border: 1.5px solid var(--border-light);
          border-radius: var(--radius-md);
          color: var(--text-primary);
          font-size: 0.9rem;
          font-family: 'Inter', sans-serif;
          transition: border-color var(--transition), box-shadow var(--transition);
          outline: none;
          resize: none;
        }
        .form-input::placeholder { color: var(--text-muted); }
        .form-input:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 4px var(--accent-dim);
        }
        .form-textarea { min-height: 120px; resize: vertical; }

        .form-submit {
          width: 100%;
          justify-content: center;
          font-size: 0.95rem;
          margin-top: 4px;
        }
        .form-submit.sent { background: linear-gradient(135deg, var(--green), #0d9488); }

        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr; }
          .contact-form-wrap { padding: 24px 20px; }
        }
      `}</style>
    </section>
  );
}
