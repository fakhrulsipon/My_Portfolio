/** Numbered eyebrow + big headline + optional side text. */
export default function SectionHead({ n, label, title, dim, children }) {
  return (
    <div className="section-head">
      <div className="reveal">
        <span className="eyebrow">
          <b>{n}</b> — {label}
        </span>
        <h2 className="h2">
          {title}
          {dim && (
            <>
              <br />
              <span className="dim">{dim}</span>
            </>
          )}
        </h2>
      </div>
      {children && (
        <div className="section-aside reveal" style={{ "--d": "0.1s" }}>
          {children}
        </div>
      )}
    </div>
  );
}
