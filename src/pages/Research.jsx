import React, { useState } from "react";

const topRow = [
  "Bio-Oil upgradation using alkylation and hydrodeoxygenation",
  "Designing supported ionic liquids for alkylated products and peptides",
  "Water splitting by Iodine-Sulfur process for H2 production",
  "Biomass to fuels and platform chemicals",
];

const midRow = [
  "FT diesel using CO2 rich syngas",
  "Heavy Oil Upgradation",
  "Water Treatment",
  "Indian Coal derived Syngas conversion to methanol",
  "Integrated CO2 absorption and conversion",
];

const bottomRow = [
  "Methane conversion to C1 and C2 alcohols",
  "Photocatalytic CO2 conversion to fuel and chemicals",
  "CO2 Reduction using carbometalated Pincer-Type complexes",
  "MOFs as adsorbents",
];

const HEX_W = 112;
const HEX_H = 72;
const COL_PITCH = HEX_W * 0.75; // horizontal distance between adjacent columns
const ROW_OFFSET = HEX_H * 0.5; // vertical shift for the middle-row columns

// 9 columns total, alternating: mid, top+bottom pair, mid, top+bottom pair, ...
// Columns holding a top+bottom pair stack them directly (they touch with zero
// gap — same-column stacking shares a full edge). Columns in between hold a
// single middle-row hexagon, vertically centred between the pair — this is
// what makes every shared edge line up exactly (true honeycomb tiling).
const honeycombColumns = [];
{
  let t = 0;
  let m = 0;
  let b = 0;
  for (let col = 0; col < 9; col++) {
    if (col % 2 === 0) {
      honeycombColumns.push({ single: midRow[m++] });
    } else {
      honeycombColumns.push({ top: topRow[t++], bottom: bottomRow[b++] });
    }
  }
}

function Hexagon({ text, style }) {
  return (
    <div
      className="absolute flex items-center justify-center text-center px-3 bg-gradient-to-br from-[#e8dcc8] to-[#c9a876] border border-[#8b6b4a]/30 hover:from-[#8b6b4a] hover:to-[#6b5138] hover:text-white group transition-colors duration-300"
      style={{
        width: HEX_W,
        height: HEX_H,
        clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
        ...style,
      }}
    >
      <p className="text-[9.5px] font-semibold text-stone-800 leading-tight group-hover:text-white transition-colors duration-300">
        {text}
      </p>
    </div>
  );
}

const piProjects = [
  {
    title: "CO2 Capture and Conversion to Jet Fuel via Alcohol to Jet Process",
    status: "ongoing",
    sponsor: "Department of Science & Technology, Government of India",
    people: "Collaborator: BPCL R&D, Greater Noida. Co-PIs: Prof. Vikrant (IITD); External Co-PIs: Drs. Rajeev Kumar, Chanchal Samanta, Arundathi Racha (BPCL R&D) & Prof. Mahendra Sunkara, Univ. of Louisville, Kentucky, USA, MI Partner",
    abstract: "In this project, CO2 capture from refinery off-gas in solvent blends developed in PI's lab at IIT Delhi will be used for efficient capture and regeneration using high-gravity (Higee) technology in BPCL R&D, where a demonstration pilot plant is envisaged for converting this captured CO2 to alcohols over IIT Delhi developed catalysts and hydrogen from an electrolyser (eH2). The demo pilot plant at BPCL will have a hydrogenation reactor followed by an alcohol-to-jet conversion reactor. Process simulations for the scale-up of the CO2 capture and catalytic conversion to alcohols in a slurry phase reactor, followed by their catalytic conversion to sustainable jet fuel (ATJ), will be performed at IIT Delhi to identify the most energy-efficient pilot plant design.",
  },
  {
    title: "Dual functionalized ionic liquids assisted CO2 photocatalytic reduction to C1-C2 alcohols using transition metal catalysts",
    status: "ongoing",
    sponsor: "SPARC, Ministry of Education, Government of India",
    people: "Co-PI: Prof. M.A. Haider, IIT Delhi; External Co-PIs: Profs. Manish Shetty & M.M. Faruque Hasan, Texas A&M Univ., USA",
    abstract: "This research work aims at photocatalytic reduction of CO2 in an aqueous medium, exploring the synergistic application of dual functionalized ionic liquids (DFILs) in conjunction with copper nanodots (CuNDs) on transition metal catalysts such as WO3, MoS2, TiO2, ZnO, BiVO4 and Bi2MoO6. The synthesized DFILs, serving as both solvents and stabilizers, facilitate the dispersion of CuNDs onto the semiconductor catalyst surface, enhancing catalytic efficiency. The photocatalytic reduction of CO2 in this system leads to the selective production of valuable chemicals such as methanol, ethanol, carbon monoxide, hydrogen, and methane, and fosters researcher and idea exchange between IITD and Texas A&M University, USA.",
  },
  {
    title: "Continuous data mining, analysis and improvements in the integrated atmospheric closed-loop I-S process set-up in quartz/glass",
    sponsor: "ONGC Energy Centre Trust",
    people: "Co-PIs: Profs. A.N. Bhaskarwar & Anupam Shukla, IITD",
    abstract: "The atmospheric three-step closed-loop iodine-sulfur (I-S) thermochemical process is a promising route for hydrogen production by water splitting. This project focuses on continuous running of the integrated closed loop of all three sections set up at IIT Delhi, enhancing individual reaction performances by integrating real-time data acquisition with computational modeling to optimize catalyst performance and reactor efficiency.",
  },
  {
    title: "Bio-oil upgradation to fuel range hydrocarbons via integrated hydrodeoxygenation and aqueous phase reforming",
    sponsor: "TUD - IITD Strategic Partner Fund",
    people: "External Co-PI: Prof. Atul Bansode, Dept. of Chemical Engg., TU Delft, Netherlands",
    abstract: "This project proposes an integrated catalytic approach combining aqueous phase reforming (APR) and hydrodeoxygenation (HDO) for the direct conversion of lignin-derived bio-oil into fuel-range hydrocarbons. A dual-function catalyst system will be designed, where the APR-active component generates in-situ hydrogen from the aqueous phase of bio-oil, while the HDO catalyst facilitates selective oxygen removal, minimizing the need for external hydrogen sources. The project establishes structure-activity relationships, optimizes process conditions, and develops a combined APR-HDO operation in a continuous flow system alongside a healthy collaboration between IITD and TU Delft.",
  },
  {
    title: "Study the performance and analyze the environmental benefit of replacing white seal with active zinc oxide",
    tag: "Consultancy Project",
    sponsor: "Supple Rubber and Chemicals Pvt. Ltd., Delhi",
    abstract: "This consultancy project aims to study the performance and analyze the environmental benefits of replacing white seal with active zinc oxide, focusing on its impact on product efficiency, sustainability, and reduced environmental footprint.",
  },
  {
    title: "Sulphide/Sulphur Removal from Carbide plant wastewater (Lagoon/Decanter outlet)",
    tag: "Consultancy Project",
    sponsor: "DCM Shriram, Kota, Rajasthan",
    abstract: "This project focuses on the removal of sulfide and sulfur compounds from carbide plant wastewater, specifically targeting the lagoon and decanter outlet to improve water quality and meet environmental discharge standards.",
  },
  {
    title: "Reduction of carbon dioxide using low-cost carbometalated Pincer-Type complexes with appended functionalities",
    sponsor: "Joint Seed Money Funding Scheme (MFIRP)",
    people: "External Co-PI: Prof. Dmitri Gelman, Hebrew University of Jerusalem, Israel",
    abstract: "This project focuses on enhancing CO2 activation and hydrogenation by developing carbometalated pincer-type complexes with appended Lewis acidic functionalities in the hydrogenation catalyst. The study involves ligand design and metal complex synthesis, followed by comprehensive structural and electronic characterization at HUJI. Reactivity studies include CO2 hydrogenation to formate and methanol under varying pressures and temperatures, with mechanistic insights derived from kinetic isotope effect analysis and in-situ spectroscopic techniques. Catalyst immobilization on solid supports will be explored to facilitate continuous-flow operation in packed-bed reactors, optimizing turnover frequencies and catalyst stability.",
  },
  {
    title: "Air based Portable Oxygen Concentrators for COVID/COPD patients",
    sponsor: "Mission Bharat O2 Challenge",
    people: "Collaborator: MIC Electronics Limited, Secunderabad",
    abstract: "The project focuses on the development and deployment of air-based portable oxygen concentrators to support COVID and COPD patients, aiming to provide 3000 units under the Mission Bharat O2 Challenge.",
  },
  {
    title: "Integrated CO2 absorption and conversion to methanol in slurry phase reactors using metal complexes as a catalyst",
    sponsor: "Mission Innovations (IC#3), DST",
    people: "Collaborator: Univ. of Calgary, Canada & THERMAX, Pune. Co-PI: Prof. Shantanu Roy, Dept. of Chem. Engg., IITD",
    abstract: "The main intent of this project is integrated CO2 capture and conversion to methanol at milder process conditions compared to industrial methanol production from syngas. Rational design of a system of mixtures of polyamines and ionic liquids, having negligible volatility, will absorb CO2 from industrial process streams. The metal complexes, under slurry phase conditions, catalyze the reduction of the absorbed CO2 to methanol. Higher CO2 absorption capacity is achieved under aqueous conditions compared to anhydrous conditions.",
  },
  {
    title: "Insights into the structural tuning of bifunctional catalyst for carbon-neutral fuel production from second-generation biomass",
    sponsor: "UCL - IITD Strategic Partner Fund",
    people: "Co-PI: Prof. Ryan Wang, UCL",
    abstract: "This project developed a bifunctional FeCo catalyst that effectively utilizes CO2 as a carbon source without additional H2. By leveraging in-situ spectroscopy techniques such as X-ray absorption fine structure and near-edge XAFS at UCL, we explored the atomic-scale structural changes of metal oxide and carbide phases during FT synthesis. The insights were then used in the development of a kinetic model, validated using a high-pressure plug flow reactor at IIT Delhi.",
  },
  {
    title: "Bimetallic nanocatalysts supported on nanostructured carbon for production of biofuels and value-added chemicals through a hydrodeoxygenation process",
    sponsor: "SPARC, Ministry of Education, Government of India",
    people: "Co-PI: Prof. George Zhao, The University of Queensland, Brisbane, Australia",
    abstract: "The overall objective of this project is to develop a systematic and combined thermodynamic, kinetic, mechanistic, and structure-activity relationship study of HDO reactions, aimed at a sustainable and industrially viable process along with researcher exchange interaction between IITD and UQ.",
  },
  {
    title: "Simulation and Experimental Validation of the Closed Loop I-S Process for Hydrogen Production",
    sponsor: "ONGC Energy Centre Trust",
    abstract: "The iodine-sulfur (I-S) thermochemical process is a promising method for large-scale hydrogen production, but its efficiency depends on precise control of reaction kinetics, catalyst performance, and system integration. This project focused on the simulation and experimental validation of a closed-loop I-S process to optimize hydrogen yield and process stability, using a multi-scale modeling approach to simulate key reaction steps such as sulfuric acid decomposition under realistic conditions. Real-time data acquisition refines model predictions and improves process efficiency, mitigating catalyst deactivation.",
  },
  {
    title: "Development & demonstration of Closed loop I-S process in all quartz/glass assembly",
    sponsor: "ONGC Energy Centre Trust",
    abstract: "The iodine-sulfur (I-S) thermochemical cycle is a promising method for sustainable hydrogen production, requiring high-temperature processing and corrosion-resistant materials. This project focuses on developing and demonstrating a closed-loop I-S process using an all-quartz/glass assembly to ensure chemical compatibility and system durability, designing a fully integrated setup for continuous sulfuric acid and hydrogen iodide decomposition, the key steps in the I-S cycle.",
  },
  {
    title: "Integrated process for conversion of lignocellulosic Biomass to Bio-ethanol and Value Added Chemicals",
    sponsor: "PCRA, Delhi",
    abstract: "This project focused on an integrated approach for converting lignocellulosic biomass into bioethanol and value-added chemicals using novel bio-chemo-catalytic strategies, synthesizing functionalized acid catalysts and optimizing process conditions to enhance biomass hydrolysis efficiency and improve bioethanol yields.",
  },
  {
    title: "Design and Development of Sulfuric Acid Concentrator and Internals for Bayonet Converter",
    sponsor: "ONGC OEC Trust",
    abstract: "This project focuses on the design and development of a sulfuric acid concentrator and its internals for a bayonet converter system, aiming to enhance acid concentration efficiency, optimize heat integration, and ensure reliable performance under industrial operating conditions.",
  },
  {
    title: "Extensive Characterization of supported metallic oxide catalyst and their stability in sulfuric acid decomposition section of I-S cycle for Hydrogen Production",
    sponsor: "ONGC OEC Trust",
    abstract: "This project focused on extensively characterizing supported metallic oxide catalysts to evaluate their stability and performance in the sulfuric acid decomposition section, using spectroscopic, microscopic, and thermal analysis techniques to investigate catalyst structure, metal-support interactions, and deactivation mechanisms, complemented by kinetic modeling.",
  },
  {
    title: "GTWG proposal on Advance Coal Technology",
    sponsor: "Department of Science and Technology, Government of India",
    people: "Co-PIs: Prof. Sharma, Centre for Energy Science, IITD; external Co-PIs: Profs. S. Jayanti & Preeti Aghalayam (IITM), Profs. A.B. Rao & Munish Chandel (IITB), Dr. Parikh & J. Parikh (IRade, Delhi)",
    abstract: "This Project Monograph outlines the development and implementation of advanced coal technologies to enhance the efficiency, environmental sustainability, and economic viability of coal utilization, including carbon capture and storage (CCS), advanced combustion techniques, coal gasification, and coal beneficiation, aiming to drive next-generation coal technologies aligned with global energy and environmental goals.",
  },
  {
    title: "CO2 conversion to Synthetic fuel via Fischer Tropsch Process",
    sponsor: "International Division, DST-South Africa Project Scheme, Government of India",
    people: "Co-PI: Dr. Kalala Jalama, Univ. of Johannesburg, South Africa",
    abstract: "Existing syngas conversion methods yield a wide range of products, making them expensive and inefficient. Two fundamental issues discussed in literature are the state and location of the active form of metal catalysts, and the mechanism of the reaction — motivating the development of a less expensive and more efficient catalytic conversion process.",
  },
  {
    title: "Mechanistic Studies on the Catalytic Decomposition of Sulfuric Acid in the I-S cycle for Hydrogen Production",
    sponsor: "ONGC, Energy Centre, New Delhi",
    abstract: "This project focuses on detailed mechanistic studies of catalytic sulfuric acid decomposition to identify active sites, reaction intermediates, and rate-determining steps, combining experimental and computational approaches including DFT calculations and kinetic modeling to develop a comprehensive reaction mechanism.",
  },
  {
    title: "Studies on the Catalytic Decomposition of Sulfuric Acid in the I-S Process for Hydrogen Production",
    sponsor: "ONGC, Energy Centre, New Delhi",
    abstract: "This study investigates the catalytic performance, reaction mechanisms, and stability of various metal oxide-based catalysts for sulfuric acid decomposition, using spectroscopic and microscopic characterization complemented by DFT calculations and kinetic modeling to improve efficiency and durability of the decomposition step.",
  },
  {
    title: "Methanol assisted Methane to Gasoline on Bi-functional Zeolite Based Catalysts",
    sponsor: "Shell Technology India Pvt. Ltd.",
    abstract: "This study explored a methanol-assisted pathway for methane-to-gasoline conversion using bi-functional zeolite-based catalysts, synthesizing catalysts with optimized metal-zeolite interactions and evaluating the influence of zeolite topology, acidity, and metal function on product selectivity and catalyst durability.",
  },
  {
    title: "Synthesis, Characterization and activity testing of large pore molecular sieve catalysts in industrially important reactions of Aromatics, Alcohols and Alkenes",
    sponsor: "Planning Unit, IIT Delhi — Research Grant for New Faculty scheme",
    abstract: "This project focused on the synthesis, characterization, and activity testing of tailored large-pore molecular sieve catalysts to optimize performance in key petrochemical transformations, developing efficient molecular sieves for selective and sustainable conversion processes.",
  },
  {
    title: "Heterogeneous Catalysis over solid acid catalysts",
    sponsor: "Industrial Research and Development unit, IIT Delhi",
    abstract: "This study explores alkylation and hydrogenation reactions over solid acid catalysts, focusing on optimizing acidity, metal dispersion, and reaction conditions for improved selectivity and stability, using advanced characterization and kinetic analysis.",
  },
  {
    title: "Determination of synergistic role played by ionic liquids in enhancing catalytic processes",
    sponsor: "SERC Fast Track Project scheme for Young Engineers & Researchers, DST, Government of India",
    abstract: "This project aimed to determine the synergistic role of ionic liquids in enhancing catalytic processes by improving reactant solubility, stabilizing active sites, and modulating acidity, investigating a range of ILs across acid-base and metal-catalyzed reactions with spectroscopic, microscopic, and computational support.",
  },
  {
    title: "Studies on Industrially Important Reactions of Aromatics, Alcohols and Alkenes on Large Pore Molecular Sieve Catalysts",
    sponsor: "Institute Sponsored Industrial Research and Development Project (ISIRD), IIT Kharagpur",
    abstract: "This study investigated catalytic performance in key transformations such as alkylation, dehydration, and olefin conversion under industrially relevant conditions, synthesizing catalysts via hydrothermal and post-synthetic modification and correlating structural properties with catalytic activity.",
  },
];

const coPiProjects = [
  {
    title: "Integration of CCU in the coal-to-methanol pilot plant — Bridging the gap to net zero",
    status: "ongoing",
    sponsor: "Department of Science & Technology, Government of India",
    people: "PI: Prof. Divesh Bhatia, Dept. of Chemical Engg., IITD",
    abstract: "This proposal aims to capture and convert the CO2 generated in the existing coal-to-methanol pilot plant into more methanol, showcasing the CCU technology platform and providing a pathway to net-zero. Selective CO2 capture from both oxygen-rich flue gas and oxygen-deficient syngas will be demonstrated, with conversion to methanol using H2 from a water electrolyser. IIT Delhi's CO2 hydrogenation catalyst will be scaled up in two stages with external suppliers, alongside catalyst development for RWGS and methanol-to-DME, and process/reactor optimization.",
  },
  {
    title: "Dependence of optimal lambda ratio on process conditions during functioning of a CNG three-way catalyst",
    status: "ongoing",
    sponsor: "Anusandhan National Research Foundation, DST, Government of India",
    people: "PI: Prof. Divesh Bhatia, Dept. of Chemical Engg., IITD",
    abstract: "Gasoline engines run under stoichiometric conditions for optimal three-way catalyst conversion of CO, NOx, and hydrocarbons; for CH4 as fuel, however, the optimal conversion of the three pollutants occurs rich of stoichiometry. This project studies the effect of lambda ratio, gas temperature, and composition on the performance of a Pd-based catalyst, and the catalyst's role in direct/indirect NOx reduction.",
  },
  {
    title: "Engineering complex metal oxide catalysts at nanoscale for high-temperature sulfuric acid decomposition from a combined experimental and theoretical approach",
    sponsor: "FIRP Project, IRD, IIT Delhi",
    people: "PI: Prof. Saswata Bhattacharya, Dept. of Physics, IITD",
    abstract: "This study engineers complex metal oxide catalysts at the nanoscale, combining experimental and theoretical approaches to enhance catalytic activity, stability, and resistance to sintering. Ex-situ and in-situ spectroscopy is paired with DFT calculations to develop next-generation catalysts with improved performance and longevity for thermochemical hydrogen production.",
  },
  {
    title: "The development of robust single-site metal-organic framework catalysts for chemoselective functionalization of light hydrocarbons including detailed reaction kinetic studies",
    sponsor: "FIRP Project, IRD, IIT Delhi",
    people: "PI: Prof. Kuntal Manna, Dept. of Chemistry, IITD",
    abstract: "This project develops a catalytic technology for direct conversion of natural gas to methanol and ethanol, modifying metal-organic frameworks to increase electrophilicity of active metal sites and enhance chemoselectivity of methane and ethane oxidation, followed by kinetics studies in a flow reactor and kinetic model development for pilot-scale reactor design.",
  },
  {
    title: "Development of Natural and Synthetic Hybrid Antimicrobial Coating for Food Packaging Materials",
    sponsor: "2021 SATU Joint Research Scheme (University of Malaysia; Vietnam National University, Ho Chi Minh City; Kaohsiung Medical University, Taiwan)",
    people: "PI: Dr. Ramesh Kasi, University of Malaysia",
    abstract: "This study develops hybrid antimicrobial coatings for food packaging by combining natural agents (essential oils, chitosan) with synthetic polymers for enhanced antimicrobial activity, durability, and mechanical strength, tested against common foodborne pathogens under real-world conditions.",
  },
  {
    title: "Effect of Oxygen Functionality and partial exfoliation on activity of Carbon Electrode for Electrooxidation of Sulfur Dioxide in Sulfuric Acid",
    sponsor: "ONGC Energy Centre Trust",
    people: "PI: Prof. Anupam Shukla, Dept. of Chemical Engg., IITD",
    abstract: "This study investigates the effect of oxygen functionality and partial exfoliation on carbon electrode activity for SO2 electrooxidation in sulfuric acid, using XPS, Raman spectroscopy, and BET analysis alongside cyclic voltammetry and chronoamperometry to optimize electrode materials for industrial sulfuric acid production.",
  },
  {
    title: "Storage and stability characteristics of Hydrogen Colloidal Gas Aphrons (CGAs) loaded with treated metal hydrides",
    sponsor: "ONGC Energy Centre Trust",
    people: "PI: Prof. A.N. Bhaskarwar, Dept. of Chemical Engg., IITD",
    abstract: "This study explores storage and stability of Hydrogen Colloidal Gas Aphrons loaded with treated metal hydrides for hydrogen storage applications, evaluating stability under varying temperature, pressure, and time using dynamic light scattering, gas chromatography, and hydrogen absorption/desorption measurements.",
  },
  {
    title: "Methanol Production from Indian Coal: Pilot Plant Demonstration, Catalysis and Scale-up Technologies",
    sponsor: "Dept. of Science and Technology, Government of India",
    people: "PI: Prof. Shantanu Roy, Dept. of Chemical Engg., IITD",
    abstract: "This project develops and demonstrates indigenous technology using India's own coal resources, setting up a 1 tonne/day methanol pilot plant based on syngas from an existing gasifier at Thermax, Pune, covering catalyst development, reactor engineering, and scale-up for optimized operation.",
  },
  {
    title: "Prolonged Stability tests of IIT-D Developed catalysts for HI decomposition reaction of S-I cycle",
    sponsor: "ONGC Energy Centre Trust",
    people: "PI: Prof. A.N. Bhaskarwar, Dept. of Chemical Engg., IITD",
    abstract: "This study evaluates the long-term stability of IIT-D-developed catalysts for the HI decomposition reaction under extended, industrially relevant operation, using XRD, BET, NH3-TPD, TEM, and in-situ spectroscopy alongside kinetic studies to understand coke formation, sintering, and degradation pathways.",
  },
  {
    title: "Technology Development for Synthetic Liquid Fuels through Process Intensification",
    sponsor: "Ministry of Education, Government of India",
    people: "PI: Prof. Shantanu Roy, Dept. of Chemical Engg., IITD",
    abstract: "This study develops advanced technologies for synthetic liquid fuel production through process intensification, optimizing reaction conditions and catalyst performance for Fischer-Tropsch synthesis and biomass-to-liquid conversion, exploring reactor design, heat integration, and continuous flow systems.",
  },
  {
    title: "Composite Applications Laboratory and Research Program in the Department of Chemical Engineering, IIT Kharagpur",
    sponsor: "TIFAC, Department of Science and Technology, New Delhi",
    abstract: "This program focused on the development and application of advanced composite materials for various industrial and engineering applications.",
  },
  {
    title: "Hydrogen storage using colloidal gas aphrons and CGAs loaded with metal halides",
    sponsor: "ONGC Energy Centre Trust",
    people: "PI: Prof. A.N. Bhaskarwar, Dept. of Chemical Engg., IITD",
    abstract: "This study investigates hydrogen storage using colloidal gas aphrons loaded with metal halides to improve hydrogen uptake and release dynamics, evaluating stability across temperature, pressure, and time using gas chromatography and hydrogen release measurements.",
  },
];

function ProjectAccordion({ project, isOpen, onToggle, index }) {
  return (
    <div
      className={`border rounded-2xl bg-white overflow-hidden transition-all duration-200 ${
        isOpen ? "border-[#8b6b4a] shadow-md" : "border-stone-200 hover:border-stone-300 hover:shadow-sm"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full text-left px-6 py-5 flex items-start gap-4"
      >
        <span className="shrink-0 w-8 h-8 rounded-full bg-[#f3ede4] text-[#8b6b4a] text-sm font-bold flex items-center justify-center mt-0.5">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg md:text-xl font-bold text-stone-900 leading-snug tracking-tight">
            {project.title}
          </h3>

          <div className="flex flex-wrap items-center gap-2 mt-2.5">
            {project.status && (
              <span className="text-[11px] font-semibold uppercase tracking-wide text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                Ongoing
              </span>
            )}
            {project.tag && (
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#8b6b4a] bg-[#f3ede4] px-2.5 py-1 rounded-full">
                {project.tag}
              </span>
            )}
            <span className="text-sm font-medium text-stone-700">{project.sponsor}</span>
          </div>

          {project.people && (
            <p className="text-xs text-stone-400 mt-2 leading-relaxed">{project.people}</p>
          )}
        </div>

        <span
          className={`shrink-0 w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-[#8b6b4a] text-lg font-bold transition-transform duration-300 ${
            isOpen ? "rotate-45 bg-[#f3ede4] border-[#8b6b4a]" : ""
          }`}
        >
          +
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 pl-[4.5rem] text-[15px] text-stone-600 leading-relaxed border-t border-stone-100 pt-5">
            {project.abstract}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Research() {
  const [openKey, setOpenKey] = useState(null);

  const toggle = (key) => setOpenKey((prev) => (prev === key ? null : key));

  return (
    <div className="bg-[#f9f8f4] min-h-screen">
      {/* Research Interests */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <h1 className="text-3xl md:text-4xl font-bold font-serif text-stone-900 text-center mb-12">
          Research Interests
        </h1>

        {/* Honeycomb — desktop/tablet, 3 rows */}
        <div
          className="hidden md:block relative mx-auto"
          style={{
            width: 8 * COL_PITCH + HEX_W,
            height: HEX_H * 2,
          }}
        >
          {honeycombColumns.map((cell, col) =>
            cell.single !== undefined ? (
              <Hexagon
                key={col}
                text={cell.single}
                style={{ left: col * COL_PITCH, top: ROW_OFFSET }}
              />
            ) : (
              <React.Fragment key={col}>
                <Hexagon text={cell.top} style={{ left: col * COL_PITCH, top: 0 }} />
                <Hexagon text={cell.bottom} style={{ left: col * COL_PITCH, top: HEX_H }} />
              </React.Fragment>
            )
          )}
        </div>

        {/* Simple card grid — mobile */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {[...topRow, ...midRow, ...bottomRow].map((interest, i) => (
            <div
              key={i}
              className="bg-white border border-stone-200 rounded-xl p-4 text-center flex items-center justify-center"
            >
              <p className="text-[13px] font-medium text-stone-800 leading-snug">{interest}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Research Projects */}
      <section className="max-w-4xl mx-auto px-5 md:px-8 pb-20">
        <h2 className="text-2xl md:text-3xl font-bold font-serif text-stone-900 text-center mb-2">
          Research Projects
        </h2>
        <div className="w-16 h-1 bg-[#8b6b4a] rounded-full mx-auto mb-12" />

        <h3 className="text-xl font-bold text-stone-900 mt-4 mb-6 pb-3 border-b-2 border-stone-200">
          Sponsored Projects <span className="text-[#8b6b4a]">as Principal Investigator</span>
        </h3>
        <div className="flex flex-col gap-4">
          {piProjects.map((p, i) => (
            <ProjectAccordion
              key={"pi-" + i}
              project={p}
              index={i}
              isOpen={openKey === "pi-" + i}
              onToggle={() => toggle("pi-" + i)}
            />
          ))}
        </div>

        <h3 className="text-xl font-bold text-stone-900 mt-16 mb-6 pb-3 border-b-2 border-stone-200">
          Sponsored Projects <span className="text-[#8b6b4a]">as Co-Principal Investigator</span>
        </h3>
        <div className="flex flex-col gap-4">
          {coPiProjects.map((p, i) => (
            <ProjectAccordion
              key={"copi-" + i}
              project={p}
              index={i}
              isOpen={openKey === "copi-" + i}
              onToggle={() => toggle("copi-" + i)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}