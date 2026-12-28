import { FaArrowRight, FaDownload, FaRobot } from "react-icons/fa";
import SocialLinks from "../component/SocialLinks";
import { motion as Motion } from "framer-motion";

const STATS = [
  { value: "6+", label: "Years of experience" },
  { value: "100+", label: "Production apps shipped" },
];

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
});

const Hero = () => {

  return (
    <div className="section-shell">
      <div className="section-container flex flex-col-reverse items-center justify-between gap-8 pt-6 pb-4 md:pt-10 md:pb-6 lg:flex-row lg:gap-14 lg:pt-12 lg:pb-8">
      {/* Left Side - Text */}
      <div className="w-full flex-1 text-center lg:flex-[1.2] lg:text-left">
        <Motion.p
          {...rise(0)}
          className="inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/85 py-1.5 pl-1.5 pr-4 text-sm font-medium text-slate-600 shadow-[0_1px_2px_rgba(15,23,42,0.05)] backdrop-blur"
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#FFE7D6] to-[#FFDCE4] text-sm" aria-hidden="true">
            👋
          </span>
          <span>
            Hi, I'm <span className="font-semibold text-[#0F172A]">Fakhrul Islam Sipon</span>
          </span>
        </Motion.p>

        <Motion.h1
          {...rise(0.06)}
          className="mt-6 text-[2rem] font-bold leading-[1.1] tracking-[-0.035em] text-[#0F172A] min-[360px]:text-[2.2rem] sm:text-5xl lg:text-[2.85rem] xl:text-[3.35rem]"
        >
          Senior Full Stack Developer{" "}
          <span className="text-gradient-primary sm:block">& AI Automation Expert</span>
        </Motion.h1>

        <Motion.p
          {...rise(0.12)}
          className="mx-auto mt-6 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base md:text-lg md:leading-8 lg:mx-0"
        >
          6 years of experience and{" "}
          <span className="font-semibold text-[#0F172A]">100+ production web apps</span> delivered. I build
          scalable SaaS products, AI-powered automations and reliable cloud infrastructure.
        </Motion.p>

        <Motion.div
          {...rise(0.18)}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
        >
          <a href="/#contact" className="btn-gradient-pill group w-full gap-2 px-7 py-3.5 sm:w-auto">
            Let's Work Together
            <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <a
            href="/Resume.pdf"
            download="Fakhrul_Islam_Sipon_Resume.pdf"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-3.5 font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition duration-300 hover:-translate-y-0.5 hover:border-[#FF7E29]/50 hover:text-[#E5631A] hover:shadow-[0_12px_28px_-14px_rgba(255,94,75,0.45)] focus-ring sm:w-auto"
          >
            <FaDownload className="text-sm" aria-hidden="true" />
            Download Resume
          </a>
        </Motion.div>

        <Motion.div
          {...rise(0.24)}
          className="mt-10 flex flex-col items-center gap-5 border-t border-slate-200/80 pt-7 sm:flex-row sm:justify-center sm:gap-8 lg:justify-start"
        >
          <dl className="flex items-center gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-3xl font-bold tracking-tight text-[#0F172A]">
                  <span className="text-gradient-primary">{stat.value}</span>
                </dd>
                <dd className="mt-0.5 text-xs font-medium text-slate-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
          <span className="hidden h-12 w-px bg-slate-200 sm:block" aria-hidden="true" />
          <div className="-m-3">
            <SocialLinks />
          </div>
        </Motion.div>
      </div>

      {/* Right Side - Image */}
      <Motion.div
        className="flex flex-1 justify-center md:justify-end"
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
      >
        <div className="group relative mb-6 w-[15rem] min-[360px]:w-[17rem] sm:mb-4 sm:w-[20rem] lg:mb-0 md:w-[22rem] lg:mr-6 xl:w-[24rem]">
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-[#FF7E29]/30 via-[#FF5E4B]/15 to-[#FF3E6C]/30 blur-3xl"
          />
          {/* Dot pattern accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 rounded-2xl bg-[radial-gradient(rgba(255,94,75,0.45)_1.5px,transparent_1.5px)] [background-size:12px_12px] sm:-bottom-8 sm:-right-8"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-2xl bg-[radial-gradient(rgba(15,23,42,0.18)_1.5px,transparent_1.5px)] [background-size:12px_12px]"
          />
          {/* Tilted gradient back plate */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rotate-6 rounded-[2.5rem] bg-gradient-to-br from-[#FF7E29] via-[#FF5E4B] to-[#FF3E6C] shadow-[0_30px_60px_-25px_rgba(255,94,75,0.6)] transition-transform duration-700 ease-out group-hover:rotate-3"
          />

          {/* Portrait card */}
          <div className="relative rounded-[2.5rem] border border-white/80 bg-white p-2.5 shadow-[0_40px_80px_-35px_rgba(15,23,42,0.55)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-b from-slate-100 to-slate-50">
              <img
                src="/Sipon.png"
                alt="Fakhrul Islam Sipon Profile"
                width={1086}
                height={1002}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Soft inner vignette + highlight */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-black/5" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0F172A]/20 to-transparent" />
            </div>
          </div>

          {/* Floating Glass Badge - Top Right */}
          <Motion.div
            className="absolute -right-6 top-8 z-20 hidden items-center gap-2 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#0F172A] shadow-[0_18px_40px_-16px_rgba(15,23,42,0.4)] backdrop-blur-md sm:flex md:-right-10"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF7E29] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF7E29]"></span>
            </span>
            <span className="bg-gradient-to-r from-[#FF7E29] to-[#FF3E6C] bg-clip-text text-transparent font-bold">
              Senior Full Stack Developer
            </span>
          </Motion.div>

          {/* Floating Glass Badge - Bottom Left */}
          <Motion.div
            className="absolute -left-8 bottom-14 z-20 hidden items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 py-2 pl-2 pr-4 text-xs font-semibold text-[#0F172A] shadow-[0_18px_40px_-16px_rgba(15,23,42,0.4)] backdrop-blur-md sm:flex md:-left-12"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#FF7E29] to-[#FF3E6C] text-white shadow-md shadow-[#FF5E4B]/30">
              <FaRobot className="text-xs" aria-hidden="true" />
            </span>
            AI Automation Expert
          </Motion.div>
        </div>
      </Motion.div>
      </div>
    </div>
  );
};

export default Hero;
