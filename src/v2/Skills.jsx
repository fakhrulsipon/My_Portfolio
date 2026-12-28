import { FaCloud, FaLaptopCode, FaRobot, FaServer, FaTools } from "react-icons/fa";
import { SKILL_GROUPS } from "./content";
import SectionHead from "./SectionHead";

const ICONS = { "AI & Automation": FaRobot, "Front-End": FaLaptopCode, "Back-End": FaServer, "DevOps & Cloud": FaCloud, Tools: FaTools };

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="x-wrap">
        <SectionHead n="04" label="Tech stack" title="Skills &" dim="tech stack.">
          <p className="lead">The tools I use to design, build, automate and ship.</p>
        </SectionHead>

        <div className="bento">
          {SKILL_GROUPS.map((g, i) => {
            const Icon = ICONS[g.title];
            return (
              <article key={g.title} className={`bento-card reveal${g.featured ? " featured" : ""}`} style={{ "--d": `${(i % 3) * 0.06}s` }}>
                <div className="pillar-top">
                  <span className="pillar-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  {g.featured ? (
                    <span className="pillar-tag">Specialty</span>
                  ) : (
                    <span className="bento-count">{String(g.items.length).padStart(2, "0")} skills</span>
                  )}
                </div>
                <h3>{g.title}</h3>
                {g.description && <p>{g.description}</p>}
                <ul className="pcard-tags" aria-label={`${g.title} skills`}>
                  {g.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
