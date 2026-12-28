import { useState } from "react";
import { EXPERIENCE, EXPERIENCE_STATS } from "./content";
import SectionHead from "./SectionHead";

const VISIBLE = 4;

function Role({ exp, i }) {
  const [open, setOpen] = useState(false);
  const bullets = open ? exp.bullets : exp.bullets.slice(0, VISIBLE);
  const hidden = exp.bullets.length - VISIBLE;

  return (
    <li className={`role reveal${exp.isCurrent ? " current" : ""}`} style={{ "--d": `${i * 0.06}s` }}>
      <div className="role-when">
        <span className="role-dot" aria-hidden="true" />
        <span className="role-date">{exp.duration}</span>
        <span className="role-badge">{exp.periodBadge}</span>
      </div>

      <div className="role-card">
        <div className="role-head">
          <div>
            <h3>{exp.role}</h3>
            <p className="role-company">{exp.company}</p>
          </div>
          {exp.isCurrent && (
            <span className="role-active">
              <span className="x-badge-dot" /> Active
            </span>
          )}
        </div>
        <p className="role-summary">{exp.summary}</p>
        <ul className="role-bullets">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {hidden > 0 && (
          <button type="button" className="role-more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? "Show less" : `Show all (+${hidden})`}
          </button>
        )}
        <ul className="pcard-tags role-skills" aria-label={`${exp.role} skills`}>
          {exp.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="x-wrap">
        <SectionHead n="03" label="Experience" title="Where I've" dim="built and shipped.">
          <dl className="exp-stats">
            {EXPERIENCE_STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="hero-stat-value">{s.value}</dd>
                <dd className="hero-stat-label">{s.label}</dd>
              </div>
            ))}
          </dl>
        </SectionHead>

        <ol className="roles">
          {EXPERIENCE.map((exp, i) => (
            <Role key={`${exp.company}-${exp.duration}`} exp={exp} i={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
