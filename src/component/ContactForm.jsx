import { useRef, useState } from "react";
import { FaUser, FaEnvelope, FaCommentDots, FaPaperPlane, FaCheck } from "react-icons/fa";
import LazyLottie from "./LazyLottie";

const EMAILJS = {
    serviceId: "service_g8d4cfd",
    templateId: "template_4szcvmj",
    publicKey: "dWdSuk3nDC-gqpGJR",
};

// Code-split: the animation JSON, EmailJS and SweetAlert2 are only fetched when needed.
const loadContactAnimation = () => import("../assets/contact-form.json");
const loadSwal = () => import("sweetalert2").then((m) => m.default);

const Field = ({ as = "input", icon, label, className = "", ...props }) => {
    const Tag = as;
    const Icon = icon;
    const isTextarea = as === "textarea";

    return (
        <div className={`group relative ${className}`}>
            <Tag
                {...props}
                placeholder=" "
                className={`peer block w-full rounded-2xl border border-slate-200 bg-white pl-12 pr-4 text-base font-medium text-[#0F172A] sm:text-[15px] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)] outline-none transition-[border-color,background-color,box-shadow] duration-300 ease-out placeholder:text-transparent hover:border-slate-300 focus:border-[#FF7E29]/70 focus:bg-white focus:shadow-[0_0_0_4px_rgba(255,126,41,0.12),0_10px_30px_-12px_rgba(255,94,75,0.35)] ${isTextarea ? "min-h-[9.5rem] resize-none pb-3 pt-7" : "h-14 pb-2 pt-6"
                    }`}
            />
            <Icon
                aria-hidden="true"
                className={`pointer-events-none absolute left-4 text-[15px] text-slate-400 transition-colors duration-300 peer-focus:text-[#FF7E29] ${isTextarea ? "top-[1.15rem]" : "top-1/2 -translate-y-1/2"
                    }`}
            />
            <label
                htmlFor={props.id}
                className={`pointer-events-none absolute left-12 origin-left text-slate-500 transition-all duration-200 ease-out
                    top-2 text-[11px] font-semibold uppercase tracking-wider
                    peer-placeholder-shown:text-[15px] peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal
                    peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-[#FF7E29]
                    ${isTextarea ? "peer-placeholder-shown:top-4" : "peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-focus:translate-y-0"}`}
            >
                {label}
            </label>
        </div>
    );
};

const ContactForm = () => {
    const form = useRef(null);
    const [status, setStatus] = useState("idle"); // idle | sending | sent

    const sendEmail = async (e) => {
        e.preventDefault();
        if (status === "sending") return;
        setStatus("sending");

        try {
            const [{ default: emailjs }, Swal] = await Promise.all([
                import("@emailjs/browser"),
                loadSwal(),
            ]);
            try {
                await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form.current, {
                    publicKey: EMAILJS.publicKey,
                });
                form.current.reset();
                setStatus("sent");
                Swal.fire({
                    icon: "success",
                    title: "Message Sent!",
                    text: "Your message has been sent successfully.",
                    confirmButtonColor: "#FF7E29",
                });
                setTimeout(() => setStatus("idle"), 3500);
            } catch (error) {
                console.error("EmailJS failed:", error?.text ?? error);
                setStatus("idle");
                Swal.fire({
                    icon: "error",
                    title: "Failed!",
                    text: "Something went wrong. Please try again.",
                    confirmButtonColor: "#ef4444",
                });
            }
        } catch (error) {
            // Chunk failed to load (offline, etc.)
            console.error(error);
            setStatus("idle");
        }
    };

    return (
        <div className="section-shell pt-8 pb-14 md:pt-12 md:pb-20">
            <div className="section-container">
                <div className="mx-auto mb-8 max-w-2xl text-center md:mb-12">
                    <span className="section-badge">📬 GET IN TOUCH</span>
                    <h2 className="mt-1 text-3xl font-semibold sm:text-4xl tracking-tight text-[#0F172A] md:text-5xl">
                        Let's <span className="text-gradient-primary">Work Together</span>
                    </h2>
                </div>

                {/* Open two-column layout: no enclosing card, a hairline divides the columns on desktop */}
                <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-0">
                    {/* Left: illustration + intro */}
                    <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-md lg:mx-0 lg:max-w-none lg:pr-16">
                        <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-6 -z-10 h-56 rounded-full bg-gradient-to-tr from-[#FF7E29]/15 via-[#FF5E4B]/10 to-[#FF3E6C]/15 blur-3xl" />
                        <LazyLottie
                            load={loadContactAnimation}
                            aspectRatio="16 / 9"
                            className="relative"
                            label="Contact illustration"
                        />
                    </div>

                    {/* Right: form */}
                    <div className="mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none lg:border-l lg:border-slate-200/80 lg:py-6 lg:pl-16">
                        <form ref={form} onSubmit={sendEmail} className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <Field id="cf-name" type="text" name="name" label="Your Name" icon={FaUser} autoComplete="name" required />
                                <Field id="cf-email" type="email" name="email" label="Your Email" icon={FaEnvelope} autoComplete="email" inputMode="email" required />
                            </div>
                            <Field id="cf-message" as="textarea" name="message" label="Your Message" icon={FaCommentDots} rows={5} required />

                            <button
                                type="submit"
                                disabled={status === "sending"}
                                aria-live="polite"
                                className="group/btn relative flex h-14 w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#FF7E29] via-[#FF5E4B] to-[#FF3E6C] px-6 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_-10px_rgba(255,94,75,0.6)] transition-[transform,box-shadow,filter] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-12px_rgba(255,62,108,0.65)] active:translate-y-0 active:scale-[0.99] disabled:cursor-wait disabled:opacity-90 focus-ring cursor-pointer"
                            >
                                {/* Light sweep on hover */}
                                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-[left,opacity] duration-700 ease-out group-hover/btn:left-[110%] group-hover/btn:opacity-100" />
                                {status === "sending" ? (
                                    <>
                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                        Sending…
                                    </>
                                ) : status === "sent" ? (
                                    <>
                                        <FaCheck /> Message Sent
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <FaPaperPlane className="transition-transform duration-300 ease-out group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-1" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;
