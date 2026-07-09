import React from "react";

/* ============================================================
   DATA — put every photo in: public/facilities/pic1.png, pic2.png, ...
   Numbering follows the order below. Facilities with more than
   one photo (e.g. "Sonicator and Centrifuge") just consume
   several pic numbers in a row.

   NOTE: Names are NOT rendered on the page — each photo is
   expected to already have its label baked into the image
   itself. The `name` field below is only used as alt text and
   as a fallback label if an image fails to load.
   ============================================================ */

let n = 0;
const next = () => `pic${++n}.png`;

const facilities = [
  { name: "FTIR", images: [next()] },
  { name: "DRIFTS-IR", images: [next()] },
  { name: "Mass Spectrometer", images: [next()] },
  { name: "Photocatalytic Reactor", images: [next()] },
  { name: "Gas Chromatography", images: [next()] },
  { name: "BET-Surface Area Analyzer", images: [next()] },
  { name: "Low-Pressure Fixed Bed Reactor", images: [next(), next()] },
  { name: "High-Pressure Reactor", images: [next()] },
  { name: "Pilot Plant Reactor", images: [next()] },
  { name: "Dielectric Barrier Discharge Plasma Reactor", images: [next()] },
  { name: "Coiled Flow Absorber System", images: [next()] },
  { name: "High-Pressure Slurry Reactor", images: [next()] },
  { name: "Rotary Evaporator System", images: [next()] },
  { name: "Sonicator and Centrifuge", images: [next(), next()] },
];

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Facilities() {
  return (
    <div className="bg-[#f9f8f4] min-h-screen">
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <p className="text-xs tracking-widest uppercase text-amber-700 mb-3 font-medium text-center">
          Instruments &amp; Setups
        </p>
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-stone-900 text-center mb-2">
          Research Facilities
        </h1>
        <p className="text-base md:text-lg font-serif italic text-stone-500 text-center mb-14">
          @ Upadhyayula Research Group
        </p>

        {/* single white container, like Collaborators sections */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {facilities.map((f) => (
              <FacilityCard key={f.name} name={f.name} images={f.images} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Building blocks ---------- */

function FacilityCard({ name, images }) {
  return (
    <div
      className={`grid gap-2 ${
        images.length > 1 ? "grid-cols-2" : "grid-cols-1"
      }`}
    >
      {images.map((file, i) => (
        <div
          key={i}
          className="relative h-32 flex items-center justify-center transition-transform duration-300 hover:scale-105"
        >
          <img
            src={`${import.meta.env.BASE_URL}facilities/${file}`}
            alt={name}
            title={name}
            className="max-h-full max-w-full object-contain"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
          <span className="fallback hidden absolute inset-0 items-center justify-center text-xs text-stone-400 text-center px-2 leading-snug">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}