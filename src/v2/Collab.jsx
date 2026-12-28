import { useEffect, useState } from "react";
import { PROFILE } from "./content";

/** Glossy black "let's collab" pill, fixed bottom centre. Hidden while the contact section or footer is on screen. */
export default function Collab() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let ready = false;
    const visible = new Set();
    const sync = () => setShow(ready && visible.size === 0);
    const t = setTimeout(() => {
      ready = true;
      sync();
    }, 2200);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        sync();
      },
      { threshold: 0.01 }
    );
    [document.getElementById("contact"), document.querySelector(".v2 .x-footer")].forEach((el) => el && io.observe(el));
    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, []);

  return (
    <div className={`collab${show ? " show" : ""}`}>
      <a href="#contact" aria-label="Let's collaborate: go to contact" tabIndex={show ? 0 : -1}>
        <span className="collab-avatar">
          <img src={PROFILE.photo} alt="" width={34} height={34} />
          <span className="collab-live" />
        </span>
        let&apos;s collab
      </a>
    </div>
  );
}
