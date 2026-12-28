import { FaArrowRight, FaDownload } from "react-icons/fa";
import { PROFILE } from "./content";
import Socials from "./Socials";

const d = (s) => ({ "--d": `${s}s` });

export default function Hero() {
  return (
    <section className="x-hero" id="home">
      <div className="glow" style={{ width: 620, height: 620, left: -220, top: -260, background: "rgba(255,59,47,0.2)" }} />
      <div className="glow" style={{ width: 520, height: 520, right: -160, bottom: -200, background: "rgba(255,140,60,0.07)" }} />
      <div className="x-hero-grid" aria-hidden="true" />

      <div className="x-wrap x-hero-inner">
        <div className="x-hero-copy">
          <p className="x-badge x-hero-in" style={d(0.05)}>
            <span className="x-badge-dot" />
            {PROFILE.available}
          </p>

          <h1 className="x-hero-name">
            <span className="line x-hero-in" style={d(0.12)}>
              {PROFILE.firstLine}
            </span>
            <span className="line x-hero-in" style={d(0.2)}>
              {PROFILE.secondLine}
              <span className="accent-dot">.</span>
            </span>
          </h1>

          <p className="x-hero-role x-hero-in" style={d(0.27)}>
            {PROFILE.role} <span>{PROFILE.roleAccent}</span>
          </p>

          <p className="x-hero-tagline x-hero-in" style={d(0.32)}>
            {PROFILE.intro}
          </p>

          <div className="x-hero-actions x-hero-in" style={d(0.38)}>
            <a href="#contact" className="x-btn x-btn-cream">
              Let&apos;s Work Together <FaArrowRight aria-hidden="true" />
            </a>
            <a href={PROFILE.resume} download={PROFILE.resumeName} className="x-btn x-btn-ghost">
              <FaDownload aria-hidden="true" /> Download Resume
            </a>
          </div>

          <div className="x-hero-meta x-hero-in" style={d(0.46)}>
            <dl className="hero-stats">
              {PROFILE.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="hero-stat-value">{s.value}</dd>
                  <dd className="hero-stat-label">{s.label}</dd>
                </div>
              ))}
            </dl>
            <span className="hero-meta-sep" aria-hidden="true" />
            <Socials />
          </div>
        </div>

        <div className="x-hero-photo x-hero-in" style={d(0.25)}>
          <div className="x-hero-photo-glow" aria-hidden="true" />
          <div className="x-hero-photo-back" aria-hidden="true" />
          <div className="x-hero-photo-frame">
            <div className="x-hero-photo-img">
              <img
                src={PROFILE.photo}
                alt={`Portrait of ${PROFILE.fullName}`}
                width={1086}
                height={1002}
                fetchPriority="high"
                decoding="async"
              />
              <i className="vf tl" aria-hidden="true" />
              <i className="vf tr" aria-hidden="true" />
              <i className="vf bl" aria-hidden="true" />
              <i className="vf br" aria-hidden="true" />
            </div>
            <div className="x-hero-photo-caption">
              <div>
                <div className="x-hero-photo-name">{PROFILE.fullName}</div>
                <span className="x-hero-photo-role">Full Stack · AI · Cloud</span>
              </div>
            </div>
          </div>

          {PROFILE.chips.map((c, i) => (
            <span key={c.label} className={`x-hero-photo-chip ${i === 0 ? "one" : "two"}`} aria-hidden="true">
              <b>{c.icon}</b> {c.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
