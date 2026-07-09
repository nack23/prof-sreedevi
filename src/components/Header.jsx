import React, { useEffect, useRef } from "react";

// Header banner for Prof. Sreedevi Upadhyayula's faculty page
// Department of Chemical Engineering, IIT Delhi
// Tailwind CSS for layout/styling, canvas for the floating-molecule background animation

function HeaderBanner() {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    const ctx = canvas.getContext("2d");

    const TEAL = { core: "#5eead4", bond: "94,234,212", glow: "#5eead4" };
    const AMBER = { core: "#fcd34d", bond: "252,211,77", glow: "#fcd34d" };

    let molecules = [];
    let dust = []; // faint background depth particles

    // --- Scene builder ---------------------------------------------------
    // Instead of a flat cloud of random dots, we build small "molecules":
    // a core atom with 2-3 satellite atoms bonded to it in a fixed local
    // geometry. Each molecule drifts and slowly rotates as one unit, which
    // reads as deliberate chemistry rather than noise. A second, dimmer
    // layer of tiny background dust particles adds depth without
    // competing for attention. Both layers are density-based (relative to
    // canvas area), so mobile and desktop always look equally "full".
    function buildScene() {
      const w = canvas.width;
      const h = canvas.height;
      const area = w * h;

      molecules = [];
      // Denser field + longer bonds so the structure reads clearly even
      // at a glance, on any screen size (area-based, not breakpoint-based).
      const molCount = Math.max(10, Math.round(area / 9000));
      const minSide = Math.min(w, h);
      for (let i = 0; i < molCount; i++) {
        const palette = i % 2 === 0 ? TEAL : AMBER;
        const satelliteCount = 2 + Math.floor(Math.random() * 2); // 2-3
        const baseRadius = minSide * (0.16 + Math.random() * 0.1);
        const atoms = [];
        for (let s = 0; s < satelliteCount; s++) {
          atoms.push({
            angle: (s / satelliteCount) * Math.PI * 2 + Math.random() * 0.4,
            dist: baseRadius * (0.8 + Math.random() * 0.55),
            size: 1.6 + Math.random() * 1.1,
          });
        }
        molecules.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.18,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.004,
          coreSize: w < 480 ? 2.6 : 3.4,
          palette,
          atoms,
          pulseAt: 200 + Math.random() * 500,
          pulseT: Math.random() * -400, // stagger start
        });
      }

      dust = [];
      const dustCount = Math.max(30, Math.round(area / 2600));
      for (let i = 0; i < dustCount; i++) {
        dust.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          size: 0.6 + Math.random() * 0.8,
        });
      }
    }

    let resizeTimer;
    function resize() {
      const newW = wrapper.clientWidth;
      const newH = wrapper.clientHeight;
      canvas.width = newW;
      canvas.height = newH;
      buildScene();
    }
    function debouncedResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    }
    resize();
    window.addEventListener("resize", debouncedResize);

    let rafId;
    let t = 0;

    function drawDust() {
      ctx.fillStyle = "rgba(94,234,212,0.28)";
      dust.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawMolecule(m) {
      m.x += m.vx;
      m.y += m.vy;
      m.rot += m.vrot;
      if (m.x < -20 || m.x > canvas.width + 20) m.vx *= -1;
      if (m.y < -20 || m.y > canvas.height + 20) m.vy *= -1;

      m.pulseT += 1;
      const pulsing = m.pulseT >= 0 && m.pulseT < 60;
      if (m.pulseT > m.pulseAt) m.pulseT = -Math.random() * 200;

      // bonds first (so atoms sit on top)
      m.atoms.forEach((a) => {
        const ax = m.x + Math.cos(a.angle + m.rot) * a.dist;
        const ay = m.y + Math.sin(a.angle + m.rot) * a.dist;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(ax, ay);
        ctx.strokeStyle = `rgba(${m.palette.bond},0.4)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // pulse ring (a soft "reaction" flash, staggered per molecule)
      if (pulsing) {
        const p = m.pulseT / 60;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.coreSize + p * 18, 0, Math.PI * 2);
        ctx.strokeStyle = m.palette.glow;
        ctx.globalAlpha = (1 - p) * 0.35;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // satellite atoms
      m.atoms.forEach((a) => {
        const ax = m.x + Math.cos(a.angle + m.rot) * a.dist;
        const ay = m.y + Math.sin(a.angle + m.rot) * a.dist;
        ctx.beginPath();
        ctx.arc(ax, ay, a.size, 0, Math.PI * 2);
        ctx.fillStyle = m.palette.core;
        ctx.globalAlpha = 0.75;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // glowing core atom
      const corePulse = 0.5 + 0.5 * Math.sin(t * 0.02 + m.x);
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.coreSize + corePulse * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = m.palette.core;
      ctx.shadowColor = m.palette.glow;
      ctx.shadowBlur = 8 + corePulse * 5;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    function drawInterMolecularLinks() {
      // faint long-range links between nearby molecule cores only —
      // suggests a lattice without turning into a dense mesh
      for (let i = 0; i < molecules.length; i++) {
        for (let j = i + 1; j < molecules.length; j++) {
          const dx = molecules[i].x - molecules[j].x;
          const dy = molecules[i].y - molecules[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = canvas.width < 480 ? 130 : 170;
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(molecules[i].x, molecules[i].y);
            ctx.lineTo(molecules[j].x, molecules[j].y);
            ctx.strokeStyle = "rgba(180,210,205,0.08)";
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      t += 1;
      try {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawDust();
        drawInterMolecularLinks();
        molecules.forEach(drawMolecule);
      } catch (e) {
        // never let a single bad frame kill the whole animation loop
      }
      rafId = requestAnimationFrame(animate);
    }
    animate();

    
    let ro = null;
    try {
      if (typeof ResizeObserver !== "undefined") {
        ro = new ResizeObserver(debouncedResize);
        ro.observe(wrapper);
      }
    } catch (e) {
      ro = null;
    }

    return () => {
      window.removeEventListener("resize", debouncedResize);
      if (ro) ro.disconnect();
      clearTimeout(resizeTimer);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative w-full min-h-[178px] py-5 md:py-0 md:h-[150px] overflow-hidden bg-gradient-to-br from-[#06211f] via-[#0a2e2c] to-[#0e3a35]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between h-full px-4 md:px-8 gap-3 md:gap-0">
        {/* LEFT LOGO */}
        <div className="flex flex-row md:flex-col items-center gap-2.5 md:gap-0.5 md:min-w-[220px] order-1">
          <img
            src={`${import.meta.env.BASE_URL}logo.png`}
            alt="IIT Delhi logo"
            className="w-9 h-9 md:w-[60px] md:h-[60px] object-contain shrink-0"
          />
          <div className="flex flex-col items-start md:items-center">
            <h2 className="m-0 text-white font-semibold text-sm md:text-[21px] tracking-wide leading-tight">
              IIT Delhi
            </h2>
            <p className="hidden md:block m-0 text-[11px] text-cyan-300/90 border-t border-amber-400/70 pt-1 px-1 w-fit">
              Indian Institute of Technology Delhi
            </p>
          </div>
        </div>

        {/* CENTER TEXT */}
        <div className="flex-1 text-center px-1 order-2">
          <h1
            className="m-0 font-semibold text-xl md:text-[28px] tracking-wide leading-tight animate-fadeup"
            style={{
              animationDelay: "0.05s",
              color: "#d9a0a0",
              textShadow: "0 0 18px rgba(217,160,160,0.35)",
            }}
          >
            Prof. Sreedevi Upadhyayula
          </h1>
          <div
            className="mx-auto mt-1.5 mb-1.5 h-[2px] w-14 md:w-20 rounded-full bg-gradient-to-r from-cyan-400 via-amber-300 to-cyan-400 bg-[length:200%_100%] animate-shimmer"
          />
          <h3
            className="m-0 text-cyan-100/80 font-normal text-[13px] md:text-[15px] animate-fadeup"
            style={{ animationDelay: "0.2s" }}
          >
            Department of Chemical Engineering
          </h3>
        </div>

        {/* RIGHT - flask motif, hidden on mobile */}
        <div className="hidden md:flex min-w-[220px] items-end justify-center h-full pb-3 order-3">
          <svg width="46" height="64" viewBox="0 0 46 64" className="opacity-90">
            <path
              d="M18 4 H28 V20 L40 56 C41.5 60 39 63 35 63 H11 C7 63 4.5 60 6 56 L18 20 Z"
              fill="none"
              stroke="#5eead4"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M9 46 L37 46 L34.5 53 C33.5 56 32 58 28 58 H18 C14 58 12.5 56 11.5 53 Z"
              fill="#0d9488"
              fillOpacity="0.55"
            />
            <line x1="16" y1="4" x2="30" y2="4" stroke="#5eead4" strokeWidth="2" strokeLinecap="round" />
            <circle cx="20" cy="50" r="2.4" fill="#99f6e4" className="animate-bubble" style={{ animationDelay: "0s" }} />
            <circle cx="26" cy="52" r="1.8" fill="#fcd34d" className="animate-bubble" style={{ animationDelay: ".7s" }} />
            <circle cx="23" cy="49" r="1.5" fill="#99f6e4" className="animate-bubble" style={{ animationDelay: "1.4s" }} />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default HeaderBanner;

