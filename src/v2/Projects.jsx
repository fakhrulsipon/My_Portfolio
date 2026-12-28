import { FaArrowRight } from "react-icons/fa";
import { PROJECT_CATEGORIES } from "../data/projects";
import SectionHead from "./SectionHead";

const ALL = PROJECT_CATEGORIES.flatMap((c) => c.projects);
const MAX_TECH = 6;

const ArrowUpRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const domainOf = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function ProjectCard({ p, i, featured = false }) {
  const domain = domainOf(p.live);
  const extra = p.tech.length - MAX_TECH;
  return (
    <article className={`pcard reveal${featured ? " featured" : ""}`} style={{ "--d": `${(i % 2) * 0.08}s` }}>
      <a href={p.live} target="_blank" rel="noopener noreferrer" className="pcard-shot" aria-label={`Open ${p.name} live site`}>
        <div className="pcard-bar" aria-hidden="true">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span className="pcard-url">{domain}</span>
        </div>
        <div className="pcard-img">
          <img src={p.image} alt={`${p.name} — ${p.subtitle}`} loading="lazy" decoding="async" />
        </div>
      </a>

      <div className="pcard-body">
        <div className="pcard-top">
          <span className="pcard-index">{String(i + 1).padStart(2, "0")}</span>
          <span className="pcard-kind">{p.tag}</span>
        </div>
        <div className="pcard-title">
          <h3>{p.name}</h3>
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="pcard-go" aria-label={`Visit ${domain}`}>
            <ArrowUpRight size={18} />
          </a>
        </div>
        <p className="pcard-sub">{p.subtitle}</p>
        <p className="pcard-summary">{p.description}</p>
        <ul className="pcard-tags" aria-label={`${p.name} tech stack`}>
          {p.tech.slice(0, MAX_TECH).map((t) => (
            <li key={t}>{t}</li>
          ))}
          {extra > 0 && <li className="more">+{extra}</li>}
        </ul>
        {featured && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="x-btn x-btn-cream pcard-cta">
            Visit {domain} <ArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [first, ...rest] = ALL;
  return (
    <section className="section" id="projects">
      <div className="x-wrap">
        <SectionHead n="02" label="Recent work" title="Featured projects.">
          <p className="lead">
            SaaS platforms, e-commerce stores and business websites I designed, built and shipped — real products, live in
            production.
          </p>
          <span className="count-pill">
            <span className="x-badge-dot" /> {String(ALL.length).padStart(2, "0")} live projects
          </span>
        </SectionHead>

        <ProjectCard p={first} i={0} featured />
        <div className="pgrid">
          {rest.map((p, k) => (
            <ProjectCard key={p.name} p={p} i={k + 1} />
          ))}
        </div>

        <div className="projects-cta reveal">
          <p>Have a SaaS idea or a product in mind? Let&apos;s build it together.</p>
          <a href="#contact" className="x-btn x-btn-ghost">
            Start a project <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
