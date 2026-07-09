import React, { useState, useEffect } from "react";


const photos = [
  { file: "pic1.png", caption: "" },
  { file: "pic2.png", caption: "" },
  { file: "pic3.png", caption: "" },
  { file: "pic4.png", caption: "" }
];

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = () => setActiveIndex(null);
  const showPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
  };
  const showNext = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i + 1) % photos.length);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i + 1) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex]);

  return (
    <div className="bg-[#f9f8f4] min-h-screen">
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <p className="text-xs tracking-widest uppercase text-amber-700 mb-3 font-medium text-center">
          Moments &amp; Memories
        </p>
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-stone-900 text-center mb-2">
          Gallery
        </h1>
        <p className="text-base md:text-lg font-serif italic text-stone-500 text-center mb-14">
          @ Upadhyayula Research Group
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {photos.map((p, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className="group relative rounded-xl overflow-hidden bg-white border border-stone-200 shadow-sm aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-amber-600"
            >
              <img
                src={"/gallery/" + p.file}
                alt={p.caption || `Gallery photo ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "flex";
                }}
              />
              <span className="fallback hidden absolute inset-0 items-center justify-center text-xs text-stone-400 text-center px-2">
                Image not found
              </span>
              {p.caption && (
                <span className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs px-2 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {p.caption}
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-10"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-4 right-5 text-white text-3xl leading-none hover:text-amber-400 transition-colors"
            aria-label="Close"
          >
            &times;
          </button>

          <button
            onClick={showPrev}
            className="absolute left-2 md:left-6 text-white text-4xl px-2 hover:text-amber-400 transition-colors"
            aria-label="Previous"
          >
            &#8249;
          </button>

          <img
            src={"/gallery/" + photos[activeIndex].file}
            alt={photos[activeIndex].caption || `Gallery photo ${activeIndex + 1}`}
            className="max-h-full max-w-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={showNext}
            className="absolute right-2 md:right-6 text-white text-4xl px-2 hover:text-amber-400 transition-colors"
            aria-label="Next"
          >
            &#8250;
          </button>

          {photos[activeIndex].caption && (
            <p className="absolute bottom-6 left-0 right-0 text-center text-white text-sm px-4">
              {photos[activeIndex].caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
}