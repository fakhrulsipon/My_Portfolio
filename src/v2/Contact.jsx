import { useRef, useState } from "react";
import { FaCheck, FaCopy, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { CONTACT, EMAILJS } from "./content";

// EmailJS and SweetAlert2 are only fetched when the form is submitted.
const loadSwal = () => import("sweetalert2").then((m) => m.default);

const ArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

function Row({ icon, label, value, href, action, external, tone }) {
  const Icon = icon;
  return (
    <a className="crow" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      <span className={`crow-icon${tone ? ` ${tone}` : ""}`}>
        <Icon aria-hidden="true" />
      </span>
      <span className="crow-text">
        <span className="crow-label">{label}</span>
        <span className="crow-value">{value}</span>
      </span>
      <span className="crow-btn">
        <span className="crow-btn-text">{action}</span> <ArrowUpRight />
      </span>
    </a>
  );
}

export default function Contact() {
  const form = useRef(null);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = CONTACT.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const [{ default: emailjs }, Swal] = await Promise.all([import("@emailjs/browser"), loadSwal()]);
      try {
        await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form.current, { publicKey: EMAILJS.publicKey });
        form.current.reset();
        setStatus("sent");
        Swal.fire({ icon: "success", title: "Message Sent!", text: "Your message has been sent successfully.", confirmButtonColor: "#121110" });
        setTimeout(() => setStatus("idle"), 3500);
      } catch (error) {
        console.error("EmailJS failed:", error?.text ?? error);
        setStatus("idle");
        Swal.fire({ icon: "error", title: "Failed!", text: "Something went wrong. Please try again.", confirmButtonColor: "#ff3b2f" });
      }
    } catch (error) {
      console.error(error);
      setStatus("idle");
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="x-wrap">
        <div className="contact-card cc-split reveal">
          <div className="contact-glow" aria-hidden="true" />

          <div className="contact-head">
            <span className="eyebrow dark">
              <b>05</b> — Get in touch
            </span>
            <h2 className="h2 contact-title">
              Let&apos;s work
              <br />
              together<span className="accent-dot">.</span>
            </h2>
            <p className="contact-lead">Prefer a direct line? Reach me on any of these channels.</p>

            <div className="contact-rows">
              <div className="crow">
                <span className="crow-icon">
                  <FaEnvelope aria-hidden="true" />
                </span>
                <span className="crow-text">
                  <span className="crow-label">Email</span>
                  <a href={`mailto:${CONTACT.email}`} className="crow-value crow-email">
                    {CONTACT.email.split("@")[0]}@<wbr />{CONTACT.email.split("@")[1]}
                  </a>
                </span>
                <button type="button" className="crow-btn" onClick={copy} aria-label={copied ? "Email copied" : "Copy email"}>
                  {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
                  <span className="crow-btn-text">{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <Row icon={FaWhatsapp} tone="wa" label="WhatsApp" value={CONTACT.phoneDisplay} href={CONTACT.whatsapp} action="Chat" external />
              <Row icon={FaPhoneAlt} label="Phone" value={CONTACT.phoneDisplay} href={CONTACT.phoneHref} action="Call" />
              <Row icon={FaMapMarkerAlt} label="Location" value={CONTACT.location} href={CONTACT.locationHref} action="Map" external />
            </div>
          </div>

          <form ref={form} onSubmit={sendEmail} className="cform">
            <p className="cform-title">Send a message</p>
            <div className="cform-row">
              <label className="cfield">
                <span>Your name</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label className="cfield">
                <span>Your email</span>
                <input type="email" name="email" autoComplete="email" inputMode="email" required />
              </label>
            </div>
            <label className="cfield cfield-grow">
              <span>Your message</span>
              <textarea name="message" rows={6} required />
            </label>
            <button type="submit" className="cform-send" disabled={status === "sending"} aria-live="polite">
              {status === "sending" ? (
                <>
                  <span className="spin" aria-hidden="true" /> Sending…
                </>
              ) : status === "sent" ? (
                <>
                  <FaCheck aria-hidden="true" /> Message sent
                </>
              ) : (
                <>
                  Send message <FaPaperPlane aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
