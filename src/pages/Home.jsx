import React, { useState, useEffect } from "react";

// --- IMAGES ---
const profImage = `${import.meta.env.BASE_URL}prof.png`;

const sliderImages = [
  "/s1.png",
  "/s2.png",
  "/s3.png",
  "/s4.png",
  "/s5.png",
  "/s6.png",
  "/s7.png",
  "/s8.png",
  "/s9.png",
  "/s10.png",
  "/s11.png",
  "/s12.png",
  "/s13.png",
  "/s14.png",
  "/s15.png",
  "/s16.png",
  "/s17.png",
  "/s18.png",
  "/s19.png",
  "/s20.png",
  "/s21.png",
  "/s22.png",
  "/s23.png",
  "/s24.png"
].map((name) => `${import.meta.env.BASE_URL}${name}`); 

const updates = [
  "1st Prize in HPCL New Generation Ideation Contest (NGIC 2025) to Debarun Banerjee and Prof. Sreedevi",
  "1st Prize in HPCL New Generation Ideation Contest (NGIC 2024) to Rupali Gautam and Prof. Sreedevi",
  "Best Poster Prize in INAE Annual Convention, 2024 to Debarun Banerjee",
  "Prof. Sreedevi is recognized as 75 Women in STEAM (fields of Science, Technology, Engineering, Arts and Mathematics) by the Office of the Principal Scientific Adviser to the Government of India",
  "Best Poster Prize in IIT Delhi Open House, 2024 to Rupali Gautam",
  "Best Oral Presentation in IIChE CHEMCON 2024, NIT Jalandhar to Debarun Banerjee",
  "GYTI Appreciation Award 2024 to Debarun Banerjee",
  "Runners-up in Pan-IIT Energy Hackathon 2026 at India Energy Week to Team IIT Delhi (Swagat Sabyasachi Sahoo, Manogya Chordia, Debarun Banerjee)"
];
const officeImage = `${import.meta.env.BASE_URL}image.png`; // screenshot wali image

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide logic for Hero Slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#f9f8f4] min-h-screen text-[#222] font-sans overflow-x-hidden">
      
      {/* CSS for Scrolling Updates & Scrollbar */}
      <style>{`
        @keyframes scrollUp {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        .animate-scroll-up {
          animation: scrollUp 20s linear infinite;
        }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #d6d3d1; border-radius: 10px; }
      `}</style>
      
      {/* 1. TOP SECTION: PROFESSOR PHOTO & BIO */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 py-12 md:py-20">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 items-start">
          
          <div className="w-full md:w-1/3 flex flex-col items-center shrink-0">
            <div className="w-full max-w-[280px] bg-white rounded-xl shadow-lg border border-stone-200 overflow-hidden mb-6 relative">
              <img 
                src={profImage} 
                alt="Dr. Sreedevi Upadhyayula" 
                className="w-full h-auto object-cover aspect-[4/5]"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <h2 className="text-2xl font-bold text-stone-900 text-center font-serif">Dr. Sreedevi Upadhyayula</h2>
            <p className="text-[16px] text-stone-700 text-center mt-2 font-medium leading-snug">
              Professor (HAG) and<br/>CLASS of 66 Chair
            </p>
            <p className="text-sm text-stone-500 text-center mt-2 px-4 py-1 bg-stone-200 rounded-full">
              Department of Chemical Engineering
            </p>
          </div>

          <div className="w-full md:w-2/3 pt-2">
            <p className="text-base md:text-[17px] leading-[1.8] text-stone-800 text-justify">
              <strong>Dr. Sreedevi Upadhyayula</strong> worked as a Senior Design Engineer for five years in both Public sector (BHPV Ltd., Visakhapatnam, subsidiary of BYNL group) and Private sector (APL, Chennai, subsidiary of PTE, Singapore) after completing her M. Tech in Chemical Engineering (Petroleum Refinery and Petrochemical Technology specialization) from IIT Kharagpur in 1993. She returned to academics in 1998 joining the Catalysis Division of National Chemical Laboratory, Pune as a CSIR Senior Research Fellow. She completed her PhD in 2001 jointly from NCL, Pune and Indian Institute of Technology Kharagpur. She then worked as a Post-doctoral Research Fellow in the Department of Chemical Engineering at University of Notre Dame, IN, USA, before joining the Department of Chemical Engineering at IIT Kharagpur as an Assistant Professor in January 2004. In April 2006, she joined the Department of Chemical Engineering, Indian Institute of Technology Delhi and currently working as <strong>CLASS of 66 Chair Professor</strong>. Her research interests include environmentally benign heterogeneous catalysis involving ionic liquids, zeotype materials in Petrochemical and Refinery catalytic processes, biomass conversion to biofuels: Catalyst design, Parametric study, Kinetics and Modeling of heterogeneous reactions.
            </p>
          </div>
        </div>
      </section>

      {/* 2. BOTTOM SECTION: SLIDER & UPDATES CARD */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* SLIDER */}
          <div className="lg:col-span-2 relative w-full h-[300px] md:h-[450px] bg-stone-300 rounded-2xl shadow-lg border border-stone-200 overflow-hidden">
            {sliderImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Slide ${index}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentSlide ? "opacity-100" : "opacity-0"}`}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            ))}
          </div>

          {/* UPDATES CARD (Auto-Scrolling) */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-lg border border-stone-200 p-6 flex flex-col h-[300px] md:h-[450px] overflow-hidden">
            <div className="flex items-center gap-3 border-b border-stone-200 pb-4 mb-4">
              <span className="w-3 h-3 rounded-full bg-[#8b6b4a] animate-pulse"></span>
              <h3 className="text-xl font-serif font-bold text-stone-900">Updates from Group</h3>
            </div>
            
            <div className="relative flex-grow overflow-hidden">
              <div className="animate-scroll-up absolute w-full space-y-4">
                {[...updates, ...updates].map((update, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-stone-700 bg-[#f9f8f4] p-4 rounded-xl border border-stone-100">
                    <span className="text-[#8b6b4a] mt-1 text-lg">✦</span>
                    <span className="text-sm leading-relaxed">{update}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
      {/* 3. RESEARCH GROUP SECTION */}
<section className="max-w-7xl mx-auto px-5 md:px-12 pb-20">
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

    {/* LEFT */}
    <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-7 md:p-8 flex flex-col hover:shadow-xl transition-shadow duration-300">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-serif font-bold text-stone-900">
          Upadhyayula Research Group
        </h2>
        <span className="block w-14 h-[3px] bg-[#8b6b4a] rounded-full mx-auto mt-3"></span>
      </div>

      <p className="text-[16px] leading-8 text-stone-700 text-justify">
        The Upadhyayula research group engineer efficient and economic
        catalysts and catalytic processes to advance renewable energy/fuel
        and petrochemical technologies while targeting zero GHG emissions.
        We correlate real-time analytical characterisation of
        task-specific laboratory synthesized catalysts and their
        performance data with theoretical reaction models and results from
        molecular modelling, to fundamentally understand the transient
        reaction mechanism over catalytic surfaces under operational
        conditions.

        <br /><br />

        This understanding is used to model the reaction kinetics of
        complex heterogeneous reactions for better reactor design during
        process scale-up after a detailed techno-economic evaluation of
        the various process routes.

        <br /><br />

        We have successfully delivered industrial projects in collaboration
        with ADEM, XEMX, SHELL STI, ONGC Energy Centre, Haldor-Topsoe,
        BPCL R&D Centre and DCM SHRIRAM.
      </p>
    </div>

    {/* CENTER */}
    <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-5 md:p-6 flex flex-col hover:shadow-xl transition-shadow duration-300">
      <div className="rounded-xl overflow-hidden mb-6 border border-stone-200">
        <img
          src={officeImage}
          alt="Office"
          className="w-full h-[240px] object-cover"
        />
      </div>

      <div className="space-y-4">

        <div className="flex items-start gap-3 bg-[#f9f8f4] p-4 rounded-xl border border-stone-100">
          <span className="w-2.5 h-2.5 rounded-full bg-[#8b6b4a] mt-1.5 shrink-0"></span>
          <div>
            <h3 className="text-base font-bold text-stone-900">Office</h3>
            <span className="text-[15px] leading-7 text-stone-700">
              Block I-209, Department of Chemical Engineering,
              IIT Delhi, Hauz Khas, New Delhi-110016, India
            </span>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-[#f9f8f4] p-4 rounded-xl border border-stone-100">
          <span className="w-2.5 h-2.5 rounded-full bg-[#8b6b4a] mt-1.5 shrink-0"></span>
          <div>
            <h3 className="text-base font-bold text-stone-900">Laboratory</h3>
            <span className="text-[15px] leading-7 text-stone-700">
              Block-I-107 and 108,
              Heterogenous Catalysis & Reaction Engineering Lab,
              IIT Delhi, Hauz Khas, New Delhi-110016, India
            </span>
          </div>
        </div>

      </div>
    </div>

    {/* RIGHT */}
    <div className="bg-white rounded-2xl shadow-lg border border-stone-200 p-7 md:p-8 flex flex-col hover:shadow-xl transition-shadow duration-300">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-serif font-bold text-stone-900">
          Latest Publications
        </h2>
        <span className="block w-14 h-[3px] bg-[#8b6b4a] rounded-full mx-auto mt-3"></span>
      </div>

      <div className="space-y-4">

        <div className="border-l-4 border-[#8b6b4a] bg-[#f9f8f4] rounded-r-xl p-4">
          <p className="text-[15px] leading-7 text-stone-700">
            New article published in <b className="text-stone-900">Energy & Fuels</b> Integrated CO₂
            Capture and Mineralization Process Using Ionic Liquids and
            Industrial Amine Absorbents: Optimization and Comparative
            Analysis.
          </p>
        </div>

        <div className="border-l-4 border-[#8b6b4a] bg-[#f9f8f4] rounded-r-xl p-4">
          <p className="text-[15px] leading-7 text-stone-700">
            New article published in <b className="text-stone-900">Fuel</b> on Data-driven design of
            catalysts for CO₂ hydrogenation to formic acid/formate:
            Toward sustainable hydrogen carrier and greener fuel.
          </p>
        </div>

        <div className="border-l-4 border-[#8b6b4a] bg-[#f9f8f4] rounded-r-xl p-4">
          <p className="text-[15px] leading-7 text-stone-700">
            New article published in
            <b className="text-stone-900"> Chemical Engineering Journal</b> Reductive transfer
            hydrogenation of furfural to 2-methylfuran over a
            Re-assisted Cu catalyst.
          </p>
        </div>

      </div>
    </div>

  </div>
</section>
    </div>
  );
}