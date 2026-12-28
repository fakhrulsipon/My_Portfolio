import { FaCheck, FaCloud, FaLaptopCode, FaRobot } from "react-icons/fa";
import { PILLARS } from "./content";
import SectionHead from "./SectionHead";

const ICONS = [FaLaptopCode, FaRobot, FaCloud];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="x-wrap">
        <SectionHead n="01" label="What I do" title="Build. Automate." dim="Scale.">
          <p className="lead">Scalable software, powered by AI automation.</p>
        </SectionHead>

        <div className="pillars">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <article key={p.title} className={`pillar reveal${p.featured ? " featured" : ""}`} style={{ "--d": `${i * 0.08}s` }}>
                <div className="pillar-top">
                  <span className="pillar-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  {p.featured ? <span className="pillar-tag">Specialty</span> : <span className="pillar-n">{p.number}</span>}
                </div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul>
                  {p.points.map((pt) => (
                    <li key={pt}>
                      <FaCheck aria-hidden="true" />
                      {pt}
                    </li>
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
