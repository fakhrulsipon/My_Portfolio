import {
  FaArrowRight,
  FaArrowUp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";

const CONTACTS = [
  {
    label: "Email",
    value: "fakhrulislamsipon@gmail.com",
    href: "mailto:fakhrulislamsipon@gmail.com",
    icon: FaEnvelope,
    action: "Send an email",
  },
  {
    label: "Phone",
    value: "+8801823461697",
    href: "tel:+8801823461697",
    icon: FaPhoneAlt,
    action: "Call now",
  },
  {
    label: "WhatsApp",
    value: "+8801823461697",
    href: "https://wa.me/8801823461697",
    icon: FaWhatsapp,
    action: "Start a chat",
    external: true,
  },
  {
    label: "Location",
    value: "Dhaka, Bangladesh",
    href: "https://www.google.com/maps/search/?api=1&query=Dhaka%2C+Bangladesh",
    icon: FaMapMarkerAlt,
    action: "Open in Maps",
    external: true,
  },
];

/** One contact channel: an open row (gradient icon + label + value + action), no card. */
const ContactItem = ({ label, value, href, icon, action, external }) => {
  const Icon = icon;
  return (
    <li className="min-w-0">
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex min-w-0 items-center gap-4 rounded-2xl py-5 focus-ring xl:flex-col xl:items-start xl:gap-5 xl:px-7 xl:py-3"
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#FF7E29] via-[#FF5E4B] to-[#FF3E6C] text-lg text-white shadow-[0_10px_22px_-10px_rgba(255,94,75,0.8)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]">
          <Icon aria-hidden="true" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">{label}</span>
          <span className="mt-1 block text-[13px] font-semibold text-[#0F172A] [overflow-wrap:anywhere] min-[360px]:text-[15px] sm:text-base">
            {value}
          </span>
          <span className="mt-2 hidden items-center gap-1.5 text-xs font-semibold text-[#F2542D] xl:inline-flex">
            {action}
            <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </span>

        <FaArrowRight
          aria-hidden="true"
          className="shrink-0 text-sm text-slate-300 transition-[color,transform] duration-300 group-hover:translate-x-1 group-hover:text-[#F2542D] xl:hidden"
        />
      </a>
    </li>
  );
};

const Footer = () => {
  return (
    <footer className="section-shell pb-[max(2rem,env(safe-area-inset-bottom))] pt-2 text-[#0F172A] md:pt-6">
      <div className="section-container">
        {/* Direct contact */}
        <div className="mb-6 text-center md:mb-8">
          <span className="section-badge">📞 DIRECT CONTACT</span>
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl md:text-5xl">
            Contact Information
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
            Prefer a direct line? Reach me on any of these channels.
          </p>
        </div>

        <ul className="mx-auto grid max-w-md grid-cols-1 divide-y divide-slate-200/80 border-y border-slate-200/80 sm:max-w-3xl sm:grid-cols-2 sm:gap-x-12 sm:divide-y-0 sm:py-2 xl:max-w-none xl:grid-cols-[1.4fr_1fr_1fr_1fr] xl:gap-x-0 xl:divide-x xl:py-8">
          {CONTACTS.map((c) => (
            <ContactItem key={c.label} {...c} />
          ))}
        </ul>

        {/* Footer bottom */}
        <div className="mx-auto mt-14 max-w-6xl md:mt-16">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300/80 to-transparent" />
          <div className="flex flex-wrap items-center justify-between gap-y-6 pt-6 md:flex-nowrap md:gap-5">
            <a href="#home" aria-label="Back to top" className="rounded-2xl focus-ring">
              <Logo size="sm" showName />
            </a>

            {/* Mobile: social icons get their own centered row below logo + back-to-top */}
            <div className="order-last flex w-full justify-center md:order-none md:w-auto">
              <SocialLinks />
            </div>

            <a
              href="#home"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-600 shadow-xs transition duration-300 hover:border-[#FF7E29]/50 hover:text-[#FF7E29] focus-ring sm:px-4 sm:text-xs"
            >
              Back to top
              <FaArrowUp className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <p className="mt-6 text-center text-xs font-medium text-slate-500 sm:text-sm">
            © {new Date().getFullYear()} Fakhrul Islam Sipon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
