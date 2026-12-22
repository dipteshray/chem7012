import { UnitData } from '../types';

export const unit5: UnitData = {
  id: 'unit-5',
  number: 5,
  shortTitle: 'Thermal Methods (TGA & DTA)',
  title: 'Unit 5 · Thermal Methods of Analysis (Thermogram, TGA & DTA)',
  hours: 5,
  stars: 5,
  accent: '#9c2b3f',
  subtitle:
    'Complete point-by-point notes covering thermal classification, thermo-microscopy, TGA principles, types, instrumentation, factors, classic thermograms (CaC₂O₄·H₂O, AgNO₃, CaCO₃/MgCO₃, primary standards), DTG, and DTA with all 9 textbook figures.',
  syllabusScope:
    'Different methods of analysis: thermogram, TGA, DTA and their applications.',
  simulatorId: 'tga',
  topics: [
    {
      id: 'u5-overview',
      number: '5.1',
      title: 'Thermal Methods of Analysis Overview: Physical Properties, Techniques, Instruments & Thermo-Microscopy',
      syllabusTag: 'Different thermal methods of analysis',
      stars: 5,
      readMinutes: 8,
      intro:
        'Thermal analysis encompasses a group of analytical techniques in which a physical or chemical property of a substance (such as its mass, temperature, enthalpy, dimensions, or optical properties) is continuously monitored as a function of temperature or time while the sample undergoes a controlled heating or cooling programme.',
      sections: [
        {
          heading: 'Classification of Thermal Techniques by Monitored Physical Property',
          paragraphs: [
            'When heat is supplied linearly to a chemical sample, physical transitions (melting, polymorphic transformation, glass transition, expansion) and chemical reactions (dehydration, decarboxylation, oxidation, pyrolysis) alter specific measurable properties. Selecting the correct thermoanalytical technique depends entirely on which physical property changes during the transition of interest—summarized in **Table 5.1**, which has appeared verbatim in four separate Burdwan University papers!',
            'Notice that a **physical transition like melting** involves **zero change in mass** (so TGA shows a completely flat horizontal line) while absorbing latent heat of fusion (so DTA records a sharp downward endothermic peak and Thermo-microscopy visually shows solid crystals collapsing into a liquid). Conversely, **dehydration or carbonate decomposition** evolves gas, producing both a downward weight-loss step in TGA and an endothermic peak in DTA.',
          ],
        },
        {
          heading: 'Thermo-Microscopy (Hot-Stage Microscopy) & Its Analytical Applications',
          paragraphs: [
            '**Thermo-microscopy** (also called *thermoptometry* or *hot-stage microscopy*) couples a polarized optical microscope with an electronically controlled heating/cooling stage (typically operating from **$-180^\\circ\\text{C}$ to $+600^\\circ\\text{C}$**). As the sample is heated, an analyst directly views and records changes in crystal morphology, colour, refractive index, birefringence, bubble evolution, and phase transitions in real time.',
            'Its **three chief analytical applications** are: (1) **Polymorphism & Liquid-Crystal Identification**—visually distinguishing enantiotropic/monotropic crystal polymorphs and mesophase transitions invisible to TGA; (2) **Exact Melting Point, Purity & Binary Phase Diagrams**—measuring sharp eutectic melting points and detecting trace impurities in pharmaceuticals and organic solids; and (3) **Desolvation, Dehydration & Sublimation Verification**—directly observing gas bubble evolution or needle-crystal sublimation to confirm whether an ambiguous DTA endothermic peak represents melting or solvent loss.',
          ],
        },
      ],
      tables: [
        {
          title: 'Table 5.1 — Master Classification of Thermal Analytical Techniques (PYQ 2020 New/Old, 2021, 2023!)',
          headers: ['Physical Property Monitored', 'Name of Technique', 'Instrument Used', 'Characteristic Phenomena Studied'],
          rows: [
            ['(i) Dimension (Length / Volume)', 'Thermomechanical Analysis (TMA) / Thermodilatometry', 'Dilatometer / TMA Apparatus', 'Thermal expansion coefficient, polymer softening, sintering'],
            ['(ii) Enthalpy (Heat Flow $\\Delta H$)', 'Differential Scanning Calorimetry (DSC)', 'Differential Scanning Calorimeter', 'Heat of fusion, specific heat capacity ($C_p$), glass transition ($T_g$)'],
            ['(iii) Mass (Weight)', 'Thermogravimetric Analysis (TGA) & DTG', 'Thermobalance', 'Dehydration, thermal decomposition, oxidation, mixture composition'],
            ['(iv) Temperature Difference ($\\Delta T$)', 'Differential Thermal Analysis (DTA)', 'DTA Apparatus (Dual Thermocouple)', 'Melting, crystallization, polymorphic transitions, decomposition'],
            ['(v) Optical Property (Birefringence / Colour)', 'Thermo-microscopy (Thermoptometry)', 'Hot-Stage Polarizing Microscope', 'Visual melting point, polymorphism, desolvation, liquid crystals'],
          ],
        },
      ],
      pyqs: [
        {
          id: 'u5-pyq-1',
          question:
            'Mention the techniques and instruments used for monitoring the following physical properties as a function of heat supplied to the substance: (i) dimension, (ii) enthalpy, (iii) mass, (iv) temperature, and (v) optical property.',
          years: ['2020 (New Q4)', '2020 (Old Q7)', '2021 (Q10)', '2023 (Q3b)'],
          repeatCount: 4,
          marks: '5M',
          stars: 5,
          answerBlocks: [
            '1. **(i) Dimension:** Technique — **Thermomechanical Analysis (TMA) / Thermodilatometry**; Instrument — **Dilatometer / TMA Apparatus**.',
            '2. **(ii) Enthalpy:** Technique — **Differential Scanning Calorimetry (DSC)**; Instrument — **Differential Scanning Calorimeter**.',
            '3. **(iii) Mass:** Technique — **Thermogravimetric Analysis (TGA)**; Instrument — **Thermobalance**.',
            '4. **(iv) Temperature:** Technique — **Differential Thermal Analysis (DTA)**; Instrument — **DTA Apparatus** (differential thermocouple assembly).',
            '5. **(v) Optical property:** Technique — **Thermo-microscopy (Thermoptometry)**; Instrument — **Hot-Stage Polarizing Microscope**.',
          ],
          examTip: 'Asked 4 times in 5 years! Write it as a crisp 3-column table for guaranteed 5/5 marks.',
        },
        {
          id: 'u5-pyq-2',
          question: 'What is thermo-microscopy? Mention three applications of thermo-microscopy.',
          years: ['2020 (New Q10)', '2023 (Q4b)'],
          repeatCount: 2,
          marks: '3M',
          stars: 4,
          answerBlocks: [
            '**Definition:** **Thermo-microscopy** (hot-stage microscopy) is a thermal analytical technique in which a sample is heated or cooled at a programmed rate ($-180^\\circ\\text{C}$ to $+600^\\circ\\text{C}$) on a transparent hot stage mounted beneath a polarizing optical microscope so that optical and morphological transitions (birefringence, melting, crystal growth, bubble evolution) are observed directly as a function of temperature.',
            '**Three Key Applications:** (1) **Polymorphism & Liquid Crystals:** Identifies solid–solid polymorphic transitions and mesophases where TGA shows zero mass change; (2) **Melting Point & Purity Analysis:** Determines sharp melting/eutectic points and binary solid–liquid phase diagrams of pharmaceuticals; (3) **Desolvation & Sublimation Verification:** Visually confirms dehydration bubble release or sublimation, resolving whether a DTA endotherm is melting or decomposition.',
          ],
        },
      ],
    },
    {
      id: 'u5-tga-principle-types',
      number: '5.2',
      title: 'Thermogravimetric Analysis (TGA): Principle, Thermogram, Classification & Instrumentation',
      syllabusTag: 'Thermogram, TGA principle, classification & instrumentation',
      stars: 5,
      readMinutes: 10,
      intro:
        'Thermogravimetric Analysis (TGA) is the most widely used quantitative thermal technique in analytical chemistry. By hanging a tiny sample pan ($5\\text{–}20\\text{ mg}$) from a high-precision microbalance inside a programmable electric furnace, TGA continuously plots sample mass against temperature—generating a staircase fingerprint called a **thermogram**.',
      sections: [
        {
          heading: 'Principle of TGA & Anatomy of a Thermogram',
          paragraphs: [
            'In **TGA**, the mass ($m$ or $\\%$ original weight) of an analyte is recorded continuously as a function of temperature ($T$) or time ($t$) under a controlled gas atmosphere ($\\text{N}_2$, Ar, He, air, or $\\text{O}_2$). The resulting curve is called a **thermogram (TG curve)**.',
            'Every thermogram consists of two geometric features: (1) **Horizontal Plateaus** where $\\frac{dm}{dT} = 0$, signifying temperature windows over which a specific chemical phase is thermally stable with constant composition; and (2) **Sloping Steps** where mass drops rapidly (due to volatilization, dehydration, decarboxylation, or pyrolysis) or occasionally rises (due to oxidative gas uptake such as $2\\text{Cu} + \\text{O}_2 \\to 2\\text{CuO}$ in air). The temperature at which decomposition begins is the **initial procedural decomposition temperature ($T_i$)** and the temperature where the step finishes is the **final temperature ($T_f$)**.',
          ],
        },
        {
          heading: 'Classification of TGA Based on Temperature Change (3 Modes)',
          paragraphs: [
            'Based on how the furnace temperature is varied during measurement, TGA is classified into **three operational modes**:',
            '1. **Isothermal (Static) Thermogravimetry:** Sample temperature is held strictly **constant** ($T = \\text{const}$) while weight change is plotted against **time ($t$)**. Ideal for measuring decomposition rate constants ($k$), activation energies, and long-term thermal shelf life.',
            '2. **Quasi-Static Thermogravimetry:** The sample is heated in discrete temperature increments and held at each temperature until **constant weight** is attained before raising $T$ to the next step. Eliminates thermal lag and yields true equilibrium decomposition temperatures.',
            '3. **Dynamic Thermogravimetry:** The sample is heated continuously at a **predetermined linear heating rate** ($\\beta = dT/dt$, typically $3.5\\text{–}10^\\circ\\text{C min}^{-1}$) while weight is plotted continuously against temperature ($T$). This is the fastest and most common routine mode in analytical laboratories.',
          ],
        },
        {
          heading: 'Instrumentation — Schematic Components of a Thermobalance',
          paragraphs: [
            'A modern **thermobalance** (**Fig. 5.1**) integrates six precision sub-systems: (1) **Recording Microbalance**—usually a **null-type electrobalance** (optical photodiode senses tiny beam deflection and feeds restoring electromagnetic current to keep the sample fixed in the uniform hot zone, sensitive to $\\pm 1\\ \\mu\\text{g}$); (2) **Programmable Electric Furnace**—non-inductively wound resistance furnace capable of linear heating from room temperature up to $1000\\text{–}1500^\\circ\\text{C}$; (3) **Sample Holder / Crucible**—chemically inert shallow pan of Platinum, Alumina ($\\text{Al}_2\\text{O}_3$), or Quartz; (4) **Temperature Sensor & Programmer**—Chromel–Alumel (up to $1100^\\circ\\text{C}$) or Pt/Pt–Rh thermocouple placed as close as possible to the sample without touching the pan; (5) **Purge Gas / Vacuum Control System**—supplies dry $\\text{N}_2$, He, Ar, air, or vacuum to sweep away evolved gases and protect balance electronics; and (6) **Data Recorder / Microprocessor**—plots TG ($m$ vs. $T$) and DTG ($dm/dt$ vs. $T$) curves automatically.',
          ],
        },
      ],
      figures: [
        {
          id: 'fig-u5-tga-block',
          src: '/images/cropped/crop_u5_tga_block.png',
          title: 'Fig. 5.1 — Schematic Block Diagram of a TGA Thermobalance Instrument',
          caption: 'Shows the furnace, sample crucible, thermocouple, null-type recording microbalance, temperature controller, purge gas/vacuum manifold, and recorder (matches Burdwan PYQ 2022 Q3d).',
          sourceLabel: 'Cropped from Class Notes (DD SIR p. 5)',
          sourceType: 'cropped-note',
        },
      ],
      pyqs: [
        {
          id: 'u5-pyq-3',
          question: 'Classify TGA in terms of temperature increase / "rise in temperature" of an analyte. Define each type.',
          years: ['2020 (New Q3a)', '2020 (Old Q6)', '2021 (Q6)', '2024 (Q1)'],
          repeatCount: 4,
          marks: '2–3M',
          stars: 5,
          answerBlocks: [
            'Based on the mode of temperature increase, TGA is classified into **three types**:',
            '1. **Isothermal (Static) TGA:** The sample is maintained at a fixed constant temperature ($T = \\text{constant}$) and weight change is recorded continuously as a function of time ($t$).',
            '2. **Quasi-static TGA:** The sample is heated in successive temperature steps and held isothermally at each step until constant mass is achieved before stepping up to the next temperature.',
            '3. **Dynamic TGA:** The sample is heated continuously at a constant linear rate ($dT/dt = \\text{constant}$, e.g. $5\\text{–}10^\\circ\\text{C min}^{-1}$) while mass is recorded as a function of temperature ($T$).',
          ],
          examTip: 'Asked 4 times in 5 years! Always include all three types with crisp one-line definitions.',
        },
        {
          id: 'u5-pyq-5',
          question: 'Draw a schematic diagram of a TGA instrument.',
          years: ['2022 (Q3d)'],
          repeatCount: 1,
          marks: '2M',
          stars: 4,
          answerBlocks: [
            'Sketch the clean 6-module schematic diagram directly below containing: (1) **Programmable Furnace**, (2) **Sample Crucible ($\\text{Pt}/\\text{Al}_2\\text{O}_3$)** suspended from the beam, (3) **Thermocouple**, (4) **Null-type Recording Microbalance** inside a sealed housing, (5) **Vacuum / Purge Gas Inlet ($\\text{N}_2$/Ar/He/Air)**, and (6) **Temperature Programmer & Data Recorder**.',
          ],
          figure: {
            id: 'pyq-fig-u5-tga-block',
            src: '/images/cropped/crop_u5_tga_block.png',
            title: 'Exact Exam Schematic — TGA Recording Thermobalance',
            caption: 'Label all 6 modules clearly (Furnace, Crucible, Thermocouple, Microbalance, Purge Gas, Programmer/Recorder) for full 2/2 marks.',
            sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf)',
            sourceType: 'cropped-note',
          },
        },
      ],
    },
    {
      id: 'u5-tga-factors-dtg',
      number: '5.3',
      title: 'Factors Affecting TGA Thermograms & Derivative Thermogravimetry (DTG)',
      syllabusTag: 'Factors influencing TGA thermograms & DTG',
      stars: 5,
      readMinutes: 9,
      intro:
        'Decomposition temperatures recorded on a dynamic TGA curve ($T_i$ and $T_f$) are **procedural**, not absolute thermodynamic constants—changing the heating rate, purge gas, sample weight, or crucible shape can shift a thermogram by $50\\text{–}200^\\circ\\text{C}$! Knowing how instrumental and sample variables alter the curve is essential both in the lab and for Burdwan exams.',
      sections: [
        {
          heading: 'Instrumental Factors vs. Sample Characteristics Affecting TGA',
          paragraphs: [
            '**A. Instrumental Factors:** (1) **Heating Rate ($\\beta = dT/dt$):** Increasing the heating rate causes thermal lag between furnace wall and sample interior, shifting both $T_i$ and $T_f$ to **higher temperatures** and merging closely spaced intermediate plateaus (slow rates like $3.5\\text{–}5^\\circ\\text{C min}^{-1}$ give sharper, better-resolved plateaus). (2) **Furnace Atmosphere:** Static air traps product gases around the sample, suppressing reversible decomposition by **Le Chatelier\'s principle**—for example, $\\text{CaCO}_3 \\rightleftharpoons \\text{CaO} + \\text{CO}_2$ decomposes around $700\\text{–}850^\\circ\\text{C}$ in flowing $\\text{N}_2$, but shifts dramatically above **$900^\\circ\\text{C}$** in a $\\text{CO}_2$ atmosphere! Oxidative air/$\\text{O}_2$ also burns evolved $\\text{CO}$ or organic char unlike inert $\\text{N}_2$/Ar. (3) **Crucible Geometry & Buoyancy:** Flat shallow pans permit fast gas escape and sharp steps, whereas deep narrow crucibles trap evolved gases and raise $T_f$. Furthermore, as gas inside the furnace heats up, its density falls, lowering upward buoyant force and causing an *apparent weight gain* on an empty pan unless corrected with a blank run.',
            '**B. Sample Characteristics:** (1) **Sample Weight:** Large samples ($> 50\\text{ mg}$) develop internal temperature gradients and slow gas diffusion, raising $T_f$ and smearing out plateaus; small samples ($5\\text{–}20\\text{ mg}$) yield crisp, reproducible curves. (2) **Particle Size & Packing Density:** Finely powdered, loosely packed samples offer higher surface area and easier gas diffusion, shifting decomposition slightly lower and improving reproducibility compared to coarse crystals or tightly packed pellets. (3) **Heat of Reaction ($\\Delta H$) & Thermal Conductivity:** Endothermic reactions momentarily cool the sample below furnace temperature (increasing lag), whereas strongly exothermic reactions cause sample temperature to spike ahead of the programmed ramp.',
          ],
        },
        {
          heading: 'Derivative Thermogravimetry (DTG)',
          paragraphs: [
            'When two consecutive weight losses overlap slightly on a regular TG curve, it becomes hard to read the exact transition temperature between them. **Derivative Thermogravimetry (DTG)** solves this by electronically plotting the **first derivative of mass with respect to time ($dm/dt$) or temperature ($dm/dT$)** against $T$ (**Fig. 5.5** and **Fig. 5.8**). Every sloping TG step converts into a sharp peak where: (1) the peak maximum gives the exact temperature of **maximum decomposition rate**; (2) the **area under each DTG peak** is directly proportional to the total mass lost in that step; and (3) overlapping decompositions (such as $\\text{MgCO}_3$ + $\\text{CaCO}_3$ mixtures) resolve cleanly into distinct baseline-separated peaks!',
          ],
        },
      ],
      tables: [
        {
          title: 'Table 5.2 — Summary of Instrumental & Sample Factors Affecting TGA Thermograms (PYQ 2021, 2023, 2024)',
          headers: ['Factor', 'Category', 'Effect on Thermogram'],
          rows: [
            ['Faster Heating Rate ($dT/dt$)', 'Instrumental', 'Shifts $T_i, T_f$ higher (thermal lag); blurs closely spaced intermediates'],
            ['Furnace Atmosphere ($\\text{N}_2$/Air/$\\text{CO}_2$)', 'Instrumental', 'Product gas ($\\text{CO}_2$ over $\\text{CaCO}_3$) shifts decomposition sharply higher; $\\text{O}_2$ causes oxidation'],
            ['Crucible Shape & Buoyancy', 'Instrumental', 'Shallow pan = fast gas escape; hot gas density drop causes apparent buoyancy weight gain'],
            ['Larger Sample Mass', 'Sample', 'Thermal gradient & gas trapping raise $T_f$ and broaden steps'],
            ['Finer Particle Size', 'Sample', 'Greater surface area & faster gas diffusion lower $T_i, T_f$ and sharpen plateaus'],
            ['Reaction Enthalpy ($\\Delta H$)', 'Sample', 'Endothermic lags furnace $T$; exothermic overshoots furnace $T$'],
          ],
        },
      ],
      pyqs: [
        {
          id: 'u5-pyq-4',
          question: 'Mention the different factors affecting the results of TGA and a thermogram.',
          years: ['2021 (Q7)', '2023 (Q3a)', '2024 (Q1)'],
          repeatCount: 3,
          marks: '3M',
          stars: 5,
          answerBlocks: [
            'Factors influencing a TGA thermogram fall into **two categories**:',
            '**1. Instrumental Factors:** (a) **Heating Rate ($dT/dt$):** Faster heating shifts $T_i$ and $T_f$ higher due to thermal lag and merges closely spaced steps; (b) **Furnace Atmosphere:** Flowing vs. static and reactive vs. inert gas—e.g. $\\text{CO}_2$ delays $\\text{CaCO}_3$ decomposition to higher $T$ by Le Chatelier\'s principle, while air/$\\text{O}_2$ promotes oxidation; (c) **Crucible Geometry & Buoyancy:** Shallow flat pans allow rapid gas escape, and heating lowers gas density causing an apparent buoyancy weight gain.',
            '**2. Sample Characteristics:** (a) **Sample Mass:** Smaller masses ($5\\text{–}20\\text{ mg}$) minimize internal temperature gradients and yield sharper plateaus; (b) **Particle Size & Packing:** Finer, loosely packed powders allow faster heat transfer and gas escape, lowering decomposition temperatures; (c) **Heat of Reaction & Thermal Conductivity:** Endothermic/exothermic enthalpies make actual sample temperature lag behind or overshoot the furnace ramp.',
          ],
          examTip: 'Asked in 2021, 2023, AND 2024! Always organize neatly into **Instrumental Factors** and **Sample Factors**.',
        },
      ],
    },
    {
      id: 'u5-tga-curves-apps',
      number: '5.4',
      title: 'Classic TGA Thermograms & Quantitative Applications (CaC₂O₄·H₂O, AgNO₃, MCO₃·2H₂O, CaCO₃/MgCO₃ & Primary Standards)',
      syllabusTag: 'TGA thermograms & quantitative analytical applications',
      stars: 5,
      readMinutes: 14,
      intro:
        'This section is the single highest-scoring calculation and diagram hub of Unit 5! Every horizontal plateau and downward step on a TGA curve directly obeys exact molecular stoichiometry: $\\%\\text{ mass lost} = \\frac{\\text{Molar mass of evolved gas}}{\\text{Formula weight of initial compound}} \\times 100$.',
      sections: [
        {
          heading: '1. Calcium Oxalate Monohydrate (CaC₂O₄·H₂O, FW = 146) — The Benchmark 3-Step TGA Curve',
          paragraphs: [
            'Calcium oxalate monohydrate (**Fig. 5.2**) is the universal calibration standard for thermobalances because it decomposes in **three clean, baseline-separated stoichiometric stages** separated by four horizontal plateaus:',
            '• **Stage I ($100\\text{–}250^\\circ\\text{C}$) — Dehydration:** $\\text{CaC}_2\\text{O}_4\\cdot\\text{H}_2\\text{O} \\to \\text{CaC}_2\\text{O}_4 + \\text{H}_2\\text{O}\\uparrow$. Loss $= \\frac{18}{146} \\times 100 = \\mathbf{12.33\\%}$ ($\\mathbf{2.46\\text{ mg}}$ for a $20\\text{ mg}$ sample). Stable anhydrous $\\text{CaC}_2\\text{O}_4$ plateau extends from $250\\text{ to }400^\\circ\\text{C}$ ($87.7\\%$ mass remaining).',
            '• **Stage II ($400\\text{–}500^\\circ\\text{C}$) — Carbon Monoxide Evolution:** $\\text{CaC}_2\\text{O}_4 \\to \\text{CaCO}_3 + \\text{CO}\\uparrow$. Loss $= \\frac{28}{146} \\times 100 = \\mathbf{19.18\\%}$ ($\\mathbf{3.84\\text{ mg}}$ for $20\\text{ mg}$). Stable $\\text{CaCO}_3$ plateau runs from $500\\text{ to }700^\\circ\\text{C}$ ($68.5\\%$ mass remaining).',
            '• **Stage III ($700\\text{–}850^\\circ\\text{C}$) — Decarbonation:** $\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2\\uparrow$. Loss $= \\frac{44}{146} \\times 100 = \\mathbf{30.14\\%}$ ($\\mathbf{6.02\\text{ mg}}$ for $20\\text{ mg}$). Final stable **$\\text{CaO}$** residue plateau appears above $850^\\circ\\text{C}$ ($\\frac{56}{146} = \\mathbf{38.4\\%} = \\mathbf{7.68\\text{ mg}}$ remaining; total cumulative loss $= 61.6\\%$).',
          ],
        },
        {
          heading: '2. Silver Nitrate (AgNO₃) & Hydrated Metal Carbonate (MCO₃·2H₂O) Thermograms',
          paragraphs: [
            '**Silver Nitrate ($\\text{AgNO}_3$, FW $= 169.87$, Fig. 5.3):** Remains completely stable with **zero weight loss** ($100\\%$ horizontal plateau) all the way up to **$473^\\circ\\text{C}$** (crucially, even though $\\text{AgNO}_3$ melts at $212^\\circ\\text{C}$, melting emits no gas so the TGA line stays perfectly flat!). Between **$473\\text{ and }608^\\circ\\text{C}$**, it decomposes in one clean step: $$\\text{AgNO}_3(l) \\xrightarrow{473\\text{–}608^\\circ\\text{C}} \\text{Ag}(s) + \\text{NO}_2(g)\\uparrow + \\frac{1}{2}\\text{O}_2(g)\\uparrow$$ losing $\\frac{62.0}{169.87} = \\mathbf{36.5\\%}$ mass and leaving a flat plateau of pure metallic **Ag** ($\\mathbf{63.5\\%}$ remaining mass) above $608^\\circ\\text{C}$. (In contrast, $\\text{Cu(NO}_3)_2$ begins decomposing much earlier around $180^\\circ\\text{C}$ to $\\text{CuO}$, allowing simultaneous TGA analysis of $\\text{Ag}^+ + \\text{Cu}^{2+}$ mixtures!)',
            '**Hydrated Metal Carbonate ($\\text{MCO}_3\\cdot 2\\text{H}_2\\text{O}$, Fig. 5.4):** Demonstrates sequential hydration-step resolution: step $A\\text{–}B$ loses the first $\\text{H}_2\\text{O}$ to form $\\text{MCO}_3\\cdot\\text{H}_2\\text{O}$, step $B\\text{–}C$ loses the second $\\text{H}_2\\text{O}$ to yield anhydrous $\\text{MCO}_3$ (plateau $C\\text{–}D$), and step $D\\text{–}E$ loses $\\text{CO}_2$ ($\\Delta W$) to leave stable metal oxide $\\text{MO}$ (plateau $E\\text{–}F$).',
          ],
        },
        {
          heading: '3. Simultaneous Determination of Ca²⁺ and Mg²⁺ from CaCO₃ + MgCO₃ Mixture',
          paragraphs: [
            'Because $\\text{Mg}^{2+}$ has a smaller ionic radius and higher polarizing power than $\\text{Ca}^{2+}$, $\\text{MgCO}_3$ distorts the $\\text{CO}_3^{2-}$ ion more strongly and decomposes at a much lower temperature (**$350\\text{–}550^\\circ\\text{C}$**) than $\\text{CaCO}_3$ (**$650\\text{–}900^\\circ\\text{C}$**) (**Fig. 5.5**)! Heating a weighed dolomite/limestone mixture produces two completely separated $\\text{CO}_2$ weight-loss steps: $w_1$ (from $\\text{MgCO}_3 \\to \\text{MgO} + \\text{CO}_2\\uparrow$) and $w_2$ (from $\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2\\uparrow$). Since 1 mole of $\\text{CO}_2$ ($44.0\\text{ g}$) comes from 1 mole of each carbonate:',
            '$$m(\\text{MgCO}_3) = w_1 \\times \\frac{84.3}{44.0}, \\quad m(\\text{Mg}^{2+}) = w_1 \\times \\frac{24.31}{44.0}; \\qquad m(\\text{CaCO}_3) = w_2 \\times \\frac{100.1}{44.0}, \\quad m(\\text{Ca}^{2+}) = w_2 \\times \\frac{40.08}{44.0}$$',
          ],
        },
        {
          heading: '4. Primary Standard Moisture Detection/Removal & Major Applications of TGA',
          paragraphs: [
            '**Detecting & Removing Moisture in Primary Standards (Duval Method):** A primary standard (such as anhydrous $\\text{Na}_2\\text{CO}_3$, KHP, or $\\text{K}_2\\text{Cr}_2\\text{O}_7$) must have exact known stoichiometry free of absorbed water. Running a TGA thermogram immediately **detects** physically absorbed moisture as a small initial weight-loss step below $100\\text{–}150^\\circ\\text{C}$. The flat horizontal plateau immediately following that moisture step identifies the exact **safe oven-drying temperature range** (e.g. $110\\text{–}120^\\circ\\text{C}$, well below decomposition onset) to **remove** all moisture completely, after which cooling in a desiccator yields a pure anhydrous primary standard!',
            '**Broader Analytical Applications of TGA:** (1) Establishing exact drying and ignition temperatures for gravimetric precipitates; (2) Quantitative analysis of binary/ternary mixtures ($\\text{CaCO}_3/\\text{MgCO}_3$, $\\text{Ca/Sr/Ba}$ oxalates, $\\text{AgNO}_3/\\text{Cu(NO}_3)_2$); (3) Purity, moisture, and water-of-crystallization assays; (4) Thermal stability, filler content, and degradation kinetics of polymers and pharmaceuticals; and (5) High-temperature oxidation/corrosion studies of metals and alloys.',
          ],
        },
      ],
      formulas: [
        { label: 'CaC₂O₄·H₂O Stoichiometric Steps (FW = 146)', latex: '-\\text{H}_2\\text{O}: \\frac{18}{146}=12.3\\%,\\quad -\\text{CO}: \\frac{28}{146}=19.2\\%,\\quad -\\text{CO}_2: \\frac{44}{146}=30.1\\%,\\quad \\text{CaO}: 38.4\\%' },
        { label: 'Ca²⁺ & Mg²⁺ from Carbonate Mixture', latex: 'm(\\text{Mg}^{2+}) = w_1\\frac{24.31}{44.0}, \\qquad m(\\text{Ca}^{2+}) = w_2\\frac{40.08}{44.0}' },
      ],
      figures: [
        {
          id: 'fig-u5-cac2o4',
          src: '/images/cropped/crop_u5_cac2o4_tga.png',
          title: 'Fig. 5.2 — TGA Thermogram of 20 mg CaC₂O₄·H₂O',
          caption: 'Three clean weight-loss stages (−H₂O at 100–250°C, −CO at 400–500°C, −CO₂ at 700–850°C) with four horizontal stability plateaus ending at CaO.',
          sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 2)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-u5-agno3',
          src: '/images/cropped/crop_u5_agno3_tga.png',
          title: 'Fig. 5.3 — TGA Curves of AgNO₃, Cu(NO₃)₂ & Their Mixture',
          caption: 'AgNO₃ stays flat up to 473°C (zero loss on melting at 212°C!) and decomposes cleanly to metallic Ag (63.5%) by 608°C.',
          sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 2)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-u5-mco3',
          src: '/images/cropped/crop_u5_mco3_tga.png',
          title: 'Fig. 5.4 — Multi-Step TGA Curve of Hydrated Metal Carbonate (MCO₃·2H₂O → MCO₃ → MO)',
          caption: 'Illustrates stepwise loss of crystal waters (A–B, B–C), anhydrous MCO₃ plateau (C–D), and decarboxylation (D–E) to oxide MO (E–F).',
          sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 1)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-u5-camgco3-dtg',
          src: '/images/cropped/crop_u5_camgco3_dtg.png',
          title: 'Fig. 5.5 — Simultaneous TGA & DTG Curve for CaCO₃ + MgCO₃ Mixture',
          caption: 'Shows two resolved carbonate decomposition steps and sharp DTG peaks enabling direct determination of Mg²⁺ and Ca²⁺ without wet separation.',
          sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 4)',
          sourceType: 'cropped-note',
        },
      ],
      pyqs: [
        {
          id: 'u5-pyq-6',
          question:
            '20 mg calcium oxalate monohydrate (Formula wt. 146) loses weight 2.46 mg (12.3%) in 100–250°C, 3.84 mg (19.2%) in 400–500°C and 6.02 mg (30.1%) in 700–850°C. Draw the qualitative thermogram, mentioning and justifying the species lost in all three steps.',
          years: ['2021 (Q6)', '2022 (Q3a)', '2024 (Q3a)'],
          repeatCount: 3,
          marks: '5M',
          stars: 5,
          answerBlocks: [
            '**Step 1 ($100\\text{–}250^\\circ\\text{C}$) — Loss of $\\text{H}_2\\text{O}$ (MW $= 18$):** $$\\text{CaC}_2\\text{O}_4\\cdot\\text{H}_2\\text{O} \\longrightarrow \\text{CaC}_2\\text{O}_4 + \\text{H}_2\\text{O}\\uparrow$$ ==Calculated loss $= \\frac{18}{146} \\times 20\\text{ mg} = 2.466\\text{ mg}\\ (12.33\\%)$==, matching observed $2.46\\text{ mg}$ ($12.3\\%$). Plateau ($250\\text{–}400^\\circ\\text{C}$): anhydrous $\\text{CaC}_2\\text{O}_4$ ($17.54\\text{ mg}$).',
            '**Step 2 ($400\\text{–}500^\\circ\\text{C}$) — Loss of $\\text{CO}$ (MW $= 28$):** $$\\text{CaC}_2\\text{O}_4 \\longrightarrow \\text{CaCO}_3 + \\text{CO}\\uparrow$$ ==Calculated loss $= \\frac{28}{146} \\times 20\\text{ mg} = 3.836\\text{ mg}\\ (19.18\\%)$==, matching observed $3.84\\text{ mg}$ ($19.2\\%$). Plateau ($500\\text{–}700^\\circ\\text{C}$): $\\text{CaCO}_3$ ($13.70\\text{ mg}$).',
            '**Step 3 ($700\\text{–}850^\\circ\\text{C}$) — Loss of $\\text{CO}_2$ (MW $= 44$):** $$\\text{CaCO}_3 \\longrightarrow \\text{CaO} + \\text{CO}_2\\uparrow$$ ==Calculated loss $= \\frac{44}{146} \\times 20\\text{ mg} = 6.027\\text{ mg}\\ (30.14\\%)$==, matching observed $6.02\\text{ mg}$ ($30.1\\%$).',
            '**Final Residue ($>850^\\circ\\text{C}$):** Pure $\\text{CaO}$ (MW $= 56$): $20 - (2.46 + 3.84 + 6.02) = \\mathbf{7.68\\text{ mg}}\\ (\\mathbf{38.4\\%})$. Sketch the 3-step staircase below with all four plateaus labelled!',
          ],
          figure: {
            id: 'pyq-fig-u5-cac2o4',
            src: '/images/cropped/crop_u5_cac2o4_tga.png',
            title: 'Exact Exam Thermogram — 20 mg CaC₂O₄·H₂O Three-Step Staircase',
            caption: 'Copy this exact 4-plateau staircase (CaC₂O₄·H₂O → CaC₂O₄ → CaCO₃ → CaO) with temperatures and evolved gases labelled.',
            sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 2)',
            sourceType: 'cropped-note',
          },
          examTip: 'Asked in 2021, 2022, AND 2024! Showing all 3 molar-mass fractions ($18/146$, $28/146$, $44/146$) and all 4 plateaus gets 5/5 every single time.',
        },
        {
          id: 'u5-pyq-7',
          question: 'Draw a qualitative TGA graph for $\\text{AgNO}_3$, identifying and explaining different weight loss stages.',
          years: ['2020 (New Q3a)', '2020 (Old Q6)', '2023 (Q4c)'],
          repeatCount: 3,
          marks: '3M',
          stars: 5,
          answerBlocks: [
            '**Stage 1 ($25\\text{–}473^\\circ\\text{C}$ — Stability Plateau):** $\\text{AgNO}_3$ (FW $= 169.87$) shows a completely horizontal plateau ($100\\%$ mass). ==Although $\\text{AgNO}_3$ melts at $212^\\circ\\text{C}$, melting produces zero gas evolution and therefore zero weight change on TGA.==',
            '**Stage 2 ($473\\text{–}608^\\circ\\text{C}$ — Decomposition Step):** Molten $\\text{AgNO}_3$ decomposes sharply into metallic silver, nitrogen dioxide, and oxygen: $$\\text{AgNO}_3(l) \\longrightarrow \\text{Ag}(s) + \\text{NO}_2(g)\\uparrow + \\frac{1}{2}\\text{O}_2(g)\\uparrow$$ Total gaseous mass lost $= 46 + 16 = 62\\text{ g/mol} = \\mathbf{36.5\\%}$.',
            '**Stage 3 ($> 608^\\circ\\text{C}$ — Final Metallic Ag Plateau):** Constant horizontal line at ==$63.5\\%$ remaining mass== ($107.87 / 169.87$) corresponding to pure metallic silver.',
          ],
          figure: {
            id: 'pyq-fig-u5-agno3',
            src: '/images/cropped/crop_u5_agno3_tga.png',
            title: 'Exact Exam Thermogram — AgNO₃ Single-Step Decomposition to Metallic Ag',
            caption: 'Highlight the flat 100% plateau up to 473°C and the sharp drop down to 63.5% metallic Ag at 608°C.',
            sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 2)',
            sourceType: 'cropped-note',
          },
        },
        {
          id: 'u5-pyq-8',
          question: 'How will you detect the presence of absorbed moisture in a primary standard substance? How will you remove that moisture to make it suitable as primary standard? Mention three applications of TGA.',
          years: ['2020 (New Q10)', '2021 (Q7)', '2022 (Q3c)', '2023 (Q4a)', '2024 (Q3c)'],
          repeatCount: 5,
          marks: '3.5M',
          stars: 5,
          answerBlocks: [
            '**Detection of Absorbed Moisture:** Record a dynamic TGA thermogram of the primary standard from ambient temperature upward. Physically absorbed moisture appears as a distinct ==initial weight-loss step below $100\\text{–}150^\\circ\\text{C}$== before the curve flattens into a horizontal constant-weight plateau.',
            '**Safe Removal of Moisture:** The horizontal plateau immediately after the moisture-loss step reveals the ==safe oven-drying temperature range ($T_{\\text{dry}}$, typically $110\\text{–}120^\\circ\\text{C}$)== safely below decomposition. Heating the solid inside this plateau window for $1\\text{–}2\\text{ h}$ and cooling in a desiccator removes all moisture without decomposing the compound.',
            '**Three Major Applications of TGA:** (1) Determining safe drying and ignition temperatures for gravimetric precipitates; (2) Quantitative analysis of solid mixtures (e.g. $\\text{CaCO}_3 + \\text{MgCO}_3$ or $\\text{AgNO}_3 + \\text{Cu(NO}_3)_2$); (3) Measuring purity, hydration number, polymer thermal stability, and alloy oxidation kinetics.',
          ],
          examTip: 'Appeared in ALL FIVE Burdwan exams (2020–2024)!',
        },
        {
          id: 'u5-pyq-9',
          question: 'How will you determine the amount of $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ (or $\\text{CaCO}_3$ and $\\text{MgCO}_3$) from their mixture using TGA?',
          years: ['2024 (Q1 & Q3b)'],
          repeatCount: 2,
          marks: '3M',
          stars: 4,
          answerBlocks: [
            '**Principle:** Higher polarizing power of $\\text{Mg}^{2+}$ makes ==$\\text{MgCO}_3$ decompose much earlier ($350\\text{–}550^\\circ\\text{C}$) than $\\text{CaCO}_3$ ($650\\text{–}900^\\circ\\text{C}$)==, producing two well-separated $\\text{CO}_2$ loss steps on a single thermogram:',
            '• **Step 1 ($350\\text{–}550^\\circ\\text{C}$):** $\\text{MgCO}_3(s) \\to \\text{MgO}(s) + \\text{CO}_2(g)\\uparrow$ (measure weight loss $= w_1\\text{ mg}$).',
            '• **Step 2 ($650\\text{–}900^\\circ\\text{C}$):** $\\text{CaCO}_3(s) \\to \\text{CaO}(s) + \\text{CO}_2(g)\\uparrow$ (measure weight loss $= w_2\\text{ mg}$).',
            '**Stoichiometric Equations:** $$m(\\text{MgCO}_3) = w_1 \\times \\frac{84.3}{44.0}, \\qquad m(\\text{Mg}^{2+}) = w_1 \\times \\frac{24.31}{44.0}$$ $$m(\\text{CaCO}_3) = w_2 \\times \\frac{100.1}{44.0}, \\qquad m(\\text{Ca}^{2+}) = w_2 \\times \\frac{40.08}{44.0}$$',
          ],
          figure: {
            id: 'pyq-fig-u5-camgco3',
            src: '/images/cropped/crop_u5_camgco3_dtg.png',
            title: 'Exact Exam Curve — Simultaneous TGA/DTG Determination of MgCO₃ & CaCO₃',
            caption: 'Two cleanly separated CO₂ loss steps (w₁ for MgCO₃, w₂ for CaCO₃) allow direct calculation without wet chemical separation.',
            sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 4)',
            sourceType: 'cropped-note',
          },
        },
      ],
    },
    {
      id: 'u5-dta',
      number: '5.5',
      title: 'Differential Thermal Analysis (DTA): Principle, Boersma Equation, Heating Rate & Simultaneous DTA–TGA',
      syllabusTag: 'DTA principle, instrumentation, simultaneous DTA–TGA & applications',
      stars: 4,
      readMinutes: 11,
      intro:
        'Whenever a sample melts, crystallizes, or undergoes a crystal-structure phase transition, its mass stays constant so TGA detects nothing. **Differential Thermal Analysis (DTA)** captures EVERY physical and chemical enthalpy change by measuring the tiny temperature difference $\\Delta T = T_s - T_r$ between the sample and an inert reference heated side by side!',
      sections: [
        {
          heading: 'Principle, Instrumentation & Boersma Peak Area Relation',
          paragraphs: [
            'In **DTA**, the sample ($S$) and a thermally inert reference ($R$, such as $\\alpha\\text{-Al}_2\\text{O}_3$ or calcined kaolin that undergoes no thermal transition over the studied range) are placed in twin cups inside a single programmable furnace block. Two matched **thermocouples wired in opposition (back-to-back)** directly measure the differential temperature **$\\Delta T = T_s - T_r$** against furnace temperature $T$ (**Fig. 5.6**):',
            '• When no transition occurs, $T_s = T_r \\implies \\Delta T = 0$ (flat horizontal baseline).',
            '• During an **Endothermic change** (melting, vaporization, dehydration, reduction), the sample absorbs heat and its temperature lags behind the reference ($T_s < T_r \\implies \\Delta T < 0$), producing a **downward peak (loop)**.',
            '• During an **Exothermic change** (crystallization, oxidation, polymerization), the sample releases heat ($T_s > T_r \\implies \\Delta T > 0$), producing an **upward peak**.',
            '**Boersma Quantitative Peak Area Relation (1955):** For a cylindrical sample of radius $a$, thermal conductivity $\\lambda$, and transition heat per unit volume $q$, Boersma proved that peak area is directly proportional to reaction enthalpy ($\\Delta H$): $$\\int_{t_1}^{t_2} \\theta\\,dt = \\frac{q a^2}{4\\lambda} \\implies \\mathbf{\\Delta H = \\frac{\\Psi}{m} \\int_{t_1}^{t_2} \\theta\\,dt}$$ where $\\theta = \\Delta T$, $m$ is sample mass, and $\\Psi$ is an empirical instrument calibration constant.',
          ],
        },
        {
          heading: 'Simultaneous DTA–TGA, Halloysite Clay DTA, SrCO₃ & Effect of Heating Rate',
          paragraphs: [
            '**1. Halloysite Clay Mineral DTA (**Fig. 5.7**):** Heating $\\text{Al}_2\\text{Si}_2\\text{H}_5(\\text{OH})_4$ shows two classic endothermic dips ($abc$ at $120\\text{–}270^\\circ\\text{C}$ for surface water loss; deep $def$ at $580^\\circ\\text{C}$ for dehydroxylation into $\\text{Al}_2\\text{O}_3 + \\text{SiO}_2$) followed by a sharp **exothermic peak ($ghi$ at $980^\\circ\\text{C}$)** from crystallization of $\\gamma\\text{-Al}_2\\text{O}_3$!',
            '**2. Simultaneous DTA–TGA of $\\text{CaC}_2\\text{O}_4\\cdot\\text{H}_2\\text{O}$ in Air vs. $\\text{CO}_2$ (**Fig. 5.8**):** In inert $\\text{CO}_2$ (Curve 3), all three steps ($-\\text{H}_2\\text{O}, -\\text{CO}, -\\text{CO}_2$) are **endothermic** because bond cleavage absorbs heat. Remarkably, in **Air** (Curve 4), Peak 2 flips into a **sharp EXOTHERMIC spike** because the evolved $\\text{CO}$ instantly combusts with atmospheric $\\text{O}_2$ ($2\\text{CO} + \\text{O}_2 \\to 2\\text{CO}_2$, strongly exothermic!) while TGA still shows the exact same $19.2\\%$ weight loss! Also notice Curve 2 ($\\text{CO}_2$ atmosphere) pushes Step 3 ($\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2$) to a much higher temperature than Curve 1 (Air)!',
            '**3. Simultaneous TGA–DTG–DTA of $\\text{SrCO}_3$ (**Fig. 5.9**):** Shows a sharp endothermic DTA peak at **$950^\\circ\\text{C}$** with **ZERO change on TGA or DTG**—immediately proving it is a pure solid-state **polymorphic crystal transition** (rhombic $\\to$ hexagonal $\\text{SrCO}_3$), whereas the broad dip near **$1200^\\circ\\text{C}$** coincides with both a TGA step and a DTG peak, proving chemical decarboxylation ($\\text{SrCO}_3 \\to \\text{SrO} + \\text{CO}_2$)!',
            '**4. Effect of Heating Rate ($dT/dt$) on DTA:** Increasing heating rate (i) shifts peak temperature $T_{\\max}$ **higher** (thermal lag), (ii) increases **peak height and sensitivity** (more heat absorbed/released per unit time), and (iii) **decreases resolution** (nearby peaks overlap). Optimal routine DTA rate is **$5\\text{–}10^\\circ\\text{C min}^{-1}$**.',
          ],
        },
      ],
      figures: [
        {
          id: 'fig-u5-dta-principle',
          src: '/images/cropped/crop_u5_dta_principle.png',
          title: 'Fig. 5.6 — Principle of DTA: Endothermic & Exothermic Loops (ΔT vs. T)',
          caption: 'Illustrates sample temperature lagging behind reference during an endothermic change (downward loop ABC) and returning to baseline ΔT = 0.',
          sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 5)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-u5-halloysite',
          src: '/images/cropped/crop_u5_halloysite_dta.png',
          title: 'Fig. 5.7 — Classic DTA Curve of Clay Mineral Halloysite',
          caption: 'Shows two downward endothermic dehydration/decomposition peaks (120–270°C & 580°C) and one sharp upward exothermic crystallization peak at 980°C.',
          sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 6)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-u5-sim-dta-tga',
          src: '/images/cropped/crop_u5_sim_dta_tga.png',
          title: 'Fig. 5.8 — Simultaneous DTA & TGA of CaC₂O₄·H₂O in Air vs. CO₂',
          caption: 'Peak 2 is endothermic in CO₂ (Curve 3) but flips strongly exothermic in Air (Curve 4) due to 2CO + O₂ combustion!',
          sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 6)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-u5-srco3-sim',
          src: '/images/cropped/crop_u5_srco3_sim.png',
          title: 'Fig. 5.9 — Simultaneous TGA, DTG & DTA of SrCO₃ in Air',
          caption: 'DTA peak at 950°C with ZERO TGA/DTG change proves polymorphic phase transition; peak at 1200°C with TGA/DTG drop proves decomposition.',
          sourceLabel: 'Cropped from Textbook Notes (thermometric.pdf p. 7)',
          sourceType: 'cropped-note',
        },
      ],
      pyqs: [
        {
          id: 'u5-pyq-10',
          question: 'Briefly discuss the effect of heating rate on DTA results.',
          years: ['2022 (Q3b)'],
          repeatCount: 1,
          marks: '2M',
          stars: 4,
          answerBlocks: [
            'The programmed **heating rate ($\\beta = dT/dt$)** affects DTA curves in four key ways:',
            '1. **Peak Temperature ($T_{\\max}$) Shifts Higher:** Faster heating increases thermal lag between the furnace wall and sample core, shifting onset and peak maximum temperatures upward.',
            '2. **Higher Peak Height & Sensitivity:** Because the transition enthalpy is absorbed/released in a shorter time span, instantaneous $|\\Delta T|$ grows larger—making peaks **taller and sharper**, which helps detect weak transitions.',
            '3. **Lower Peak Resolution:** Rapid heating compresses consecutive transitions together, causing nearby peaks to merge; slow heating ($2\\text{–}5^\\circ\\text{C min}^{-1}$) restores clean separation.',
            '4. **Baseline Stability:** Excessive heating rates can introduce baseline drift, so **$5\\text{–}10^\\circ\\text{C min}^{-1}$** is used as the practical optimum.',
          ],
          examTip: 'Remember the golden trade-off: **Fast heating = higher sensitivity (taller peaks), Slow heating = better resolution**.',
        },
      ],
    },
  ],
};
