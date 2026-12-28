import { FaDownload } from "react-icons/fa";
import Logo from "./Logo";

const Navbar = () => {

  const Links = (
    <>
      <li>
        <a className="rounded-full px-4 py-2 text-sm font-semibold transition duration-300 hover:bg-slate-100 hover:text-[#FF7E29]" href="/#home">Home</a>
      </li>
      <li>
        <a className="rounded-full px-4 py-2 text-sm font-semibold transition duration-300 hover:bg-slate-100 hover:text-[#FF7E29]" href="/#skills">Skills</a>
      </li>
      <li>
        <a className="rounded-full px-4 py-2 text-sm font-semibold transition duration-300 hover:bg-slate-100 hover:text-[#FF7E29]" href="/#experience">Experience</a>
      </li>
      <li>
        <a className="rounded-full px-4 py-2 text-sm font-semibold transition duration-300 hover:bg-slate-100 hover:text-[#FF7E29]" href="/#projects">Projects</a>
      </li>
      <li>
        <a className="rounded-full px-4 py-2 text-sm font-semibold transition duration-300 hover:bg-slate-100 hover:text-[#FF7E29]" href="/#contact">Contact</a>
      </li>
    </>
  );

  return (
    <div className="navbar fixed top-0 z-50 min-h-14 border-b border-slate-200/80 bg-white/90 px-3 pt-[env(safe-area-inset-top)] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] shadow-[0_4px_25px_rgba(15,23,42,0.05)] backdrop-blur-xl sm:min-h-16 sm:px-4 md:px-8 lg:px-20 text-[#0F172A]">
      <div className="navbar-start w-auto min-w-0 flex-1 gap-2 sm:gap-3 lg:w-1/2 lg:flex-initial">
        <a href="/#home" className="flex min-w-0 items-center">
          <span className="sm:hidden"><Logo size="sm" showName={true} /></span>
          <span className="hidden sm:block"><Logo size="md" showName={true} /></span>
        </a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal rounded-full border border-slate-200/80 bg-slate-100/60 px-2 text-[#0F172A] shadow-inner shadow-slate-200/40">
          {Links}
        </ul>
      </div>

      {/* Buttons */}
      <div className="navbar-end w-auto flex-none items-center lg:w-1/2 lg:flex-initial">
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          <a
            href="/Resume.pdf"
            download="Fakhrul_Islam_Sipon_Resume.pdf"
            className="group relative hidden items-center justify-center overflow-hidden rounded-full sm:inline-flex p-[1px] shadow-md shadow-[#FF7E29]/25 focus-ring hover:scale-105 transition duration-300"
          >
            {/* Shimmer Background */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "conic-gradient(from var(--angle), transparent 25%, #FF7E29 50%, #FF3E6C 75%, transparent 100%)",
                animation: "shimmer-spin 2.5s linear infinite",
              }}
            />
            {/* Button Content */}
            <span className="relative z-10 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF7E29] to-[#FF3E6C] px-3.5 py-2 text-[13px] font-bold text-white min-[360px]:px-4 min-[360px]:text-sm transition duration-300 group-hover:brightness-110 sm:px-8 sm:py-3">
              <FaDownload className="text-sm text-white sm:text-lg" />
              Resume
            </span>
          </a>

          {/* Hamburger dropdown for small screens */}
          <div className="dropdown dropdown-end lg:hidden">
            <label tabIndex={0} aria-label="Open menu" className="btn btn-ghost btn-sm h-10 w-10 rounded-full border border-slate-200 bg-slate-100/70 p-0 sm:btn-md sm:h-12 sm:w-12">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-[#0F172A] sm:h-6 sm:w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              onClick={(e) => {
                // DaisyUI dropdowns stay open while focused: blur on link tap so the menu closes
                if (e.target.closest("a")) document.activeElement?.blur();
              }}
              className="menu menu-sm dropdown-content mt-3 w-[min(14rem,calc(100vw-1.5rem))] gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-[#0F172A] shadow-xl backdrop-blur-xl"
            >
              {Links}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Navbar;
