import React from "react";

// Government sponsor logos — put these files in: public/sponsors/pic1.png, pic2.png, ...
const sponsors = [
  { file: "pic1.png", name: "Ministry of Human Resource Development, Government of India" },
  { file: "pic2.png", name: "Department of Science & Technology, Government of India" },
  { file: "pic3.png", name: "Department of Biotechnology, Government of India" },
  { file: "pic4.png", name: "Petroleum Conservation Research Association (PCRA)" },
  { file: "pic5.png", name: "CSIR India" },
  { file: "pic6.png", name: "Mission Innovation" },
];

// International collaborator logos — put these files in: public/international/pic1.png, pic2.png, ...
const international = [
  { file: "pic1.png", name: "University of Louisville, USA" },
  { file: "pic2.png", name: "University College London (UCL)" },
  { file: "pic3.png", name: "University of Calgary, Canada" },
  { file: "pic4.png", name: "Texas A&M University, USA" },
  { file: "pic5.png", name: "Hebrew University of Jerusalem, Israel" },
  { file: "pic6.png", name: "University of Notre Dame, USA" },
  { file: "pic7.png", name: "" },
  { file: "pic8.png", name: "" },
  { file: "pic9.png", name: "" },
  { file: "pic10.png", name: "" },
  { file: "pic11.png", name: "" },
  { file: "pic12.png", name: "" },
  { file: "pic13.png", name: "" },
  { file: "pic14.png", name: "" },
  { file: "pic15.png", name: "" },
];

// Industrial collaboration logos — put these files in: public/industrial/pic1.png, pic2.png, ...
const industrial = [
  { file: "pic1.png", name: "Thermax" },
  { file: "pic2.png", name: "XEMX" },
  { file: "pic3.png", name: "Honeywell UOP" },
  { file: "pic4.png", name: "Shell" },
  { file: "pic5.png", name: "JBM Group" },
  { file: "pic6.png", name: "ONGC Energy Centre" },
  { file: "pic7.png", name: "ADEM — Advanced Energy Materials" },
  { file: "pic8.png", name: "Bharat Petroleum" },
  { file: "pic9.png", name: "DCM Shriram" },
  { file: "pic10.png", name: "Haldor Topsoe" },
];

function LogoCard({ src, name }) {
  return (
    <div className="relative flex items-center justify-center h-32 p-4 transition-transform duration-300 hover:scale-105 group">
      <img
        src={src}
        alt={name}
        title={name}
        className="max-h-full max-w-full object-contain"
        onError={(e) => {
          e.target.style.display = "none";
          e.target.nextSibling.style.display = "flex";
        }}
      />
      <span className="fallback hidden absolute inset-0 items-center justify-center text-xs text-stone-400 text-center px-3 leading-snug">
        {name}
      </span>
    </div>
  );
}

export default function Collaborators() {
  return (
    <div className="bg-[#f9f8f4] min-h-screen">
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <p className="text-xs tracking-widest uppercase text-amber-700 mb-3 font-medium text-center">
          Working together
        </p>
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-stone-900 text-center mb-14">
          Collaborators
        </h1>

        {/* Government Sponsors */}
        <h2 className="text-2xl font-bold font-serif text-stone-900 text-center mb-8">
          Government Sponsors
        </h2>
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-10 mb-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {sponsors.map((s, i) => (
              <LogoCard key={i} src={`${import.meta.env.BASE_URL}sponsors/${s.file}`} name={s.name} />
            ))}
          </div>
        </div>

        {/* International Collaborations */}
        <h2 className="text-2xl font-bold font-serif text-stone-900 text-center mb-8">
          International Collaborations
        </h2>
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-10 mb-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {international.map((s, i) => (
              <LogoCard key={i} src={`${import.meta.env.BASE_URL}international/${s.file}`} name={s.name} />
            ))}
          </div>
        </div>

        {/* Industrial Collaborations */}
        <h2 className="text-2xl font-bold font-serif text-stone-900 text-center mb-8">
          Industrial Collaborations
        </h2>
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {industrial.map((s, i) => (
              <LogoCard key={i} src={`${import.meta.env.BASE_URL}industrial/${s.file}`} name={s.name} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}