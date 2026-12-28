import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { PROFILE, SOCIALS } from "./content";

const ICONS = { GitHub: FaGithub, LinkedIn: FaLinkedinIn, Facebook: FaFacebookF };

export default function Socials({ className = "" }) {
  return (
    <div className={`socials ${className}`}>
      {SOCIALS.map((s) => {
        const Icon = ICONS[s.label];
        return (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${PROFILE.fullName} on ${s.label}`}>
            <Icon aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
