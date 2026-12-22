import { UnitData } from '../types';

export const unit3: UnitData = {
  id: 'unit-3',
  number: 3,
  shortTitle: 'Interaction of Radiation with Matter',
  title: 'Unit 3 · Interaction of Radiation with Matter',
  hours: 10,
  stars: 5,
  accent: '#8a5a00',
  subtitle:
    'Complete point-by-point notes covering different radiations, heavy charged particles, Bohr & Bethe stopping power, collisional vs. radiative loss, mean excitation energy (I), range, slowing-down time, Cherenkov radiation & photon attenuation.',
  syllabusScope:
    'Different radiations, interactions of heavy charged particles, charged particles and photons, energy loss, stopping power and related semi-empirical calculations, Bethe formula, collisional and radiative stopping power, mean excitation energy, range, slowing down time, Cerenkov radiation, attenuation coefficient.',
  topics: [
    {
      id: 'u3-radiations',
      number: '3.1',
      title: 'Different Radiations, Charged Particles vs. Neutrons, X-Ray vs. γ-Ray & Positron Threshold (2mₑ)',
      syllabusTag: 'Different radiations & fundamental interaction modes',
      stars: 5,
      readMinutes: 11,
      intro:
        'Nuclear radiations deposit their energy inside matter in fundamentally different ways depending on whether they carry an electric charge or are electrically neutral. Charged particles leave continuous trails of ionized atoms via direct Coulomb forces, whereas uncharged photons and neutrons interact sporadically through discrete localized events that liberate secondary charged particles.',
      sections: [
        {
          heading: 'Classification of Nuclear Radiations & Modes of Interaction',
          paragraphs: [
            'Nuclear radiations encountered in radiochemistry fall into **four distinct physical classes**:',
            '1. **Heavy Charged Particles ($\\alpha$-particles, protons, deuterons, fission fragments):** Because their mass is thousands of times greater than an orbital electron ($M \\gg m_e$), they plough straight through matter in virtually **undeflected, densely ionized tracks**, losing tiny fractions of energy per electron collision until they come to a sharp stop at a well-defined range.',
            '2. **Light Charged Particles (fast electrons $\\beta^-$ and positrons $\\beta^+$):** Because their mass equals that of the target orbital electrons ($m = m_e$), a single collision can transfer up to half their kinetic energy and deflect them through large angles—producing **tortuous, zig-zag tracks**. At high energies or in high-$Z$ absorbers, fast electrons also emit electromagnetic **Bremsstrahlung** radiation, and positrons ultimately annihilate with an electron into two opposing $0.511\\text{ MeV}$ $\\gamma$-photons.',
            '3. **Electromagnetic Photons (X-rays and $\\gamma$-rays):** Carry zero charge and zero rest mass; they travel undisturbed until undergoing a sudden single interaction—**Photoelectric Effect**, **Compton Scattering**, or **Pair Production**—resulting in exponential intensity attenuation rather than a definite range.',
            '4. **Neutrons ($^1_0 n$):** Carry zero electric charge, so they ignore atomic electron clouds completely and interact **exclusively with atomic nuclei** via short-range strong forces: **elastic scattering** (recoiling protons in H-rich materials for fast neutrons), **inelastic scattering**, and **nuclear capture reactions** for thermal neutrons such as $^{10}\\text{B}(n,\\alpha)^7\\text{Li}$ or $^3\\text{He}(n,p)^3\\text{H}$ that release ionizing secondary charged particles.',
          ],
        },
        {
          heading: 'Origin & Distinction Between X-Rays and γ-Rays',
          paragraphs: [
            'Both X-rays and $\\gamma$-rays are high-frequency electromagnetic photons travelling at speed $c$ with energy $E = h\\nu$. If two photons have identical energy (say $100\\text{ keV}$), no physical experiment can tell them apart once emitted—they are distinguished **strictly by their physical origin**. **X-rays** are **extranuclear** in origin, arising either from electronic transitions of inner-shell orbital electrons (characteristic $K_\\alpha, K_\\beta$ line X-rays) or from deceleration of fast electrons near nuclei (continuous Bremsstrahlung). **$\\gamma$-rays** are **intranuclear** in origin, emitted when an excited atomic nucleus de-excites to a lower nuclear energy level (strictly sharp discrete nuclear line spectrum, typically $0.1\\text{–}10\\text{ MeV}$).',
          ],
        },
        {
          heading: 'K-Electron Capture & Proof of 2mₑc² (1.022 MeV) Threshold for Positron Emission',
          paragraphs: [
            'Proton-rich unstable nuclei sitting below the Valley of Stability reduce their atomic number by one ($Z \\to Z-1$) via two competing weak-interaction modes: **Positron ($\\beta^+$) Emission** ($p \\to n + e^+ + \\nu_e$) and **Orbital Electron Capture (mostly K-capture, EC)** ($p + e^-_K \\to n + \\nu_e$). While EC only requires overcoming the small $K$-shell binding energy $B_K$, positron emission faces a strict energy threshold of **$2m_e c^2 = 1.022\\text{ MeV}$**!',
          ],
          callout: {
            kind: 'derivation',
            title: 'Exact Atomic Mass Balance Proof of 2mₑ Threshold (PYQ 2021, 2022, 2023, 2024!)',
            body: [
              'Consider positron decay of parent atom $^A_Z X$ to daughter $^A_{Z-1} Y$: $$^A_Z X \\longrightarrow {}^A_{Z-1} Y + e^+ + \\nu_e$$',
              'In terms of **nuclear masses** ($M_{\\text{nuc}}$), the disintegration energy is: $Q_{\\beta^+} = \\left[M_{\\text{nuc}}(X) - M_{\\text{nuc}}(Y) - m_e\\right]c^2$.',
              'Convert nuclear masses into tabulated **neutral atomic masses** using $M_{\\text{nuc}}(X) = M(X) - Z m_e$ and $M_{\\text{nuc}}(Y) = M(Y) - (Z-1)m_e$:',
              '$$Q_{\\beta^+} = \\left[(M(X) - Z m_e) - (M(Y) - (Z-1)m_e) - m_e\\right]c^2 = \\mathbf{\\left[M(X) - M(Y) - 2m_e\\right]c^2}$$',
              'For spontaneous $\\beta^+$ decay, we require $Q_{\\beta^+} > 0$, which forces: $$\\left[M(X) - M(Y)\\right]c^2 > 2 m_e c^2 = 2 \\times 0.511\\text{ MeV} = \\mathbf{1.022\\text{ MeV}}$$',
              'Physically, one $m_e$ supplies the mass of the emitted positron ($e^+$), and the second $m_e$ accounts for the extra orbital electron shed by the daughter atom when its nuclear charge drops from $Z$ to $Z-1$! *(Notice: for K-capture, $Q_{\\text{EC}} = [(M(X) - Z m_e) + m_e - (M(Y) - (Z-1)m_e)]c^2 - B_K = [M(X) - M(Y)]c^2 - B_K$, where all $m_e$ terms cancel completely!)*',
            ],
          },
        },
      ],
      tables: [
        {
          title: 'Table 3.1 — Significant Differences Between X-Rays and γ-Rays (PYQ 2020 Old, 2023)',
          headers: ['Feature', 'X-Rays', 'γ-Rays'],
          rows: [
            ['Physical Origin', 'Extranuclear (inner orbital electron shell transitions or electron Bremsstrahlung)', 'Intranuclear (de-excitation of excited atomic nuclei)'],
            ['Typical Energy & Wavelength', 'Lower energy ($0.1\\text{–}100\\text{ keV}$), longer $\\lambda$ ($10^{-11}\\text{–}10^{-8}\\text{ m}$)', 'Higher energy ($100\\text{ keV}$ to several MeV), shorter $\\lambda$ ($< 10^{-11}\\text{ m}$)'],
            ['Emission Spectrum', 'Continuous Bremsstrahlung background + sharp characteristic lines ($K_\\alpha, K_\\beta$)', 'Strictly discrete line spectrum corresponding to quantized nuclear states'],
            ['Penetrating Power', 'Moderate (absorbed by thin lead sheet)', 'Very high (requires thick lead or concrete shielding)'],
          ],
        },
      ],
      pyqs: [
        {
          id: 'u3-pyq-2me',
          question: 'What is $K$-electron capture? "For positron decay the required threshold energy will be equal to $2m_e$ ($> 1.02\\text{ MeV}$)." — Explain this statement.',
          years: ['2021 (Q5)', '2022 (Q8c)', '2023 (Q7b)', '2024 (Q8c)'],
          repeatCount: 4,
          marks: '3M',
          stars: 5,
          answerBlocks: [
            '**$K$-Electron Capture (EC):** A radioactive decay process in proton-rich nuclei where the nucleus captures one of its own innermost $K$-shell orbital electrons to convert a proton into a neutron ($p + e^-_K \\to n + \\nu_e$, i.e. $^A_Z X + e^- \\to {}^A_{Z-1} Y + \\nu_e$). Filling the resulting $K$-shell vacancy emits characteristic X-rays of the daughter element.',
            '**Proof of $2m_e c^2 = 1.022\\text{ MeV}$ Threshold for Positron ($\\beta^+$) Decay:** For $^A_Z X \\to {}^A_{Z-1} Y + e^+ + \\nu_e$, writing nuclear masses in terms of neutral atomic masses ($M_{\\text{nuc}} = M_{\\text{atom}} - Z m_e$): $$Q_{\\beta^+} = \\left[(M_X - Z m_e) - (M_Y - (Z-1)m_e) - m_e\\right]c^2 = \\left(M_X - M_Y - 2m_e\\right)c^2$$ Because spontaneous decay requires $Q_{\\beta^+} > 0$, the atomic mass-energy difference $(M_X - M_Y)c^2$ must exceed **$2m_e c^2 = 2(0.511\\text{ MeV}) = 1.022\\text{ MeV}$**. Physically, one electron mass creates the emitted positron and the second accounts for the excess orbital electron shed by the daughter atom.',
          ],
          examTip: 'Asked FOUR consecutive years (2021, 2022, 2023, 2024)! Always show the exact neutral-atom mass algebra.',
        },
        {
          id: 'u3-pyq-neutron-charged',
          question: 'Explain "the mode of interaction of a neutron with matter" and "the mode of interaction of any charged particle with matter" in support of detection.',
          years: ['2020 (New Q9)', '2021 (Q5)', '2023 (Q1c)'],
          repeatCount: 3,
          marks: '2–3M',
          stars: 5,
          answerBlocks: [
            '**Mode of Interaction of Charged Particles ($\\alpha, p, \\beta$):** Charged particles carry an electric field and interact **directly and continuously** via long-range **Coulomb forces** with atomic orbital electrons of the absorber, causing direct **excitation and ionization** (creating electron–ion pairs directly measurable by an ionization chamber, GM counter, or semiconductor detector).',
            '**Mode of Interaction of Neutrons:** Because neutrons are **electrically neutral**, they feel no Coulomb force and pass through electron clouds without directly ionizing atoms. They can only be detected **indirectly** via short-range **nuclear interactions** that create secondary ionizing charged particles: (1) **Elastic scattering** off light nuclei (especially $^1\\text{H}$ protons in polyethylene/scintillators, producing recoil protons for fast neutrons); (2) **Inelastic scattering**; and (3) **Thermal neutron capture reactions** such as $^{10}\\text{B}(n,\\alpha)^7\\text{Li}$ (basis of $\\text{BF}_3$ proportional counters!) or $^3\\text{He}(n,p)^3\\text{H}$.',
          ],
        },
        {
          id: 'u3-pyq-xray-gamma',
          question: 'State the significant differences between X-rays and $\\gamma$-rays.',
          years: ['2020 (Old Q9)', '2023 (Q8b)'],
          repeatCount: 2,
          marks: '2M',
          stars: 4,
          answerBlocks: [
            '**1. Origin (Primary Distinction):** X-rays are **extranuclear** (emitted by inner-shell orbital electron transitions or deceleration of fast electrons), whereas $\\gamma$-rays are **intranuclear** (emitted during de-excitation of excited atomic nuclei).',
            '**2. Energy & Wavelength:** X-rays typically carry lower energy ($0.1\\text{–}100\\text{ keV}$, longer $\\lambda$), whereas $\\gamma$-rays carry higher energy ($100\\text{ keV}$ to several MeV, shorter $\\lambda$).',
            '**3. Spectrum:** X-rays exhibit a continuous Bremsstrahlung spectrum with superimposed characteristic lines ($K_\\alpha, K_\\beta$), while $\\gamma$-rays exhibit a strictly discrete nuclear line spectrum.',
            '**4. Penetration:** $\\gamma$-rays have substantially greater penetrating power than ordinary X-rays.',
          ],
        },
      ],
    },
    {
      id: 'u3-stopping-bohr',
      number: '3.2',
      title: 'Heavy Charged Particles: Stopping Power, LET & Complete Bohr Semiclassical Derivation',
      syllabusTag: 'Interactions of heavy charged particles, energy loss, stopping power and related semi-empirical calculations',
      stars: 5,
      readMinutes: 13,
      intro:
        'When a heavy charged particle (such as an $\\alpha$-particle or proton of charge $ze$, mass $M \\gg m_e$, and velocity $V$) travels through matter, it experiences thousands of Coulomb encounters with atomic electrons, losing energy continuously. The exact semiclassical Bohr derivation—taken straight from your Turner class handout—explains physically why stopping power scales as $z^2 / V^2$!',
      sections: [
        {
          heading: 'Definitions & Units: Linear Stopping Power, Mass Stopping Power & LET',
          paragraphs: [
            '**1. Linear Stopping Power ($S$ or $-dE/dx$):** Defined as the average kinetic energy lost by a charged particle per unit path length travelled in the absorbing medium ($S = -\\frac{dE}{dx}$; the minus sign makes $S$ positive since $E$ decreases as $x$ increases). **Common Units:** $\\text{MeV cm}^{-1}$, $\\text{keV }\\mu\\text{m}^{-1}$, or SI $\\text{J m}^{-1}$.',
            '**2. Mass Stopping Power ($S/\\rho = -\\frac{1}{\\rho}\\frac{dE}{dx}$):** Dividing linear stopping power by the mass density $\\rho$ of the absorber eliminates dependence on physical state or gas pressure. **Common Unit:** $\\text{MeV cm}^2\\text{ g}^{-1}$ (or $\\text{J m}^2\\text{ kg}^{-1}$).',
            '**3. Linear Energy Transfer (LET, $L_\\Delta$):** Defined by ICRU as the average energy transferred **locally** to the medium per unit track length (excluding high-energy secondary $\\delta$-ray electrons or radiative Bremsstrahlung photons that carry energy far away from the primary track). **Unit:** $\\text{keV }\\mu\\text{m}^{-1}$. When all local energy transfers are included ($\\Delta = \\infty$) and radiative loss is absent (e.g. heavy charged particles), $\\text{LET}_\\infty = S_{\\text{coll}}$.',
          ],
        },
        {
          heading: 'Complete Semiclassical (Bohr) Derivation of Heavy-Particle Stopping Power',
          paragraphs: [
            'Consider a heavy particle of charge $+ze$ moving at constant speed $V$ along a straight path parallel to the $x$-axis, passing a stationary free electron (charge $-e$, mass $m$) at the origin at perpendicular **impact parameter $b$** (distance of closest approach). At time $t$, the distance between particle and electron is $r = \\sqrt{b^2 + V^2 t^2}$ (taking $t = 0$ when the particle crosses the $y$-axis).',
          ],
          callout: {
            kind: 'derivation',
            title: 'Step-by-Step Bohr Stopping Power Derivation (Turner Eqs. 5.11–5.18)',
            body: [
              '**Step 1 — Net Momentum Impulse ($p$) Imparted to Electron:** The Coulomb force has magnitude $F = \\frac{k_0 z e^2}{r^2}$ (where $k_0 = \\frac{1}{4\\pi\\varepsilon_0} = 8.99 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$). By symmetry, the parallel component $F_x$ pulls backward for $t < 0$ and forward for $t > 0$, cancelling to **zero**. Only the perpendicular component $F_y = F\\cos\\theta = \\frac{k_0 z e^2}{r^2}\\cdot\\frac{b}{r}$ imparts net impulse:',
              '$$p = \\int_{-\\infty}^{+\\infty} F_y\\,dt = k_0 z e^2 \\int_{-\\infty}^{+\\infty} \\frac{b\\,dt}{(b^2 + V^2 t^2)^{3/2}} = 2 k_0 z e^2 b \\left[\\frac{t}{b^2\\sqrt{b^2 + V^2 t^2}}\\right]_0^\\infty = \\mathbf{\\frac{2 k_0 z e^2}{V b}}$$',
              '**Step 2 — Kinetic Energy ($Q$) Transferred to One Electron:** $$Q = \\frac{p^2}{2m} = \\frac{2 k_0^2 z^2 e^4}{m V^2 b^2}$$',
              '**Step 3 — Integrate Over All Electrons in an Annular Cylinder:** Moving forward distance $dx$ in a medium containing $n$ electrons per unit volume, the number of electrons lying between impact parameters $b$ and $b + db$ is $dN = n (2\\pi b\\,db\\,dx)$. Summing $Q\\,dN$ from $b_{\\min}$ to $b_{\\max}$ gives the linear stopping power:',
              '$$-\\frac{dE}{dx} = 2\\pi n \\int_{b_{\\min}}^{b_{\\max}} Q\\,b\\,db = \\frac{4\\pi k_0^2 z^2 e^4 n}{m V^2} \\int_{b_{\\min}}^{b_{\\max}} \\frac{db}{b} = \\mathbf{\\frac{4\\pi k_0^2 z^2 e^4 n}{m V^2} \\ln\\left(\\frac{b_{\\max}}{b_{\\min}}\\right)}$$',
              '**Step 4 — Physical Cutoff Limits ($b_{\\max}$ and $b_{\\min}$):** (a) Energy transfer to a bound atomic electron (orbital frequency $f$) occurs only if the collision duration ($\\sim b/V$) is shorter than the orbital period ($1/f$): $b/V < 1/f \\implies b_{\\max} \\sim V/f$. (b) Quantum mechanically, the electron cannot be localized sharper than its de Broglie wavelength relative to the projectile: $b_{\\min} \\sim \\frac{h}{m V}$. Substituting $b_{\\max}/b_{\\min} = m V^2 / (hf)$ yields the **Bohr Semiclassical Stopping Power Formula**:',
              '$$-\\frac{dE}{dx} = \\frac{4\\pi k_0^2 z^2 e^4 n}{m V^2} \\ln\\left(\\frac{m V^2}{h f}\\right)$$',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Bohr Semiclassical Stopping Power', latex: '-\\frac{dE}{dx} = \\frac{4\\pi k_0^2 z^2 e^4 n}{m V^2}\\ln\\left(\\frac{m V^2}{h f}\\right)', note: 'Scales strictly as z² / V² and absorber electron density n' },
      ],
      pyqs: [],
    },
    {
      id: 'u3-bethe-mean-i',
      number: '3.3',
      title: 'Relativistic Bethe Formula & Mean Excitation Energy (I, Bragg Additivity Rule)',
      syllabusTag: 'Bethe formula, mean excitation energy',
      stars: 5,
      readMinutes: 11,
      intro:
        'Hans Bethe (1930) replaced Bohr\'s semiclassical orbital frequency $f$ with a rigorous relativistic quantum-mechanical calculation over all atomic excitation and ionization levels—introducing a single material constant called the **Mean Excitation Energy ($I$)**, which is tested directly as a numerical PYQ in Burdwan exams!',
      sections: [
        {
          heading: 'The Relativistic Quantum-Mechanical Bethe Formula',
          paragraphs: [
            'For a heavy charged particle of charge $+ze$ and relativistic speed $V = \\beta c$ moving through a medium with electron number density $n = \\frac{\\rho N_A Z}{A}$ electrons $\\text{cm}^{-3}$ and mean excitation energy $I$, the exact **Bethe Stopping Power Formula** is:',
            '$$-\\frac{dE}{dx} = \\frac{4\\pi k_0^2 z^2 e^4 n}{m c^2 \\beta^2} \\left[\\ln\\left(\\frac{2 m c^2 \\beta^2}{I(1 - \\beta^2)}\\right) - \\beta^2\\right]$$',
            'Notice **four vital physical consequences** of Bethe\'s formula: (1) Stopping power is **independent of the projectile\'s mass $M$** (at the *same velocity* $\\beta$, a proton and a deuteron have identical $-dE/dx$!); (2) It increases quadratically with projectile charge ($\\propto z^2$ — so an $\\alpha$-particle with $z=2$ loses $4\\times$ more energy per cm than a proton at equal velocity!); (3) Because of the $1/\\beta^2$ factor, as the particle slows down near the end of its path, $-dE/dx$ shoots up sharply to form the **Bragg Peak** before dropping abruptly to zero once it captures electrons and stops; and (4) At ultra-relativistic energies ($\\beta \\to 1$), the $\\frac{1}{1-\\beta^2}$ term causes a gentle relativistic rise (eventually damped by the density effect).',
          ],
        },
        {
          heading: 'Mean Excitation Energy (I) & Bragg\'s Additivity Rule for Compounds',
          paragraphs: [
            'The **Mean Excitation Energy ($I$)** represents the logarithmic geometric mean of all excitation and ionization potentials of an absorber\'s atomic electrons. Because exact quantum calculation is difficult for complex atoms, empirical formulas fitted to experimental stopping powers (Turner Eqs. 5.24–5.26) are used universally:',
            '• For Hydrogen ($Z = 1$): **$I = 19.0\\text{ eV}$**',
            '• For Light Elements ($2 \\le Z \\le 13$, e.g. C, N, O, Al): **$I = 11.2 + 11.7\\,Z\\text{ eV}$**',
            '• For Heavier Elements ($Z > 13$): **$I = 52.8 + 8.71\\,Z\\text{ eV}$**',
            '**Bragg\'s Additivity Rule for Compounds & Mixtures:** For a molecule or compound containing $N_i$ atoms of element $i$ (atomic number $Z_i$, mean excitation energy $I_i$), stopping powers add linearly by electron fraction—giving the **electron-weighted logarithmic average** for the effective mean excitation energy $I$ of the compound:',
            '$$n_{\\text{tot}} \\ln I = \\sum_i N_i Z_i \\ln I_i \\implies \\ln I = \\frac{\\sum_i N_i Z_i \\ln I_i}{\\sum_i N_i Z_i}$$',
            'where $n_{\\text{tot}} = \\sum_i N_i Z_i$ is the **total number of electrons per molecule** (e.g., $10$ electrons for $\\text{H}_2\\text{O}$ and $10$ electrons for $\\text{CH}_4$)!',
          ],
        },
      ],
      formulas: [
        { label: 'Relativistic Bethe Stopping Power', latex: '-\\frac{dE}{dx} = \\frac{4\\pi k_0^2 z^2 e^4 n}{m c^2 \\beta^2}\\left[\\ln\\frac{2 m c^2 \\beta^2}{I(1-\\beta^2)} - \\beta^2\\right]' },
        { label: 'Empirical I & Bragg Additivity Rule', latex: '\\ln I = \\frac{\\sum_i N_i Z_i \\ln I_i}{\\sum_i N_i Z_i}, \\qquad I = 11.2 + 11.7Z\\ (2\\le Z\\le 13)' },
      ],
      pyqs: [
        {
          id: 'u3-pyq-let-mean-i',
          question: 'What do you mean by LET and stopping power in the interaction of radiation with matter? Mention the units of these parameters. Calculate the mean excitation energy ($I$) of (a) Water ($\\text{H}_2\\text{O}$) [2020 Old] and (b) Methane ($\\text{CH}_4$) [2021]. [Given: $I = 19.0\\text{ eV}$ for $Z=1$ and $I = 11.2 + 11.7Z\\text{ eV}$ for $2 \\le Z \\le 13$].',
          years: ['2020 (Old Q10)', '2021 (Q4)', '2023 (Q1d)'],
          repeatCount: 3,
          marks: '3–5M',
          stars: 5,
          answerBlocks: [
            '**Definitions & Units:** **Linear Stopping Power ($S = -dE/dx$)** is the average energy lost by a charged particle per unit path length in a medium (Units: $\\text{MeV cm}^{-1}$ or $\\text{keV }\\mu\\text{m}^{-1}$; Mass Stopping Power $S/\\rho$: $\\text{MeV cm}^2\\text{ g}^{-1}$). **Linear Energy Transfer (LET)** is the average energy deposited *locally* along the track per unit distance, excluding escaping $\\delta$-rays/Bremsstrahlung (Unit: $\\text{keV }\\mu\\text{m}^{-1}$).',
            '**(a) Mean Excitation Energy ($I$) of Water ($\\text{H}_2\\text{O}$ — 2020 Old Q10):** Total electrons per molecule $n = 2(1) + 1(8) = 10$. Given $I_H = 19.0\\text{ eV}$ ($Z=1$) and for Oxygen ($Z=8$): $I_O = 11.2 + 11.7(8) = 104.8\\text{ eV}$ (often rounded to $105\\text{ eV}$ in Turner). Applying Bragg\'s Additivity Rule: $$\\ln I(\\text{H}_2\\text{O}) = \\frac{2(1)\\ln(19.0) + 1(8)\\ln(104.8)}{10} = \\frac{2(2.9444) + 8(4.6520)}{10} = \\frac{5.8889 + 37.2163}{10} = 4.3105$$ $$I(\\text{H}_2\\text{O}) = e^{4.3105} = \\mathbf{74.5\\text{ eV}} \\quad (\\mathbf{74.6\\text{ eV}}\\text{ if } I_O = 105\\text{ eV})$$',
            '**(b) Mean Excitation Energy ($I$) of Methane ($\\text{CH}_4$ — 2021 Q4):** Total electrons per molecule $n = 1(6) + 4(1) = 10$. For Carbon ($Z=6$): $I_C = 11.2 + 11.7(6) = 81.4\\text{ eV}$; for Hydrogen ($Z=1$): $I_H = 19.0\\text{ eV}$. Applying Bragg\'s Additivity Rule: $$\\ln I(\\text{CH}_4) = \\frac{1(6)\\ln(81.4) + 4(1)\\ln(19.0)}{10} = \\frac{6(4.3994) + 4(2.9444)}{10} = \\frac{26.3963 + 11.7778}{10} = 3.8174$$ $$I(\\text{CH}_4) = e^{3.8174} = \\mathbf{45.5\\text{ eV}}$$',
          ],
          examTip: 'Asked 3 times in 4 years! Always weight $\\ln I_i$ by **electron count $N_i Z_i$** (NOT atom count $N_i$!).',
        },
      ],
    },
    {
      id: 'u3-collisional-radiative',
      number: '3.4',
      title: 'Interaction of Electrons: Collisional vs. Radiative Stopping Power (Bremsstrahlung)',
      syllabusTag: 'Charged particles, collisional and radiative stopping power',
      stars: 4,
      readMinutes: 8,
      intro:
        'While heavy particles lose energy almost exclusively through collisions with atomic electrons, fast electrons ($\\beta^-$ and $\\beta^+$) have two major energy-loss channels: **Collisional Stopping Power** (ionization/excitation) and **Radiative Stopping Power** (electromagnetic **Bremsstrahlung** X-rays emitted when electrons swerve sharply near heavy nuclei).',
      sections: [
        {
          heading: 'Total Stopping Power of Electrons & Critical Energy (E_c)',
          paragraphs: [
            'Total stopping power for electrons/positrons is the sum of both mechanisms: $$\\left(-\\frac{dE}{dx}\\right)_{\\text{total}} = \\left(-\\frac{dE}{dx}\\right)_{\\text{coll}} + \\left(-\\frac{dE}{dx}\\right)_{\\text{rad}}$$',
            '**1. Collisional Stopping Power ($S_{\\text{coll}}$):** Dominates at low electron energies ($< 1\\text{ MeV}$). Differs slightly from the heavy-particle Bethe formula because an incident electron can lose up to **50% of its kinetic energy** in a single collision with an identical orbital electron (indistinguishability + Møller scattering) and suffers large-angle deflections. Scales roughly as **$Z$** (electron density) and drops with energy until reaching a minimum around $1\\text{–}2\\text{ MeV}$.',
            '**2. Radiative Stopping Power ($S_{\\text{rad}}$ — Bremsstrahlung):** By classical Larmor electrodynamics, an accelerating charge radiates power proportional to $(a)^2 \\propto (Ze^2 / m)^2$. Because an electron\'s mass $m_e$ is **$1836\\times$ smaller** than a proton\'s mass, electrons radiate **$(1836)^2 \\approx 3.4 \\times 10^6\\times$ more Bremsstrahlung** than protons! Thus radiative loss is completely negligible for heavy particles but huge for relativistic electrons in high-$Z$ absorbers, scaling linearly with kinetic energy $E$ and quadratically with atomic number (**$\\propto Z^2 E$**)!',
            '**Simple Practical Ratio & Critical Energy ($E_c$):** The ratio of radiative to collisional stopping power for an electron of kinetic energy $E$ (in $\\text{MeV}$) in an absorber of atomic number $Z$ is given cleanly by the Bethe–Heitler approximation: $$\\frac{(-dE/dx)_{\\text{rad}}}{(-dE/dx)_{\\text{coll}}} \\approx \\frac{E\\text{ (MeV)}\\cdot Z}{800}$$ The energy at which radiative and collisional losses become equal is called the **Critical Energy ($E_c \\approx 800/Z\\text{ MeV}$)** — for example, in Lead ($Z = 82$), $E_c \\approx 9.8\\text{ MeV}$, whereas in Water ($Z_{\\text{eff}} \\approx 7.4$), $E_c \\approx 108\\text{ MeV}$! That is why **low-$Z$ shielding (Perspex/Lucite/Al)** is always placed *inside* lead when shielding intense $\\beta$-sources—to stop $\\beta$-particles via collisions without generating penetrating Bremsstrahlung X-rays!',
          ],
        },
      ],
      formulas: [
        { label: 'Radiative-to-Collisional Stopping Power Ratio', latex: '\\frac{(-dE/dx)_{\\text{rad}}}{(-dE/dx)_{\\text{coll}}} \\approx \\frac{E\\text{ (MeV)}\\cdot Z}{800}, \\qquad E_c \\approx \\frac{800}{Z}\\text{ MeV}', note: 'Explains why low-Z plastic shields β-sources before Pb!' },
      ],
      pyqs: [],
    },
    {
      id: 'u3-range-slowing',
      number: '3.5',
      title: 'Range, Bragg Peak, Range Straggling, Bragg–Kleeman Rule & Slowing-Down Time',
      syllabusTag: 'Range, slowing down time',
      stars: 4,
      readMinutes: 9,
      intro:
        'Because heavy charged particles travel in straight lines and lose energy continuously, a monoenergetic beam of $\\alpha$-particles or protons penetrates to a sharply defined depth called its **Range ($R$)**, stopping within picoseconds in solids or nanoseconds in air.',
      sections: [
        {
          heading: 'Range Integral (CSDA), Bragg Curve & Range Straggling',
          paragraphs: [
            'Under the **Continuous Slowing-Down Approximation (CSDA)**, the theoretical mean path length (**Range, $R$**) of a particle of initial kinetic energy $E_0$ is obtained by integrating the reciprocal of stopping power from $0$ to $E_0$: $$R(E_0) = \\int_0^{E_0} \\frac{dE}{(-dE/dx)}$$ Because $-dE/dx \\propto z^2 / V^2 \\propto z^2 M / E$, range scales approximately as **$R \\propto E_0^{3/2}$** for medium-energy $\\alpha$-particles (Geiger\'s rule: $R_{\\text{air}} \\approx 0.318\\,E^{3/2}\\text{ cm}$ for $4\\text{–}7\\text{ MeV}$ $\\alpha$-particles).',
            '**Bragg Peak (**see Fig. 3.1**):** Plotting specific ionization ($-dE/dx$) vs. penetration depth reveals a gentle rise followed by a dramatic sharp spike right near the end of the track—the **Bragg Peak**—occurring because $V \\to 0$ maximizes $1/V^2$ just before the particle neutralizes by picking up electrons. This sharp localized dose deposition makes proton/carbon-ion beams ideal for deep tumour radiotherapy without harming healthy tissue behind the tumour!',
            '**Range Straggling & Extrapolated Range:** Because individual atomic collisions are random statistical events, identical monoenergetic particles stop at slightly different depths distributed as a narrow Gaussian around the **Mean Range ($\\bar{R}$)** (where transmission drops to 50%). Extending the straight descending portion of the transmission curve to zero gives the **Extrapolated Range ($R_e$)**. This tiny statistical spread (typically 1–3% for $\\alpha$-particles) is called **Range Straggling**.',
            '**Bragg–Kleeman Empirical Scaling Rule:** Relates the range of heavy particles in any absorber of density $\\rho_1$ and atomic weight $A_1$ to their known range in air ($\\rho_0, A_0 \\approx 14.4$): $$\\frac{R_1}{R_0} = \\frac{\\rho_0}{\\rho_1}\\sqrt{\\frac{A_1}{A_0}} \\implies R_1 \\approx 3.2 \\times 10^{-4}\\frac{\\sqrt{A_1}}{\\rho_1}\\,R_{\\text{air}}$$',
          ],
        },
        {
          heading: 'Slowing-Down Time (τ) of Charged Particles',
          paragraphs: [
            'The **Slowing-Down Time ($\\tau$)** is the total elapsed time required for a charged particle of initial kinetic energy $E_0$ to lose all its kinetic energy and come to thermal rest in a medium. Since $dx = v\\,dt \\implies dt = \\frac{dx}{v} = \\frac{dE}{v(-dE/dx)}$, integrating from $0$ to $E_0$ yields:',
            '$$\\tau = \\int_0^{E_0} \\frac{dE}{v(E)\\left(-\\frac{dE}{dx}\\right)} \\approx \\frac{R}{\\bar{v}}$$',
            'Because heavy particles travel at $\\sim 10^7\\text{ m s}^{-1}$, slowing-down times are extraordinarily brief: for a $5\\text{ MeV}$ $\\alpha$-particle ($v_0 \\approx 1.55 \\times 10^7\\text{ m s}^{-1}$), the range in air is $\\sim 3.5\\text{ cm}$, giving $\\tau_{\\text{air}} \\approx \\mathbf{3\\text{–}4 \\times 10^{-9}\\text{ s}}$ (a few nanoseconds), whereas in water or tissue ($R \\approx 35\\ \\mu\\text{m}$), **$\\tau_{\\text{water}} \\approx 3\\text{–}4 \\times 10^{-12}\\text{ s}$** (a few picoseconds)!',
          ],
        },
      ],
      formulas: [
        { label: 'CSDA Range & Slowing-Down Time', latex: 'R = \\int_0^{E_0} \\frac{dE}{-dE/dx}, \\qquad \\tau = \\int_0^{E_0} \\frac{dE}{v(-dE/dx)}' },
        { label: 'Bragg–Kleeman Range Scaling Rule', latex: '\\frac{R_1}{R_0} = \\frac{\\rho_0}{\\rho_1}\\sqrt{\\frac{A_1}{A_0}}' },
      ],
      figures: [
        {
          id: 'fig-u3-bragg',
          src: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/BraggPeak-en.svg',
          title: 'Fig. 3.1 — Bragg Peak Curve of Charged Particles vs. Exponential Photon Attenuation',
          caption: 'Shows how monoenergetic heavy charged particles deposit maximum energy at a sharp Bragg Peak right before stopping (definite range), unlike photons which decay exponentially.',
          sourceLabel: 'Wikimedia Commons · Bragg Peak Curve',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [],
    },
    {
      id: 'u3-cherenkov',
      number: '3.6',
      title: 'Cherenkov Radiation: Principle, Cone Angle, Threshold Energy & Applications',
      syllabusTag: 'Cerenkov radiation',
      stars: 4,
      readMinutes: 9,
      intro:
        'Nothing can exceed the speed of light in vacuum ($c$), *but* light slows down inside transparent media like water ($n = 1.33$) to $c/n = 0.75c$! Whenever a fast charged particle moves through a dielectric medium **faster than the local phase velocity of light ($v > c/n$)**, it emits a mesmerizing eerie blue electromagnetic shockwave—**Cherenkov Radiation** (Nobel Prize 1958 to Cherenkov, Frank & Tamm)!',
      sections: [
        {
          heading: 'Physical Mechanism, Coherence Cone Angle & Threshold Kinetic Energy',
          paragraphs: [
            'As a fast charged particle passes through a transparent dielectric of refractive index $n$, its electric field momentarily polarizes nearby atoms along its path, which then emit tiny electromagnetic wavelets as they relax. When $v < c/n$, these spherical wavelets outrun the particle and cancel destructively everywhere. When **$v > c/n$** (i.e. **$\\beta n > 1$**), the particle outruns its own emitted light wavelets—exactly like a supersonic jet creating a sonic boom! The wavelets reinforce constructively along a sharp forward conical wavefront making angle $\\theta$ with the particle\'s velocity vector:',
          ],
          callout: {
            kind: 'derivation',
            title: 'Cherenkov Angle & Electron Threshold Energy in Water (n = 1.33)',
            body: [
              'In time $t$, the particle advances distance $v t$ while the light wavefront expands radius $(c/n)t$, yielding the **Cherenkov Cone Angle Relation**:',
              '$$\\cos\\theta = \\frac{c/n}{v} = \\frac{1}{\\beta n} \\qquad (\\text{requires } \\beta = \\frac{v}{c} > \\frac{1}{n})$$',
              '**Threshold Kinetic Energy ($T_{\\text{th}}$):** Setting $\\beta_{\\text{th}} = 1/n$ in the relativistic kinetic energy formula $T = (\\gamma - 1)m_0 c^2$ where $\\gamma = (1 - \\beta^2)^{-1/2}$:',
              '$$T_{\\text{th}} = m_0 c^2 \\left(\\frac{1}{\\sqrt{1 - 1/n^2}} - 1\\right)$$',
              '*Worked Calculation for Electrons ($m_e c^2 = 0.511\\text{ MeV}$) in Water ($n = 1.33$):* $\\beta_{\\text{th}} = 1/1.33 = 0.7519 \\implies \\gamma_{\\text{th}} = (1 - 0.5653)^{-1/2} = 1.5167$. Therefore:',
              '$$T_{\\text{th}} = 0.511 \\times (1.5167 - 1) = \\mathbf{0.264\\text{ MeV}}\\ (264\\text{ keV})$$',
              '*(For a heavy proton [$m_p c^2 = 938.3\\text{ MeV}$] in water, $T_{\\text{th}} = 938.3 \\times 0.5167 = \\mathbf{485\\text{ MeV}}$—explaining why reactor Cherenkov glow comes purely from fast $\\beta$-electrons!)*',
            ],
          },
        },
        {
          heading: 'Spectrum & Analytical Applications of Cherenkov Radiation',
          paragraphs: [
            'By the Frank–Tamm formula, the number of Cherenkov photons emitted per unit path length is proportional to $1/\\lambda^2$ ($\\propto \\nu$), meaning intensity increases strongly toward shorter wavelengths—explaining the iconic **vivid blue-violet glow** inside swimming-pool nuclear reactors (**Fig. 3.3**)!',
            '**Key Applications:** (1) **Cherenkov Counting of High-Energy $\\beta$-Emitters** (e.g. $^{32}\\text{P}$, $E_{\\max} = 1.71\\text{ MeV} > 0.264\\text{ MeV}$) directly in pure water inside a liquid scintillation counter with **zero chemical scintillator cocktail needed**; (2) **Particle Velocity & Identity Counters** (measuring $\\cos\\theta = 1/(\\beta n)$ directly determines particle velocity $\\beta$); (3) **Giant Neutrino Observatories** (Super-Kamiokande & SNO detect solar neutrinos via Cherenkov rings produced by recoiling electrons in ultrapure $\\text{H}_2\\text{O}$ or $\\text{D}_2\\text{O}$!).',
          ],
        },
      ],
      formulas: [
        { label: 'Cherenkov Cone Angle & Threshold Energy', latex: '\\cos\\theta = \\frac{1}{\\beta n}, \\qquad T_{\\text{th}} = m_0 c^2\\left(\\frac{1}{\\sqrt{1 - 1/n^2}} - 1\\right)', note: 'In water (n = 1.33): T_th = 0.264 MeV for electrons' },
      ],
      figures: [
        {
          id: 'fig-u3-cherenkov-anim',
          src: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Cherenkov_radiation-animation.gif',
          title: 'Fig. 3.2 — Electromagnetic Shockwave Geometry of Cherenkov Radiation',
          caption: 'Constructive interference of spherical light wavelets when particle speed v exceeds local phase velocity c/n, forming the characteristic conical wavefront at angle θ.',
          sourceLabel: 'Wikimedia Commons · Cherenkov Wavefront',
          sourceType: 'web-verified',
        },
        {
          id: 'fig-u3-atr-glow',
          src: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/Advanced_Test_Reactor.jpg',
          title: 'Fig. 3.3 — Characteristic Blue Cherenkov Glow Inside the Advanced Test Reactor Core',
          caption: 'Produced by relativistic β-electrons (> 0.264 MeV) moving faster than c/n = 0.75c in the surrounding cooling water.',
          sourceLabel: 'Wikimedia Commons · Idaho National Lab',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u3-pyq-cherenkov-model',
          question: 'Explain the origin and condition for Cherenkov radiation. Derive the Cherenkov angle relation and calculate the minimum kinetic energy required for an electron to emit Cherenkov radiation in water ($n = 1.33$).',
          years: ['Model Expected (MSCH202 / Unit 3)'],
          repeatCount: 0,
          marks: '5M',
          stars: 4,
          isModelExpected: true,
          answerBlocks: [
            '**Origin & Condition:** When a charged particle moves through a transparent dielectric medium of refractive index $n$ at velocity $v$ exceeding the local speed of light ($v > c/n$, i.e. $\\beta n > 1$), electromagnetic wavelets emitted by polarized medium atoms interfere constructively along a forward cone, producing bluish Cherenkov light.',
            '**Cone Angle Relation:** In time $t$, particle moves $vt$ while light moves $(c/n)t$, giving $\\cos\\theta = \\frac{c/n}{v} = \\frac{1}{\\beta n}$.',
            '**Threshold Energy for Electron in Water ($n = 1.33$, $m_e c^2 = 0.511\\text{ MeV}$):** At threshold, $\\beta_{\\text{th}} = 1/1.33 = 0.7519 \\implies \\gamma_{\\text{th}} = (1 - 1/1.33^2)^{-1/2} = 1.5167$. Hence: $$T_{\\text{th}} = (\\gamma_{\\text{th}} - 1)m_e c^2 = (1.5167 - 1)(0.511\\text{ MeV}) = \\mathbf{0.264\\text{ MeV}}$$',
          ],
        },
      ],
    },
    {
      id: 'u3-photons-attenuation',
      number: '3.7',
      title: 'Interaction of Photons with Matter & Attenuation Coefficient (μ, μ_m, HVL)',
      syllabusTag: 'Interactions of photons, attenuation coefficient',
      stars: 5,
      readMinutes: 10,
      intro:
        'Unlike charged particles that lose energy bit by bit and stop at a definite range, X-ray and $\\gamma$-ray photons vanish or scatter out of a narrow beam in sudden all-or-nothing encounters—obeying a clean exponential **Beer–Lambert-like Attenuation Law** driven by three distinct microscopic processes!',
      sections: [
        {
          heading: 'Three Dominant Photon Interaction Mechanisms',
          paragraphs: [
            '1. **Photoelectric Effect (Dominant at Low Energy $E < 0.1\\text{ MeV}$ & High $Z$):** The incident photon ($h\\nu$) is **completely absorbed** by a tightly bound inner-shell ($K$ or $L$) electron, ejecting a photoelectron with kinetic energy $T_e = h\\nu - E_B$ (cannot occur with a free electron because momentum cannot be conserved without the recoiling atom!). Its cross-section varies steeply as **$\\tau_{\\text{PE}} \\propto \\frac{Z^{4\\text{ to }5}}{(h\\nu)^{3.5}}$**—explaining why heavy **Lead ($Z=82$)** is vastly superior to aluminium for X-ray shielding!',
            '2. **Compton Scattering (Dominant at Intermediate Energy $0.2\\text{–}3\\text{ MeV}$):** The photon scatters inelastically off a loosely bound (quasi-free) outer electron, transferring part of its energy to the recoil electron and emerging at scattering angle $\\theta$ with longer wavelength (lower energy): $$\\Delta\\lambda = \\lambda\' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta), \\qquad E\' = \\frac{E}{1 + \\frac{E}{m_e c^2}(1 - \\cos\\theta)}$$ Its atomic cross-section is simply proportional to the number of electrons per atom (**$\\sigma_C \\propto Z$**), making mass attenuation nearly independent of $Z$ in the Compton region!',
            '3. **Pair Production (Dominant at High Energy $E > 5\\text{ MeV}$ & High $Z$):** Strictly requires photon energy **$h\\nu \\ge 2 m_e c^2 = 1.022\\text{ MeV}$** in the strong Coulomb field of an atomic nucleus (which absorbs recoil momentum). The photon vanishes completely and materializes into an electron–positron pair ($\\gamma \\to e^- + e^+$), with excess energy shared as kinetic energy $T_{e^-} + T_{e^+} = h\\nu - 1.022\\text{ MeV}$. Its cross-section grows as **$\\kappa_{\\text{PP}} \\propto Z^2 \\ln(2h\\nu/m_e c^2)$**.',
          ],
        },
        {
          heading: 'Linear Attenuation Coefficient (μ), Mass Attenuation Coefficient (μ_m) & Half-Value Layer (HVL)',
          paragraphs: [
            'When a well-collimated narrow beam of monoenergetic photons of intensity $I_0$ traverses an absorber of thickness $x$, the fractional drop in intensity across an infinitesimal layer $dx$ is $-\\frac{dI}{I} = \\mu\\,dx$. Integrating yields the **Exponential Photon Attenuation Law**:',
            '$$I(x) = I_0\\,e^{-\\mu x} = I_0\\,e^{-\\mu_m (\\rho x)}$$',
            'Here **$\\mu$** (in $\\text{cm}^{-1}$) is the **Total Linear Attenuation Coefficient**, which equals the sum of all three partial coefficients: **$\\mu = \\tau_{\\text{PE}} + \\sigma_{\\text{Compton}} + \\kappa_{\\text{PP}}$**. Dividing by absorber density $\\rho$ gives the density-independent **Mass Attenuation Coefficient $\\mu_m = \\mu / \\rho$** (in $\\text{cm}^2\\text{ g}^{-1}$), where $\\rho x$ is mass thickness in $\\text{g cm}^{-2}$.',
            'Because exponential decay never reaches strictly zero, shielding effectiveness is expressed by the **Half-Value Layer (HVL or $x_{1/2}$)**—the exact absorber thickness that cuts photon intensity to half ($I = I_0 / 2$): $$\\text{HVL} = x_{1/2} = \\frac{\\ln 2}{\\mu} = \\frac{0.693}{\\mu}$$ Similarly, the Tenth-Value Layer is $\\text{TVL} = \\frac{\\ln 10}{\\mu} = \\frac{2.303}{\\mu}$, and the mean free path of a photon before interaction is $\\lambda_{\\text{mfp}} = 1/\\mu$.',
          ],
        },
      ],
      formulas: [
        { label: 'Exponential Photon Attenuation & HVL', latex: 'I = I_0 e^{-\\mu x} = I_0 e^{-\\mu_m \\rho x}, \\qquad \\mu = \\tau_{\\text{PE}} + \\sigma_C + \\kappa_{\\text{PP}}, \\qquad \\text{HVL} = \\frac{0.693}{\\mu}' },
        { label: 'Compton Scattering Shift & Pair Threshold', latex: '\\lambda\' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta), \\qquad E_{\\text{th, PP}} = 2m_e c^2 = 1.022\\text{ MeV}' },
      ],
      tables: [
        {
          title: 'Table 3.2 — Summary of the Three Photon Interaction Processes',
          headers: ['Mechanism', 'Target Interacted With', 'Dominant Energy Range', 'Z-Dependence (per atom)', 'Outcome for Incident Photon'],
          rows: [
            ['Photoelectric Effect', 'Tightly bound inner-shell ($K/L$) electron', 'Low ($< 0.1\\text{ MeV}$)', '$\\propto Z^{4\\text{ to }5} / E^{3.5}$', 'Completely absorbed; photoelectron ejected'],
            ['Compton Scattering', 'Loosely bound / outer orbital electron', 'Intermediate ($0.2\\text{–}3\\text{ MeV}$)', '$\\propto Z$', 'Scattered at lower energy $E\'$ + recoil electron'],
            ['Pair Production', 'Nuclear Coulomb field (nucleus recoils)', 'High ($> 1.022\\text{ MeV}$, dominant $> 5\\text{ MeV}$)', '$\\propto Z^2$', 'Completely converted into $e^- + e^+$ pair'],
          ],
        },
      ],
      pyqs: [],
    },
  ],
};
