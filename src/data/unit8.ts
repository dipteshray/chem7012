import { UnitData } from '../types';

export const unit8: UnitData = {
  id: 'unit-8',
  number: 8,
  shortTitle: 'Cosmochemistry & Stellar Reactions',
  title: 'Unit 8 · Cosmochemistry: Geological Systems, Dating, Meteorites, Comets, Black Holes & Stars',
  hours: 5,
  stars: 4,
  accent: '#9333ea',
  subtitle:
    'Complete point-by-point notes covering geological systems & Goldschmidt classification, radiometric age of rocks & Earth, cosmic rays & meteorites, comets, black holes, stellar nuclear fusion (p–p chain, CNO cycle, s/r-processes) & solar neutrino hypothesis.',
  syllabusScope:
    'Different geological systems, age of rocks and earth, cosmic rays and its effect in meteorites, comets, black hole, nuclear reactions in stars, solar neutrino hypothesis.',
  topics: [
    {
      id: 'u8-geological',
      number: '8.1',
      title: 'Different Geological Systems: Earth\'s Internal Structure & Goldschmidt Geochemical Classification',
      syllabusTag: 'Different geological systems',
      stars: 3,
      readMinutes: 7,
      intro:
        'Cosmochemistry studies the origin, abundance, and chemical evolution of elements across planets, meteorites, comets, and stars. On Earth, early planetary melting differentiated chemical elements by density and chemical affinity into concentric **geological systems (Core, Mantle, Crust, Hydrosphere, and Atmosphere)**.',
      sections: [
        {
          heading: 'Concentric Geological Systems of the Earth',
          paragraphs: [
            'Seismic wave studies reveal that the solid Earth differentiated ~4.5 billion years ago into three major concentric zones:',
            '1. **The Core (radius $\\approx 3480\\text{ km}$, ~32% of Earth\'s mass):** Composed primarily of dense **iron (~85%) and nickel (~5–10%)** plus light alloying elements (S, O, Si). Divided into a molten convecting **Outer Core** (generating Earth\'s protective geomagnetic field) and a solid **Inner Core** ($T \\approx 5500\\text{ K}$, kept solid by colossal $3.5\\text{ million atm}$ pressure).',
            '2. **The Mantle (depth $35\\text{–}2900\\text{ km}$, ~67% of Earth\'s mass):** Dense magnesium-iron silicate rock dominated by olivine ($(\\text{Mg,Fe})_2\\text{SiO}_4$), pyroxenes, and high-pressure bridgmanite perovskite ($\\text{MgSiO}_3$).',
            '3. **The Crust (thickness $5\\text{–}70\\text{ km}$, <1% of Earth\'s mass):** Rigid outermost alumino-silicate shell split into thin dense **oceanic basaltic crust** (SIMA — rich in Si, Mg) and thicker buoyant **continental granitic crust** (SIAL — rich in Si, Al). By weight, **8 elements account for >98.5% of Earth\'s crust**: **O (46.6%), Si (27.7%), Al (8.1%), Fe (5.0%), Ca (3.6%), Na (2.8%), K (2.6%), Mg (2.1%)**.',
          ],
        },
        {
          heading: 'Goldschmidt Geochemical Classification of Elements',
          paragraphs: [
            'Victor Goldschmidt (1923) explained why heavy uranium sits in Earth\'s *light* crust while precious platinum and gold sank to the *core*: chemical affinity overrides pure atomic mass! Goldschmidt grouped all elements into **four geochemical classes**:',
            '• **Lithophiles ("Rock-loving"):** Electropositive elements forming strong ionic bonds with oxygen (silicates/oxides) that concentrated in the **crust and mantle** (e.g., Si, Al, Na, K, Ca, Mg, Ti, U, Th, Lanthanides).',
            '• **Siderophiles ("Iron-loving"):** Transition metals with high affinity for metallic iron that sank into Earth\'s **Fe–Ni core** (e.g., Fe, Ni, Co, Ru, Rh, Pd, Os, Ir, Pt, Au).',
            '• **Chalcophiles ("Sulphur-loving"):** Soft polarizable heavy metals bonding preferentially with sulphur/selenium in ore deposits (e.g., Cu, Zn, Ag, Cd, Hg, Pb, Bi, As, Sb).',
            '• **Atmophiles ("Gas-loving"):** Volatile gaseous elements concentrated in the **atmosphere and hydrosphere** (e.g., H, N, C, and noble gases He, Ne, Ar, Kr, Xe).',
          ],
        },
      ],
      pyqs: [],
    },
    {
      id: 'u8-age-rocks-earth',
      number: '8.2',
      title: 'Radiometric Age of Rocks & Age of the Earth (U–Pb, Pb–Pb Isochron, K–Ar, Rb–Sr & ¹⁴C)',
      syllabusTag: 'Age of rocks and earth',
      stars: 5,
      readMinutes: 11,
      intro:
        'Because radioactive decay rates ($\\lambda$) are completely unaffected by immense subterranean pressures or temperatures, naturally occurring long-lived radioisotopes trapped when molten magma crystallizes act as absolute geological clocks—measuring both rock ages and the **4.54-billion-year age of the Earth**!',
      sections: [
        {
          heading: 'Derivation of the Master Radiometric Rock-Dating Equation & Rb–Sr Isochron Method',
          paragraphs: [
            'Suppose a closed mineral system (such as a zircon crystal $\\text{ZrSiO}_4$) forms at time $t = 0$ containing $N_0$ atoms of radioactive parent $P$ and zero radiogenic daughter $D$. After age $t$, the remaining parent atoms are $N_P = N_0 e^{-\\lambda t}$, while the accumulated stable daughter atoms are $N_D = N_0 - N_P = N_P (e^{\\lambda t} - 1)$. Solving for $t$ gives the **Fundamental Radiometric Age Equation**:',
            '$$\\frac{N_D}{N_P} = e^{\\lambda t} - 1 \\implies \\mathbf{t = \\frac{1}{\\lambda}\\ln\\left(1 + \\frac{N_D}{N_P}\\right) = \\frac{T_{1/2}}{0.693}\\ln\\left(1 + \\frac{N_D}{N_P}\\right)}$$',
            '**Isochron Method (When Initial Daughter $N_D^0 \\ne 0$):** If a rock already contained non-zero initial daughter at $t = 0$ (e.g., $^{87}\\text{Sr}$ in the $^{87}\\text{Rb} \\to {}^{87}\\text{Sr}$ clock), we normalize both sides to a non-radiogenic reference isotope ($^{86}\\text{Sr}$): $$\\left(\\frac{^{87}\\text{Sr}}{^{86}\\text{Sr}}\\right)_t = \\left(\\frac{^{87}\\text{Sr}}{^{86}\\text{Sr}}\\right)_0 + \\left(\\frac{^{87}\\text{Rb}}{^{86}\\text{Sr}}\\right)_t (e^{\\lambda t} - 1)$$ Plotting $^{87}\\text{Sr}/^{86}\\text{Sr}$ against $^{87}\\text{Rb}/^{86}\\text{Sr}$ across multiple co-genetic minerals from the same rock yields a straight line (**isochron**) whose slope $m = e^{\\lambda t} - 1$ yields the exact age $t = \\frac{1}{\\lambda}\\ln(1 + m)$ without needing to assume $N_D^0 = 0$!',
          ],
        },
        {
          heading: 'How Clair Patterson Determined the Age of the Earth (4.54 Billion Years)',
          paragraphs: [
            'Because plate tectonics and weathering constantly recycle Earth\'s earliest crust (the oldest surviving terrestrial mineral grains are Jack Hills zircons from Australia at $\\approx 4.40\\text{ Ga}$), measuring Earth\'s true birth age requires comparing terrestrial lead against pristine **undifferentiated meteorites** formed simultaneously from the solar nebula!',
            'In 1956, **Clair Patterson** utilized the coupled **Pb–Pb Isochron Method** combining both uranium clocks ($^{238}\\text{U} \\to {}^{206}\\text{Pb}$ and $^{235}\\text{U} \\to {}^{207}\\text{Pb}$, normalized to non-radiogenic $^{204}\\text{Pb}$). Using the uranium-free **Canyon Diablo iron meteorite** troilite phase as primordial initial lead ($t = 0$) alongside stony meteorites and oceanic sediments, all points fell cleanly onto a single straight **Geochron** line whose slope gave the exact **Age of the Earth & Solar System = $4.54 \\pm 0.05 \\times 10^9\\text{ years}$ (4.54 billion years)**!',
          ],
        },
      ],
      formulas: [
        { label: 'Master Radiometric Rock Age Formula', latex: 't = \\frac{1}{\\lambda}\\ln\\left(1 + \\frac{N_D}{N_P}\\right), \\qquad \\frac{N_D}{N_P} = \\frac{m_D}{m_P}\\cdot\\frac{A_P}{A_D}' },
        { label: 'Rb–Sr Isochron Equation', latex: '\\left(\\frac{^{87}\\text{Sr}}{^{86}\\text{Sr}}\\right)_t = \\left(\\frac{^{87}\\text{Sr}}{^{86}\\text{Sr}}\\right)_0 + \\left(\\frac{^{87}\\text{Rb}}{^{86}\\text{Sr}}\\right)_t(e^{\\lambda t} - 1)' },
      ],
      tables: [
        {
          title: 'Table 8.1 — Major Radiometric Clocks in Geology & Cosmochemistry',
          headers: ['Decay System', 'Half-Life ($T_{1/2}$)', 'Useful Age Window', 'Best Mineral / Application'],
          rows: [
            ['$^{238}\\text{U} \\to {}^{206}\\text{Pb}$', '$4.468 \\times 10^9\\text{ yr}$', '$10^7\\text{ – }4.6 \\times 10^9\\text{ yr}$', 'Zircon ($\\text{ZrSiO}_4$) — excludes Pb at crystallization'],
            ['$^{235}\\text{U} \\to {}^{207}\\text{Pb}$', '$7.04 \\times 10^8\\text{ yr}$', '$10^7\\text{ – }4.6 \\times 10^9\\text{ yr}$', 'Paired with $^{238}\\text{U}$ for Pb–Pb Earth age (4.54 Ga)'],
            ['$^{40}\\text{K} \\to {}^{40}\\text{Ar}$ (EC, 10.7%)', '$1.25 \\times 10^9\\text{ yr}$', '$10^5\\text{ – }4.6 \\times 10^9\\text{ yr}$', 'Volcanic basalt, mica, feldspar (gas resets on melting)'],
            ['$^{87}\\text{Rb} \\to {}^{87}\\text{Sr}$', '$4.88 \\times 10^{10}\\text{ yr}$', '$10^8\\text{ – }4.6 \\times 10^9\\text{ yr}$', 'Igneous rocks, lunar samples & stony meteorites (isochron)'],
            ['$^{14}\\text{C} \\to {}^{14}\\text{N}$', '$5730\\text{ yr}$', '$500\\text{ – }50,000\\text{ yr}$', 'Organic wood, bone, charcoal (archaeology only — too short for rocks!)'],
          ],
        },
      ],
      pyqs: [
        {
          id: 'u8-pyq-1',
          question:
            'Derive the radiometric rock-dating equation $t = \\frac{1}{\\lambda}\\ln(1 + N_D/N_P)$. A zircon rock contains $0.40\\text{ g}$ of radiogenic $^{206}\\text{Pb}$ per $1.00\\text{ g}$ of $^{238}\\text{U}$. Calculate the age of the rock. [Given: $T_{1/2}(^{238}\\text{U}) = 4.468 \\times 10^9\\text{ yr}$.]',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 5,
          isModelExpected: true,
          answerBlocks: [
            '**Derivation:** From $N_P = N_0 e^{-\\lambda t}$ and $N_D = N_0 - N_P = N_P(e^{\\lambda t} - 1)$, we obtain $e^{\\lambda t} = 1 + N_D/N_P \\implies t = \\frac{1}{\\lambda}\\ln\\left(1 + \\frac{N_D}{N_P}\\right)$.',
            '**Step 1 — Convert Mass Ratio to Atomic Ratio:** $$\\frac{N(^{206}\\text{Pb})}{N(^{238}\\text{U})} = \\frac{0.40 / 206}{1.00 / 238} = 0.40 \\times \\frac{238}{206} = \\mathbf{0.4621}$$',
            '**Step 2 — Decay Constant ($\\lambda$):** $\\lambda = \\frac{0.69315}{4.468 \\times 10^9\\text{ yr}} = 1.5514 \\times 10^{-10}\\text{ yr}^{-1}$.',
            '**Step 3 — Rock Age ($t$):** $$t = \\frac{1}{1.5514 \\times 10^{-10}}\\ln(1 + 0.4621) = \\frac{0.3799}{1.5514 \\times 10^{-10}} = \\mathbf{2.45 \\times 10^9\\text{ years}}\\ (2.45\\text{ billion years})$$',
          ],
          examTip: 'Never plug mass ratio ($0.40$) directly into $N_D/N_P$—always multiply by $A_P/A_D = 238/206$ first!',
        },
      ],
    },
    {
      id: 'u8-cosmic-meteorites',
      number: '8.3',
      title: 'Cosmic Rays & Their Effects in Meteorites (Spallation, Cosmogenic Nuclides & CRE Age)',
      syllabusTag: 'Cosmic rays and its effect in meteorites',
      stars: 4,
      readMinutes: 9,
      intro:
        'Outer space is bathed in relativistic atomic nuclei accelerated by supernova shockwaves called **Cosmic Rays**. When these high-energy bullets slam into unprotected rocky or metallic **meteorites** orbiting in interplanetary space, they shatter target nuclei (**spallation**) and imprint a permanent nuclear "travel odometer" telling us how long the meteorite floated in space!',
      sections: [
        {
          heading: 'Primary vs. Secondary Cosmic Rays & Atmospheric Air Showers',
          paragraphs: [
            '**Primary Cosmic Rays** arriving from interstellar space (galactic cosmic rays, $10^9\\text{–}10^{20}\\text{ eV}$) and solar flares consist of **~89% protons ($^1\\text{H}$)**, **~10% $\\alpha$-particles ($^4\\text{He}$)**, and **~1% heavier stripped nuclei** (C, N, O, Fe — notably enriched in Li, Be, B produced by interstellar spallation!).',
            'When a primary cosmic-ray proton hits an $\\text{N}_2$ or $\\text{O}_2$ nucleus in Earth\'s upper stratosphere, it triggers a cascading **Extensive Air Shower** (**Fig. 8.1**) of **Secondary Cosmic Rays**—pions ($\\pi^\\pm, \\pi^0$), relativistic **muons ($\\mu^\\pm$)** (which penetrate deep down to sea level!), electrons, positrons, $\\gamma$-rays, and slow neutrons. Crucially, these secondary thermal neutrons continuously produce Earth\'s atmospheric radiocarbon via **$^{14}\\text{N}(n,p)^{14}\\text{C}$** and tritium ($^3\\text{H}$) as well as $^{10}\\text{Be}$!',
          ],
        },
        {
          heading: 'Classification of Meteorites & Cosmic-Ray Spallation Effects (CRE Age)',
          paragraphs: [
            'Meteorites are fragments of asteroids/planetesimals that survive atmospheric entry and fall to Earth, classified into **three primary types**:',
            '1. **Stony Meteorites (~94% of falls):** Dominated by silicate minerals (olivine, pyroxene). Divided into **Chondrites** (~86% — primitive, never melted since Solar System birth $4.567\\text{ Ga}$ ago, packed with mm-sized silicate spheres called *chondrules*; **CI carbonaceous chondrites** match the Sun\'s non-volatile elemental abundances almost identically and even carry organic amino acids!) and **Achondrites** (~8% — melted planetary/asteroidal crust).',
            '2. **Iron Meteorites (~5%):** Metallic **Fe–Ni alloys** (kamacite + taenite) exhibiting interlocking octahedral **Widmanstätten crystal patterns** formed during ultra-slow cooling inside shattered asteroid cores.',
            '3. **Stony-Iron Meteorites (~1%):** Roughly 50 : 50 mix of silicate crystals embedded in Fe–Ni metal (e.g. **Pallasites** from core–mantle boundaries).',
            '**Effects of Cosmic Rays in Meteorites (Spallation & Cosmic Ray Exposure [CRE] Age):** Unlike Earth (shielded by our atmosphere & magnetosphere), a meteoroid broken off an asteroid in space is bombarded continuously by GeV primary cosmic rays to a depth of $\\sim 1\\text{–}2\\text{ metres}$. High-energy protons chip fragments off Fe, Mg, Si, and O nuclei (**nuclear spallation**), creating rare **cosmogenic nuclides**—both **stable noble gases** ($^3\\text{He}, {}^{21}\\text{Ne}, {}^{38}\\text{Ar}$) and **radioactive isotopes** ($^{26}\\text{Al}$ [$0.72\\text{ Myr}$], $^{10}\\text{Be}$ [$1.5\\text{ Myr}$], $^{36}\\text{Cl}$, $^{53}\\text{Mn}$)—plus microscopic **heavy-ion radiation damage tracks** in silicate crystals! Measuring the accumulated concentration $C$ of a stable cosmogenic nuclide (like $^{21}\\text{Ne}$) divided by its known production rate $P$ gives the meteorite\'s **Cosmic Ray Exposure (CRE) Age ($T_{\\text{CRE}} = C / P$)**—the exact time spent orbiting in space between break-off from its parent asteroid and impact on Earth (typically $1\\text{–}50\\text{ Myr}$ for stony meteorites and $100\\text{–}1000\\text{ Myr}$ for tougher iron meteorites)!',
          ],
        },
      ],
      figures: [
        {
          id: 'fig-u8-cosmic-shower',
          src: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Cosmicrayshower.png',
          title: 'Fig. 8.1 — Primary Cosmic Ray Generating a Secondary Atmospheric Air Shower',
          caption: 'Relativistic primary proton colliding with upper-atmosphere nuclei to produce cascading pions, muons, electrons, photons, and neutrons.',
          sourceLabel: 'Wikimedia Commons · Cosmic Ray Air Shower',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [],
    },
    {
      id: 'u8-comets',
      number: '8.4',
      title: 'Comets: Whipple\'s "Dirty Snowball" Model, Physical Structure, Tails & Chemical Composition',
      syllabusTag: 'Comets',
      stars: 4,
      readMinutes: 7,
      intro:
        'Comets are frozen time capsules preserved at $-220^\\circ\\text{C}$ in the outer Solar System since the planets first condensed 4.6 billion years ago. Whenever gravity nudges one toward the inner Sun, its frozen volatile ices sublimate dramatically into a glowing atmosphere and twin million-kilometre tails!',
      sections: [
        {
          heading: 'Origins, Whipple\'s Dirty Snowball Model & Physical Anatomy of a Comet',
          paragraphs: [
            '**Two Cometary Reservoirs:** **Short-period comets** (orbital period $< 200\\text{ yr}$, e.g. Comet Halley [76 yr] and Comet 67P) originate in the flattened **Kuiper Belt** ($30\\text{–}50\\text{ AU}$ beyond Neptune). **Long-period comets** (periods thousands to millions of years, e.g. Hale–Bopp) hail from the vast spherical **Oort Cloud** ($10,000\\text{–}100,000\\text{ AU}$).',
            '**Whipple\'s "Dirty Snowball" Model (1950) & Anatomy (**Fig. 8.2 & Fig. 8.3**):** Fred Whipple showed that a comet is NOT a loose swarm of gravel, but a single small ($1\\text{–}20\\text{ km}$), dark, porous solid **Nucleus** composed of frozen volatile ices cemented with rocky silicate dust and complex carbon organics. Approaching within $\\sim 3\\text{ AU}$ of the Sun, solar heating sublimates surface ices into four visible zones:',
            '1. **Nucleus:** Solid icy core ($\\sim 15\\text{ km}$ across for Comet Halley, albedo $< 4\\%$ — darker than coal!).',
            '2. **Coma:** Expanding glowing spherical cloud ($10^4\\text{–}10^5\\text{ km}$ wide) of sublimated neutral gas and entrained dust surrounding the nucleus, enveloped by a giant invisible **Hydrogen Halo** ($> 10^6\\text{ km}$, from UV photodissociation of $\\text{H}_2\\text{O}$).',
            '3. **Ion (Plasma) Tail (Type I):** Straight, narrow, **bluish** tail (glowing $\\text{CO}^+$ fluorescence) blown **directly anti-solar** by the magnetized high-speed **solar wind**.',
            '4. **Dust Tail (Type II):** Broad, curved, **yellowish-white** tail (sunlight scattered off micron-sized silicate dust grains) pushed gently away from the Sun by **solar radiation pressure** and trailing slightly along the comet\'s curved orbit. *(Note: BOTH tails ALWAYS point away from the Sun—even when the comet is flying backward away from the Sun!)*',
            '**Chemical Composition (Giotto & Rosetta Spacecraft Findings):** Volatile ices are **~80% $\\text{H}_2\\text{O}$**, 10–15% $\\text{CO}$ & $\\text{CO}_2$, plus $\\text{CH}_4, \\text{NH}_3, \\text{H}_2\\text{CO}, \\text{CH}_3\\text{OH}, \\text{HCN}$; non-volatile grains consist of Mg-rich silicates (olivine/pyroxene) and dark **"CHON" organic polymers** (including the amino acid glycine detected on Comet 67P!)—supporting the hypothesis that cometary bombardment helped seed early Earth with oceans and prebiotic organic molecules.',
          ],
        },
      ],
      figures: [
        {
          id: 'fig-u8-comet-struct',
          src: 'https://upload.wikimedia.org/wikipedia/commons/b/b3/Comet_Physical_Structure.svg',
          title: 'Fig. 8.2 — Physical Structure of a Comet Near the Sun',
          caption: 'Shows (a) Nucleus, (b) Coma, (c) Straight Ion/Gas Tail pushed by solar wind, (d) Curved Dust Tail pushed by radiation pressure, and (e) Hydrogen envelope pointing away from Sun (g).',
          sourceLabel: 'Wikimedia Commons · Comet Structure',
          sourceType: 'web-verified',
        },
        {
          id: 'fig-u8-comet-halley',
          src: 'https://apod.nasa.gov/apod/image/1001/halley_giotto_big.jpg',
          title: 'Fig. 8.3 — Real Nucleus of Comet Halley Photographed by ESA Giotto Spacecraft',
          caption: 'Dark potato-shaped icy nucleus (~15 km) erupting with bright sunlit gas and dust sublimation jets.',
          sourceLabel: 'NASA APOD · ESA Giotto Mission',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u8-pyq-2',
          question:
            'Distinguish between primary and secondary cosmic rays. Classify meteorites into their three main groups and explain the "dirty snowball" structure and twin tails of a comet.',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 4,
          isModelExpected: true,
          answerBlocks: [
            '**1. Primary vs. Secondary Cosmic Rays:** Primary cosmic rays come from outer space (~89% protons, ~10% $\\alpha$-particles, ~1% heavier nuclei); when they strike atmospheric $\\text{N}_2/\\text{O}_2$, they generate air showers of secondary cosmic rays (pions, muons, electrons, $\\gamma$-rays, and neutrons that produce $^{14}\\text{C}$).',
            '**2. Meteorites:** (i) **Stony (~94%)** — primitive undifferentiated *chondrites* (solar composition) and melted *achondrites*; (ii) **Iron (~5%)** — Fe–Ni metal with Widmanstätten patterns (asteroid cores); (iii) **Stony-Iron (~1%)** — silicate + Fe–Ni metal (pallasites).',
            '**3. Comet Structure (Whipple Model):** Small dark **icy nucleus** (~80% $\\text{H}_2\\text{O}$ ice + $\\text{CO}/\\text{CO}_2/\\text{CH}_4/\\text{NH}_3$ + silicate/CHON dust) surrounded near the Sun by a sublimating gas **coma** and two tails both pointing away from the Sun: a straight blue **ion tail** (solar wind) and a curved yellowish **dust tail** (radiation pressure).',
          ],
        },
      ],
    },
    {
      id: 'u8-black-holes',
      number: '8.5',
      title: 'Black Holes: Stellar Collapse Limits, Event Horizon, Schwarzschild Radius & Hawking Radiation',
      syllabusTag: 'Black hole',
      stars: 4,
      readMinutes: 8,
      intro:
        'Throughout a star\'s life, outward thermal pressure from nuclear fusion balances inward gravitational crush. When a truly massive star exhausts its iron core, gravity triumphs unconditionally—crushing matter past a point of no return into spacetime\'s most extreme object: a **Black Hole**!',
      sections: [
        {
          heading: 'Critical Stellar Mass Limits (Chandrasekhar & TOV) and Black Hole Formation',
          paragraphs: [
            'The ultimate fate of a dying star depends strictly on its remnant core mass relative to two fundamental astrophysical limits:',
            '1. **White Dwarf ($M_{\\text{core}} < 1.4\\,M_\\odot$, Chandrasekhar Limit):** Sun-like stars shed their outer layers and leave a dense carbon–oxygen core supported permanently against gravity by quantum **electron degeneracy pressure** (Pauli exclusion principle).',
            '2. **Neutron Star ($1.4\\,M_\\odot < M_{\\text{core}} < 2.5\\text{–}3\\,M_\\odot$, Tolman–Oppenheimer–Volkoff [TOV] Limit):** Above $1.4\\,M_\\odot$, gravity crushes electrons into protons ($p + e^- \\to n + \\nu_e$) during a **Type II Supernova**, leaving a 20-km-wide sphere of pure nuclear-density neutrons held up by **neutron degeneracy pressure**.',
            '3. **Stellar Black Hole ($M_{\\text{core}} > 3\\,M_\\odot$):** Beyond the TOV limit, not even neutron degeneracy pressure can halt gravity. The core undergoes unstoppable gravitational collapse toward a **gravitational singularity** surrounded by an **Event Horizon**—the spherical one-way boundary beyond which escape velocity exceeds the speed of light ($c$), so neither matter nor light can ever escape!',
          ],
        },
        {
          heading: 'Schwarzschild Radius (R_s = 2GM/c²), Detection & Hawking Radiation',
          paragraphs: [
            'Equating gravitational escape velocity $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{R_s}}$ to the speed of light $c$ yields the exact general-relativistic **Schwarzschild Radius ($R_s$)** of a non-rotating black hole of mass $M$:',
            '$$R_s = \\frac{2 G M}{c^2}$$',
            '• For the **Sun** ($M_\\odot = 1.989 \\times 10^{30}\\text{ kg}$): $R_s = \\frac{2(6.674\\times 10^{-11})(1.989\\times 10^{30})}{(2.998\\times 10^8)^2} = \\mathbf{2.954\\text{ km}}$!',
            '• For the **Earth** ($M_\\oplus = 5.972 \\times 10^{24}\\text{ kg}$): $R_s = \\mathbf{8.87\\text{ mm}}$ (smaller than a marble!).',
            '**Types & Detection:** Besides stellar-mass black holes ($5\\text{–}50\\,M_\\odot$), **Supermassive Black Holes** ($10^6\\text{–}10^{10}\\,M_\\odot$) sit at galaxy centres (e.g. **Sagittarius A*** in our Milky Way and **M87*** imaged by the Event Horizon Telescope). Although black holes emit no direct light, they are detected via blazing **X-ray accretion disks** of infalling gas, gravitational lensing, stellar orbits, and **LIGO gravitational waves** from black-hole mergers.',
            '**Hawking Radiation (1974):** Stephen Hawking showed that quantum vacuum fluctuations creating virtual particle–antiparticle pairs right at the event horizon allow one particle to fall in while the other escapes—causing black holes to slowly glow with thermal radiation of temperature $T_H = \\frac{\\hbar c^3}{8\\pi G M k_B}$ and gradually evaporate over cosmic eons.',
          ],
        },
      ],
      formulas: [
        { label: 'Schwarzschild Radius & Hawking Temperature', latex: 'R_s = \\frac{2GM}{c^2}, \\qquad T_H = \\frac{\\hbar c^3}{8\\pi G M k_B}', note: 'Sun: Rₛ = 2.95 km; Earth: Rₛ = 8.87 mm' },
      ],
      pyqs: [],
    },
    {
      id: 'u8-stellar-reactions',
      number: '8.6',
      title: 'Nuclear Reactions in Stars: Proton–Proton Chain, Bethe–Weizsäcker CNO Cycle, Triple-α & s/r-Processes',
      syllabusTag: 'Nuclear reactions in stars',
      stars: 5,
      readMinutes: 12,
      intro:
        'Every carbon atom in your body, every oxygen molecule you breathe, and every gold atom on Earth was forged inside ancient stars! Stars shine for billions of years by thermonuclear fusion—primarily converting hydrogen into helium via the **Proton–Proton (p–p) Chain** or the **CNO Cycle**—and then cooking heavier elements up to iron and beyond!',
      sections: [
        {
          heading: 'Hydrogen Burning: Proton–Proton (p–p) Chain vs. Bethe–Weizsäcker CNO Cycle',
          paragraphs: [
            'Both hydrogen-burning pathways accomplish the exact same net transmutation—fusing **four protons into one $^4\\text{He}$ nucleus** releasing **$26.73\\text{ MeV}$** (including positron annihilation; ~2% escapes cleanly as solar neutrinos): $$4\\,^1_1\\text{H} \\longrightarrow {}^4_2\\text{He} + 2 e^+ + 2\\nu_e + 26.73\\text{ MeV}$$',
            '**1. Proton–Proton (p–p I) Chain (**Fig. 8.4 & Fig. 8.5** — Dominates in Sun-Sized Stars, $T < 1.7 \\times 10^7\\text{ K}$):** Supplies **~98.5%** of our Sun\'s energy ($T_{\\text{core}} \\approx 1.5 \\times 10^7\\text{ K}$):',
            '• Step 1 (Slowest, weak-interaction bottleneck keeping the Sun burning for 10 billion years!): $^1\\text{H} + {}^1\\text{H} \\to {}^2\\text{H} + e^+ + \\nu_e$ *(occurs twice)*',
            '• Step 2 (Fast electromagnetic capture): $^2\\text{H} + {}^1\\text{H} \\to {}^3\\text{He} + \\gamma$ *(occurs twice)*',
            '• Step 3 (Helium-4 synthesis): $^3\\text{He} + {}^3\\text{He} \\to {}^4\\text{He} + 2\\,^1\\text{H}$ *(p–p II & III branches proceed via $^3\\text{He} + {}^4\\text{He} \\to {}^7\\text{Be} \\to {}^7\\text{Li}$ or $^8\\text{B}$, producing high-energy neutrinos!)*',
            '**2. Bethe–Weizsäcker CNO Cycle (**Fig. 8.6** — Dominates in Hot Massive Stars, $T > 1.7 \\times 10^7\\text{ K}, M > 1.3\\,M_\\odot$):** Uses pre-existing $^{12}\\text{C}$ as a **nuclear catalyst** regenerated at the end of every loop:',
            '$$^{12}\\text{C}(p,\\gamma){}^{13}\\text{N} \\xrightarrow{\\beta^+} {}^{13}\\text{C}(p,\\gamma){}^{14}\\text{N}(p,\\gamma){}^{15}\\text{O} \\xrightarrow{\\beta^+} {}^{15}\\text{N}(p,\\alpha){}^{12}\\text{C}$$',
            'Because protons must overcome a $6\\times$ higher Coulomb barrier against $^{12}\\text{C}$ ($Z=6$) than against another proton ($Z=1$), the CNO rate scales steeply as $T^{16}$ (vs. $T^4$ for p–p)—contributing only **~1.5%** in our Sun but dominating completely in massive blue stars!',
          ],
        },
        {
          heading: 'Helium Burning (Triple-α Process), Iron Peak & Neutron Capture (s- and r-Processes)',
          paragraphs: [
            '**Triple-$\\alpha$ Process (Red Giant Stars, $T \\approx 10^8\\text{ K}$):** Once core hydrogen runs out, gravitational contraction heats the helium core to $10^8\\text{ K}$. Two $\\alpha$-particles momentarily fuse into ultra-unstable $^8\\text{Be}$ ($t_{1/2} \\sim 10^{-16}\\text{ s}$); at huge helium densities, a third $\\alpha$-particle strikes $^8\\text{Be}$ before it breaks apart to form **$^{12}\\text{C}$** via the famous Hoyle resonance: $3\\,^4\\text{He} \\to {}^{12}\\text{C} + \\gamma$ (followed by $^{12}\\text{C}(\\alpha,\\gamma){}^{16}\\text{O}$).',
            '**Advanced Burning & The Iron Barrier ($^{56}\\text{Fe}$):** Massive stars ($> 8\\,M_\\odot$) progress through C, Ne, O, and Si burning all the way up to **$^{56}\\text{Fe}$** (the peak of the Binding Energy per nucleon curve!). Fusion beyond iron is **endoergic** (absorbs energy), triggering core collapse and a **supernova explosion**!',
            '**Origin of Elements Heavier Than Iron ($Z > 26$):** Because Coulomb repulsion blocks charged-particle fusion beyond Fe, heavy elements (Sr, Ba, Pb, Au, U) are forged by **neutron capture** (zero Coulomb barrier!) in two regimes: (1) **$s$-process (Slow neutron capture)** inside AGB red giant stars where $\\beta^-$-decay occurs faster than the next neutron capture, hugging the Valley of Stability up to $^{209}\\text{Bi}$; and (2) **$r$-process (Rapid neutron capture)** during violent **supernovae and binary neutron-star mergers**, where torrential neutron fluxes pile dozens of neutrons onto seed nuclei in milliseconds before $\\beta$-decay, synthesizing gold, platinum, thorium, and uranium!',
          ],
        },
      ],
      tables: [
        {
          title: 'Table 8.2 — Proton–Proton (p–p) Chain vs. Bethe–Weizsäcker CNO Cycle',
          headers: ['Feature', 'Proton–Proton (p–p) Chain', 'CNO Cycle'],
          rows: [
            ['Core Temperature Range', 'Lower ($10^7\\text{ – }1.7 \\times 10^7\\text{ K}$)', 'Higher ($> 1.7 \\times 10^7\\text{ K}$), steep $T^{16}$ dependence'],
            ['Dominant Star Mass', 'Sun-like & low-mass stars ($M \\le 1.3\\,M_\\odot$)', 'Massive hot stars ($M > 1.3\\,M_\\odot$)'],
            ['Nuclear Catalyst Needed?', 'None (pure H fusion)', 'Yes ($^{12}\\text{C}, {}^{14}\\text{N}, {}^{15}\\text{N}$ regenerated cyclically)'],
            ['Share in Our Sun', '**~98.5%** of solar luminosity', '~1.5% of solar luminosity'],
          ],
        },
      ],
      figures: [
        {
          id: 'fig-u8-pp-chain',
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/FusionintheSun.svg/640px-FusionintheSun.svg.png',
          title: 'Fig. 8.4 — Proton–Proton (p–p I) Fusion Chain Inside the Sun',
          caption: 'Step-by-step nuclear fusion converting four ¹H protons into one ⁴He nucleus with positrons, gamma rays, and solar electron neutrinos.',
          sourceLabel: 'Wikimedia Commons · Solar p-p Chain',
          sourceType: 'web-verified',
        },
        {
          id: 'fig-u8-cno-cycle',
          src: 'https://upload.wikimedia.org/wikipedia/commons/2/21/CNO_Cycle.svg',
          title: 'Fig. 8.5 — Bethe–Weizsäcker CNO Catalytic Fusion Cycle',
          caption: 'Shows ¹²C acting as a nuclear catalyst through ¹³N, ¹³C, ¹⁴N, ¹⁵O, and ¹⁵N before regenerating ¹²C + ⁴He.',
          sourceLabel: 'Wikimedia Commons · CNO Cycle',
          sourceType: 'web-verified',
        },
        {
          id: 'fig-u8-sun-sdo',
          src: 'https://upload.wikimedia.org/wikipedia/commons/b/b4/The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg',
          title: 'Fig. 8.6 — The Sun (NASA SDO): Active Stellar Thermonuclear Reactor',
          caption: 'Powered ~98.5% by the p–p chain and ~1.5% by the CNO cycle inside its 15-million-kelvin core.',
          sourceLabel: 'NASA SDO · Wikimedia Commons',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u8-pyq-3',
          question:
            'Write the complete nuclear reactions of the Proton–Proton (p–p) chain and the Bethe–Weizsäcker CNO cycle in stars. Which cycle dominates in our Sun and why?',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 5,
          isModelExpected: true,
          answerBlocks: [
            '**1. Proton–Proton (p–p I) Chain:** (i) $^1\\text{H} + {}^1\\text{H} \\to {}^2\\text{H} + e^+ + \\nu_e$ (×2); (ii) $^2\\text{H} + {}^1\\text{H} \\to {}^3\\text{He} + \\gamma$ (×2); (iii) $^3\\text{He} + {}^3\\text{He} \\to {}^4\\text{He} + 2\\,^1\\text{H}$.',
            '**2. Bethe–Weizsäcker CNO Cycle:** $^{12}\\text{C} + {}^1\\text{H} \\to {}^{13}\\text{N} + \\gamma$; $^{13}\\text{N} \\to {}^{13}\\text{C} + e^+ + \\nu_e$; $^{13}\\text{C} + {}^1\\text{H} \\to {}^{14}\\text{N} + \\gamma$; $^{14}\\text{N} + {}^1\\text{H} \\to {}^{15}\\text{O} + \\gamma$; $^{15}\\text{O} \\to {}^{15}\\text{N} + e^+ + \\nu_e$; $^{15}\\text{N} + {}^1\\text{H} \\to {}^{12}\\text{C} + {}^4\\text{He}$.',
            '**Net Fusion Energy:** ==$4\\,^1\\text{H} \\to {}^4\\text{He} + 2e^+ + 2\\nu_e + 26.73\\text{ MeV}$==.',
            '**Dominant Cycle in Our Sun:** The ==p–p chain (~98.5%) dominates== because the Sun\'s core temperature ($\\sim 1.5 \\times 10^7\\text{ K}$) is below the $1.7 \\times 10^7\\text{ K}$ crossover required to overcome the $6\\times$ larger Coulomb barrier between protons and C/N/O catalyst nuclei.',
          ],
          figure: {
            id: 'pyq-fig-u8-pp',
            src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/FusionintheSun.svg/640px-FusionintheSun.svg.png',
            title: 'Exam Diagram — Proton–Proton (p–p I) Fusion Chain',
            caption: 'Trace 4 protons → 2 deuterons → 2 He-3 → 1 He-4 + 2 protons + 26.73 MeV cleanly in your answer booklet.',
            sourceLabel: 'Wikimedia Commons · Solar p-p Chain',
            sourceType: 'web-verified',
          },
        },
      ],
    },
    {
      id: 'u8-solar-neutrino',
      number: '8.7',
      title: 'The Solar Neutrino Hypothesis: Homestake Deficit, MSW Effect & Neutrino Oscillation',
      syllabusTag: 'Solar neutrino hypothesis',
      stars: 5,
      readMinutes: 9,
      intro:
        'Photons generated in the Sun\'s core take over 100,000 years of random scattering to reach the surface, so sunlight tells us nothing directly about the core *right now*. Only ghost-like **Solar Electron Neutrinos ($\\nu_e$)** zip straight out of the solar core at nearly the speed of light in 8 minutes—and trying to count them triggered one of the greatest mysteries and Nobel-winning discoveries in modern science!',
      sections: [
        {
          heading: 'The Homestake Radiochemical Experiment & The Solar Neutrino Problem',
          paragraphs: [
            'Every second, nuclear fusion inside the Sun floods every square centimetre of Earth with **$\\approx 6.5 \\times 10^{10}$ electron neutrinos ($\\nu_e$)**. To test Bahcall\'s Standard Solar Model directly, radiochemist **Raymond Davis Jr.** (Nobel Prize 2002) placed a colossal $380,000\\text{-litre}$ tank of dry-cleaning fluid (**perchloroethylene, $\\text{C}_2\\text{Cl}_4$**) $1.5\\text{ km}$ underground inside the **Homestake Gold Mine** (shielded from cosmic-ray muons) to capture solar $\\nu_e$ via inverse $\\beta$-decay:',
            '$$^{37}_{17}\\text{Cl} + \\nu_e \\longrightarrow {}^{37}_{18}\\text{Ar} + e^- \\qquad (E_{\\text{th}} = 0.814\\text{ MeV})$$',
            'Every few months, Davis flushed out the tiny handful of radioactive **$^{37}\\text{Ar}$** atoms ($t_{1/2} = 35\\text{ days}$, ~15 atoms per month!) with helium gas and counted their EC decays. Shockingly, over 25 years of flawless radiochemistry, Davis measured only **~$2.56\\text{ SNU}$** instead of the predicted **$7.6\\text{–}8.0\\text{ SNU}$**—meaning **two-thirds of the Sun\'s expected electron neutrinos were mysteriously MISSING!** Later gallium experiments (GALLEX/SAGE using $^{71}\\text{Ga} + \\nu_e \\to {}^{71}\\text{Ge} + e^-$, $E_{\\text{th}} = 0.233\\text{ MeV}$, sensitive even to low-energy p–p neutrinos!) confirmed a ~50% deficit as well.',
          ],
        },
        {
          heading: 'Resolution — Neutrino Oscillation & the MSW Effect (Super-Kamiokande & SNO)',
          paragraphs: [
            'Was our understanding of the Sun wrong, or was something strange happening to neutrinos on their journey? **Bruno Pontecorvo** proposed the **Neutrino Oscillation Hypothesis** (enhanced inside the dense solar interior by the **Mikheyev–Smirnov–Wolfenstein [MSW] matter effect**): if neutrinos possess a **tiny non-zero rest mass** and their flavour eigenstates ($\\nu_e, \\nu_\\mu, \\nu_\\tau$) are quantum superpositions of mass eigenstates ($\\nu_1, \\nu_2, \\nu_3$), then **electron neutrinos ($\\nu_e$) born in the solar core oscillate (transform) spontaneously into muon ($\\nu_\\mu$) and tau ($\\nu_\\tau$) neutrinos** before reaching Earth!',
            'Because Davis\'s $^{37}\\text{Cl}$ detector was sensitive **exclusively to $\\nu_e$**, it was completely blind to the 2/3 of solar neutrinos that arrived disguised as $\\nu_\\mu$ and $\\nu_\\tau$! In 2001–2002, the **Sudbury Neutrino Observatory (SNO)** in Canada used 1000 tonnes of ultrapure **heavy water ($\\text{D}_2\\text{O}$)** to measure **two reactions simultaneously**: (1) *Charged-Current* ($\\nu_e + d \\to p + p + e^-$ — sees **only $\\nu_e$**, confirming the ~1/3 flux!); and (2) *Neutral-Current* ($\\nu_x + d \\to p + n + \\nu_x$ — sees **ALL three flavours $\\nu_e + \\nu_\\mu + \\nu_\\tau$ equally!**). SNO\'s neutral-current total flux matched the Standard Solar Model **100%**, winning the **2015 Nobel Prize in Physics** (Takaaki Kajita of Super-Kamiokande & Arthur McDonald of SNO) and solving the Solar Neutrino Problem forever!',
          ],
        },
      ],
      formulas: [
        { label: 'Homestake Radiochemical Neutrino Detection', latex: '^{37}_{17}\\text{Cl} + \\nu_e \\longrightarrow {}^{37}_{18}\\text{Ar} + e^- \\qquad (E_{\\text{th}} = 0.814\\text{ MeV})' },
        { label: 'SNO Heavy-Water Total-Flavour Proof', latex: '\\text{CC (}\\nu_e\\text{ only): } \\nu_e + d \\to p + p + e^-; \\qquad \\text{NC (all }\\nu_x\\text{): } \\nu_x + d \\to p + n + \\nu_x' },
      ],
      pyqs: [
        {
          id: 'u8-pyq-4',
          question:
            'Explain the Solar Neutrino Problem and how the Solar Neutrino Oscillation hypothesis resolved it. Also define a Black Hole and calculate the Schwarzschild radius of the Sun ($M = 1.989 \\times 10^{30}\\text{ kg}$).',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 5,
          isModelExpected: true,
          answerBlocks: [
            '**1. Solar Neutrino Problem:** Raymond Davis Jr.\'s underground **Homestake $^{37}\\text{Cl}$ radiochemical experiment** ($^{37}\\text{Cl} + \\nu_e \\to {}^{37}\\text{Ar} + e^-$) detected only **~1/3** of the solar electron neutrino flux predicted by the Standard Solar Model.',
            '**2. Resolution (Neutrino Oscillation / MSW Effect):** Neutrinos possess tiny non-zero mass and undergo **quantum flavour oscillation** en route from the Sun\'s core, converting ~2/3 of initial $\\nu_e$ into $\\nu_\\mu$ and $\\nu_\\tau$ (undetectable by $^{37}\\text{Cl}$). The **Sudbury Neutrino Observatory (SNO)** using heavy water ($\\text{D}_2\\text{O}$) measured both $\\nu_e$-only charged-current and all-flavour neutral-current reactions, proving total flux $\\Phi(\\nu_e + \\nu_\\mu + \\nu_\\tau)$ matches the Standard Solar Model 100%!',
            '**3. Black Hole & Sun\'s Schwarzschild Radius:** A black hole is a gravitationally collapsed massive stellar core ($> 3\\,M_\\odot$) bounded by an event horizon from which even light cannot escape ($v_{\\text{esc}} = c$). Its Schwarzschild radius is: $$R_s = \\frac{2GM}{c^2} = \\frac{2(6.674 \\times 10^{-11})(1.989 \\times 10^{30})}{(2.998 \\times 10^8)^2} = \\mathbf{2954\\text{ m}} = \\mathbf{2.95\\text{ km}}$$',
          ],
        },
      ],
    },
  ],
};
