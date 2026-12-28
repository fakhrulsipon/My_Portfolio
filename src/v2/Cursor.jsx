import { useEffect, useRef } from "react";

const HOVER = "a, button, input, textarea, [data-cursor='hover']";

/** Dot + trailing ring + halo. One rAF loop that stops when settled. Off on touch / reduced motion. */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const halo = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const els = [dot.current, ring.current, halo.current];
    els.forEach((el) => (el.style.display = "block"));

    const m = { x: -100, y: -100 };
    const r = { x: -100, y: -100 };
    const h = { x: -100, y: -100 };
    let raf = 0;
    let running = false;

    const loop = () => {
      r.x += (m.x - r.x) * 0.2;
      r.y += (m.y - r.y) * 0.2;
      h.x += (m.x - h.x) * 0.12;
      h.y += (m.y - h.y) * 0.12;
      dot.current.style.transform = `translate3d(${m.x}px, ${m.y}px, 0)`;
      ring.current.style.transform = `translate3d(${r.x}px, ${r.y}px, 0)`;
      halo.current.style.transform = `translate3d(${h.x}px, ${h.y}px, 0)`;
      if (Math.abs(m.x - h.x) + Math.abs(m.y - h.y) < 0.1) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      m.x = e.clientX;
      m.y = e.clientY;
      ring.current.classList.toggle("hover", !!e.target?.closest?.(HOVER));
      els.forEach((el) => el.classList.remove("off"));
      kick();
    };
    const onLeave = () => els.forEach((el) => el.classList.add("off"));

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div ref={halo} className="cursor cursor-halo" style={{ display: "none" }} aria-hidden="true" />
      <div ref={ring} className="cursor cursor-ring" style={{ display: "none" }} aria-hidden="true">
        <i />
      </div>
      <div ref={dot} className="cursor cursor-dot" style={{ display: "none" }} aria-hidden="true" />
    </>
  );
}
