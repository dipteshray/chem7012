import { UnitData } from '../types';

export const unit7: UnitData = {
  id: 'unit-7',
  number: 7,
  shortTitle: 'Radioactive Wastes & Fertilizer Industries',
  title: 'Unit 7 · Environmental Chemistry: Hazardous/Radioactive Wastes & Fertilizer Industries',
  hours: 4,
  stars: 5,
  accent: '#16a34a',
  subtitle:
    'Complete point-by-point notes covering hazardous wastes, radioactive waste classification (LLW/ILW/HLW), Glass as Universal Matrix, oxide roles, Borosilicate vs. LIP glasses, latest vitrification technologies, conventional & bio-fertilizers, manures, and Phosphate Glass Fertilizers.',
  syllabusScope:
    'Hazardous and Radioactive wastes, treatment, waste management, fertilizer industries.',
  simulatorId: 'glass-fertilizer',
  topics: [
    {
      id: 'u7-hazardous-waste',
      number: '7.1',
      title: 'Hazardous Wastes: Definition, RCRA Characteristics (ICRT), Treatment & Management Hierarchy',
      syllabusTag: 'Hazardous wastes, treatment & waste management',
      stars: 4,
      readMinutes: 8,
      intro:
        'Rapid industrialization generates large quantities of chemical by-products—heavy-metal sludges, spent chlorinated solvents, cyanides, pesticides, and strong acids—that pose acute or chronic threats to human health and ecosystems if dumped carelessly. Environmental chemistry systematically classifies these **Hazardous Wastes** and specifies safe treatment and disposal pathways.',
      sections: [
        {
          heading: 'Four Defining Characteristics of Hazardous Wastes (ICRT)',
          paragraphs: [
            'Under international environmental regulations (US EPA RCRA & India\'s Hazardous Waste Management Rules), a waste is legally classified as **hazardous** if it exhibits any one of four characteristics (**ICRT**):',
            '1. **Ignitability:** Easily catches fire under standard conditions (liquids with flash point $< 60^\\circ\\text{C}$, e.g. waste benzene, toluene, acetone, paint thinners).',
            '2. **Corrosivity:** Strong aqueous acids or alkalis capable of corroding steel drums or burning human tissue (**$\\text{pH} \\le 2.0$** or **$\\text{pH} \\ge 12.5$**, e.g. spent battery $\\text{H}_2\\text{SO}_4$, pickling HCl, caustic NaOH).',
            '3. **Reactivity:** Chemically unstable substances that explode, react violently with water, or liberate lethal toxic gases like $\\text{HCN}$ or $\\text{H}_2\\text{S}$ upon contact with acid (e.g. waste cyanides, sodium metal, organic peroxides).',
            '4. **Toxicity:** Substances that leach lethal heavy metals (**Pb, Hg, Cd, As, Cr(VI)**) or persistent organic toxins (PCBs, organochlorine pesticides, dioxins) into groundwater above regulatory TCLP limits.',
          ],
        },
        {
          heading: 'Treatment Methods & Integrated Waste Management Hierarchy',
          paragraphs: [
            'Modern hazardous waste management follows the **4-tier inverted pyramid (Source Reduction → Reuse/Recycle → Treatment → Ultimate Disposal)**:',
            '• **Physical Treatment:** Volume reduction and phase separation via filtration, centrifugation, sedimentation, air stripping, carbon adsorption, or membrane reverse osmosis.',
            '• **Chemical Treatment:** Detoxification by **neutralization** (acid + lime), **chemical precipitation** (removing $\\text{Pb}^{2+}/\\text{Cd}^{2+}/\\text{Hg}^{2+}$ as insoluble hydroxides or sulphides), **redox reactions** (reducing toxic $\\text{Cr(VI)}$ to benign $\\text{Cr(III)}$ using $\\text{FeSO}_4$/$\\text{SO}_2$, or oxidizing deadly $\\text{CN}^-$ to harmless $\\text{N}_2 + \\text{CO}_2$ with alkaline chlorine), and **ion exchange**.',
            '• **Thermal Treatment (Incineration & Pyrolysis):** High-temperature controlled incineration ($900\\text{–}1200^\\circ\\text{C}$ with $>99.99\\%$ destruction efficiency and alkaline flue-gas scrubbers) completely destroys refractory chlorinated organics and medical wastes.',
            '• **Biological Treatment (Bioremediation):** Specialized microbial consortia (*Pseudomonas*, white-rot fungi) degrade petroleum hydrocarbons, phenols, and organic solvents into $\\text{CO}_2$ and $\\text{H}_2\\text{O}$.',
            '• **Stabilization / Solidification & Secure Engineered Landfill:** Inert inorganic toxic sludges are encapsulated in Portland cement/pozzolana matrices and buried inside double-lined clay + HDPE geomembrane **Secure Landfills** equipped with leachate collection pipes and groundwater monitoring wells.',
          ],
        },
      ],
      pyqs: [],
    },
    {
      id: 'u7-radioactive-waste',
      number: '7.2',
      title: 'Radioactive Wastes: Sources, Activity Classification (LLW, ILW, HLW) & Management Philosophy',
      syllabusTag: 'Radioactive wastes, treatment & waste management',
      stars: 5,
      readMinutes: 9,
      intro:
        'Unlike ordinary chemical poisons, radioactivity **cannot be destroyed** by burning, neutralizing with acid, or biological digestion because nuclear decay is completely insensitive to chemical reactions! Therefore, radioactive waste management relies on strict activity-based segregation (**LLW, ILW, HLW**) and long-term isolation until decay reduces activity to safe natural background levels.',
      sections: [
        {
          heading: 'What Constitutes Nuclear Waste & Its Activity Classification (LLW vs. ILW vs. HLW)',
          paragraphs: [
            '**Nuclear (Radioactive) Waste** comprises any solid, liquid, or gaseous by-product containing radionuclides above regulatory exemption limits that has no further practical use. Major sources include: (1) uranium mining and milling tailings; (2) nuclear reactor operations (spent fuel assemblies, fission products like $^{137}\\text{Cs}$ [$t_{1/2}=30\\text{ yr}$] and $^{90}\\text{Sr}$ [$29\\text{ yr}$], and long-lived transuranic actinides like $^{239}\\text{Pu}$ [$24,100\\text{ yr}$], $^{241}\\text{Am}$, $^{244}\\text{Cm}$); (3) **PUREX nuclear fuel reprocessing** (acidic raffinate containing >99% of fission products); and (4) institutional medical/research wastes (contaminated gloves, syringes, vials from nuclear medicine).',
            'Following IAEA and **BARC (India)** standards, radioactive wastes are grouped into three primary activity classes (**Table 7.1**): **Low-Level Waste (LLW)** carries $< 10^{-5}\\text{ Ci/L}$ (~90% of total volume but $< 1\\%$ of radioactivity, needs no heavy shielding); **Intermediate-Level Waste (ILW)** carries $10^{-5}\\text{ to }10^{-1}\\text{ Ci/L}$ (requires radiation shielding, negligible heat); and **High-Level Waste (HLW)** carries $> 10^{-1}\\text{ Ci/L}$ (typically $10^2\\text{–}10^4\\text{ Ci/L}$, $< 3\\%$ of volume yet holds **>95% of all radioactivity** and generates intense radioactive decay heat requiring continuous cooling + heavy shielding!).',
          ],
        },
        {
          heading: 'Three Golden Strategies of Radioactive Waste Management',
          paragraphs: [
            '1. **Dilute and Disperse:** Applied strictly to ultra-low-level gaseous or liquid effluents whose radionuclide concentrations drop orders of magnitude below permissible exposure limits upon controlled dispersion.',
            '2. **Delay and Decay:** Applied to short-lived medical/research isotopes (e.g., $^{99\\text{m}}\\text{Tc}$ [6 h], $^{131}\\text{I}$ [8 d], $^{32}\\text{P}$ [14.3 d]). Waste is held in shielded decay tanks for $\\sim 10$ half-lives (reducing activity by $2^{10} = 1024\\times$) until indistinguishable from background.',
            '3. **Concentrate and Contain:** Mandatory for long-lived **ILW** and **HLW**. Liquid wastes are concentrated by evaporation/chemical precipitation/ion exchange, immobilized into solid leach-proof matrices (cement/bitumen for ILW; **borosilicate/LIP glass vitrification** inside welded stainless-steel canisters for HLW), cooled in air-cooled interim storage vaults for $30\\text{–}50\\text{ years}$, and ultimately placed inside a **Deep Geological Repository (DGR)** excavated $500\\text{–}1000\\text{ m}$ deep in stable granite, clay, or salt formations.',
          ],
        },
      ],
      tables: [
        {
          title: 'Table 7.1 — Classification of Radioactive Wastes by Activity (PYQ 2020 Old, 2021, 2023)',
          headers: ['Waste Class', 'Specific Activity Range (BARC / IAEA)', '% Volume vs. % Radioactivity', 'Shielding & Cooling Need', 'Treatment & Final Disposal'],
          rows: [
            ['Low-Level Waste (LLW)', '$< 10^{-5}\\text{ Ci/L}$ ($< 3.7 \\times 10^5\\text{ Bq/L}$)', '~90% volume / $<1\\%$ activity', 'No heavy shielding; no cooling needed', 'Compaction, incineration, chemical precipitation → Near-surface engineered trenches'],
            ['Intermediate-Level Waste (ILW)', '$10^{-5}\\text{ to }10^{-1}\\text{ Ci/L}$', '~7–9% volume / ~4% activity', 'Radiation shielding required; negligible heat', 'Cementation / bituminization / polymer matrix → Reinforced concrete vaults'],
            ['High-Level Waste (HLW)', '$> 10^{-1}\\text{ Ci/L}$ (typically $10^2\\text{–}10^4\\text{ Ci/L}$)', '$< 3\\%$ volume / **>95% activity**', 'Heavy shielding AND active cooling mandatory', '**Vitrification in Borosilicate/LIP glass** → SS canisters → Interim cooling → Deep Geological Repository'],
          ],
        },
      ],
      pyqs: [
        {
          id: 'u7-pyq-1',
          question: 'What constitutes nuclear waste? Discuss the nature and classification of nuclear waste, differentiating LLW and HLW in terms of their activity.',
          years: ['2020 (Old Q3)', '2021 (Q9)', '2023 (Q6d)'],
          repeatCount: 3,
          marks: '3–4M',
          stars: 5,
          answerBlocks: [
            '**What Constitutes Nuclear Waste:** Unusable radioactive solid, liquid, or gaseous residues generated across the nuclear fuel cycle (uranium mining/milling, spent reactor fuel containing fission products $^{137}\\text{Cs}, {}^{90}\\text{Sr}$ & actinides Pu, Am, Cm, PUREX reprocessing raffinate) as well as radioisotope wastes from hospitals and research labs.',
            '**Classification by Activity:**',
            '• **Low-Level Waste (LLW):** Activity **$< 10^{-5}\\text{ Ci/L}$**; represents ~90% of total waste volume but holds $< 1\\%$ of radioactivity. Emits no significant decay heat and needs no heavy shielding; compacted/incinerated and placed in shallow engineered burial trenches.',
            '• **Intermediate-Level Waste (ILW):** Activity **$10^{-5}\\text{ to }10^{-1}\\text{ Ci/L}$**; requires shielding but little cooling; immobilized in cement or bitumen.',
            '• **High-Level Waste (HLW):** Activity **$> 10^{-1}\\text{ Ci/L}$** (often $10^2\\text{–}10^4\\text{ Ci/L}$); represents $< 3\\%$ of volume yet carries **>95% of total radioactivity** and generates intense decay heat. Requires both heavy shielding and active cooling, followed by **vitrification in glass** and deep geological disposal.',
          ],
          examTip: 'Always quote the exact activity numbers ($<10^{-5}\\text{ Ci/L}$ vs. $>10^{-1}\\text{ Ci/L}$) AND the 90%/<1% vs. <3%/>95% contrast!',
        },
      ],
    },
    {
      id: 'u7-glass-vitrification',
      number: '7.3',
      title: 'Glass as a Universal Matrix: Glass Component Oxides, Borosilicate vs. LIP Glasses & Latest Vitrification Tech',
      syllabusTag: 'Radioactive waste immobilization in glass (vitrification)',
      stars: 5,
      readMinutes: 11,
      intro:
        'High-level liquid waste from spent-fuel reprocessing is a fiercely radioactive cocktail of more than 30 chemically different elements ranging from alkali metals ($\\text{Cs}^+$) to lanthanides and actinides ($\\text{Pu}^{4+}, \\text{Am}^{3+}$). Locking all of them permanently inside **glass** (**Vitrification**) is one of the triumphs of modern nuclear chemistry—and the #1 most repeated topic in Unit 7!',
      sections: [
        {
          heading: 'Classification of Glass Component Oxides (Zachariasen Network Theory)',
          paragraphs: [
            'To understand both radioactive waste vitrification AND glass fertilizers, oxides in glass chemistry are divided into **three structural families**:',
            '1. **Network Formers (Glass Formers):** Oxides with small high-valence cations (coordination number 3 or 4, single M–O bond strength $> 80\\text{ kcal/mol}$) that link via bridging oxygens into a continuous random 3D covalent network. *Examples:* **$\\text{SiO}_2, \\text{B}_2\\text{O}_3, \\text{P}_2\\text{O}_5, \\text{GeO}_2, \\text{As}_2\\text{O}_3$**.',
            '2. **Network Modifiers (Fluxes):** Large low-valence alkali and alkaline-earth oxides that break bridging $\\text{Si–O–Si}$ bonds into non-bridging oxygens ($\\text{Si–O}^-\\ \\text{M}^+$), occupying interstitial holes, lowering melting temperature and viscosity, and tuning chemical solubility. *Examples:* **$\\text{Na}_2\\text{O}, \\text{K}_2\\text{O}, \\text{Li}_2\\text{O}, \\text{CaO}, \\text{MgO}, \\text{BaO}$**.',
            '3. **Intermediates (Stabilizers):** Oxides (bond strength $60\\text{–}80\\text{ kcal/mol}$) that cannot form glass alone, but partially substitute into the network alongside formers to dramatically boost chemical durability, radiation stability, and mechanical toughness. *Examples:* **$\\text{Al}_2\\text{O}_3, \\text{Fe}_2\\text{O}_3, \\text{PbO}, \\text{ZnO}, \\text{TiO}_2, \\text{ZrO}_2$**.',
          ],
        },
        {
          heading: 'Why Glass Is Called a "Universal Matrix" for HLW Disposal',
          paragraphs: [
            'A crystalline ceramic has a strict geometric lattice that rejects foreign atoms of wrong size or charge. In contrast, **glass is a disordered, amorphous open 3D network** capable of chemically incorporating **30+ diverse fission-product and actinide oxides simultaneously** ($15\\text{–}25\\text{ wt\\%}$ waste loading) directly into its network sites and interstitial cavities—earning it the title **"Universal Matrix"**!',
            'Its five crucial engineering advantages are: (1) **Chemical Flexibility** (absorbs wide fluctuations in HLW composition seamlessly); (2) **Extremely Low Aqueous Leach Rate** ($10^{-5}\\text{–}10^{-6}\\text{ g cm}^{-2}\\text{ d}^{-1}$, preventing groundwater migration for millennia); (3) **High Self-Radiation Tolerance** (already amorphous, so intense $\\alpha$-recoil cannot cause destructive crystalline swelling/metamictization); (4) **Huge Volume Reduction & Mechanical Monolith** (converts dangerous acidic liquid HLW into compact, non-dispersible solid blocks); and (5) **Proven Remote Industrial Technology** (operating reliably worldwide and at BARC Trombay, Tarapur, and Kalpakkam!).',
          ],
        },
        {
          heading: 'Sodium Borosilicate Glass vs. Lead Iron Phosphate (LIP) Glass & Latest Vitrification Technologies',
          paragraphs: [
            'While **Sodium Borosilicate Glass ($\\text{SiO}_2 - \\text{B}_2\\text{O}_3 - \\text{Na}_2\\text{O}$)** is the global commercial baseline, **Lead Iron Phosphate (LIP) Glass ($\\text{PbO} - \\text{Fe}_2\\text{O}_3 - \\text{P}_2\\text{O}_5$)** offers striking chemical advantages! Pure phosphate glass dissolves rapidly in water, *but* incorporating $\\text{Fe}_2\\text{O}_3$ and $\\text{PbO}$ replaces vulnerable $\\text{P–O–P}$ chains with highly water-resistant **$\\text{P–O–Fe}$** and **$\\text{P–O–Pb}$** cross-links—yielding: (1) **$100\\times$ to $1000\\times$ lower aqueous corrosion/leach rate** at $90^\\circ\\text{C}$ than borosilicate glass; (2) **$150\\text{–}250^\\circ\\text{C}$ lower melting temperature ($800\\text{–}1050^\\circ\\text{C}$ vs. $1150\\text{–}1200^\\circ\\text{C}$)**, which saves energy and drastically cuts escape of volatile radioactive **$^{137}\\text{Cs}$ and $^{106}\\text{Ru}$**; (3) **Low melt viscosity** for smooth homogeneous pouring; and (4) **Higher solubility** for sulfate-, molybdenum-, and actinide-rich wastes that phase-separate in borosilicate melts.',
            '**Latest Vitrification Technologies (BARC India & Global State-of-the-Art):**',
            '1. **Cold Crucible Induction Melter (CCIM — Most Advanced):** Uses high-frequency electromagnetic induction to heat the molten glass directly inside a **water-cooled segmented stainless-steel crucible**. A thin solidified **"skull" layer** of glass freezes against the cooled inner walls, completely eliminating refractory wall corrosion, extending melter lifetime, and enabling melting temperatures $>1400^\\circ\\text{C}$ with higher waste loadings (actively implemented in France and developed by BARC India!).',
            '2. **Joule-Heated Ceramic Melter (JHCM):** Passes electric current directly through the electrically conducting molten glass between submerged Inconel/molybdenum electrodes inside a ceramic-lined furnace (deployed at BARC\'s Tarapur & Trombay Waste Immobilization Plants).',
            '3. **Glass–Ceramic Composites & Synroc Hybrids:** Embed tailored crystalline titanate/monazite micro-phases inside a durable glass matrix for ultra-long-lived actinides prior to **Deep Geological Repository (DGR)** disposal.',
          ],
        },
      ],
      tables: [
        {
          title: 'Table 7.2 — Sodium Borosilicate Glass vs. Lead Iron Phosphate (LIP) Glass (PYQ 2020)',
          headers: ['Parameter', 'Sodium Borosilicate Glass', 'Lead Iron Phosphate (LIP) Glass'],
          rows: [
            ['Network Chemistry', '$\\text{SiO}_2 + \\text{B}_2\\text{O}_3$ covalent backbone', '$\\text{P}_2\\text{O}_5$ cross-linked by strong $\\text{P–O–Fe}$ & $\\text{P–O–Pb}$ bonds'],
            ['Melting Temperature', '$1150\\text{–}1200^\\circ\\text{C}$', '**Lower ($800\\text{–}1050^\\circ\\text{C}$)** → minimal $^{137}\\text{Cs}/^{106}\\text{Ru}$ volatilization!'],
            ['Aqueous Leach Resistance', 'Good ($10^{-5}\\text{–}10^{-6}\\text{ g cm}^{-2}\\text{ d}^{-1}$)', '**Superior ($100\\text{–}1000\\times$ lower corrosion rate at $90^\\circ\\text{C}$!)**'],
            ['Melt Viscosity & Loading', 'Moderate–High; limited $\\text{SO}_4^{2-}/\\text{Mo}$ tolerance', 'Low viscosity; handles high sulfate/actinide loadings cleanly'],
          ],
        },
      ],
      pyqs: [
        {
          id: 'u7-pyq-2',
          question: '"Glass is a universal matrix in the disposal of radioactive/high-level waste" — Elaborate. Highlight the distinct advantages of LIP (Lead Iron Phosphate) glasses in this regard.',
          years: ['2020 (New Q6)', '2020 (Old Q8)', '2021 (Q9)', '2022 (Q5a)'],
          repeatCount: 4,
          marks: '5M',
          stars: 5,
          answerBlocks: [
            '**Why Glass is a "Universal Matrix":** (1) **Amorphous open network** chemically dissolves 30+ diverse fission products and actinides of widely varying ionic radii and oxidation states simultaneously ($15\\text{–}25\\text{ wt\\%}$ loading) without crystal-symmetry constraints; (2) **Ultra-low aqueous leach rate** locking radionuclides safely away from groundwater; (3) **High radiation damage resistance** (already amorphous, so immune to crystalline swelling/metamictization under $\\alpha$-recoil); (4) **High thermal/mechanical stability** and dramatic volume reduction of liquid HLW into compact solid monoliths.',
            '**Distinct Advantages of LIP (Lead Iron Phosphate) Glasses:** (1) **$100\\times\\text{–}1000\\times$ lower aqueous leach rate** than borosilicate glass due to durable $\\text{P–O–Fe}$ cross-links; (2) **Lower melting temperature ($800\\text{–}1050^\\circ\\text{C}$ vs. $1150^\\circ\\text{C}$)**, saving energy and sharply curbing volatilization of radioactive $^{137}\\text{Cs}$ & $^{106}\\text{Ru}$; (3) **Lower melt viscosity** for smooth remote pouring; (4) **Higher waste solubility** for sulfate-, molybdenum-, and actinide-rich nuclear wastes.',
          ],
          examTip: 'Asked 4 times! Mentioning **$\\text{P–O–Fe}$ cross-linking** and **reduced $^{137}\\text{Cs}$ volatility** instantly earns top marks.',
        },
        {
          id: 'u7-pyq-3',
          question: 'Classify different glass component oxides according to their functions with examples.',
          years: ['2020 (Old Q3)'],
          repeatCount: 1,
          marks: '2.5M',
          stars: 4,
          answerBlocks: [
            '1. **Network Formers:** Form the continuous 3D covalent oxygen polyhedral skeleton (bond strength $>80\\text{ kcal/mol}$). *Examples:* $\\text{SiO}_2, \\text{B}_2\\text{O}_3, \\text{P}_2\\text{O}_5, \\text{GeO}_2$.',
            '2. **Network Modifiers:** Break bridging oxygens to create non-bridging oxygens, lowering melting temperature and viscosity while occupying interstitial sites. *Examples:* $\\text{Na}_2\\text{O}, \\text{K}_2\\text{O}, \\text{Li}_2\\text{O}, \\text{CaO}, \\text{MgO}, \\text{BaO}$.',
            '3. **Intermediates (Stabilizers):** Cannot form glass alone, but substitute partially into the network to enhance chemical durability and mechanical strength. *Examples:* $\\text{Al}_2\\text{O}_3, \\text{Fe}_2\\text{O}_3, \\text{PbO}, \\text{ZnO}, \\text{TiO}_2$.',
          ],
        },
        {
          id: 'u7-pyq-4',
          question: 'What is the latest technology in the immobilization / disposal of nuclear waste through the glass route?',
          years: ['2021 (Q10)', '2022 (Q5b)', '2023 (Q6d)'],
          repeatCount: 3,
          marks: '1–2M',
          stars: 5,
          answerBlocks: [
            '1. **Cold Crucible Induction Melter (CCIM) Technology:** The newest industrial breakthrough—heats molten glass directly via high-frequency electromagnetic induction inside a water-cooled metal crucible where a frozen glass "skull" shields the walls from corrosion, enabling $>1400^\\circ\\text{C}$ operation, longer melter life, and higher waste loading.',
            '2. **Joule-Heated Ceramic Melter (JHCM):** Passes electric current directly through conducting molten glass between submerged electrodes (used industrially at BARC Trombay & Tarapur).',
            '3. **Glass–Ceramic Composites / Synroc Hybrids + Deep Geological Repository (DGR):** Next-generation matrices immobilizing actinide-rich HLW for permanent underground isolation.',
          ],
        },
      ],
    },
    {
      id: 'u7-fertilizers',
      number: '7.4',
      title: 'Fertilizer Industries: Essential Nutrients, NPK Overview, Chemical vs. Bio-Fertilizers & Fertilizers vs. Manures',
      syllabusTag: 'Fertilizer industries',
      stars: 5,
      readMinutes: 9,
      intro:
        'Modern agriculture feeds billions through the **Fertilizer Industry**, which replenishes depleted soil nitrogen, phosphorus, potassium, and trace metals. Understanding plant nutrient classifications, industrial NPK chemicals, environmental drawbacks of overuse, and sustainable bio-fertilizer/manure alternatives covers half of Unit 7\'s recurring Burdwan exam questions!',
      sections: [
        {
          heading: 'Macronutrients, Micronutrients & Major Industrial Fertilizer Categories',
          paragraphs: [
            'Plants require 17 essential mineral nutrients divided by concentration into two groups: (1) **Macronutrients** (required in large amounts, $> 0.1\\%$ dry plant weight): **Primary** — **Nitrogen (N)** (leaf/protein growth), **Phosphorus (P)** (root/ATP/flowering), **Potassium (K)** (water regulation & disease resistance); and **Secondary** — **Calcium (Ca), Magnesium (Mg), Sulphur (S)**. (2) **Micronutrients / Trace Elements** (required in $\\text{ppm}$ quantities as enzyme cofactors): **Iron (Fe), Manganese (Mn), Zinc (Zn), Copper (Cu), Boron (B), Molybdenum (Mo), Chlorine (Cl)**, and Nickel (Ni).',
            '**Industrial NPK Fertilizers & Environmental Impacts:** (a) **Nitrogenous:** **Urea** ($\\text{CO(NH}_2)_2$, 46% N, synthesized from $\\text{NH}_3 + \\text{CO}_2$ at $180\\text{–}200^\\circ\\text{C}, 150\\text{–}200\\text{ atm}$), Ammonium Sulphate, Ammonium Nitrate; (b) **Phosphatic:** **Single Superphosphate (SSP)** (rock phosphate + $\\text{H}_2\\text{SO}_4$), **Triple Superphosphate (TSP)**, and **Diammonium Phosphate (DAP, 18–46–0)**; (c) **Potassic:** **Muriate of Potash (MOP, KCl, 60% $\\text{K}_2\\text{O}$)** and $\\text{K}_2\\text{SO}_4$. Excess soluble chemical fertilizer leaches rapidly into groundwater (**nitrate methemoglobinemia / "blue baby syndrome"**) and rivers (**algal blooms & eutrophication**), while phosphate-rock processing generates fluorides ($\\text{HF}/\\text{SiF}_4$), phosphogypsum sludge, and trace naturally occurring radionuclides (NORM).',
          ],
        },
        {
          heading: 'Chemical Fertilizers vs. Bio-Fertilizers & Fertilizers vs. Manures',
          paragraphs: [
            'To counter soil acidification, loss of microbial biodiversity, and nutrient runoff caused by excessive synthetic fertilizers, sustainable Indian agriculture integrates **Bio-Fertilizers** (living microbial inoculants: *Rhizobium* in legume root nodules, free-living *Azotobacter* & *Azospirillum*, Blue-Green Algae / *Azolla* in paddy fields, Phosphate-Solubilizing Bacteria [PSB], and VAM mycorrhiza) and **Organic Manures** (farmyard manure [FYM], compost, vermicompost, green manure). Clear exam distinctions are laid out in **Table 7.3** and **Table 7.4**.',
          ],
        },
      ],
      tables: [
        {
          title: 'Table 7.3 — Chemical Fertilizers vs. Bio-Fertilizers (PYQ 2022 Q6a, 2024 Q4c)',
          headers: ['Feature', 'Chemical Fertilizers', 'Bio-Fertilizers'],
          rows: [
            ['Composition', 'Factory-synthesized inorganic/organic salts (Urea, DAP, SSP, MOP)', 'Living beneficial microorganisms (*Rhizobium, Azotobacter*, BGA, PSB, Mycorrhiza)'],
            ['Nutrient Concentration', 'Very high & exact (e.g. Urea $= 46\\%$ N)', 'Low directly; naturally fix atmospheric $\\text{N}_2$ or solubilize locked soil P'],
            ['Speed of Action', 'Immediate rapid boost to crops', 'Gradual, sustained nutrient release over the season'],
            ['Environmental Impact', 'Leaching, groundwater $\\text{NO}_3^-$ toxicity, eutrophication, soil acidification', '100% eco-friendly, zero pollution, restores soil microbial life & fertility'],
            ['Cost & Energy', 'High fossil-fuel energy cost (Haber–Bosch), expensive', 'Low cost, renewable, ideal for sustainable/organic farming'],
          ],
        },
        {
          title: 'Table 7.4 — Fertilizers vs. Manures (PYQ 2023 Q6a)',
          headers: ['Feature', 'Fertilizers', 'Manures (FYM / Compost / Vermicompost)'],
          rows: [
            ['Origin', 'Inorganic/synthetic factory salts', 'Natural decomposed plant & animal organic matter'],
            ['Humus Content', 'Supplies ZERO humus', 'Rich in humus — boosts soil porosity, aeration & moisture retention'],
            ['Nutrient Density', 'Concentrated, nutrient-specific, easy to transport', 'Bulky, low NPK %, acts as a holistic long-term soil conditioner'],
          ],
        },
      ],
      pyqs: [
        {
          id: 'u7-pyq-7',
          question: 'What are macronutrients and micronutrients in a fertilizer? Distinguish between (a) chemical fertilizer and bio-fertilizer, and (b) fertilizers and manures.',
          years: ['2022 (Q5c, Q6a)', '2023 (Q6a)', '2024 (Q4a, Q4c)'],
          repeatCount: 3,
          marks: '3–4.5M',
          stars: 5,
          answerBlocks: [
            '**Macronutrients:** Essential elements needed in large amounts ($>0.1\\%$ dry plant mass): Primary (**N, P, K**) and Secondary (**Ca, Mg, S**).',
            '**Micronutrients:** Essential trace elements needed in $\\text{ppm}$ amounts for enzyme function: **Fe, Mn, Zn, Cu, B, Mo, Cl**.',
            '**(a) Chemical vs. Bio-Fertilizer:** Chemical fertilizers (Urea, DAP, MOP) are synthetic, highly concentrated, fast-acting salts that risk groundwater nitrate leaching, eutrophication, and soil acidification. Bio-fertilizers (*Rhizobium, Azotobacter*, BGA, PSB) are living eco-friendly microbial cultures that fix atmospheric $\\text{N}_2$ or solubilize soil P slowly while enriching soil health.',
            '**(b) Fertilizers vs. Manures:** Fertilizers are nutrient-specific synthetic inorganic salts supplying zero humus; manures (FYM, compost, vermicompost) are bulky decomposed organic wastes low in NPK but rich in humus that improves soil structure and water retention.',
          ],
          examTip: 'Asked every single year (2022, 2023, 2024)! Write the distinctions cleanly in tabular form.',
        },
      ],
    },
    {
      id: 'u7-glass-fertilizers',
      number: '7.5',
      title: 'Phosphate Glass Fertilizers: Composition, Nutrient Manipulation, Advantages & Leaching Kinetics (pH & Weight Loss)',
      syllabusTag: 'Glass fertilizers (controlled-release phosphate systems)',
      stars: 5,
      readMinutes: 10,
      intro:
        'Conventional water-soluble fertilizers lose 40–60% of their nutrients to monsoon rain runoff within days! **Phosphate Glass Fertilizers** apply the exact same glass network chemistry from radioactive waste vitrification—melting essential macro- and micronutrients into a tailored slow-dissolving phosphate glass frit that feeds crops smoothly over an entire season with zero runoff pollution!',
      sections: [
        {
          heading: 'Sample Phosphate Glass Composition & Structural Manipulation of Macro-/Micronutrients',
          paragraphs: [
            '**Representative Phosphate Glass Fertilizer Composition (wt%, melt-quenched at $800\\text{–}900^\\circ\\text{C}$):**',
            '$$\\mathbf{55.0\\%\\ \\text{P}_2\\text{O}_5 + 15.0\\%\\ \\text{K}_2\\text{O} + 8.0\\%\\ \\text{SiO}_2 + 7.0\\%\\ \\text{B}_2\\text{O}_3 + 6.0\\%\\ \\text{ZnO} + 6.0\\%\\ \\text{FeO} + 3.0\\%\\ \\text{CuO}} \\quad (\\text{Total} = 100\\%)$$',
            '*(Another classic textbook composition: $50\\%\\ \\text{P}_2\\text{O}_5 - 33.3\\%\\ \\text{K}_2\\text{O} - 11.1\\%\\ \\text{CaO} - 5.6\\%\\ \\text{MgO}$ doped with $1\\text{–}5\\%$ micronutrient oxides $\\text{ZnO}, \\text{Fe}_2\\text{O}_3, \\text{CuO}, \\text{MnO}, \\text{MoO}_3$.)*',
            '**How Glass Structure Lets Us Manipulate Macro- & Micronutrients Continuously:** Unlike crystalline fertilizers with rigid stoichiometric formulas, glass is a **continuous non-stoichiometric amorphous network**, so nutrient concentrations and release speed can be tailored smoothly for any soil:',
            '• **Network Formers ($\\text{P}_2\\text{O}_5, \\text{B}_2\\text{O}_3, \\text{SiO}_2$):** Supply phosphorus and boron while building the polymer-like phosphate chain backbone; adding small amounts of $\\text{SiO}_2$ or $\\text{B}_2\\text{O}_3$ cross-links chains and slows dissolution.',
            '• **Network Modifiers ($\\text{K}_2\\text{O}, \\text{CaO}, \\text{MgO}$):** Supply **macronutrients**! Raising monovalent $\\text{K}_2\\text{O}$ breaks $\\text{P–O–P}$ bonds and **accelerates** water solubility, whereas raising divalent $\\text{CaO}/\\text{MgO}$ forms ionic bridges between phosphate chains and **slows** leaching.',
            '• **Intermediates / Dopants ($\\text{ZnO}, \\text{FeO}/\\text{Fe}_2\\text{O}_3, \\text{CuO}, \\text{MnO}, \\text{MoO}_3$):** Supply exact **micronutrient** levels ($0.5\\text{–}6\\%$) while forming sturdy $\\text{P–O–M}$ cross-links that fine-tune leach resistance.',
          ],
        },
        {
          heading: 'Advantages Over Conventional Fertilizers & Variation of Weight Loss & pH with Time (PYQ 2024 Q4d!)',
          paragraphs: [
            '**Advantages of Glass Fertilizers:** (1) **Controlled slow release** synchronized with plant root uptake across a full crop cycle (single application reduces labour & cost); (2) **Zero eutrophication & groundwater pollution** (virtually eliminates monsoon leaching runoff); (3) **All-in-one delivery** of macro- and micronutrients inside a non-hygroscopic, non-caking solid granule; (4) **Prevents root burn** and maintains soil near neutral pH.',
            '**Time Evolution of Weight Loss and Leachate pH (Explore Interactive Lab 6 Below!):**',
            '• **Cumulative Weight Loss vs. Time:** When phosphate glass granules contact soil water, **cumulative % weight loss increases smoothly with time**, rising faster during the initial days (surface hydration and rapid washout of loosely bound surface $\\text{K}^+$ and short phosphate chains) and then **bending smoothly to a lower, steady controlled diffusion rate** over weeks (e.g., leach rate tapering from $\\sim 3.6 \\times 10^{-3}\\text{ g/day}$ at day 15 down to $\\sim 1.3 \\times 10^{-3}\\text{ g/day}$ at day 60 as a hydrated protective gel skin forms).',
            '• **Leachate pH vs. Time:** During the first few days (days 1–7), hydration of acidic phosphate chains ($\\text{H}_2\\text{PO}_4^-$) causes a **mild initial pH dip** (from neutral $\\sim 7.0$ down to $\\sim 5.2\\text{–}5.8$). Thereafter, progressive **ion exchange of basic modifier cations ($\\text{K}^+, \\text{Ca}^{2+}, \\text{Mg}^{2+}$) from the glass for solution $\\text{H}^+$ ions** consumes acidity, causing the pH to **rise gradually and stabilize in the ideal neutral/mildly alkaline crop window ($\\text{pH } 6.8\\text{–}7.4$)**!',
          ],
        },
      ],
      pyqs: [
        {
          id: 'u7-pyq-5',
          question:
            'Provide one sample composition of a glass fertilizer in the phosphate system. How can you manipulate the macronutrient and micronutrient concentrations considering the structural behaviour of glass? Cite advantages of glass fertilizers over conventional fertilizers.',
          years: ['2021 (Q10)', '2023 (Q6b, c)', '2024 (Q4b)'],
          repeatCount: 3,
          marks: '5M',
          stars: 5,
          answerBlocks: [
            '**1. Sample Phosphate Glass Fertilizer Composition (wt%):** $55.0\\%\\ \\text{P}_2\\text{O}_5 + 15.0\\%\\ \\text{K}_2\\text{O} + 8.0\\%\\ \\text{SiO}_2 + 7.0\\%\\ \\text{B}_2\\text{O}_3 + 6.0\\%\\ \\text{ZnO} + 6.0\\%\\ \\text{FeO} + 3.0\\%\\ \\text{CuO}$ (Total $= 100\\%$, melt-quenched at $800\\text{–}900^\\circ\\text{C}$).',
            '**2. Manipulating Macro- & Micronutrients via Glass Network Structure:** Because glass is a continuous, non-stoichiometric amorphous matrix, oxide ratios can be varied smoothly without breaking the glass phase: **$\\text{P}_2\\text{O}_5$** (network former) and **$\\text{K}_2\\text{O}/\\text{CaO}/\\text{MgO}$** (network modifiers) supply **macronutrients**—raising $\\text{K}_2\\text{O}$ speeds dissolution while raising $\\text{CaO}/\\text{MgO}$ slows it. Meanwhile, **$\\text{ZnO}, \\text{FeO}, \\text{CuO}, \\text{MnO}, \\text{B}_2\\text{O}_3, \\text{MoO}_3$** act as **intermediates/dopants**, supplying custom **micronutrient** doses while cross-linking phosphate chains to tune release rate.',
            '**3. Four Key Advantages Over Conventional Fertilizers:** (i) Controlled slow nutrient release throughout the crop season with a single dose; (ii) Eliminates leaching runoff, groundwater contamination, and eutrophication; (iii) Combines macro- and micronutrients together in non-caking, non-hygroscopic granules; (iv) Avoids root burn and keeps soil pH near neutral.',
          ],
          examTip: 'Always double-check your sample composition adds cleanly to **100%** ($55+15+8+7+6+6+3 = 100\\%$)!',
        },
        {
          id: 'u7-pyq-6',
          question: 'How do pH and weight loss vary in a glass fertilizer with time? Show graphically.',
          years: ['2024 (Q4d)'],
          repeatCount: 1,
          marks: '3.5M',
          stars: 5,
          answerBlocks: [
            '**1. Variation of Weight Loss with Time:** Cumulative weight loss **rises smoothly with time** in a concave-down curve: initial leaching (first 7–15 days) is relatively faster due to surface hydration and washout of accessible $\\text{K}^+$ and short phosphate chains, after which formation of a hydrated gel layer slows dissolution into a **steady, controlled diffusion-limited release rate** lasting weeks to months.',
            '**2. Variation of Leachate pH with Time:** Initially (days 1–7), dissolution of acidic phosphate units ($\\text{H}_2\\text{PO}_4^-$) produces a **slight initial dip in pH** (from $\\sim 7.0$ down to $\\sim 5.2\\text{–}5.8$). Subsequently, **ion exchange of modifier cations ($\\text{K}^+, \\text{Ca}^{2+}, \\text{Mg}^{2+}$) for solution $\\text{H}^+$ ions** raises the pH smoothly until it **stabilizes near neutral ($\\text{pH } 6.8\\text{–}7.4$)**.',
            '**Graphical Representation:** Sketch two clearly labelled curves (matching **Interactive Lab 6** below): (a) *Cumulative % Weight Loss vs. Time (days)* rising steeply at first then flattening to a steady controlled slope; and (b) *pH vs. Time (days)* dipping mildly around day 3–7 before recovering to a flat plateau near pH 7.0.',
          ],
        },
      ],
    },
  ],
};
