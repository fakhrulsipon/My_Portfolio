import { STRIP } from "./content";

export default function Strip() {
  const row = [...STRIP, ...STRIP];
  return (
    <div className="strip" aria-label="Core skills">
      <div className="strip-track">
        {[0, 1].map((k) => (
          <div className="strip-row" key={k} aria-hidden={k === 1}>
            {row.map((s, i) => (
              <span key={`${k}-${i}`} className={i % 2 ? "strip-item is-muted" : "strip-item"}>
                {s}
                <span className="strip-star" aria-hidden="true">
                  ✳
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
