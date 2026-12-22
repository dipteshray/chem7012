import { UnitData } from '../types';

export const unit1: UnitData = {
  id: 'unit-1',
  number: 1,
  shortTitle: 'Nuclear Properties & Structure I',
  title: 'Unit 1 · Nuclear Properties and Structure I',
  hours: 15,
  stars: 5,
  accent: '#0f5e52',
  subtitle:
    'Complete point-by-point study notes covering nuclear stability, Liquid Drop Model, SEMF, mass parabolas, nuclear reactions, Q-value, cross-section, compound nucleus, fission probability, nuclear moments, parity, nuclear size & RMS radius.',
  syllabusScope:
    'Liquid drop model, formulation of semi-empirical binding energy equation, mass parabola and application of binding energy equation; nuclear reactions, Q-value and cross section of nuclear reaction, compound nucleus theory (qualitative approach), calculation of fission probability using binding energy equation; nuclear angular momentum, magnetic dipole moment and electric quadrupole moment, parity of nuclear energy states; nuclear size and root mean square radius of atomic nucleus.',
  simulatorId: 'semf',
  topics: [
    {
      id: 'u1-stability-forces',
      number: '1.1',
      title: 'Nuclear Composition, Mass Defect, Binding Energy Curve, Nuclear Forces & Electron-in-Nucleus Impossibility',
      syllabusTag: 'Fundamentals of nuclear structure, stability, binding energy curve & nuclear forces',
      stars: 5,
      readMinutes: 14,
      intro:
        'An atomic nucleus sits at the centre of every atom and contains almost 99.95% of its total mass inside a tiny sphere of radius $10^{-15}\\text{ m}$ (1 femtometre, fm). It is built solely from positively charged protons ($Z$) and uncharged neutrons ($N = A - Z$), collectively called nucleons ($A = Z + N$). Understanding what binds these nucleons together—and why electrons cannot live inside the nucleus—forms the foundation of Unit 1 and accounts for the most repeated Burdwan University exam questions.',
      sections: [
        {
          heading: 'Nuclear vs. Chemical Reactions & Mass Defect',
          paragraphs: [
            'In ordinary chemical reactions, only the outermost valence electrons rearrange between atoms; the atomic nuclei remain completely untouched, so elements never change into new elements and energy changes are small (a few electron-volts per molecule, typically $100\\text{–}1000\\text{ kJ mol}^{-1}$). In contrast, nuclear reactions rearrange protons and neutrons inside the nucleus itself, transmuting one element into another and releasing millions of times more energy (several $\\text{MeV}$ per single nucleus, i.e., $\\sim 10^8\\text{ kJ mol}^{-1}$).',
            'Careful mass-spectrometric measurements reveal a striking fact: the actual measured mass ($M$) of every stable nucleus is always slightly **less** than the sum of the individual masses of its free constituent protons and neutrons. This missing mass is called the **mass defect ($\\Delta m$)**, and by Einstein\'s mass–energy equivalence ($E = \\Delta m c^2$), it represents the **Nuclear Binding Energy ($B$)**—the energy released when free nucleons fuse to form the nucleus, or equivalently the minimum energy required to break the nucleus completely apart into separate free protons and neutrons.',
          ],
          callout: {
            kind: 'example',
            title: 'Worked Textbook Calculation — Binding Energy of ⁷Li and ³⁵Cl',
            body: [
              'Using $m_p = 1.007276\\text{ u}$ (or atomic mass $m_H = 1.007825\\text{ u}$), $m_n = 1.008665\\text{ u}$, and $1\\text{ u} = 931.5\\text{ MeV}$:',
              'For $^7_3\\text{Li}$ ($3p, 4n$, actual mass $M = 7.01600\\text{ u}$): $$3(1.007825) + 4(1.008665) = 7.058135\\text{ u}$$ $$\\Delta m = 7.058135 - 7.01600 = 0.042135\\text{ u}$$ Hence $B = 0.042135 \\times 931.5 = \\mathbf{39.25\\text{ MeV}}$ and $B/A = 39.25/7 = \\mathbf{5.61\\text{ MeV/nucleon}}$.',
              'For $^{35}_{17}\\text{Cl}$ ($17p, 18n$, actual mass $M = 34.96885\\text{ u}$): $$17(1.007825) + 18(1.008665) = 35.288995\\text{ u}$$ $$\\Delta m = 35.288995 - 34.96885 = 0.32015\\text{ u}$$ giving $B \\approx \\mathbf{298.2\\text{ MeV}}$ (or $288\\text{ MeV}$ with rounded masses) and $B/A \\approx \\mathbf{8.52\\text{ MeV/nucleon}}$.',
            ],
          },
        },
        {
          heading: 'Binding Energy per Nucleon (B/A) Curve & Stability Belt',
          paragraphs: [
            'Total binding energy $B$ naturally grows with mass number $A$, so to compare the true stability of light and heavy nuclei we plot the **binding energy per nucleon ($B/A$)** against $A$ (see **Fig. 15.17** below). Four critical exam conclusions follow directly from this curve:',
            'First, $B/A$ rises steeply for very light nuclei ($A < 20$), with prominent upward spikes at **$^4_2\\text{He}$, $^{12}_6\\text{C}$, and $^{16}_8\\text{O}$** (even–even multiples of $\\alpha$-particles). Because combining two light nuclei moves them sharply up the curve to higher $B/A$, **nuclear fusion** releases enormous energy.',
            'Second, the curve reaches a broad maximum plateau around $A = 50\\text{–}80$, peaking at **$^{56}_{26}\\text{Fe}$ ($B/A \\approx 8.79\\text{ MeV}$)**—making iron-group nuclei the most tightly bound and stable nuclides in the universe.',
            'Third, beyond $A > 80$, $B/A$ decreases slowly from $8.8\\text{ MeV}$ down to **$7.59\\text{ MeV}$ at $^{238}\\text{U}$** because long-range electrostatic proton–proton repulsion grows as $Z(Z-1)$ while short-range nuclear attraction saturates. Therefore, splitting a heavy nucleus like $^{235}\\text{U}$ into two medium-mass fragments ($A \\approx 95, 140$, where $B/A \\approx 8.5\\text{ MeV}$) releases roughly $(8.5 - 7.6) \\times 235 \\approx 200\\text{ MeV}$ per **fission**!',
            'Fourth, plotting stable nuclei on an $N$ vs. $Z$ chart reveals the **Valley (Belt) of Beta Stability**: light stable nuclei ($Z \\le 20$) sit along $N/Z = 1$, whereas heavier nuclei require progressively more neutrons ($N/Z$ climbing to $1.54$ at $^{209}_{83}\\text{Bi}$) to dilute proton repulsion. Nuclei above the belt are neutron-rich and undergo $\\beta^-$ decay; nuclei below are proton-rich and undergo $\\beta^+$ decay or electron capture (EC); and nuclei with $Z > 83$ are all radioactive (emitting $\\alpha$-particles to shed mass and charge).',
          ],
        },
        {
          heading: 'Nature of Nuclear Forces & Yukawa Meson Theory',
          paragraphs: [
            'Because protons carry positive charge, Coulomb repulsion inside a $2\\text{ fm}$ separation is huge ($\\sim 50\\text{ N}$!). Yet nuclei hold together stably, proving the existence of a distinct **Strong Nuclear Force** with six defining properties: (1) **Strongest force in nature** (~100 times stronger than Coulomb force at $1\\text{ fm}$); (2) **Extremely short range** (acts strongly only within $1\\text{–}2\\text{ fm}$ and drops abruptly to zero beyond $\\sim 3\\text{ fm}$); (3) **Charge independent** ($p\\text{–}p \\approx n\\text{–}n \\approx n\\text{–}p$ nuclear attraction once Coulomb repulsion is subtracted); (4) **Saturation property** (each nucleon interacts only with its immediate nearest neighbours, explaining why $B/A \\approx \\text{const} \\approx 8\\text{ MeV}$); (5) **Spin-dependent and partly non-central (tensor)** (e.g. the deuteron $^2\\text{H}$ exists only in the parallel-spin triplet state $I = 1$, never the singlet state); and (6) **Repulsive hard core** below $0.4\\text{ fm}$ preventing the nucleus from collapsing into a point.',
            'In 1935, **Hideki Yukawa** explained the short range and exchange character of nuclear forces by proposing that protons and neutrons continuously emit and re-absorb virtual **$\\pi$-mesons (pions: $\\pi^+, \\pi^-, \\pi^0$, mass $\\approx 273\\,m_e \\approx 140\\text{ MeV}/c^2$)** via $p \\rightleftharpoons n + \\pi^+$ and $n \\rightleftharpoons p + \\pi^-$. By the time–energy uncertainty relation $\\Delta E \\cdot \\Delta t \\approx \\hbar$ with $\\Delta E = m_\\pi c^2$, a virtual pion travelling near speed $c$ can reach a maximum distance $R \\approx c\\Delta t = \\frac{\\hbar}{m_\\pi c} \\approx 1.4\\text{ fm}$—matching the experimental range of nuclear forces!',
          ],
        },
        {
          heading: 'Why Electrons Cannot Reside Inside the Nucleus (Wave & Particle Proofs)',
          paragraphs: [
            'Before James Chadwick discovered the neutron in 1932, scientists tried to model nuclei as containing $A$ protons and $(A-Z)$ electrons. Both **wave mechanics** and **particle properties** decisively disprove this proton–electron hypothesis and confirm that $\\beta$-electrons are created *at the exact instant of decay* ($n \\to p + e^- + \\bar{\\nu}_e$), never stored inside the nucleus.',
          ],
          callout: {
            kind: 'derivation',
            title: 'Complete Exam Proof — Wave Nature & Particle Nature Arguments',
            body: [
              '**1. Wave Nature Proof (Heisenberg Uncertainty Principle & de Broglie Wavelength):** Suppose an electron were confined inside a nucleus of radius $R \\approx 5\\text{ fm}$ (diameter $\\Delta x \\le 2R = 10^{-14}\\text{ m}$). By Heisenberg\'s uncertainty principle, $\\Delta p \\cdot \\Delta x \\ge \\hbar$ (or $\\hbar/2$), so its minimum momentum is $p \\ge \\Delta p \\approx \\frac{\\hbar}{R} = \\frac{1.055 \\times 10^{-34}}{5 \\times 10^{-15}} = 2.11 \\times 10^{-20}\\text{ kg m s}^{-1}$. Using the relativistic energy formula $E = \\sqrt{(pc)^2 + (m_e c^2)^2} \\approx pc$ (since $pc \\gg 0.511\\text{ MeV}$): $$E \\approx \\frac{2.11 \\times 10^{-20} \\times 3 \\times 10^8}{1.602 \\times 10^{-13}} \\approx \\mathbf{39.5\\text{ MeV}} \\quad (\\text{or } \\approx 20\\text{ MeV using } \\Delta x = 2R = 10^{-14}\\text{ m})$$ Experimentally, $\\beta$-particles emitted in nuclear decay have energies of only **$1\\text{–}4\\text{ MeV}$**! Equivalently, a $4\\text{ MeV}$ electron has a de Broglie wavelength $\\lambda = h/p \\approx 310\\text{ fm}$, which is more than 30 times larger than the nuclear diameter ($10\\text{ fm}$)—so an electron wave simply cannot fit inside the nucleus.',
              '**2. Particle Nature Proof (Nuclear Spin & Magnetic Moment):** (a) **Spin Paradox of $^{14}_7\\text{N}$:** Under the proton–electron model, $^{14}_7\\text{N}$ would contain $14\\text{ protons} + 7\\text{ electrons} = 21$ spin-$\\frac{1}{2}$ fermions (an odd number), which must combine to a **half-integer** total spin ($\\frac{1}{2}, \\frac{3}{2}, \\dots$). Yet molecular spectra prove $^{14}_7\\text{N}$ has **integer spin $I = 1$**—naturally explained by $7p + 7n = 14$ fermions (even)! (b) **Magnetic Moment Paradox:** An electron carries a magnetic moment of 1 Bohr magneton ($\\mu_B = \\frac{e\\hbar}{2m_e} = 9.27 \\times 10^{-24}\\text{ J T}^{-1}$), which is **$1836\\times$ larger** than the nuclear magneton ($\\mu_N = \\frac{e\\hbar}{2m_p} = 5.05 \\times 10^{-27}\\text{ J T}^{-1}$). Measured nuclear magnetic moments are always a few $\\mu_N$, never $\\mu_B$, ruling out nuclear electrons completely.',
            ],
          },
        },
        {
          heading: 'Natural Radioactive Disintegration Series, (4n+1) Artificial Series & Primordial Nuclides',
          paragraphs: [
            'Heavy unstable nuclides decay down chains of $\\alpha$ ($\\Delta A = -4$) and $\\beta$ ($\\Delta A = 0$) steps, so mass numbers remain congruent modulo 4, yielding **four radioactive series**: Thorium ($4n$, parent $^{232}\\text{Th}$, $t_{1/2} = 1.4 \\times 10^{10}\\text{ yr} \\to {}^{208}\\text{Pb}$), Neptunium ($4n+1$, longest-lived member $^{237}\\text{Np}$, $t_{1/2} = 2.14 \\times 10^6\\text{ yr} \\to {}^{209}\\text{Bi}$), Uranium ($4n+2$, $^{238}\\text{U}$, $4.47 \\times 10^9\\text{ yr} \\to {}^{206}\\text{Pb}$), and Actinium ($4n+3$, $^{235}\\text{U}$, $7.04 \\times 10^8\\text{ yr} \\to {}^{207}\\text{Pb}$).',
            'A **primordial nuclide** is a radioactive isotope synthesized before the formation of the Solar System ($\\sim 4.54 \\times 10^9\\text{ years}$ ago) whose half-life is long enough ($t_{1/2} \\gtrsim 10^8\\text{ yr}$) that measurable quantities still survive on Earth today (examples: $^{238}\\text{U}$, $^{235}\\text{U}$, $^{232}\\text{Th}$, $^{40}\\text{K}$, $^{87}\\text{Rb}$). Because the longest-lived member of the $(4n+1)$ series ($^{237}\\text{Np}$, $t_{1/2} = 2.14 \\times 10^6\\text{ yr}$) is over 2000 times shorter-lived than Earth\'s age, all primordial $(4n+1)$ nuclei vanished completely into $^{209}\\text{Bi}$ eons ago; today this series exists only when synthesized artificially in reactors, hence its name **artificial series**.',
          ],
        },
      ],
      formulas: [
        { label: 'Mass Defect & Binding Energy', latex: '\\Delta m = [Z m_H + (A - Z) m_n] - M_{\\text{atom}}, \\qquad B = \\Delta m \\times 931.5\\text{ MeV}', note: '1 atomic mass unit (u) = 931.5 MeV/c²' },
        { label: 'Yukawa Meson Range Relation', latex: 'R \\approx \\frac{\\hbar}{m_\\pi c} \\approx 1.4\\text{ fm}', note: 'Explains short-range saturation of strong nuclear force' },
      ],
      figures: [
        {
          id: 'fig-be-curve',
          src: '/images/cropped/crop_u1_be_curve.png',
          title: 'Fig. 1.1 — Binding Energy per Nucleon (B/A) vs. Mass Number (A)',
          caption: 'Shows the steep fusion region (A), high stability spikes at ⁴He, ¹²C, ¹⁶O, peak at ⁵⁶Fe (~8.8 MeV), and gradual downward slope in the fission region (B) toward uranium.',
          sourceLabel: 'Cropped from Class Notes (DocScanner p. 2)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-nuclide-chart',
          src: 'https://upload.wikimedia.org/wikipedia/commons/8/80/Isotopes_and_half-life.svg',
          title: 'Fig. 1.2 — Segrè Chart of Nuclides & Valley of Beta Stability (N vs. Z)',
          caption: 'Black squares mark stable nuclides bending upward from N = Z (light elements) toward N/Z ≈ 1.54 (heavy elements) as Coulomb repulsion grows.',
          sourceLabel: 'Wikimedia Commons · Scientific Graphic',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u1-pyq-electron',
          question: 'Considering the wave nature and particle nature of electron, establish that it cannot be placed/contained inside the nucleus.',
          years: ['2020 (New & Old)', '2021', '2022', '2023', '2024'],
          repeatCount: 6,
          marks: '2–5M',
          stars: 5,
          answerBlocks: [
            '**1. Wave Nature Proof (Heisenberg Uncertainty Principle / de Broglie Wavelength):** If an electron were confined inside a nucleus of radius $R \\approx 5 \\times 10^{-15}\\text{ m}$ (diameter $\\Delta x \\le 10^{-14}\\text{ m}$), Heisenberg\'s uncertainty principle requires minimum momentum: $$\\Delta p \\ge \\frac{\\hbar}{\\Delta x} = \\frac{1.055 \\times 10^{-34}}{5 \\times 10^{-15}} = 2.11 \\times 10^{-20}\\text{ kg m s}^{-1}$$ Since $pc \\gg m_e c^2$, the electron\'s minimum kinetic energy is $E \\approx pc \\approx \\mathbf{39.5\\text{ MeV}}$ (or $\\sim 20\\text{ MeV}$ using $\\Delta x = 2R = 10^{-14}\\text{ m}$). Yet experimentally, $\\beta$-electrons emitted from nuclei carry only **$1\\text{–}4\\text{ MeV}$**! Equivalently, a $4\\text{ MeV}$ electron has de Broglie wavelength $\\lambda = h/p \\approx 310\\text{ fm} \\gg 10\\text{ fm}$, so its wave cannot fit inside the nucleus.',
            '**2. Particle Nature Proof:** (a) **Nuclear Spin of $^{14}_7\\text{N}$:** Under the proton–electron model, $^{14}_7\\text{N}$ would have $14p + 7e^- = 21$ (odd) spin-$\\frac{1}{2}$ fermions, forcing a half-integer nuclear spin, whereas experiment proves integer spin $I = 1$ (consistent with $7p + 7n = 14$ fermions). (b) **Magnetic Moment:** An electron\'s magnetic moment ($\\mu_B = 9.27 \\times 10^{-24}\\text{ J T}^{-1}$) is $1836\\times$ larger than the nuclear magneton ($\\mu_N = 5.05 \\times 10^{-27}\\text{ J T}^{-1}$), contradicting observed nuclear magnetic moments of only a few $\\mu_N$. Thus electrons cannot reside inside the nucleus.',
          ],
          examTip: 'Asked EVERY SINGLE YEAR (2020–2024)! Always show the explicit $\\sim 20\\text{–}40\\text{ MeV}$ calculation vs. observed $1\\text{–}4\\text{ MeV}$ $\\beta$-energies AND the $^{14}\\text{N}$ spin + $\\mu_B$ vs. $\\mu_N$ facts.',
        },
        {
          id: 'u1-pyq-coal',
          question: 'Coal is a widely employed fuel, but why cannot it be used as a nuclear fuel?',
          years: ['2020 (New & Old)', '2022'],
          repeatCount: 3,
          marks: '2M',
          stars: 4,
          answerBlocks: [
            'Coal consists primarily of carbon ($^{12}_6\\text{C}$), which is an exceptionally tightly bound $\\alpha$-cluster nucleus ($B/A = 7.68\\text{ MeV}$) located near the stable upper region of the binding energy curve.',
            '1. **Cannot Undergo Fission:** Splitting $^{12}\\text{C}$ into lighter fragments decreases $B/A$, making fission strongly endoergic (absorbs energy rather than releasing it). Only very heavy nuclei ($A > 230$, e.g. $^{235}\\text{U}, {}^{239}\\text{Pu}$) release energy on fission.',
            '2. **Cannot Undergo Practical Terrestrial Fusion:** Fusing two $^{12}\\text{C}$ nuclei requires overcoming a massive Coulomb barrier ($Z_1 Z_2 = 36$), needing temperatures $> 6 \\times 10^8\\text{ K}$ achievable only inside massive stars. Hence coal yields energy solely through chemical combustion ($\\sim 4\\text{ eV/atom}$), not nuclear reactions.',
          ],
          examTip: 'Contrast both fission (endoergic for C) and fusion (huge $Z_1 Z_2 = 36$ Coulomb barrier) to secure full 2/2 marks.',
        },
        {
          id: 'u1-pyq-4n1-primordial',
          question: 'Why is the $(4n+1)$ radioactive disintegration series called the artificial series? Define primordial nucleus with examples.',
          years: ['2020 (New & Old)', '2024'],
          repeatCount: 3,
          marks: '2–3M',
          stars: 4,
          answerBlocks: [
            '**Why $(4n+1)$ is the Artificial Series:** The longest-lived member of the $(4n+1)$ Neptunium series is $^{237}_{93}\\text{Np}$ with a half-life of only $2.14 \\times 10^6\\text{ years}$. Because Earth is $\\approx 4.54 \\times 10^9\\text{ years}$ old, over $2100$ half-lives of $^{237}\\text{Np}$ have elapsed since Earth formed! Consequently, every natural $(4n+1)$ parent completely decayed away long ago into its stable end-product $^{209}_{83}\\text{Bi}$. Today this series does not occur naturally and must be produced artificially in nuclear reactors.',
            '**Primordial Nucleus:** A radioactive nuclide that was created during stellar nucleosynthesis prior to the formation of Earth ($\\sim 4.54\\text{ billion years}$ ago) and possesses a sufficiently long half-life ($t_{1/2} \\gtrsim 10^8\\text{ yr}$) to still exist in Earth\'s crust today. *Examples:* $^{238}\\text{U}$ ($4.47\\times 10^9\\text{ yr}$), $^{235}\\text{U}$ ($7.04\\times 10^8\\text{ yr}$), $^{232}\\text{Th}$ ($1.4\\times 10^{10}\\text{ yr}$), and $^{40}\\text{K}$ ($1.25\\times 10^9\\text{ yr}$).',
          ],
          examTip: 'Mentioning the exact comparison $t_{1/2}(^{237}\\text{Np}) = 2.14\\times 10^6\\text{ yr} \\ll \\text{Age of Earth } (4.54\\times 10^9\\text{ yr})$ guarantees full marks.',
        },
        {
          id: 'u1-pyq-u238-alpha',
          question: 'Why does $^{238}\\text{U}$ emit $\\alpha$-particles instead of individual protons and neutrons?',
          years: ['2020 (Old)', '2022'],
          repeatCount: 2,
          marks: '3M',
          stars: 4,
          answerBlocks: [
            'Spontaneous emission of any particle from a nucleus is energetically allowed only if the disintegration energy $Q > 0$ (meaning parent mass exceeds the sum of product masses).',
            'In $^{238}\\text{U}$, each nucleon is bound by $\\sim 7.6\\text{ MeV}$, so removing a single free proton or neutron costs energy ($Q_p \\approx -7.6\\text{ MeV} < 0$, $Q_n \\approx -6.15\\text{ MeV} < 0$) and is strictly forbidden.',
            'However, the $\\alpha$-particle ($^4_2\\text{He}$) is exceptionally tightly bound with a total internal binding energy of **$28.3\\text{ MeV}$**. When two protons and two neutrons coalesce inside $^{238}\\text{U}$ into an $\\alpha$-cluster, this $28.3\\text{ MeV}$ binding energy release plus relief of Coulomb repulsion more than pays the detachment cost of 4 nucleons, producing a net positive energy release **$Q_\\alpha = +4.27\\text{ MeV} > 0$**. Therefore $^{238}\\text{U}$ spontaneously emits $\\alpha$-particles (via quantum tunnelling) but never isolated protons or neutrons.',
          ],
          examTip: 'Quoting the exact numbers ($B(^4\\text{He}) = 28.3\\text{ MeV}$ and $Q_\\alpha = +4.27\\text{ MeV} > 0$) makes your answer stand out immediately.',
        },
        {
          id: 'u1-pyq-nuclear-forces',
          question: 'Describe the nature of different nuclear forces.',
          years: ['2023'],
          repeatCount: 1,
          marks: '3M',
          stars: 4,
          answerBlocks: [
            'The strong nuclear force binding protons and neutrons inside the atomic nucleus possesses the following characteristic properties:',
            '1. **Extremely Strong & Attractive:** Roughly 100 times stronger than electrostatic repulsion at $1\\text{ fm}$ separation, overpowering proton–proton repulsion.',
            '2. **Short-Range:** Acts strongly only over $1\\text{–}2\\text{ fm}$ and vanishes rapidly beyond $\\sim 3\\text{ fm}$ (non-inverse-square).',
            '3. **Charge Independence:** The strong interaction is virtually identical between $p\\text{–}p$, $n\\text{–}n$, and $n\\text{–}p$ pairs in the same spin state.',
            '4. **Saturation Property:** Each nucleon interacts only with its immediate nearest neighbours, leading to constant nuclear density and nearly constant $B/A \\approx 8\\text{ MeV}$.',
            '5. **Spin-Dependent & Non-Central (Tensor) Character:** Depends on relative spin orientation (e.g. deuteron $^2\\text{H}$ is bound only in parallel triplet spin state $I=1$) and possesses a non-central tensor component giving the deuteron a small quadrupole moment.',
            '6. **Exchange Force (Yukawa Meson Theory):** Mediated by continuous exchange of virtual $\\pi$-mesons ($\\pi^+, \\pi^-, \\pi^0$) between nucleons, with a strong repulsive hard core below $0.4\\text{ fm}$ preventing nuclear collapse.',
          ],
        },
      ],
    },
    {
      id: 'u1-liquid-drop-semf',
      number: '1.2',
      title: 'Liquid Drop Model & Formulation of Semi-Empirical Binding Energy Equation (SEMF)',
      syllabusTag: 'Liquid drop model, formulation of semi-empirical binding energy equation',
      stars: 5,
      readMinutes: 14,
      intro:
        'Proposed by George Gamow and developed by Niels Bohr and Carl Friedrich von Weizsäcker (1935), the Liquid Drop Model compares the atomic nucleus to an incompressible drop of electrically charged liquid. This brilliant physical analogy allows us to write down a single formula—the Bethe–Weizsäcker Semi-Empirical Mass Formula (SEMF)—that predicts the binding energy and mass of almost every nucleus in the periodic table!',
      sections: [
        {
          heading: 'Physical Analogies Between a Liquid Drop and an Atomic Nucleus',
          paragraphs: [
            'Experimental observations reveal five remarkable parallels between a nucleus and an incompressible liquid drop: (1) **Constant density:** Just as the density of water is independent of drop size, nuclear volume is strictly proportional to nucleon number ($V = \\frac{4}{3}\\pi R^3 \\propto A$ since $R = R_0 A^{1/3}$), meaning nuclear matter has constant density ($\\sim 2.3 \\times 10^{17}\\text{ kg m}^{-3}$). (2) **Constant binding energy per particle:** Just as latent heat of vaporization per molecule of a liquid is independent of drop size because intermolecular forces are short-range, $B/A \\approx 8\\text{ MeV}$ is roughly constant across medium and heavy nuclei due to nuclear force saturation. (3) **Surface tension:** Nucleons at the nuclear surface have fewer neighbours than interior nucleons, creating a surface energy penalty analogous to liquid surface tension that favours a spherical shape. (4) **Thermal evaporation:** Compound nucleus decay resembles molecules evaporating from a heated drop. (5) **Oscillation & Fission:** Just as an excited liquid drop vibrates and splits into two droplets when stretched past a critical deformation, a heavy nucleus undergoes nuclear fission!',
          ],
        },
        {
          heading: 'Step-by-Step Formulation of the 5 Terms of the Semi-Empirical Binding Energy Equation (SEMF)',
          paragraphs: [
            'We construct the total nuclear binding energy $B(Z, A)$ by summing five distinct physical contributions—three classical liquid-drop terms (Volume, Surface, Coulomb) and two quantum-mechanical corrections (Asymmetry and Pairing):',
            '**1. Volume Energy ($+E_v = +a_v A$):** Because nuclear forces saturate (each interior nucleon interacts only with its immediate neighbours), total attractive binding energy is directly proportional to the total number of nucleons $A$. Thus $E_v = +a_v A$, where $a_v \\approx 15.75\\text{ MeV}$.',
            '**2. Surface Energy ($-E_s = -a_s A^{2/3}$):** Volume energy overcounts binding for nucleons lying on the outer nuclear surface, which have neighbours only on their inward side. The number of surface nucleons is proportional to the surface area $4\\pi R^2 = 4\\pi R_0^2 A^{2/3} \\propto A^{2/3}$. This reduces total binding energy by $-a_s A^{2/3}$ ($a_s \\approx 17.8\\text{ MeV}$). Note that surface tension is especially damaging for small nuclei (larger surface-to-volume ratio $A^{-1/3}$).',
            '**3. Coulomb Electrostatic Repulsion Energy ($-E_c = -a_c \\frac{Z(Z-1)}{A^{1/3}}$):** Every proton repels every other proton via long-range electrostatic repulsion. For a uniformly charged sphere of radius $R = R_0 A^{1/3}$ containing $Z$ protons, there are $\\frac{Z(Z-1)}{2}$ proton pairs and the classical electrostatic self-energy is $E_c = \\frac{3}{5}\\frac{Z(Z-1)e^2}{4\\pi\\varepsilon_0 R} = a_c \\frac{Z(Z-1)}{A^{1/3}}$, with $a_c \\approx 0.711\\text{ MeV}$. Since this repulsion destabilizes the nucleus, it enters with a minus sign (and causes $B/A$ to droop at high $Z$!).',
            '**4. Asymmetry (Pauli) Energy ($-E_a = -a_a \\frac{(A - 2Z)^2}{A}$):** Quantum mechanically, protons and neutrons are spin-$\\frac{1}{2}$ fermions obeying the Pauli Exclusion Principle. Each energy level holds at most 2 protons ($\\uparrow\\downarrow$) and 2 neutrons ($\\uparrow\\downarrow$). If $N = Z$, nucleons occupy the lowest possible energy states. Having an excess of neutrons ($N - Z = A - 2Z$) forces $(N-Z)/2$ nucleons into higher unfilled levels, costing kinetic energy proportional to $(N-Z)^2/A = (A-2Z)^2/A$. Thus $E_a = -a_a \\frac{(A-2Z)^2}{A}$ ($a_a \\approx 23.7\\text{ MeV}$).',
            '**5. Pairing Energy ($\\pm\\delta(A)$):** Nucleons of the same kind strongly prefer pairing with opposite spins ($\\uparrow\\downarrow$). Empirically, **even–even** nuclei (all nucleons paired) are extra stable ($+\\delta$), **odd–odd** nuclei (both an unpaired proton and an unpaired neutron) are extra unstable ($-\\delta$), and **odd-$A$** nuclei (even–odd or odd–even) are intermediate ($0$). Here $\\delta(A) = a_p A^{-1/2}$ (with $a_p \\approx 11.18\\text{ MeV}$, or equivalently $33.5\\,A^{-3/4}\\text{ MeV}$).',
          ],
          callout: {
            kind: 'definition',
            title: 'Bethe–Weizsäcker Semi-Empirical Binding Energy & Mass Formula',
            body: [
              '$$B(Z, A) = a_v A - a_s A^{2/3} - a_c \\frac{Z(Z-1)}{A^{1/3}} - a_a \\frac{(A - 2Z)^2}{A} + \\delta(Z, A)$$',
              'where $\\delta = +a_p A^{-1/2}$ (even $Z$, even $N$), $\\delta = 0$ (odd $A$), and $\\delta = -a_p A^{-1/2}$ (odd $Z$, odd $N$). The atomic mass is then obtained directly as:',
              '$$M(Z, A) = Z m_H + (A - Z) m_n - \\frac{B(Z, A)}{c^2}$$',
            ],
          },
        },
        {
          heading: 'Successes & Limitations of the Liquid Drop Model',
          paragraphs: [
            '**Successes:** Accurately reproduces nuclear binding energies and masses within $\\sim 1\\%$ for $A \\ge 20$; explains the smooth trend of the $B/A$ curve; derives the isobaric mass parabolas predicting $\\beta$-decay stability; and forms the basis of the Bohr–Wheeler theory of nuclear fission.',
            '**Limitations:** Cannot explain sharp extra stability spikes at closed nucleon shells ($2, 8, 20, 28, 50, 82, 126$), cannot predict exact nuclear spins ($I$), parities, or magnetic dipole moments of individual nuclei, and breaks down for very light nuclei ($A < 15$) where the continuum drop approximation is crude.',
          ],
        },
      ],
      formulas: [
        { label: 'Weizsäcker SEMF (Binding Energy)', latex: 'B(Z,A) = 15.75A - 17.8A^{2/3} - 0.711\\frac{Z(Z-1)}{A^{1/3}} - 23.7\\frac{(A-2Z)^2}{A} \\pm \\frac{11.18}{A^{1/2}}\\text{ MeV}', note: 'Use + for even–even, 0 for odd-A, − for odd–odd' },
      ],
      figures: [
        {
          id: 'fig-u1-liquid-drop',
          src: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Liquid_drop_model.svg',
          title: 'Fig. 1.2 — Visual Breakdown of the 5 Terms in the Liquid Drop Model (SEMF)',
          caption: 'Illustrates how Volume attraction is offset by Surface tension, proton-proton Coulomb repulsion, N≠Z Asymmetry, and spin Pairing corrections.',
          sourceLabel: 'Wikimedia Commons · Liquid Drop Model Diagram',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u1-pyq-semf-model',
          question: 'Explain the assumptions of the Liquid Drop Model and formulate the Bethe–Weizsäcker Semi-Empirical Binding Energy Equation, clearly explaining the physical origin and sign of each of the five terms.',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '8M',
          stars: 5,
          isModelExpected: true,
          answerBlocks: [
            '**Assumptions of the Liquid Drop Model:** Treats the nucleus as an ==incompressible, uniformly charged spherical drop ($R = R_0 A^{1/3}$, constant density)== held together by short-range saturating nuclear forces analogous to intermolecular forces in a liquid.',
            '**Formulation of SEMF:** $$B(Z,A) = a_v A - a_s A^{2/3} - a_c\\frac{Z(Z-1)}{A^{1/3}} - a_a\\frac{(A-2Z)^2}{A} + \\delta(Z,A)$$',
            '1. **Volume Term ($+a_v A$, $a_v = 15.75\\text{ MeV}$):** Attractive binding from saturated nearest-neighbour interactions, proportional to nucleon count $A$.',
            '2. **Surface Term ($-a_s A^{2/3}$, $a_s = 17.8\\text{ MeV}$):** Reduces binding because surface nucleons lack outer neighbours; proportional to surface area $4\\pi R^2 \\propto A^{2/3}$.',
            '3. **Coulomb Term ($-a_c Z(Z-1)/A^{1/3}$, $a_c = 0.711\\text{ MeV}$):** Electrostatic repulsion among $Z$ protons distributed across radius $R = R_0 A^{1/3}$.',
            '4. **Asymmetry Term ($-a_a (A-2Z)^2/A$, $a_a = 23.7\\text{ MeV}$):** Quantum Pauli-exclusion penalty whenever $N \\ne Z$, forcing excess nucleons into higher energy levels.',
            '5. **Pairing Term ($\\delta = \\pm a_p A^{-1/2}$, $a_p = 11.18\\text{ MeV}$):** Accounts for spin-pairing stability: ==$+\\delta$ for even–even, $0$ for odd-$A$, and $-\\delta$ for odd–odd nuclei==.',
          ],
          figure: {
            id: 'pyq-fig-semf',
            src: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Liquid_drop_model.svg',
            title: 'Exam Sketch Reference — The Five Terms of the Semi-Empirical Mass Formula',
            caption: 'Sketching the five contributions cleanly alongside their signs (+, −, −, −, ±) guarantees top presentation marks.',
            sourceLabel: 'Wikimedia Commons · Liquid Drop Model',
            sourceType: 'web-verified',
          },
          examTip: 'Always state the numerical value of all 5 constants ($15.75, 17.8, 0.711, 23.7, 11.18\\text{ MeV}$) and list 2 successes + 2 limitations to make it a guaranteed 8/8 answer.',
        },
      ],
    },
    {
      id: 'u1-mass-parabola',
      number: '1.3',
      title: 'Mass Parabolas (Odd-A & Even-A Isobars) & Applications of the Binding Energy Equation',
      syllabusTag: 'Mass parabola and application of binding energy equation',
      stars: 5,
      readMinutes: 12,
      intro:
        'When we hold the mass number $A$ constant and vary the atomic number $Z$ across a family of isobars, the Semi-Empirical Mass Formula simplifies into a clean quadratic equation in $Z$—a **parabola**! This single quadratic graph predicts the exact most stable element ($Z_A$) for any mass number, explains why odd-$A$ chains have only ONE stable isobar while even-$A$ chains can have 2 or 3, and proves why NO odd–odd nucleus heavier than $^{14}\\text{N}$ is stable!',
      sections: [
        {
          heading: 'Deriving the Isobaric Mass Parabola & Most Stable Atomic Number (Z_A)',
          paragraphs: [
            'Substitute the SEMF expression for $B(Z, A)$ into the atomic mass formula $M(Z, A) = Z m_H + (A-Z)m_n - B(Z,A)/c^2$ and collect terms in powers of $Z$ (treating $A$ as a fixed constant and approximating $Z(Z-1) \\approx Z^2$):',
          ],
          callout: {
            kind: 'derivation',
            title: 'Quadratic Mass Parabola & Derivation of Z_A',
            body: [
              '$$M(Z, A) = \\alpha A - \\beta Z + \\gamma Z^2 \\mp \\delta(A)$$',
              'where the constants for fixed $A$ are: $\\alpha = m_n - a_v + a_s A^{-1/3} + a_a$, $\\quad \\beta = (m_n - m_H) + 4 a_a$, and $\\quad \\gamma = \\frac{4 a_a}{A} + \\frac{a_c}{A^{1/3}}$.',
              'Since $\\gamma > 0$, plotting $M(Z, A)$ against $Z$ is an **upward-opening parabola**! To find the atomic number $Z_A$ corresponding to the **minimum mass (maximum stability)**, differentiate with respect to $Z$ and set $\\left(\\frac{\\partial M}{\\partial Z}\\right)_A = 0$:',
              '$$-\\beta + 2\\gamma Z_A = 0 \\implies Z_A = \\frac{\\beta}{2\\gamma} = \\frac{(m_n - m_H) + 4a_a}{\\frac{8a_a}{A} + \\frac{2a_c}{A^{1/3}}} \\approx \\frac{A}{2 + \\frac{a_c}{2a_a}A^{2/3}} \\approx \\mathbf{\\frac{A}{2 + 0.0157\\,A^{2/3}}}$$',
              'Notice the beauty of this formula: for light nuclei ($A$ small), $0.0157 A^{2/3} \\ll 2$, giving $Z_A \\approx A/2$ ($N = Z$); for heavy nuclei ($A = 200$), $Z_A \\approx \\frac{200}{2 + 0.54} \\approx 79$ ($N/Z \\approx 1.53$), reproducing the Valley of Stability mathematically!',
            ],
          },
        },
        {
          heading: 'Case 1: Odd-A Isobars (Single Parabola) vs. Case 2: Even-A Isobars (Double Parabola)',
          paragraphs: [
            '**Case 1 — Odd-$A$ Isobars ($\\delta = 0$):** Because every odd-$A$ isobar is either even-$Z$/odd-$N$ or odd-$Z$/even-$N$, the pairing term is zero for all of them. All isobars lie on **one single smooth parabola**. Isobars with $Z < Z_A$ (left branch) undergo successive $\\beta^-$ decays toward the bottom, while isobars with $Z > Z_A$ (right branch) undergo $\\beta^+$ or EC decays toward the bottom. Consequently, for every odd mass number $A$, there is almost always **only ONE $\\beta$-stable isobar** (the integer $Z$ nearest $Z_A$).',
            '**Case 2 — Even-$A$ Isobars ($\\delta = \\pm a_p A^{-1/2}$):** Here adjacent isobars alternate between **even–even** (lower mass, $-\\delta$ in $M$) and **odd–odd** (higher mass, $+\\delta$ in $M$). This splits the graph into **two parallel parabolas separated vertically by $2\\delta$**: all odd–odd nuclei sit on the **upper parabola** and all even–even nuclei sit on the **lower parabola**. As a result:',
            '1. Every **odd–odd nucleus** (for $A > 14$) sits higher in mass than BOTH of its neighbouring even–even isobars ($Z-1$ and $Z+1$), so it can always spontaneously decay downward by $\\beta^-$ and/or $\\beta^+$/EC! In fact, $^{40}_{19}\\text{K}$ and $^{64}_{29}\\text{Cu}$ decay in BOTH directions simultaneously. That is why **no stable odd–odd nucleus exists after $^{14}_7\\text{N}$** (only $^2\\text{H}, {}^6\\text{Li}, {}^{10}\\text{B}, {}^{14}\\text{N}$ are stable because at very small $A$, the sharp symmetry parabola curvature $\\gamma \\propto 1/A$ outweighs $2\\delta$).',
            '2. Two (or even three) **even–even isobars** near the bottom of the lower parabola can ALL be $\\beta$-stable, because single $\\beta$-decay from one even–even nucleus to the next would have to climb UP onto the forbidden odd–odd upper parabola! (Example: $^{40}_{18}\\text{Ar}$ and $^{40}_{20}\\text{Ca}$ are both stable, separated by unstable odd–odd $^{40}_{19}\\text{K}$!)',
          ],
        },
        {
          heading: 'Major Applications of the Binding Energy Equation (SEMF)',
          paragraphs: [
            'Beyond predicting atomic masses and isobaric $\\beta$-stability, the SEMF is used to: (1) **Predict $\\alpha$-decay energetics ($Q_\\alpha$)**—explaining why $\\alpha$-decay becomes energetically positive ($Q_\\alpha > 0$) for $A \\gtrsim 150$; (2) **Calculate Mirror-Nuclei Radii**—for mirror pairs like $^7_3\\text{Li}$ and $^7_4\\text{Be}$ (same $A$, $Z$ and $N$ swapped), volume, surface, asymmetry, and pairing terms are identical, so their mass difference comes purely from Coulomb energy $\\Delta E_c = \\frac{3}{5}\\frac{e^2}{4\\pi\\varepsilon_0 R}(2Z-1)$, giving an exact way to measure nuclear radius $R$; (3) **Predict Neutron/Proton Separation Energies ($S_n, S_p$)**—crucial for understanding why $^{235}\\text{U} + n \\to {}^{236}\\text{U}^*$ (even–even!) releases $6.5\\text{ MeV}$ ($> E_f$) while $^{238}\\text{U} + n \\to {}^{239}\\text{U}^*$ (even–odd) releases only $4.8\\text{ MeV}$ ($< E_f$); and (4) **Compute Nuclear Fission Barriers and Spontaneous Fission Threshold ($Z^2/A \\approx 47.8$)**.',
          ],
        },
      ],
      formulas: [
        { label: 'Most Stable Isobar Atomic Number', latex: 'Z_A = \\frac{A}{2 + 0.0157\\,A^{2/3}}', note: 'Gives minimum mass on the isobaric parabola' },
        { label: 'Even-A Double Parabola Splitting', latex: '\\Delta M_{\\text{odd-odd} - \\text{even-even}} = 2\\delta = \\frac{22.36}{A^{1/2}}\\text{ MeV}', note: 'Explains instability of all odd–odd nuclei beyond ¹⁴N' },
      ],
      pyqs: [
        {
          id: 'u1-pyq-odd-odd-isobars',
          question: '(a) "There is no stable odd-odd nucleus after $^{14}\\text{N}$." — Justify the statement. (b) Mention the stability order of: (i) $^{40}_{18}\\text{Ar}, {}^{40}_{19}\\text{K}, {}^{40}_{20}\\text{Ca}$; (ii) $^6_2\\text{He}, {}^6_3\\text{Li}, {}^6_4\\text{Be}$.',
          years: ['2024 (Q7a, c)'],
          repeatCount: 1,
          marks: '6M (3 + 1.5 + 1.5)',
          stars: 5,
          answerBlocks: [
            '**(a) Why No Stable Odd–Odd Nucleus Exists After $^{14}\\text{N}$:** For even-$A$ isobars, the SEMF pairing term splits the mass parabola into **two curves separated by $2\\delta = 2 a_p A^{-1/2}$**: even–even nuclei sit on the lower (more stable) parabola while odd–odd nuclei sit on the upper (less stable) parabola because they contain both an unpaired proton and an unpaired neutron. For very light $N=Z$ nuclei ($^2\\text{H}, {}^6\\text{Li}, {}^{10}\\text{B}, {}^{14}\\text{N}$), the steep asymmetry energy curvature ($\\propto 1/A$) keeps the odd–odd $N=Z$ nucleus lower in mass than its $N \\ne Z$ even–even neighbours. Beyond $A = 14$, the asymmetry curvature flattens out while $2\\delta$ remains significant—so every odd–odd nucleus sits strictly above at least one adjacent even–even isobar and spontaneously decays to it via $\\beta^-$ or $\\beta^+$/EC!',
            '**(b)(i) Stability Order for $A = 40$ ($^{40}_{18}\\text{Ar}, {}^{40}_{19}\\text{K}, {}^{40}_{20}\\text{Ca}$):** $$\\mathbf{^{40}_{20}\\text{Ca} > {}^{40}_{18}\\text{Ar} > {}^{40}_{19}\\text{K}}$$ *Justification:* $^{40}_{20}\\text{Ca}$ ($20p, 20n$) is even–even with $N=Z=20$ (extra stable closed configuration, $96.9\\%$ abundance, lowest mass); $^{40}_{18}\\text{Ar}$ ($18p, 22n$) is also a stable even–even isobar on the lower parabola (slightly higher mass due to $N\\ne Z$ asymmetry); $^{40}_{19}\\text{K}$ ($19p, 21n$) is an unstable **odd–odd** nucleus on the upper parabola that decays via $\\beta^-$ to $^{40}\\text{Ca}$ and EC/$\\beta^+$ to $^{40}\\text{Ar}$.',
            '**(b)(ii) Stability Order for $A = 6$ ($^6_2\\text{He}, {}^6_3\\text{Li}, {}^6_4\\text{Be}$):** $$\\mathbf{^6_3\\text{Li} > {}^6_2\\text{He} > {}^6_4\\text{Be}}$$ *Justification:* $^6_3\\text{Li}$ ($3p, 3n$) has $N=Z$ so zero asymmetry penalty and is completely stable (one of the 4 stable light odd–odd nuclides!). $^6_2\\text{He}$ ($2p, 4n$, $t_{1/2} = 0.807\\text{ s}$) is $\\beta^-$-unstable toward $^6\\text{Li}$, while $^6_4\\text{Be}$ ($4p, 2n$) has BOTH asymmetry penalty AND extra proton–proton Coulomb repulsion, making it extremely unstable (decays by two-proton emission in $\\sim 5 \\times 10^{-21}\\text{ s}$!).',
          ],
          examTip: 'Huge 6-mark question straight from 2024! Sketching the even-$A$ double mass parabola next to part (a) makes it effortless to follow.',
        },
        {
          id: 'u1-pyq-mirror-be7',
          question: 'In the mirror pair $^7\\text{Li} - {}^7\\text{Be}$, masses of the isobars are $7.01600$ and $7.01693\\text{ amu}$, respectively. Predict which of them will be unstable. Calculate the disintegration energy and draw the energy spectra of the emitted particle.',
          years: ['2022 (Q7b)'],
          repeatCount: 1,
          marks: '3M',
          stars: 5,
          answerBlocks: [
            '**1. Prediction of Unstable Isobar:** A nucleus spontaneously decays toward the isobar of **lower atomic mass**. Since $M(^7_4\\text{Be}) = 7.01693\\text{ amu} > M(^7_3\\text{Li}) = 7.01600\\text{ amu}$, **$^7_4\\text{Be}$ is unstable** (extra proton Coulomb repulsion) and decays into stable **$^7_3\\text{Li}$**.',
            '**2. Disintegration Energy ($Q$):** $$\\Delta M = 7.01693 - 7.01600 = 0.00093\\text{ amu}$$ $$Q = \\Delta M \\times 931.5\\text{ MeV} = 0.00093 \\times 931.5 = \\mathbf{0.866\\text{ MeV}}$$',
            '**3. Decay Mode & Energy Spectrum of Emitted Particle:** Because $Q = 0.866\\text{ MeV} < 2m_e c^2 = 1.022\\text{ MeV}$, positron ($\\beta^+$) emission is **energetically forbidden**! Therefore, $^7_4\\text{Be}$ decays **100% by Orbital Electron Capture (EC)**: $$^7_4\\text{Be} + e^-_{\\text{orbital}} \\longrightarrow {}^7_3\\text{Li} + \\nu_e$$ Since this is a **two-body final state** ($^7\\text{Li} + \\nu_e$), momentum and energy conservation fix the neutrino energy uniquely—so the emitted neutrino ($\\nu_e$) exhibits a **sharp, discrete (monoenergetic) line spectrum** (a single vertical spike at $E_\\nu = 0.862\\text{ MeV}$ for ground-state transition, plus a small $10.4\\%$ branch at $0.384\\text{ MeV}$ to the $0.478\\text{ MeV}$ excited state of $^7\\text{Li}$), NOT a continuous $\\beta$-spectrum!',
          ],
          examTip: 'Classic Burdwan conceptual trap! Students who draw a continuous $\\beta^+$ curve lose marks—because $0.866 < 1.022\\text{ MeV}$, it is pure **EC** with a **monoenergetic line spectrum**!',
        },
      ],
    },
    {
      id: 'u1-reactions-q-crosssection',
      number: '1.4',
      title: 'Nuclear Reactions, Q-Value, Threshold Energy & Nuclear Reaction Cross-Section (σ)',
      syllabusTag: 'Nuclear reactions, Q-value and cross section of nuclear reaction',
      stars: 4,
      readMinutes: 11,
      intro:
        'A nuclear reaction occurs when an energetic projectile particle $x$ strikes a target nucleus $X$ to form a residual nucleus $Y$ and an outgoing particle $y$: $X + x \\to Y + y$, written compactly in Bethe notation as $X(x, y)Y$. Two numbers govern every nuclear reaction: its **Q-value** (whether energy is released or absorbed) and its **cross-section $\\sigma$** (how probable the reaction is).',
      sections: [
        {
          heading: 'Conservation Laws & Derivation of Q-Value',
          paragraphs: [
            'Every nuclear reaction strictly obeys five conservation laws: (1) **Conservation of mass number $A$** (total nucleons), (2) **Conservation of electric charge $Z$**, (3) **Conservation of linear momentum**, (4) **Conservation of total relativistic energy (mass + kinetic energy)**, and (5) **Conservation of total angular momentum ($I$) and parity** (for strong/electromagnetic reactions).',
            'Consider a target nucleus $X$ initially at rest ($T_X = 0$) struck by a projectile $x$ of kinetic energy $T_x$, producing $Y$ and $y$ with kinetic energies $T_Y$ and $T_y$. By conservation of total energy:',
          ],
          callout: {
            kind: 'derivation',
            title: 'Q-Value Equation & Threshold Kinetic Energy for Endoergic Reactions',
            body: [
              '$$(M_X + m_x)c^2 + T_x = (M_Y + m_y)c^2 + T_Y + T_y$$',
              'The **Q-value** (nuclear reaction energy) is defined as the net kinetic energy gained, which equals the rest-mass energy lost:',
              '$$Q = (T_Y + T_y) - T_x = [(M_X + m_x) - (M_Y + m_y)]c^2$$',
              '• **Exoergic reaction ($Q > 0$):** Rest mass decreases and nuclear energy is **released** as kinetic energy (can proceed even with zero-energy thermal neutrons, e.g., $^{10}\\text{B}(n,\\alpha)^7\\text{Li}$, $Q = +2.79\\text{ MeV}$).',
              '• **Endoergic reaction ($Q < 0$):** Rest mass increases, so kinetic energy is **absorbed**. However, because linear momentum MUST also be conserved, part of the projectile\'s kinetic energy remains locked in centre-of-mass motion! Therefore the minimum lab kinetic energy required (**Threshold Energy, $E_{\\text{th}}$**) is strictly greater than $|Q|$:',
              '$$E_{\\text{th}} = -Q\\left(1 + \\frac{m_x}{M_X}\\right) = |Q|\\left(\\frac{M_X + m_x}{M_X}\\right)$$',
              '*Worked Check:* For Rutherford\'s famous reaction $^{14}\\text{N}(\\alpha, p)^{17}\\text{O}$ ($Q = -1.19\\text{ MeV}$), $E_{\\text{th}} = 1.19\\left(1 + \\frac{4}{14}\\right) = \\mathbf{1.53\\text{ MeV}}$.',
            ],
          },
        },
        {
          heading: 'Nuclear Reaction Cross-Section (σ) & Beam Attenuation Law',
          paragraphs: [
            'To express the **probability** that an incident projectile triggers a specific reaction with a target nucleus, nuclear physicists imagine each target nucleus presenting an effective "bull\'s-eye" target area called the **microscopic cross-section ($\\sigma$)**. Notice that $\\sigma$ is NOT simply the geometric cross-sectional area $\\pi R^2$; for slow thermal neutrons captured by resonance nuclei like $^{113}\\text{Cd}$ or $^{135}\\text{Xe}$, the de Broglie wavelength is huge and $\\sigma$ can be thousands of times larger than $\\pi R^2$!',
            'Because typical nuclear areas are around $10^{-24}\\text{ cm}^2$, cross-sections are measured in **barns (b)**: **$1\\text{ barn (b)} = 10^{-24}\\text{ cm}^2 = 10^{-28}\\text{ m}^2$** (1 millibarn $= 10^{-3}\\text{ b}$).',
            'If a beam of intensity $I$ (particles $\\text{cm}^{-2}\\text{ s}^{-1}$) passes through a thin target foil of thickness $dx$ containing $n$ target nuclei per $\\text{cm}^3$, the fraction of beam particles interacting in $dx$ equals the fractional area blocked by the nuclei: $-\\frac{dI}{I} = n\\sigma\\,dx$. Integrating across a slab of thickness $x$ yields the exponential **attenuation law** $I(x) = I_0 e^{-n\\sigma x} = I_0 e^{-\\Sigma x}$, where $\\Sigma = n\\sigma$ (in $\\text{cm}^{-1}$) is the **macroscopic cross-section** and $\\lambda_{\\text{mfp}} = 1/\\Sigma$ is the mean free path. For a thin target ($n\\sigma x \\ll 1$), the **reaction rate** is simply $R = I_0 \\sigma N_t$, where $N_t$ is the total number of target nuclei in the beam—the exact formula used in Neutron Activation Analysis (Unit 2)!',
          ],
        },
      ],
      formulas: [
        { label: 'Reaction Q-Value & Threshold Energy', latex: 'Q = [(M_X + m_x) - (M_Y + m_y)]\\times 931.5\\text{ MeV}, \\qquad E_{\\text{th}} = -Q\\left(1 + \\frac{m_x}{M_X}\\right)' },
        { label: 'Cross-Section & Beam Attenuation', latex: 'I(x) = I_0 e^{-n\\sigma x}, \\qquad 1\\text{ barn (b)} = 10^{-24}\\text{ cm}^2 = 10^{-28}\\text{ m}^2' },
      ],
      pyqs: [],
    },
    {
      id: 'u1-compound-nucleus',
      number: '1.5',
      title: 'Compound Nucleus Theory (Bohr\'s Qualitative Approach)',
      syllabusTag: 'Compound nucleus theory (qualitative approach)',
      stars: 4,
      readMinutes: 8,
      intro:
        'At low and moderate projectile energies ($< 20\\text{ MeV}$), nuclear reactions do not happen as instant billiard-ball knockouts. In 1936, Niels Bohr proposed the **Compound Nucleus Theory**, showing that the incoming particle merges completely into the target nucleus to form a temporary, super-heated intermediate nucleus that "forgets" how it was made before evaporating a product particle!',
      sections: [
        {
          heading: 'Two-Stage Mechanism & Bohr\'s Independence Hypothesis',
          paragraphs: [
            'According to Bohr, a low-energy nuclear reaction proceeds in **two completely independent stages**:',
            '$$a + X \\longrightarrow C^* \\longrightarrow Y + b$$',
            '**Stage 1 — Formation of the Compound Nucleus ($C^*$):** The projectile $a$ enters the target $X$ and collides rapidly with multiple nucleons via the strong nuclear force. Within $\\sim 10^{-21}\\text{ s}$, its kinetic energy plus binding energy is shared statistically among ALL nucleons of $C^*$, raising its nuclear "temperature" so that no single nucleon has enough energy to escape immediately. Consequently, $C^*$ lives for a remarkably long nuclear lifetime of **$10^{-16}\\text{ to }10^{-14}\\text{ seconds}$** (over a million times longer than the nuclear transit time $\\sim 10^{-21}\\text{ s}$!).',
            '**Stage 2 — Independent Decay (Evaporation) of $C^*$:** Because $C^*$ survives so long, it achieves complete thermal equilibrium and **loses all memory of how it was formed** (aside from strictly conserved total energy $E^*$, angular momentum $I$, and parity $\\pi$). Eventually, by random statistical fluctuation, enough energy concentrates onto one nucleon (or $\\alpha$-particle) near the surface, allowing it to "evaporate" out! Therefore, the probability (cross-section) of a reaction factors cleanly into two independent parts: $$\\sigma(a, b) = \\sigma_C(a) \\times P(C^* \\to b)$$ where $\\sigma_C(a)$ is the cross-section for forming $C^*$ and $P(C^* \\to b)$ is the branching ratio for $C^*$ decaying into channel $b$.',
          ],
          callout: {
            kind: 'example',
            title: 'Classic Experimental Verification — Ghoshal\'s Experiment (1950)',
            body: [
              'S. N. Ghoshal formed the **exact same compound nucleus $^{64}_{30}\\text{Zn}^*$** at identical excitation energies via two completely different entrance channels: (i) bombarding $^{63}\\text{Cu}$ with protons ($p + {}^{63}\\text{Cu} \\to {}^{64}\\text{Zn}^*$) and (ii) bombarding $^{60}\\text{Ni}$ with $\\alpha$-particles ($\\alpha + {}^{60}\\text{Ni} \\to {}^{64}\\text{Zn}^*$).',
              'He measured the relative yields of three exit channels: $(n)$, $(2n)$, and $(pn)$ producing $^{63}\\text{Zn}$, $^{62}\\text{Zn}$, and $^{62}\\text{Cu}$. Remarkably, the ratios $\\sigma(n) : \\sigma(2n) : \\sigma(pn)$ were **identical** for both proton and $\\alpha$ bombardments at matching excitation energy $E^*$—proving directly that $^{64}\\text{Zn}^*$ forgot its mode of formation!',
            ],
          },
        },
        {
          heading: 'Resonance Peaks, Level Width & Direct Reactions',
          paragraphs: [
            'Because $C^*$ has discrete quasi-bound quantum energy levels, whenever the projectile energy matches one of these levels precisely, the reaction cross-section shoots up into a razor-sharp **Breit–Wigner resonance peak** (for example, thermal/epithermal neutron capture in $^{113}\\text{Cd}$ or $^{238}\\text{U}$). By Heisenberg\'s energy–time uncertainty relation, the energy width $\\Gamma$ of a resonance peak relates inversely to the compound lifetime $\\tau$: $\\Gamma \\approx \\hbar/\\tau$.',
            'When projectile energy exceeds $\\sim 30\\text{–}50\\text{ MeV}$, the projectile\'s de Broglie wavelength becomes smaller than one nucleon, so it interacts with a single peripheral nucleon and knocks it out in $\\sim 10^{-22}\\text{ s}$ without forming a compound nucleus—these fast forward-peaked processes are called **Direct Reactions** (e.g., $(d,p)$ stripping and $(p,d)$ pick-up reactions).',
          ],
        },
      ],
      formulas: [
        { label: 'Bohr Independence Factorization', latex: '\\sigma(a, b) = \\sigma_C(a) \\cdot \\frac{\\Gamma_b}{\\Gamma_{\\text{total}}}, \\qquad \\Gamma \\approx \\frac{\\hbar}{\\tau}' },
      ],
      pyqs: [],
    },
    {
      id: 'u1-fission-probability',
      number: '1.6',
      title: 'Calculation of Fission Probability Using Binding Energy Equation (Bohr–Wheeler Theory) & Nuclear Reactors',
      syllabusTag: 'Calculation of fission probability using binding energy equation',
      stars: 5,
      readMinutes: 14,
      intro:
        'Why does uranium-235 split apart effortlessly when hit by a slow room-temperature neutron, whereas uranium-238 refuses to fission unless hit by a fast $>1\\text{ MeV}$ neutron, and lead-208 doesn\'t fission at all? Niels Bohr and John Wheeler (1939) answered this completely by calculating the competition between **surface tension** (pulling the drop back into a sphere) and **Coulomb repulsion** (ripping it apart) straight from the Semi-Empirical Binding Energy Equation!',
      sections: [
        {
          heading: 'Quantitative Energy Release & Deformation Analysis via SEMF',
          paragraphs: [
            'First, consider symmetrical fission of a heavy nucleus $(Z, A)$ into two identical daughter nuclei $(Z/2, A/2)$. In the SEMF, the volume term ($a_v A$) cancels out completely (total nucleons are unchanged!), so the energy released $Q_f = 2B(Z/2, A/2) - B(Z, A)$ comes almost entirely from the competition between **surface area increase** (costs energy) and **Coulomb repulsion relief** (releases energy):',
            '$$Q_f = a_s A^{2/3}\\left(1 - 2^{1/3}\\right) + a_c \\frac{Z^2}{A^{1/3}}\\left(1 - 2^{-2/3}\\right) = -0.260\\,a_s A^{2/3} + 0.370\\,a_c \\frac{Z^2}{A^{1/3}}$$',
            'Setting $Q_f > 0$ gives $\\frac{Z^2}{A} > \\frac{0.260 \\times 17.8}{0.370 \\times 0.711} \\approx \\mathbf{17.6}$ (satisfied by all nuclei heavier than silver, $A \\gtrsim 95$!). Why then doesn\'t silver or gold spontaneously explode? Because before splitting, the spherical nucleus must stretch through a deformed ellipsoidal shape, creating an **activation energy barrier (Fission Barrier, $E_f$)**!',
          ],
          callout: {
            kind: 'derivation',
            title: 'Bohr–Wheeler Derivation of Fissionability Parameter (Z²/A) & Critical Limit',
            body: [
              'Suppose a spherical nucleus of radius $R$ deforms at constant volume into a slight prolate ellipsoid with semi-axes $a = R(1 + \\epsilon)$ and $b = R(1 + \\epsilon)^{-1/2}$ (where $\\epsilon \\ll 1$ is the small deformation parameter). Expanding surface area and electrostatic energy to order $\\epsilon^2$ gives:',
              '$$E_s(\\epsilon) = E_s^0\\left(1 + \\frac{2}{5}\\epsilon^2\\right), \\qquad E_c(\\epsilon) = E_c^0\\left(1 - \\frac{1}{5}\\epsilon^2\\right)$$',
              'where $E_s^0 = a_s A^{2/3}$ and $E_c^0 = a_c Z^2 A^{-1/3}$ are the spherical surface and Coulomb energies. Therefore, the **net change in potential energy $\\Delta E$** upon small deformation is:',
              '$$\\Delta E = (E_s - E_s^0) + (E_c - E_c^0) = \\frac{1}{5}\\epsilon^2\\left(2E_s^0 - E_c^0\\right) = \\frac{2}{5}\\epsilon^2 E_s^0 (1 - x)$$',
              'where **$x = \\frac{E_c^0}{2 E_s^0}$** is the **Fissility Parameter**:',
              '$$x = \\frac{a_c Z^2 / A^{1/3}}{2 a_s A^{2/3}} = \\frac{Z^2 / A}{2 a_s / a_c} = \\frac{Z^2 / A}{(Z^2 / A)_{\\text{crit}}}$$',
              'Using $a_s = 17.8\\text{ MeV}$ and $a_c = 0.711\\text{ MeV}$, the critical threshold where the fission barrier drops to **ZERO** ($x = 1$, $\\Delta E \\le 0$) is:',
              '$$\\left(\\frac{Z^2}{A}\\right)_{\\text{crit}} = \\frac{2 a_s}{a_c} \\approx \\frac{2 \\times 17.8}{0.711} \\approx \\mathbf{47.8\\text{–}50}$$',
              '• **If $Z^2/A \\ge 47.8$ ($x \\ge 1$):** The sphere is unstable to even the slightest vibration and undergoes **instantaneous spontaneous fission** (setting the upper limit of the periodic table near $Z \\approx 118$!).',
              '• **If $35 < Z^2/A < 47.8$ ($x < 1$):** A finite fission barrier $E_f \\approx 0.89\\,E_s^0(1 - x)^3$ exists (~$5.5\\text{–}6.5\\text{ MeV}$ for U/Pu). Fission occurs if incoming excitation energy ($E^* = B_n + T_n$) exceeds $E_f$!',
            ],
          },
        },
        {
          heading: 'Why ²³⁵U Fissions with Thermal Neutrons While ²³⁸U Needs Fast Neutrons',
          paragraphs: [
            'This is the classic exam triumph of the SEMF pairing term! When $^{235}_{92}\\text{U}$ (even $Z$, odd $N$) captures a zero-energy thermal neutron, it forms **$^{236}_{92}\\text{U}^*$ (even–even!)**. Because the new neutron pairs up with the unpaired neutron, the $+\\delta$ pairing bonus boosts the neutron binding energy released to **$B_n = 6.5\\text{ MeV}$**, which is **greater** than the fission barrier of $^{236}\\text{U}$ ($E_f \\approx 5.7\\text{ MeV}$)—so fission occurs instantaneously with thermal neutrons ($0.025\\text{ eV}$)!',
            'Conversely, when $^{238}_{92}\\text{U}$ (even–even) captures a thermal neutron, it forms **$^{239}_{92}\\text{U}^*$ (even–odd)** with no pairing bonus, releasing only **$B_n = 4.8\\text{ MeV}$**, which is **less** than its fission barrier ($E_f \\approx 6.2\\text{ MeV}$). Therefore, $^{238}\\text{U}$ cannot fission with slow neutrons—it requires fast neutrons supplying at least $6.2 - 4.8 = \\mathbf{1.4\\text{ MeV}}$ extra kinetic energy!',
          ],
        },
        {
          heading: 'Harnessing Fission Energy & Components of a Nuclear Reactor',
          paragraphs: [
            'When one $^{235}\\text{U}$ nucleus absorbs a thermal neutron, it splits into two medium-mass fission fragments (e.g. $^{141}\\text{Ba} + {}^{92}\\text{Kr}$), **2 to 3 prompt fast neutrons** (average $\\nu \\approx 2.43$), and **$\\approx 200\\text{ MeV}$ of energy** (mostly as kinetic energy of the recoiling fragments, which instantly converts into heat inside the fuel rods). Because 2–3 new neutrons are born from 1 absorbed neutron, a self-sustaining **controlled chain reaction** ($k_{\\text{eff}} = 1$) can be maintained inside a **nuclear reactor** to boil water, drive steam turbines, and generate electricity.',
            'Every nuclear fission reactor consists of **five essential components**: (1) **Nuclear Fuel** (enriched $^{235}\\text{U}$ as $\\text{UO}_2$ pellets, natural U, or $^{239}\\text{Pu}$ rods); (2) **Moderator** (light water $\\text{H}_2\\text{O}$, heavy water $\\text{D}_2\\text{O}$, or graphite—low-$A$ materials with low neutron-capture cross-section that slow down fast fission neutrons from $\\sim 2\\text{ MeV}$ to thermal $0.025\\text{ eV}$ via elastic collisions so $^{235}\\text{U}$ can capture them efficiently); (3) **Control Rods** (Cadmium or Boron-carbide rods with huge thermal neutron-capture cross-sections, inserted or withdrawn to keep reproduction factor $k_{\\text{eff}} = 1$ or shut down the reactor instantly); (4) **Coolant** (pressurized $\\text{H}_2\\text{O}$, $\\text{D}_2\\text{O}$, liquid Na, or $\\text{CO}_2$ gas that extracts heat from the core to the steam generator); and (5) **Biological Shielding** (thick steel + reinforced concrete walls blocking $\\gamma$-rays and stray neutrons).',
          ],
        },
      ],
      formulas: [
        { label: 'Bohr–Wheeler Deformation Energy & Critical Limit', latex: '\\Delta E = \\frac{2}{5}\\epsilon^2 E_s^0(1 - x), \\qquad x = \\frac{Z^2/A}{(Z^2/A)_{\\text{crit}}}, \\qquad \\left(\\frac{Z^2}{A}\\right)_{\\text{crit}} = \\frac{2a_s}{a_c} \\approx 47.8' },
        { label: 'Representative ²³⁵U Thermal Fission Equation', latex: '^{235}_{92}\\text{U} + {}^1_0 n \\longrightarrow {}^{236}_{92}\\text{U}^* \\longrightarrow {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^1_0 n + \\sim 200\\text{ MeV}' },
      ],
      figures: [
        {
          id: 'fig-fission-drop',
          src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Nuclear_fission.svg/309px-Nuclear_fission.svg.png',
          title: 'Fig. 1.3 — Liquid Drop Deformation & Neutron-Induced Fission of ²³⁵U',
          caption: 'Illustrates thermal neutron absorption forming excited ²³⁶U*, ellipsoidal necking deformation, and scission into fission fragments plus 2–3 prompt neutrons.',
          sourceLabel: 'Wikimedia Commons · Nuclear Fission',
          sourceType: 'web-verified',
        },
        {
          id: 'fig-pwr-reactor',
          src: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/PressurizedWaterReactor.gif',
          title: 'Fig. 1.4 — Schematic of a Pressurized Water Nuclear Reactor (PWR)',
          caption: 'Shows core fuel rods, movable control rods, moderator/primary coolant loop, steam generator, turbine, and containment shield (matches Burdwan PYQ 2024 Q5c).',
          sourceLabel: 'Wikimedia Commons · Nuclear Reactor Schematic',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u1-pyq-fission-reactor',
          question: '(a) What is nuclear fission? (b) How is a fission reaction exploited in harnessing nuclear energy? (c) Sketch a neat diagram of a nuclear reactor narrating the functions of each component, specifically explaining the role of moderators and control rods with suitable examples.',
          years: ['2023 (Q5b, c)', '2024 (Q5a, b, c)'],
          repeatCount: 2,
          marks: '8M (1 + 2 + 5)',
          stars: 5,
          answerBlocks: [
            '**(a) Nuclear Fission:** The nuclear reaction in which a heavy nucleus (such as $^{235}\\text{U}$ or $^{239}\\text{Pu}$) captures a neutron and splits into two medium-mass daughter fragments of comparable mass along with 2–3 prompt neutrons and $\\approx 200\\text{ MeV}$ of energy.',
            '**(b) Harnessing Nuclear Energy:** In $^{235}_{92}\\text{U} + {}^1_0 n \\to {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^1_0 n + 200\\text{ MeV}$, the 2–3 emitted neutrons trigger further fissions in a **controlled chain reaction** ($k_{\\text{eff}} = 1$). The kinetic energy of the fission fragments converts rapidly into thermal energy inside the fuel core; a circulating coolant transfers this heat to a boiler/steam generator to produce high-pressure steam, which spins turbines coupled to electrical generators.',
            '**(c) Core Components of a Nuclear Reactor** *(sketch clean labelled block diagram matching Fig. 1.4 above)*:',
            '1. **Fuel Rods:** Fissile material ($^{235}\\text{U}$-enriched $\\text{UO}_2$, natural U, or $^{239}\\text{Pu}$) where fission occurs.',
            '2. **Moderator:** Low-mass-number material with negligible neutron absorption—such as **heavy water ($\\text{D}_2\\text{O}$)**, **light water ($\\text{H}_2\\text{O}$)**, or **reactor-grade graphite**—that slows fast fission neutrons ($\\sim 2\\text{ MeV}$) down to thermal energy ($0.025\\text{ eV}$) via elastic collisions, vastly raising the $^{235}\\text{U}$ fission cross-section.',
            '3. **Control Rods:** Made of strong thermal-neutron absorbers like **Cadmium (Cd)** or **Boron / Boron Carbide ($\\text{B}_4\\text{C}$)**; raised or lowered into the core to absorb excess neutrons, regulate power ($k_{\\text{eff}} = 1$), and provide emergency shutdown (SCRAM).',
            '4. **Coolant:** Pressurized $\\text{H}_2\\text{O}$, $\\text{D}_2\\text{O}$, $\\text{CO}_2$, or liquid sodium that continuously carries fission heat out of the core to the heat exchanger/steam generator.',
            '5. **Biological Shielding:** Thick steel thermal shield surrounded by metres of high-density concrete to protect personnel from lethal $\\gamma$-rays and neutrons.',
          ],
          figure: {
            id: 'pyq-fig-u1-pwr',
            src: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/PressurizedWaterReactor.gif',
            title: 'Exam Diagram — Pressurized Water Nuclear Reactor (PWR)',
            caption: 'Sketch this clean flow: Reactor Vessel (Fuel + Control Rods + Moderator) → Primary Coolant → Steam Generator → Turbine/Generator → Condenser.',
            sourceLabel: 'Wikimedia Commons · Nuclear Reactor Schematic',
            sourceType: 'web-verified',
          },
          examTip: 'Asked in BOTH 2023 AND 2024 (full 8 marks in 2024)! Always name exact materials for Moderator ($\\text{D}_2\\text{O}$, graphite) and Control Rods (Cd, $\\text{B}_4\\text{C}$).',
        },
        {
          id: 'u1-pyq-fission-prob-model',
          question: 'Using the Liquid Drop binding energy equation, derive the Bohr–Wheeler condition for spontaneous nuclear fission ($(Z^2/A)_{\\text{crit}} \\approx 47.8$). Explain why $^{235}\\text{U}$ undergoes fission with thermal neutrons whereas $^{238}\\text{U}$ requires fast neutrons.',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 5,
          isModelExpected: true,
          answerBlocks: [
            '**Bohr–Wheeler Derivation:** Upon small volume-conserving ellipsoidal deformation $\\epsilon$, surface energy rises as $E_s = E_s^0(1 + \\frac{2}{5}\\epsilon^2)$ while Coulomb repulsion drops as $E_c = E_c^0(1 - \\frac{1}{5}\\epsilon^2)$. Net energy change is $\\Delta E = \\frac{1}{5}\\epsilon^2(2E_s^0 - E_c^0)$. Spontaneous fission occurs immediately when $\\Delta E \\le 0 \\implies E_c^0 \\ge 2E_s^0 \\implies a_c Z^2 A^{-1/3} \\ge 2 a_s A^{2/3}$, yielding: $$\\left(\\frac{Z^2}{A}\\right)_{\\text{crit}} = \\frac{2a_s}{a_c} = \\frac{2 \\times 17.8}{0.711} \\approx \\mathbf{47.8\\text{–}50}$$',
            '**$^{235}\\text{U}$ vs. $^{238}\\text{U}$:** Capturing a thermal neutron turns $^{235}\\text{U}$ into even–even $^{236}\\text{U}^*$, releasing a ==pairing-boosted neutron binding energy $B_n = 6.5\\text{ MeV} > E_f (5.7\\text{ MeV})$== → instant thermal fission. Capturing a thermal neutron turns $^{238}\\text{U}$ into even–odd $^{239}\\text{U}^*$, releasing only ==$B_n = 4.8\\text{ MeV} < E_f (6.2\\text{ MeV})$== → requires fast neutrons of at least $1.4\\text{ MeV}$ kinetic energy to clear the barrier.',
          ],
        },
      ],
    },
    {
      id: 'u1-moments-parity',
      number: '1.7',
      title: 'Nuclear Angular Momentum (Spin), Magnetic Dipole Moment, Electric Quadrupole Moment & Parity',
      syllabusTag: 'Nuclear angular momentum, magnetic dipole moment and electric quadrupole moment, parity of nuclear energy states',
      stars: 5,
      readMinutes: 13,
      intro:
        'Just like electrons in atoms, atomic nuclei possess quantized intrinsic spin, generate tiny magnetic fields, can deviate from perfect spheres into rugby-ball or pancake shapes, and have definite mirror-reflection symmetry (parity). These four electromagnetic and symmetry properties are explicitly named in the CHEM7012 syllabus and appear directly in Burdwan PYQs.',
      sections: [
        {
          heading: 'Nuclear Angular Momentum (Nuclear Spin, I)',
          paragraphs: [
            'Each proton and neutron inside a nucleus has an intrinsic spin angular momentum $s = \\frac{1}{2}$ plus an orbital angular momentum $l = 0, 1, 2, \\dots$ from moving inside the nuclear potential. The vector sum of all individual nucleon total angular momenta $\\mathbf{j}_i = \\mathbf{l}_i + \\mathbf{s}_i$ gives the **total nuclear angular momentum (commonly called Nuclear Spin, $\\mathbf{I}$)**, with magnitude $|\\mathbf{I}| = \\sqrt{I(I+1)}\\,\\hbar$ and $z$-component $I_z = m_I \\hbar$ ($m_I = -I, -I+1, \\dots, +I$).',
            'Three simple rules always hold for ground-state nuclear spin $I$: (1) **All even–even nuclei have $I = 0$** (every proton pair and neutron pair couples with antiparallel spins summing to zero — e.g. $^4\\text{He}, {}^{12}\\text{C}, {}^{16}\\text{O}, {}^{238}\\text{U}$); (2) **All odd-$A$ nuclei have half-integer spin** ($I = \\frac{1}{2}, \\frac{3}{2}, \\frac{5}{2}, \\dots$ — determined by the single unpaired nucleon, e.g. $^1\\text{H}, {}^{13}\\text{C}, {}^{19}\\text{F}$ have $I = \\frac{1}{2}$); (3) **All odd–odd nuclei have non-zero integer spin** ($I = 1, 2, 3, \\dots$ — e.g. $^2\\text{H}$ and $^{14}\\text{N}$ have $I = 1$).',
          ],
        },
        {
          heading: 'Nuclear Magnetic Dipole Moment (μ)',
          paragraphs: [
            'Whenever a nucleus has non-zero spin ($I > 0$), its spinning charge and intrinsic nucleon magnetism create a **nuclear magnetic dipole moment ($\\boldsymbol{\\mu}$)** expressed in units of the **Nuclear Magneton ($\\mu_N$)**:',
            '$$\\mu_N = \\frac{e\\hbar}{2 m_p} = 5.051 \\times 10^{-27}\\text{ J T}^{-1} = 3.152 \\times 10^{-8}\\text{ eV T}^{-1}$$',
            'Because the proton is $1836$ times heavier than the electron, $\\mu_N = \\mu_B / 1836$. For any nucleus of spin $I$, the measurable maximum projection of magnetic moment along a magnetic field is written using the dimensionless **nuclear $g$-factor ($g_I$)**: $\\mu = g_I\\,I\\,\\mu_N$.',
            'A remarkable discovery proves that protons and neutrons are NOT simple point Dirac particles (which would have $\\mu_p = +1\\,\\mu_N$ and $\\mu_n = 0$): experimentally, **$\\mu_p = +2.793\\,\\mu_N$** and even the electrically neutral neutron has **$\\mu_n = -1.913\\,\\mu_N$** (pointing opposite to its spin)! This anomalous magnetism arises from their internal quark/meson structure—and nuclear magnetic moments form the entire physical basis of **NMR Spectroscopy** ($^1\\text{H}, {}^{13}\\text{C}, {}^{31}\\text{P}$).',
          ],
        },
        {
          heading: 'Electric Quadrupole Moment (Q) — Exact Proof for Spherical & Deformed Nuclei',
          paragraphs: [
            'While nuclei cannot have a permanent electric dipole moment (forbidden by parity conservation), any nucleus whose positive charge distribution deviates from a perfect sphere possesses an **Electric Quadrupole Moment ($Q$)**, measured in **barns ($1\\text{ b} = 10^{-28}\\text{ m}^2 = 10^{-24}\\text{ cm}^2$)**.',
          ],
          callout: {
            kind: 'derivation',
            title: 'Proof that Q = 0 for a Sphere & Shape Formula for Prolate / Oblate Nuclei (PYQ 2023 Q8a!)',
            body: [
              'By definition, for a nucleus of charge density $\\rho(x, y, z)$ symmetric around the spin axis ($z$-axis), the electric quadrupole moment is:',
              '$$Q = \\frac{1}{e} \\int \\rho(\\mathbf{r})\\,(3z^2 - r^2)\\,d\\tau$$',
              '**Proof for a Spherically Symmetric Nucleus:** In a sphere, $\\rho(r)$ depends only on radial distance $r$, so by symmetry the averages of $x^2$, $y^2$, and $z^2$ are strictly equal: $\\langle x^2 \\rangle = \\langle y^2 \\rangle = \\langle z^2 \\rangle$. Since $r^2 = x^2 + y^2 + z^2$, we have $\\langle r^2 \\rangle = 3\\langle z^2 \\rangle \\implies \\langle 3z^2 - r^2 \\rangle = 0$. Therefore, integrating over a sphere gives **$Q = 0$ identically!** *(Alternatively in spherical polar coordinates, $3z^2 - r^2 = r^2(3\\cos^2\\theta - 1)$, and $\\int_0^\\pi (3\\cos^2\\theta - 1)\\sin\\theta\\,d\\theta = [-\\cos^3\\theta + \\cos\\theta]_0^\\pi = (-(-1)-1) - (-1+1) = \\mathbf{0}$!)*',
              '**Non-Zero $Q$ for Deformed Ellipsoidal Nuclei:** For a uniformly charged ellipsoid of semi-axis $a$ along the symmetry ($z$) axis and $b$ perpendicular to it, integration yields: $$Q = \\frac{2}{5}\\,Z\\,(a^2 - b^2)$$',
              '• **Prolate (cigar / rugby-ball shaped, $a > b$):** **$Q > 0$** (e.g. deuteron $^2\\text{H}$: $+0.00288\\text{ b}$; $^{176}\\text{Lu}$: $+7\\text{ b}$).',
              '• **Oblate (flattened / pancake shaped, $a < b$):** **$Q < 0$** (e.g. $^{17}\\text{O}$, $^{35}\\text{Cl}$: $-0.08\\text{ b}$).',
              '**Quantum Spin Condition ($I \\ge 1$):** Even if a nucleus has an intrinsic deformation, quantum angular-momentum averaging guarantees that the observable spectroscopic quadrupole moment is **strictly zero for $I = 0$ and $I = \\frac{1}{2}$**! Thus a nucleus exhibits measurable non-zero $Q$ ONLY when **BOTH** its charge distribution is non-spherical **AND** its nuclear spin satisfies **$I \\ge 1$**.',
            ],
          },
        },
        {
          heading: 'Parity of Nuclear Energy States (π)',
          paragraphs: [
            '**Parity** describes how a nuclear wavefunction $\\psi(\\mathbf{r})$ behaves under spatial inversion through the origin ($\\mathbf{r} \\to -\\mathbf{r}$, i.e., $x \\to -x, y \\to -y, z \\to -z$). Applying the parity operator $\\hat{P}$ gives $\\hat{P}\\psi(\\mathbf{r}) = \\psi(-\\mathbf{r}) = \\pi\\,\\psi(\\mathbf{r})$. Because applying $\\hat{P}$ twice restores the original coordinates ($\\hat{P}^2 = 1$), the eigenvalue $\\pi$ can take only two values:',
            '• **Even (Positive) Parity ($\\pi = +1$):** $\\psi(-\\mathbf{r}) = +\\psi(\\mathbf{r})$ (symmetric under inversion).',
            '• **Odd (Negative) Parity ($\\pi = -1$):** $\\psi(-\\mathbf{r}) = -\\psi(\\mathbf{r})$ (antisymmetric under inversion).',
            'For a nucleon with orbital angular momentum quantum number $l$, the spherical harmonic transforms as $Y_l^m(\\pi - \\theta, \\phi + \\pi) = (-1)^l Y_l^m(\\theta, \\phi)$, so its parity is **$\\pi = (-1)^l$** ($s, d, g$ states have even $+$ parity; $p, f, h$ states have odd $-$ parity). For a multi-nucleon nucleus, total parity is the **product** of all individual nucleon parities: $\\Pi = \\prod_i (-1)^{l_i}$. Nuclear states are labelled $I^\\pi$ (e.g. $0^+$ for all even–even ground states, $\\frac{1}{2}^+$ for proton). Importantly, **parity is strictly conserved in all strong and electromagnetic nuclear reactions**, but **violated in weak interactions** (such as $\\beta$-decay, discovered by Lee, Yang & Wu in 1957)!',
          ],
        },
      ],
      formulas: [
        { label: 'Nuclear Magneton & Magnetic Moment', latex: '\\mu_N = \\frac{e\\hbar}{2m_p} = 5.051 \\times 10^{-27}\\text{ J T}^{-1}, \\qquad \\mu = g_I\\,I\\,\\mu_N' },
        { label: 'Electric Quadrupole Moment & Parity', latex: 'Q = \\frac{1}{e}\\int \\rho(\\mathbf{r})(3z^2 - r^2)\\,d\\tau = \\frac{2}{5}Z(a^2 - b^2), \\qquad \\pi = (-1)^l' },
      ],
      pyqs: [
        {
          id: 'u1-pyq-quadrupole',
          question: 'Show that for a spherically symmetric nucleus, the electric quadrupole moment is zero. When and how does a nucleus exhibit a non-zero quadrupole moment?',
          years: ['2023 (Q8a)'],
          repeatCount: 1,
          marks: '3M (2 + 1)',
          stars: 5,
          answerBlocks: [
            '**Part 1 — Proof that $Q = 0$ for a Spherically Symmetric Nucleus:** The electric quadrupole moment along the symmetry ($z$) axis is defined as: $$Q = \\frac{1}{e}\\int \\rho(\\mathbf{r})(3z^2 - r^2)\\,d\\tau$$ Converting to spherical polar coordinates ($z = r\\cos\\theta$, $d\\tau = r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi$) where $\\rho(r)$ depends only on $r$ for a sphere: $$Q = \\frac{1}{e}\\int_0^R r^4\\rho(r)\\,dr \\int_0^{2\\pi} d\\phi \\int_0^\\pi (3\\cos^2\\theta - 1)\\sin\\theta\\,d\\theta$$ Evaluating the $\\theta$-integral (putting $u = \\cos\\theta$, $du = -\\sin\\theta\\,d\\theta$): $$\\int_{-1}^{+1} (3u^2 - 1)\\,du = \\left[u^3 - u\\right]_{-1}^{+1} = (1 - 1) - (-1 + 1) = \\mathbf{0}$$ Hence ==$Q = 0$ identically for every spherically symmetric charge distribution==!',
            '**Part 2 — When & How a Nucleus Exhibits Non-Zero $Q$:** A nucleus shows measurable $Q \\ne 0$ ONLY when two conditions are met simultaneously: (1) its ==nuclear spin $I \\ge 1$== (quantum mechanics forces observed $Q = 0$ for $I = 0$ and $I = \\frac{1}{2}$), AND (2) its **charge distribution is deformed into an ellipsoid** ($Q = \\frac{2}{5}Z(a^2 - b^2)$): elongated along the spin axis (**prolate / cigar-shaped**, $a > b \\implies Q > 0$) or flattened at the poles (**oblate / pancake-shaped**, $a < b \\implies Q < 0$).',
          ],
          examTip: 'Writing the 3-line spherical integral $\\int_{-1}^{+1}(3u^2-1)du = 0$ AND stating BOTH conditions ($I \\ge 1$ + prolate/oblate deformation) earns a flawless 3/3.',
        },
      ],
    },
    {
      id: 'u1-size-rms-rutherford',
      number: '1.8',
      title: 'Nuclear Size, Closest Distance of Approach, Rutherford Scattering & Root Mean Square (RMS) Radius',
      syllabusTag: 'Nuclear size and root mean square radius of atomic nucleus',
      stars: 5,
      readMinutes: 13,
      intro:
        'How do we measure the size of an object 100,000 times smaller than an atom? Nuclear chemists distinguish between the **matter radius** (probed by $\\alpha$-particles and neutrons via strong forces) and the **charge radius** (probed cleanly by high-energy electrons via electrostatic scattering). Mastering the Rutherford closest-approach formula, head-on scattering fraction, and RMS radius derivation unlocks multiple recurring Burdwan numericals!',
      sections: [
        {
          heading: 'Rutherford α-Scattering & Closest Distance of Approach (d_min)',
          paragraphs: [
            'When an $\\alpha$-particle (charge $z e = +2e$, kinetic energy $E$) approaches a heavy target nucleus (charge $Ze$, assumed stationary) head-on ($\\theta = 180^\\circ$), it slows down under Coulomb repulsion until it momentarily stops at the **closest distance of approach ($d_{\\min}$ or $b$)** and bounces straight back. Equating initial kinetic energy $E$ to Coulomb potential energy at $d_{\\min}$:',
            '$$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(ze)(Ze)}{d_{\\min}} \\implies d_{\\min} = \\frac{2 Z e^2}{4\\pi\\varepsilon_0 E} = \\frac{2 Z \\times 1.44\\text{ MeV}\\cdot\\text{fm}}{E\\text{ (MeV)}} = \\frac{2.88\\,Z}{E\\text{ (MeV)}}\\text{ fm}$$',
            'This immediately sets an upper bound on nuclear radius (for $5.5\\text{ MeV}$ $\\alpha$ on Au [$Z=79$], $d_{\\min} = 41.37\\text{ fm}$). At still higher $\\alpha$-energies where $d_{\\min} \\le R_{\\text{Au}} + R_\\alpha$, strong nuclear forces cause deviations from Rutherford\'s formula—directly revealing the nuclear radius!',
            '**Rutherford Scattering Fraction per Unit Area at Distance $r$ from Foil:** The differential scattering cross-section for scattering at angle $\\theta$ is: $$\\frac{d\\sigma}{d\\Omega} = \\left(\\frac{z Z e^2}{16\\pi\\varepsilon_0 E}\\right)^2 \\frac{1}{\\sin^4(\\theta/2)} = \\left(\\frac{d_{\\min}}{4}\\right)^2 \\frac{1}{\\sin^4(\\theta/2)}$$ For a **head-on collision ($\\theta = 180^\\circ$, $\\sin 90^\\circ = 1$)**, the fraction of $\\alpha$-particles scattered per unit area ($\\text{cm}^{-2}$) onto a screen placed at distance $r$ from a foil of thickness $t$ and atomic number density $n = \\frac{\\rho N_A}{A}$ is:',
            '$$f = \\frac{n\\,t}{r^2}\\left(\\frac{d\\sigma}{d\\Omega}\\right)_{180^\\circ} = \\frac{n\\,t}{r^2}\\left(\\frac{d_{\\min}}{4}\\right)^2$$',
          ],
        },
        {
          heading: 'Empirical Nuclear Radius Law (R = R₀ A¹/³) & Hofstadter Electron Scattering',
          paragraphs: [
            'Across all medium and heavy nuclei, nuclear volume is proportional to $A$, giving the famous **Nuclear Radius Law**: $$R = R_0 A^{1/3}$$ where $R_0 \\approx 1.2\\text{ fm}$ for **electromagnetic charge radius** (from Hofstadter\'s Nobel-winning high-energy electron scattering, where $\\lambda_e < 1\\text{ fm}$) and $R_0 \\approx 1.4\\text{ fm}$ for **nuclear force/matter radius** (from $\\alpha$/neutron scattering).',
            'Hofstadter proved that nuclear charge density does NOT drop abruptly like a hard billiard ball—instead it stays nearly flat inside the core ($\\rho_0$) and falls smoothly over a surface "skin thickness" ($\\sim 2.4\\text{ fm}$) following the **Fermi (Woods–Saxon) charge distribution**: $$\\rho(r) = \\frac{\\rho_0}{1 + \\exp\\left(\\frac{r - c}{a}\\right)}$$ where $c$ is the half-density radius ($\\rho(c) = \\rho_0/2$, $c \\approx 1.07 A^{1/3}\\text{ fm}$) and $a \\approx 0.54\\text{ fm}$ is the surface diffuseness parameter.',
          ],
        },
        {
          heading: 'Root Mean Square (RMS) Radius of the Atomic Nucleus (Exact Derivation)',
          paragraphs: [
            'Because the nuclear surface is fuzzy rather than sharp, the cleanest, model-independent measure of nuclear size is the **Root Mean Square (RMS) Charge Radius ($R_{\\text{rms}} = \\sqrt{\\langle r^2 \\rangle}$)**.',
          ],
          callout: {
            kind: 'derivation',
            title: 'Derivation of R_rms = √(3/5) R for a Uniformly Charged Sphere',
            body: [
              'The mean-square radius $\\langle r^2 \\rangle$ is the charge-weighted average of $r^2$ over the entire nuclear volume:',
              '$$\\langle r^2 \\rangle = \\frac{\\int_0^\\infty r^2\\,\\rho(r)\\,4\\pi r^2\\,dr}{\\int_0^\\infty \\rho(r)\\,4\\pi r^2\\,dr}$$',
              'For a uniformly charged sphere of radius $R$ ($\\rho(r) = \\rho_0$ for $r \\le R$ and $0$ for $r > R$):',
              '$$\\langle r^2 \\rangle = \\frac{\\int_0^R r^4\\,dr}{\\int_0^R r^2\\,dr} = \\frac{R^5 / 5}{R^3 / 3} = \\frac{3}{5}R^2$$',
              'Taking the square root yields the **RMS Nuclear Radius**:',
              '$$R_{\\text{rms}} = \\sqrt{\\langle r^2 \\rangle} = \\sqrt{\\frac{3}{5}}\\,R \\approx 0.7746\\,R \\approx 0.94\\,A^{1/3}\\text{ fm}$$',
              'For the realistic Fermi distribution $\\rho(r) = \\rho_0/[1+e^{(r-c)/a}]$, Sommerfeld expansion gives $\\langle r^2 \\rangle \\approx \\frac{3}{5}c^2 + \\frac{7}{5}\\pi^2 a^2$, allowing direct extraction of $R_{\\text{rms}}$ from the low-momentum slope of the electron-scattering form factor $F(q) \\approx 1 - \\frac{1}{6}q^2\\langle r^2 \\rangle$!',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Closest Approach & Head-On Fraction/cm²', latex: 'd_{\\min} = \\frac{2.88\\,Z}{E\\text{ (MeV)}}\\text{ fm}, \\qquad f_{180^\\circ} = \\frac{n\\,t}{r^2}\\left(\\frac{d_{\\min}}{4}\\right)^2' },
        { label: 'Nuclear Radius & RMS Radius', latex: 'R = R_0 A^{1/3}, \\qquad R_{\\text{rms}} = \\sqrt{\\frac{3}{5}}\\,R \\approx 0.775\\,R' },
      ],
      figures: [
        {
          id: 'fig-u1-rutherford-geom',
          src: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Rutherford_scattering_geometry.svg',
          title: 'Fig. 1.5 — Rutherford α-Scattering Hyperbolic Trajectory, Impact Parameter (b) & Closest Distance of Approach',
          caption: 'Shows how impact parameter b relates to scattering angle θ; when b = 0 (head-on, θ = 180°), the α-particle stops at exact closest approach d_min = 2.88 Z / E (MeV) fm.',
          sourceLabel: 'Wikimedia Commons · Rutherford Scattering Geometry',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u1-pyq-closest-approach',
          question: 'What is the closest distance of approach of an $\\alpha$-particle of energy $5.5\\text{ MeV}$ to a gold nucleus ($Z = 79$)?',
          years: ['2024 (Q8a)'],
          repeatCount: 1,
          marks: '2M',
          stars: 5,
          answerBlocks: [
            '**Formula:** At closest distance of approach $d_{\\min}$ in a head-on collision, initial kinetic energy $E$ converts completely into electrostatic potential energy: $$d_{\\min} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{E} = \\frac{2 Z \\times 1.43996\\text{ MeV}\\cdot\\text{fm}}{E\\text{ (MeV)}}$$',
            '**Substitute $Z = 79$ and $E = 5.5\\text{ MeV}$:** $$d_{\\min} = \\frac{2 \\times 79 \\times 1.440}{5.5} = \\frac{227.51}{5.5} = \\mathbf{41.37\\text{ fm}} = \\mathbf{4.14 \\times 10^{-14}\\text{ m}}$$ ==Final Answer: $d_{\\min} = 41.37\\text{ fm}$.==',
          ],
          examTip: 'Memorize $\\frac{e^2}{4\\pi\\varepsilon_0} = 1.44\\text{ MeV}\\cdot\\text{fm}$! It turns any closest-approach numerical into a 10-second calculation without CGS/SI unit mistakes.',
        },
        {
          id: 'u1-pyq-rutherford-fraction',
          question: 'What fraction of $\\alpha$-particles of kinetic energy $6.0\\text{ MeV}$ [2020] (or $4.5\\text{ MeV}$ [2023]) will be registered per unit area on a screen $12.0\\text{ cm}$ [2020] (or $10.0\\text{ cm}$ [2023]) away from a gold ($^{197}_{79}\\text{Au}$) foil of $1 \\times 10^{-5}\\text{ cm}$ thickness for a head-on collision? [Given: density of gold foil $= 19.8\\text{ g mL}^{-1}$].',
          years: ['2020 (New & Old Q2/Q5)', '2023 (Q7a)'],
          repeatCount: 3,
          marks: '3M',
          stars: 5,
          answerBlocks: [
            '**Step 1 — Number Density of Gold Atoms ($n$):** $$n = \\frac{\\rho N_A}{A} = \\frac{19.8\\text{ g cm}^{-3} \\times 6.022 \\times 10^{23}\\text{ mol}^{-1}}{197\\text{ g mol}^{-1}} = \\mathbf{6.053 \\times 10^{22}\\text{ atoms cm}^{-3}}$$ Foil thickness $t = 1 \\times 10^{-5}\\text{ cm} \\implies n\\,t = 6.053 \\times 10^{17}\\text{ cm}^{-2}$.',
            '**Step 2 — Rutherford Head-On Formula ($\\theta = 180^\\circ, \\sin 90^\\circ = 1$):** $$f = \\frac{n\\,t}{r^2}\\left(\\frac{d_{\\min}}{4}\\right)^2, \\qquad d_{\\min} = \\frac{2.88\\,Z}{E\\text{ (MeV)}}\\times 10^{-13}\\text{ cm}$$',
            '**Case A — 2020 Paper ($E = 6.0\\text{ MeV}, r = 12.0\\text{ cm}$):** $d_{\\min} = \\frac{2.88 \\times 79}{6.0} = 37.92\\text{ fm} = 3.792 \\times 10^{-12}\\text{ cm}$. $$\\left(\\frac{d_{\\min}}{4}\\right)^2 = (9.48 \\times 10^{-13})^2 = 8.987 \\times 10^{-25}\\text{ cm}^2$$ $$f_{2020} = \\frac{6.053 \\times 10^{17}}{(12.0)^2} \\times 8.987 \\times 10^{-25} = \\mathbf{3.78 \\times 10^{-9}\\text{ cm}^{-2}}$$',
            '**Case B — 2023 Paper ($E = 4.5\\text{ MeV}, r = 10.0\\text{ cm}$):** $d_{\\min} = \\frac{2.88 \\times 79}{4.5} = 50.56\\text{ fm} = 5.056 \\times 10^{-12}\\text{ cm}$. $$\\left(\\frac{d_{\\min}}{4}\\right)^2 = (1.264 \\times 10^{-12})^2 = 1.598 \\times 10^{-24}\\text{ cm}^2$$ $$f_{2023} = \\frac{6.053 \\times 10^{17}}{(10.0)^2} \\times 1.598 \\times 10^{-24} = \\mathbf{9.67 \\times 10^{-9}\\text{ cm}^{-2}}$$',
          ],
          figure: {
            id: 'pyq-fig-u1-rutherford',
            src: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Rutherford_scattering_geometry.svg',
            title: 'Reference Geometry — Rutherford Head-On Scattering (b = 0, θ = 180°)',
            caption: 'Head-on collision corresponds to impact parameter b = 0 and sin(θ/2) = sin(90°) = 1.',
            sourceLabel: 'Wikimedia Commons · Rutherford Scattering Geometry',
            sourceType: 'web-verified',
          },
          examTip: 'Repeated 3 times with slightly changed $E$ and $r$! Remember $d_{\\min}/4$ goes inside the square and convert $\\text{fm} \\to \\text{cm}$ ($1\\text{ fm} = 10^{-13}\\text{ cm}$) carefully.',
        },
      ],
    },
  ],
};
