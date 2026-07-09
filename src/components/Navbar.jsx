import React, { useState, useRef, useEffect } from "react";

const navItems = [
  { id: "home", label: "Home" },
  { id: "biosketch", label: "Biosketch" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "members", label: "Members" },
  { id: "courses", label: "Courses" },
  { id: "collaborators", label: "Collaborators" },
  { id: "facilities", label: "Facilities" },
  { id: "gallery", label: "Gallery" },
];

export default function Navbar({ active, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const [scrolled, setScrolled] = useState(false);
  const btnRefs = useRef({});
  const navRef = useRef(null);

  const updateIndicator = (id) => {
    const el = btnRefs.current[id];
    const nav = navRef.current;
    if (el && nav) {
      const navBox = nav.getBoundingClientRect();
      const elBox = el.getBoundingClientRect();
      setIndicator({ left: elBox.left - navBox.left, width: elBox.width, ready: true });
    }
  };

  useEffect(() => {
    updateIndicator(hovered ?? active);
  }, [active, hovered]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerRef = useRef(null);

  // When the mobile menu opens, scroll just enough so the navbar itself
  // reaches the top of the viewport (scrolling the taller banner above
  // it out of view). Scrolling to absolute 0 instead would leave that
  // banner visible above the navbar, and banner + navbar + open dropdown
  // together would overflow the viewport, pushing sections like Gallery
  // out of sight below the fold.
  useEffect(() => {
    if (open && headerRef.current) {
      const target = headerRef.current.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: target, behavior: "smooth" });
    }
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b transition-shadow duration-300 ${
        scrolled ? "border-stone-200 shadow-sm" : "border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between lg:justify-center relative">
        <nav
          ref={navRef}
          onMouseLeave={() => setHovered(null)}
          className="hidden lg:flex items-center relative"
        >
          {/* hover/active pill background */}
          <span
            className="absolute top-1/2 -translate-y-1/2 h-8 rounded-full bg-stone-100 transition-all duration-300 ease-out"
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
          {/* underline for the truly active item */}
          {navItems.map((item) =>
            item.id === active ? (
              <span
                key={item.id}
                className="absolute bottom-0 h-[2px] rounded-full bg-amber-600 transition-all duration-300 ease-out"
                style={{
                  left: btnRefs.current[item.id]
                    ? btnRefs.current[item.id].getBoundingClientRect().left -
                      (navRef.current?.getBoundingClientRect().left ?? 0)
                    : 0,
                  width: btnRefs.current[item.id]?.getBoundingClientRect().width ?? 0,
                }}
              />
            ) : null
          )}
          {navItems.map((item) => (
            <button
              key={item.id}
              ref={(el) => (btnRefs.current[item.id] = el)}
              onMouseEnter={() => setHovered(item.id)}
              onClick={() => go(item.id)}
              className={`relative z-10 px-3.5 py-2 mx-0.5 text-[13.5px] tracking-wide transition-colors duration-200 ${
                active === item.id
                  ? "text-stone-900 font-semibold"
                  : "text-stone-500 hover:text-stone-900"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <span className="lg:hidden text-[15px] font-semibold font-serif text-stone-800 tracking-wide">
          {navItems.find((n) => n.id === active)?.label ?? "Menu"}
        </span>

        <button
          className="lg:hidden relative w-9 h-9 flex flex-col justify-center items-center gap-1.5 z-10"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`block h-[1.5px] w-6 bg-stone-800 transition-transform duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`block h-[1.5px] w-6 bg-stone-800 transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-[1.5px] w-6 bg-stone-800 transition-transform duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile dropdown — height increased so every item (incl. Gallery) is visible without clipping */}
      <nav
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out bg-white ${
          open ? "max-h-[36rem] border-t border-stone-200 shadow-md" : "max-h-0"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
          {navItems.map((item, i) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              style={{ transitionDelay: open ? `${i * 30}ms` : "0ms" }}
              className={`text-left px-4 py-3 rounded-lg text-[15px] transition-all duration-300 ${
                open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
              } ${
                active === item.id
                  ? "bg-amber-50 text-amber-700 font-semibold"
                  : "text-stone-600 hover:bg-stone-50 active:bg-stone-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}