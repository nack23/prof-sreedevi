import React, { useState } from "react";

/* ============================================================
   DATA — transcribed from the group's Courses page.
   Tutorial / TA links are left empty ("") for you to fill in —
   they render as "add link" pills until then, then turn into
   real clickable links automatically.
   ============================================================ */

const courses = [
  {
    code: "CLD 351",
    title: "Design Project",
    meetingLink: { label: "Click here to join lectures on MS Teams", href: "" },
    tutorialGroups: [],
    instructions: [],
    tas: [],
  },
  {
    code: "CLL 794",
    title: "Petroleum Refinery Engineering",
    meetingLink: null,
    tutorialGroups: [
      {
        label: "Tutorials — 2017",
        items: [
          { label: "Tutorial-1", href: "" },
          { label: "Tutorial-2", href: "" },
          { label: "Tutorial-3", href: "" },
          { label: "Tutorial-4", href: "" },
          { label: "Tutorial-5 (Data Tut-5)", href: "" },
          { label: "Tutorial-6", href: "" },
          { label: "Tutorial-7", href: "" },
          { label: "Tutorial-8", href: "" },
          { label: "Tutorial-9", href: "" },
        ],
      },
    ],
    instructions: [
      <>Please <strong>zip</strong> all the files</>,
      <>Name it as <strong>&ldquo;Assignment X(entry number)&rdquo;</strong> where X is assignment no</>,
      <>Mail the named file to <strong>chl7942017@gmail.com</strong> with subject <strong>assignment no X</strong></>,
      <>Assignment due time is <strong>2 days</strong></>,
    ],
    tas: [{ name: "Shailesh Pathak", email: "shaileshpathak2009@gmail.com" }],
  },
];

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Courses() {
  return (
    <div className="bg-[#f9f8f4] min-h-screen text-[#222] font-sans">
      <style>{`
        .pub-serif { font-family: 'Georgia', 'Times New Roman', serif; }
        @media print { .no-print { display: none !important; } }
      `}</style>

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-5 md:px-12 pt-14 pb-10">
        <p className="uppercase tracking-[0.2em] text-xs text-[#8b6b4a] font-semibold mb-3">
          Department of Chemical Engineering, IIT Delhi
        </p>
        <h1 className="pub-serif text-4xl md:text-5xl font-bold text-stone-900 leading-tight mb-3">
          Courses
        </h1>
        <p className="text-stone-600 max-w-2xl leading-relaxed">
          Course material, tutorials, assignment instructions, and TA contact
          details for courses taught by Dr Sreedevi Upadhyayula.
        </p>
      </section>

      {/* COURSES */}
      <section className="max-w-5xl mx-auto px-5 md:px-12 pb-24 space-y-8">
        {courses.map((course) => (
          <CourseCard key={course.code} course={course} />
        ))}
      </section>
    </div>
  );
}

/* ---------- Building blocks ---------- */

function CourseCard({ course }) {
  const [open, setOpen] = useState(true);
  const hasBody =
    course.meetingLink ||
    course.tutorialGroups.length > 0 ||
    course.instructions.length > 0 ||
    course.tas.length > 0;

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 md:px-8 py-6 hover:bg-stone-50 transition-colors text-left"
      >
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-[#8b6b4a] bg-[#8b6b4a]/10 px-2.5 py-1 rounded-full">
            {course.code}
          </span>
          <h2 className="pub-serif text-2xl font-bold text-stone-900 mt-2">
            {course.title}
          </h2>
        </div>
        {hasBody && (
          <span
            className={`text-[#8b6b4a] text-xl transition-transform shrink-0 ml-4 ${
              open ? "rotate-180" : ""
            }`}
          >
            ⌄
          </span>
        )}
      </button>

      {open && hasBody && (
        <div className="px-6 md:px-8 pb-8 space-y-8 border-t border-stone-100 pt-6">
          {course.meetingLink && (
            <LinkPill label={course.meetingLink.label} href={course.meetingLink.href} lead />
          )}

          {course.tutorialGroups.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500 mb-3">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) =>
                  item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-white bg-[#8b6b4a] px-4 py-1.5 rounded-full hover:bg-[#775a3c] transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span
                      key={item.label}
                      className="text-sm font-medium text-[#8b6b4a] border border-[#8b6b4a]/40 px-4 py-1.5 rounded-full"
                    >
                      {item.label} <span className="opacity-60">(add link)</span>
                    </span>
                  )
                )}
              </div>
            </div>
          ))}

          {course.instructions.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500 mb-3">
                Instructions
              </h3>
              <ol className="space-y-2.5">
                {course.instructions.map((text, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-[#8b6b4a] text-white text-xs font-semibold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-[15px] leading-relaxed text-stone-800 pt-0.5">
                      {text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {course.tas.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500 mb-3">
                Contact Details of TAs
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.tas.map((ta) => (
                  <a
                    key={ta.name}
                    href={`mailto:${ta.email}`}
                    className="flex items-center gap-3 bg-[#f9f8f4] rounded-xl border border-stone-100 p-4 hover:border-[#8b6b4a]/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#8b6b4a] text-white flex items-center justify-center font-semibold pub-serif shrink-0">
                      {ta.name[0]}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-stone-900 text-sm truncate">{ta.name}</p>
                      <p className="text-xs text-stone-500 truncate">{ta.email}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function LinkPill({ label, href, lead }) {
  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm font-medium text-white bg-[#8b6b4a] px-4 py-2 rounded-full hover:bg-[#775a3c] transition-colors ${
        lead ? "" : ""
      }`}
    >
      {label} ↗
    </a>
  ) : (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-[#8b6b4a] border border-[#8b6b4a]/40 px-4 py-2 rounded-full">
      {label} <span className="opacity-60">(add link)</span> ↗
    </span>
  );
}