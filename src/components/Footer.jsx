import React from "react";

/* ============================================================
   BANNER IMAGE — put this file in: public/footer/banner.png
   (the reaction-pipeline strip image shown above the footer)
   ============================================================ */
const BANNER_SRC = "/footer/banner.png";

const DARK = "#0b3a35";

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-16 mx-3 md:mx-6 mb-6">

      {/* ===================== TOP BANNER ===================== */}
      <div className="rounded-t-3xl overflow-hidden" style={{ backgroundColor: DARK }}>
        <div className="pt-8 pb-6 px-4 text-center">
          <h2 className="text-white font-extrabold tracking-tight leading-tight text-xl sm:text-2xl md:text-3xl lg:text-4xl">
            UPADHYAYULA RESEARCH GROUP
          </h2>
        </div>

        {/* full image shown as-is, never cropped */}
        <img
          src={BANNER_SRC}
          alt="Upadhyayula Research Group — research pipeline"
          className="block w-full h-auto"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </div>

      {/* ===================== MAIN FOOTER CARD ===================== */}
      <div className="rounded-b-3xl overflow-hidden shadow-lg" style={{ backgroundColor: DARK }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-14">
          <div className="grid md:grid-cols-3 gap-12 md:gap-8">

            {/* Brand column */}
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <FlaskIcon />
                <span className="text-xl font-bold text-white tracking-tight">HCRE Lab</span>
              </div>

              <p className="text-sm leading-7 text-stone-300 max-w-xs">
                Heterogeneous Catalysis &amp; Reaction Engineering Laboratory,
                Department of Chemical Engineering,
                In front of the Biotech loan-Ground Floor, IIT Delhi.
              </p>

              <div className="flex items-center gap-4 mt-6">
                <SocialIcon label="X" href="#"><XIcon /></SocialIcon>
                <SocialIcon label="LinkedIn" href="#"><LinkedInIcon /></SocialIcon>
                <SocialIcon label="Instagram" href="#"><InstagramIcon /></SocialIcon>
                <SocialIcon label="Facebook" href="#"><FacebookIcon /></SocialIcon>
              </div>

              <button
                onClick={scrollToTop}
                className="mt-8 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-stone-200 border border-white/25 rounded-full px-4 py-2 hover:bg-white/10 hover:border-white/40 transition-colors duration-200"
              >
                <span className="text-sm">↑</span> BACK TO TOP
              </button>
            </div>

            {/* Quick Links column */}
            <div>
              <h3 className="text-white font-semibold text-sm tracking-wide uppercase mb-5">
                Quick Links
              </h3>
              <div className="flex flex-col gap-3">
                {[
                  ["home", "Home"],
                  ["biosketch", "Biosketch"],
                  ["research", "Research"],
                  ["publications", "Publications"],
                  ["members", "Members"],
                  ["collaborators", "Collaborators"],
                  ["facilities", "Facilities"],
                  ["gallery", "Gallery"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => onNavigate(id)}
                    className="text-left text-sm text-stone-300 hover:text-amber-400 transition-colors duration-200 w-fit"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact column */}
            <div>
              <h3 className="text-white font-semibold text-sm tracking-wide uppercase mb-5">
                Contact
              </h3>
              <p className="text-sm leading-7 text-stone-300">
                Department of Chemical Engineering
                <br />
                IIT Delhi, New Delhi – 110016
              </p>

              <a
                href="mailto:sreedevi@chemical.iitd.ac.in"
                className="inline-block mt-4 text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors duration-200"
              >
                sreedevi@chemical.iitd.ac.in
              </a>
            </div>

          </div>
        </div>

        {/* solid bottom bar */}
        <div className="bg-[#8b6b4a] py-3 text-center">
          <p className="text-xs font-medium text-white">
            © {new Date().getFullYear()} HCRE Lab, IIT Delhi. All Rights Reserved.
          </p>
          <p className="text-[11px] text-white/80 mt-1">
            Redesigned by{" "}
            <a
              href="https://www.linkedin.com/in/qais23"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:underline"
            >
              Qais
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Small icon components ---------- */

function FlaskIcon() {
  return (
    <svg width="22" height="30" viewBox="0 0 20 28" className="shrink-0">
      <path
        d="M8 2 H12 V9 L17.5 24.5 C18.3 26.5 17 28 15 28 H5 C3 28 1.7 26.5 2.5 24.5 L8 9 Z"
        fill="none"
        stroke="#f59e0b"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M4 20 L16 20 L14.5 24.5 C14 26 13 27 11 27 H9 C7 27 6 26 5.5 24.5 Z" fill="#f59e0b" fillOpacity="0.55" />
      <line x1="7" y1="2" x2="13" y2="2" stroke="#f59e0b" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="w-8 h-8 flex items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-200"
    >
      {children}
    </a>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7l-5.5-7.2L4.4 22H1.3l8.1-9.3L1 2h7.2l5 6.6L18.9 2Zm-1.2 18h1.7L6.4 4H4.6l13.1 16Z" />
    </svg>
  );
}
function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21h-4V9Z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2c2.7 0 3.05.01 4.12.06 1.07.05 1.8.22 2.44.47.66.26 1.22.6 1.77 1.15.55.55.9 1.11 1.15 1.77.25.64.42 1.37.47 2.44.05 1.07.06 1.42.06 4.12s-.01 3.05-.06 4.12c-.05 1.07-.22 1.8-.47 2.44a4.9 4.9 0 0 1-1.15 1.77 4.9 4.9 0 0 1-1.77 1.15c-.64.25-1.37.42-2.44.47-1.07.05-1.42.06-4.12.06s-3.05-.01-4.12-.06c-1.07-.05-1.8-.22-2.44-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.64-.42-1.37-.47-2.44C2.01 15.05 2 14.7 2 12s.01-3.05.06-4.12c.05-1.07.22-1.8.47-2.44.26-.66.6-1.22 1.15-1.77A4.9 4.9 0 0 1 5.45.53C6.09.28 6.82.11 7.89.06 8.96.01 9.3 0 12 0Zm0 5.8A6.2 6.2 0 1 0 12 18.2 6.2 6.2 0 0 0 12 5.8Zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
    </svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.5 21v-8h2.7l.4-3.3h-3.1V7.6c0-.95.26-1.6 1.63-1.6H16.7V3.14C16.4 3.1 15.4 3 14.24 3c-2.4 0-4.04 1.47-4.04 4.16v2.5H7.5v3.3h2.7v8h3.3Z" />
    </svg>
  );
}