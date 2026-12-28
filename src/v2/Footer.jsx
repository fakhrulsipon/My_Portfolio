import { PROFILE } from "./content";
import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="x-footer">
      <div className="x-wrap x-footer-row">
        <span>
          © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
        </span>
        <Socials className="footer-socials" />
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
