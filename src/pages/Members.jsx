import React, { useState, useMemo } from "react";

const pi = {
  name: "Dr Sreedevi Upadhyayula",
  title: "Professor (HAG) & CLASS of 66 Chair",
  role: "Principal Investigator",
  links: [
    { label: "Google Scholar", href: "https://scholar.google.co.in/citations?user=_Yw40jYAAAAJ&hl=en" },
    { label: "ResearchGate", href: "https://www.researchgate.net/profile/Sreedevi-Upadhyayula" },
  ],
};

const currentMembers = [
  { name: "Aakash Bharadwaj", role: "Full Time PhD Scholar", note: "Jointly supervised with Prof. K.K. Pant & Prof. S. Roy" },
  { name: "Chitrangada Singh", role: "Full Time PhD Scholar", note: "Jointly supervised with Dr. Rashi Mathur, INMAS, DRDO, Delhi" },
  { name: "Rakesh Vankayala", role: "Part Time PhD Scholar", note: "Jointly supervised with Dr P.K. Rakshit, BPCL, R&D" },
  { name: "Minaz Makhania", role: "Part Time PhD Scholar" },
  { name: "Debarun Banerjee", role: "Prime Minister's Research Fellow and UQ-IITD Joint PhD Scholar", note: "Jointly supervised with Prof. Jack Clegg, University of Queensland" },
  { name: "Srivardhan Grandhi", role: "Part Time PhD Scholar" },
  { name: "Ameya Dhok", role: "Part Time PhD Scholar" },
  { name: "Swagat Sabyasachi Sahoo", role: "Full Time PhD Scholar" },
  { name: "Rupali Gautam", role: "Full Time PhD and Commonwealth Scholar (UCL)" },
  { name: "Vineeth Venunath", role: "Part Time PhD Scholar" },
  { name: "Vikash Bharti", role: "Part Time PhD Scholar" },
  { name: "Sanjeev Mittal", role: "Lab Manager" },
  { name: "Dr Nahid Tyagi", role: "Research Associate" },
  { name: "Dr Radhapada Manna", role: "Research Associate" },
  { name: "Hansa Muvel", role: "Full Time PhD Scholar" },
  { name: "Shradhanjali Sahoo", role: "Full Time PhD Scholar", note: "Jointly supervised with Prof. Manjesh Kumar" },
  { name: "Shreyash Manral", role: "Full Time PhD Scholar" },
  { name: "Sujata Gautam", role: "Full Time PhD Scholar" },
  { name: "Anindya Kanti Roy", role: "Junior Research Fellow" },
];
const alumni = [
  { name: "Dr Meenakshi Pokhriyal", role: "Emissions Reduction Technologist, R&D Associate", org: "Sheffield University, United Kingdom" },
  { name: "Dr Vaibhav Pandey", role: "Executive (Carbon Capture & Utilization)", org: "NETRA NTPC Limited" },
  { name: "Dr Surya Chandra Tiwari", role: "Executive (Carbon Capture & Utilization)", org: "NETRA NTPC Limited" },
  { name: "Dr Ambereen Aziz Niaze", role: "Senior Manager - R&D", org: "Gruner Renewable Energy" },
  { name: "Dr Aloka Kumar Sahu", role: "Scientific Researcher", org: "Helmholtz-Zentrum Hereon" },
  { name: "Dr Shailesh Pathak", role: "Modelling Scientist", org: "Johnson Matthey India Pvt Ltd." },
  { name: "Dr Sachin Tomar", role: "Sr. Research Scientist", org: "Greenzo Energy Pvt. Ltd." },
  { name: "Dr Komal Tripathi", role: "Assistant Professor", org: "Department of Chemical Engineering, IIT Roorkee", verify: true },
  { name: "Dr Shashank Bahri", role: "Research & Development Engineer", org: "UOP Honeywell", verify: true },
  { name: "Dr Rajeev Kumar", role: "Chief Manager", org: "Bharat Petroleum Corporate R&D Centre" },
  { name: "Dr Komal Kumar", role: "Process Research Scientist", org: "PI Industries, Udaipur", verify: true },
  { name: "Dr Gul Afreen", role: "Post Doctoral Researcher", org: "TU Delft, Netherlands" },
  { name: "Dr Kaisar Ahmed", role: "Postdoctoral Fellow", org: "Khalifa University, UAE" },
  { name: "Dr Pranab Rakshit", role: "Chief Manager", org: "Bharat Petroleum Corporate R&D Centre" },
  { name: "Dr Sonal", role: "Assistant Professor", org: "MNIT, Jaipur" },
  { name: "Dr Heena Dhawan", role: "Post Doctoral Researcher", org: "University of Antwerp, Belgium" },
  { name: "Dr Rajarshi Bandyopadhyay", role: "Principal Engineer", org: "Haldor Topsoe, Texas, USA" },
  { name: "Dr Firdaus Paarveen", role: "Post Doctoral Researcher", org: "University of Liverpool, UK" },
  { name: "Dr Tanmoy Patra", role: "Research Scientist", org: "Redox Scientific, Ahmedabad" },
  { name: "Dr Wondalem M. Golie", role: "Assistant Professor", org: "Defence University, Ethiopia" },
  { name: "Dr Kishore Kondamudi", role: "Team Lead, IH2 Process, R&D Unit", org: "Shell Global, Bengaluru" },
  { name: "Dr Elavarasan Pandian", role: "Associate Professor", org: "Annamalai University, Tamil Nadu" },
  { name: "Dr Arvind Kumar Singh", role: "Assistant Professor", org: "Bihar University" },
  { name: "Dr Anushee Arya", role: "Assistant Professor", org: "CCS Haryana Agricultural University" },
  { name: "Dr Rekha Yadav", role: "Assistant Professor", org: "Sri Venkateswara College, Delhi University" },
  { name: "Dr Waseem Raza", role: "Post Doctoral Researcher", org: "Friedrich-Alexander University, Germany" },
];

const PALETTE = ["#8b6b4a", "#5f7a63", "#7a6a8b", "#a3623f", "#4a6b78", "#8b5a6b"];

function initials(name) {
  const clean = name.replace(/^Dr\.?\s+/i, "");
  const parts = clean.split(" ").filter(Boolean);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase();
}
function colorFor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return PALETTE[Math.abs(h) % PALETTE.length];
}

/* ============================================================
   PHOTO PATH — uses BASE_URL so images resolve correctly both
   on localhost and when deployed to GitHub Pages (subpath).
   Save each photo as: public/members/<group>/<Full Name>.png
   ============================================================ */
function photoPath(name, group) {
  return `${import.meta.env.BASE_URL}members/${group}/${encodeURIComponent(name)}.png`;
}

const TABS = [
  { key: "current", label: "Current Members" },
  { key: "alumni", label: "Alumni" },
];

export default function Members() {
  const [activeTab, setActiveTab] = useState("current");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filteredCurrent = useMemo(
    () =>
      currentMembers.filter((m) =>
        `${m.name} ${m.role} ${m.note || ""}`.toLowerCase().includes(q)
      ),
    [q]
  );
  const filteredAlumni = useMemo(
    () =>
      alumni.filter((m) =>
        `${m.name} ${m.role} ${m.org}`.toLowerCase().includes(q)
      ),
    [q]
  );

  return (
    <div className="bg-[#f9f8f4] min-h-screen text-[#222] font-sans">
      <style>{`
        .pub-serif { font-family: 'Georgia', 'Times New Roman', serif; }
        @media print { .no-print { display: none !important; } }
      `}</style>

      {/* HERO — PI card */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-14 pb-10">
        <p className="uppercase tracking-[0.2em] text-xs text-[#8b6b4a] font-semibold mb-3">
          Department of Chemical Engineering, IIT Delhi
        </p>
        <h1 className="pub-serif text-4xl md:text-5xl font-bold text-stone-900 leading-tight mb-8">
          Group Members
        </h1>

        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <Avatar name={pi.name} group="current" size="w-30 h-30 text-2xl" />
          <div className="flex-1">
            <h2 className="pub-serif text-2xl font-bold text-stone-900">{pi.name}</h2>
            <p className="text-stone-600 mt-1">{pi.title}</p>
            <p className="text-[#8b6b4a] font-medium text-sm mt-0.5">{pi.role}</p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {pi.links.map((l) =>
                l.href ? (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-white bg-[#8b6b4a] px-3 py-1 rounded-full hover:bg-[#775a3c] transition-colors"
                  >
                    {l.label} ↗
                  </a>
                ) : (
                  <span
                    key={l.label}
                    className="text-xs font-medium text-[#8b6b4a] border border-[#8b6b4a]/40 px-3 py-1 rounded-full"
                  >
                    {l.label} (add link) ↗
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* TABS + SEARCH */}
      <section className="max-w-7xl mx-auto px-5 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 border-b border-stone-300 pb-6">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  activeTab === t.key
                    ? "bg-[#8b6b4a] text-white border-[#8b6b4a]"
                    : "bg-white text-stone-700 border-stone-300 hover:border-[#8b6b4a]"
                }`}
              >
                {t.label}
                <span className="ml-2 text-xs opacity-75">
                  {t.key === "current" ? currentMembers.length : alumni.length}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, role, organization..."
              className="w-full rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#8b6b4a]/40 focus:border-[#8b6b4a]"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-sm"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-24">
        {activeTab === "current" && (
          <MemberGrid
            items={filteredCurrent}
            query={query}
            group="current"
            render={(m) => (
              <>
                <p className="text-sm text-[#8b6b4a] font-medium">{m.role}</p>
                {m.note && <p className="text-xs text-stone-500 mt-1 leading-relaxed">{m.note}</p>}
              </>
            )}
          />
        )}

        {activeTab === "alumni" && (
          <MemberGrid
            items={filteredAlumni}
            query={query}
            group="alumni"
            render={(m) => (
              <>
                <p className="text-sm text-[#8b6b4a] font-medium">{m.role}</p>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">{m.org}</p>
                {m.verify && (
                  <p className="text-[10px] text-amber-600 mt-2 uppercase tracking-wide">
                    Please verify details
                  </p>
                )}
              </>
            )}
          />
        )}
      </section>
    </div>
  );
}

/* ---------- Building blocks ---------- */

function Avatar({ name, group, size = "w-24 h-24 text-base" }) {
  const [failed, setFailed] = useState(false);
  const src = group ? photoPath(name, group) : null;

  if (!src || failed) {
    return (
      <div
        className={`${size} rounded-full flex items-center justify-center text-white font-semibold pub-serif shrink-0`}
        style={{ backgroundColor: colorFor(name) }}
      >
        {initials(name)}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      onError={() => setFailed(true)}
      className={`${size} rounded-full object-cover shrink-0 border border-stone-200`}
    />
  );
}

function MemberGrid({ items, query, render, group }) {
  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-stone-200 py-16 text-center text-stone-500">
        No members match &ldquo;{query}&rdquo;.
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((m) => (
        <div
          key={m.name}
          className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5 flex gap-4 items-start hover:shadow-md hover:border-[#8b6b4a]/40 transition-all"
        >
          <Avatar name={m.name} group={group} />
          <div className="min-w-0">
            <h3 className="font-semibold text-stone-900 leading-snug">{m.name}</h3>
            {render(m)}
          </div>
        </div>
      ))}
    </div>
  );
}