import { useEffect } from "react";

/** Adds `.in` to every `.reveal` element as it scrolls into view. */
export default function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    document.querySelectorAll(".v2 .reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
