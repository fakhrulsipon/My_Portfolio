import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { PROFILE } from "./content";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
];

/** Floating frosted pill nav + accent progress line. Hides on scroll down. */
export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef(null);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        if (y > last) setOpen(false);
        last = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="x-progress" ref={bar} aria-hidden="true" />
      <header className={`nav${hidden ? " is-hidden" : ""}${open ? " is-open" : ""}`}>
        <nav className="nav-inner" aria-label="Main">
          <a href="#home" className="nav-name" aria-label={`${PROFILE.fullName}, back to top`}>
            <Logo />
          </a>
          <div className="nav-links">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="x-link">
                {l.label}
              </a>
            ))}
            <a href="#contact" className="x-btn x-btn-cream nav-cta">
              Let&apos;s talk
            </a>
            <button
              type="button"
              className="nav-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
        <div className="nav-sheet" onClick={(e) => e.target.closest("a") && setOpen(false)}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href={PROFILE.resume} download={PROFILE.resumeName}>
            Download Resume
          </a>
        </div>
      </header>
    </>
  );
}
