import { PyqItem } from '../types';

export type MarksBucket = 'all' | 'short' | 'medium' | 'long';
export type QuestionCategory = 'all' | 'derivation' | 'numerical' | 'diagram' | 'compare' | 'theory';

export function getPrimaryMarks(marksStr: string): number {
  // Only numbers attached to "M" are marks — years in brackets are not
  // (e.g. "4M (2022) / 8M (2024)" -> 8, "2–5M" -> 5, "4M (3 + 1)" -> 4).
  const marked = [...marksStr.matchAll(/(\d+(?:\.\d+)?)\s*M/g)].map((m) => Number(m[1]));
  if (marked.length) return Math.max(...marked);
  const nums = marksStr.match(/\d+(?:\.\d+)?/g);
  if (!nums || nums.length === 0) return 3;
  return Math.min(10, Math.max(...nums.map(Number)));
}

export function getMarksBucket(marksStr: string): Exclude<MarksBucket, 'all'> {
  const m = getPrimaryMarks(marksStr);
  if (m <= 3) return 'short';
  if (m <= 5) return 'medium';
  return 'long';
}

export function getQuestionCategory(pyq: PyqItem): Exclude<QuestionCategory, 'all'> {
  const q = pyq.question.toLowerCase();
  if (
    /calculate|determine the time|what fraction|closest distance|20 mg|10\.5|30\.0|zircon|half-life|find out the activity|mass of/.test(
      q
    )
  ) {
    return 'numerical';
  }
  if (/derive|deduce|show that|establish that|formulate|prove/.test(q)) {
    return 'derivation';
  }
  if (/draw|sketch|graphically|thermogram|schematic/.test(q)) {
    return 'diagram';
  }
  if (/differentiate|distinguish|compare|differences between/.test(q)) {
    return 'compare';
  }
  return 'theory';
}

export function getRubricBlueprint(pyq: PyqItem): {
  timeMinutes: number;
  targetLength: string;
  checklist: string[];
} {
  const m = getPrimaryMarks(pyq.marks);
  const cat = getQuestionCategory(pyq);
  const timeMinutes = Math.max(3, Math.round(m * 1.9));
  const targetLength =
    m <= 2
      ? '4–6 crisp lines + 1 equation/example'
      : m <= 3.5
      ? 'Half page · clear headings + key formula'
      : m <= 5
      ? '1 full page · step-by-step + boxed result/diagram'
      : '1.5–2 pages · numbered sub-parts + labelled diagram + conclusion';

  const checklist: string[] = [];
  if (cat === 'derivation') {
    checklist.push('[Step 1] State starting physical principle / differential equation clearly');
    checklist.push('[Step 2] Define every symbol used (λ, Z, A, r, u, etc.)');
    checklist.push('[Step 3] Show key algebraic/calculus step without skipping substitutions');
    checklist.push('[Final] Box the final derived expression & state limiting condition/example');
  } else if (cat === 'numerical') {
    checklist.push('[Data] List all given values with exact SI/CGS units (check fm → cm, h → s, b → cm²)');
    checklist.push('[Formula] Write the clean formula before plugging numbers');
    checklist.push('[Work] Show intermediate calculation step so partial credit is guaranteed');
    checklist.push('[Answer] Box final numeric value with correct unit & significant figures');
  } else if (cat === 'diagram') {
    checklist.push('[Axes / Frame] Draw neat ruler-straight axes or clean block boxes with arrows');
    checklist.push('[Labels] Label temperatures, mass %, species evolved, or instrument modules');
    checklist.push('[Equations] Write balanced chemical/nuclear equations right next to the curve');
    checklist.push('[Summary] Add 2-line physical justification of each plateau or slope');
  } else if (cat === 'compare') {
    checklist.push('[Format] Draw a clean 2- or 3-column comparison table (never a single messy paragraph)');
    checklist.push(`[Points] Write at least ${Math.max(3, Math.ceil(m))} distinct, parallel comparison criteria`);
    checklist.push('[Examples] Include 1 concrete textbook example per side for guaranteed full marks');
  } else {
    checklist.push('[Opening] Start with a crisp 1-sentence textbook definition / direct verdict');
    checklist.push('[Core Points] Present numbered bullet points highlighting key chemical/nuclear terms');
    checklist.push('[Proof / Data] Anchor with at least 1 equation, quantitative figure, or named example');
  }

  return { timeMinutes, targetLength, checklist };
}

/* ================= 13 STEP-BY-STEP DERIVATIONS (DERIVATION TRAINER) ================= */
export interface DerivationItem {
  id: string;
  unit: number;
  title: string;
  marks: string;
  years: string;
  startEq: string;
  steps: { label: string; hint: string; content: string }[];
  finalBox: string;
}

export const ALL_DERIVATIONS: DerivationItem[] = [
  {
    id: 'der-electron',
    unit: 1,
    title: 'Prove Electron Cannot Exist Inside the Nucleus (Wave + Particle)',
    marks: '2–5M (6× PYQ!)',
    years: '2020, 2021, 2022, 2023, 2024',
    startEq: '\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}, \\qquad r_{\\text{nuc}} \\approx 10^{-14}\\text{ m}',
    steps: [
      {
        label: 'Step 1 (Uncertainty Momentum)',
        hint: 'Take Δx ≈ nuclear diameter 2 × 10⁻¹⁴ m and calculate minimum Δp.',
        content: 'If confined inside radius $r \\approx 10^{-14}\\text{ m}$ ($\\Delta x \\approx 2\\times 10^{-14}\\text{ m}$), minimum momentum is $p \\ge \\frac{\\hbar}{2\\Delta x} \\approx 2.6\\times 10^{-21}\\text{ kg m s}^{-1}$ (or using $\\Delta x \\sim 10^{-14}\\text{ m}$, $p \\sim 1.05\\times 10^{-20}\\text{ kg m s}^{-1}$).',
      },
      {
        label: 'Step 2 (Relativistic Kinetic Energy)',
        hint: 'Since pc ≫ m₀c² (0.511 MeV), use E ≈ pc.',
        content: 'Using relativistic energy $E = \\sqrt{p^2c^2 + m_0^2c^4} \\approx pc \\approx 20\\text{–}100\\text{ MeV}$, far exceeding observed $\\beta$-decay energies ($1\\text{–}4\\text{ MeV}$) and electrostatic attraction ($\\sim 4\\text{ MeV}$).',
      },
      {
        label: 'Step 3 (Wave Nature — de Broglie Check)',
        hint: 'Compute λ = h/p for a typical 4 MeV β-electron and compare with nuclear diameter.',
        content: 'For a typical $4\\text{ MeV}$ electron, de Broglie wavelength $\\lambda = \\frac{hc}{E} \\approx \\frac{1240\\text{ MeV}\\cdot\\text{fm}}{4\\text{ MeV}} = 310\\text{ fm} \\gg 10\\text{ fm}$ (nuclear diameter). A wave cannot fit inside a box 30× smaller than its wavelength!',
      },
      {
        label: 'Step 4 (Spin & Magnetic Moment Contradiction)',
        hint: 'Cite ¹⁴N spin (I = 1) and Bohr vs. Nuclear magneton.',
        content: 'Proton–electron hypothesis predicts half-integer spin for $^{14}\\text{N}$ ($14p+7e=21$ fermions), contradicting measured $I = 1$; also $\\mu_e \\approx 1836\\,\\mu_N$ would make nuclear magnetic moments ~1000× larger than observed.',
      },
    ],
    finalBox: 'E_{\\text{required}} \\ge 20\\text{ MeV} \\gg E_{\\beta\\text{ (obs)}} (1\\text{–}4\\text{ MeV}) \\implies \\text{Electrons are created at emission, never pre-existing!}',
  },
  {
    id: 'der-bohr-wheeler',
    unit: 1,
    title: 'Bohr–Wheeler Spontaneous Fission Condition (Z²/A)_crit ≈ 47.8',
    marks: '5M',
    years: 'Model Expected (MSCH202)',
    startEq: 'E_s^0 = a_s A^{2/3}, \\qquad E_c^0 = a_c \\frac{Z^2}{A^{1/3}}',
    steps: [
      {
        label: 'Step 1 (Ellipsoidal Deformation)',
        hint: 'Deform sphere of radius R into volume-preserving ellipsoid with eccentricity ε.',
        content: 'Under small quadrupolar deformation $\\epsilon$ conserving volume ($ab^2 = R^3$), surface area increases while average proton–proton separation increases.',
      },
      {
        label: 'Step 2 (Surface & Coulomb Energy Expansion)',
        hint: 'Remember +2/5 ε² for surface and -1/5 ε² for Coulomb!',
        content: 'Surface energy rises as $E_s = E_s^0\\left(1 + \\frac{2}{5}\\epsilon^2\\right)$, whereas Coulomb repulsion drops as $E_c = E_c^0\\left(1 - \\frac{1}{5}\\epsilon^2\\right)$.',
      },
      {
        label: 'Step 3 (Net Deformation Energy ΔE)',
        hint: 'Factor out (1/5)ε².',
        content: '$\\Delta E = (E_s - E_s^0) + (E_c - E_c^0) = \\frac{1}{5}\\epsilon^2\\left(2 E_s^0 - E_c^0\\right)$.',
      },
      {
        label: 'Step 4 (Zero-Barrier Instability Condition)',
        hint: 'Set ΔE ≤ 0 and plug a_s = 17.8 MeV, a_c = 0.711 MeV.',
        content: 'Spontaneous fission occurs when $\\Delta E \\le 0 \\implies E_c^0 \\ge 2E_s^0 \\implies a_c Z^2 A^{-1/3} \\ge 2 a_s A^{2/3} \\implies \\frac{Z^2}{A} \\ge \\frac{2a_s}{a_c} = \\frac{2(17.8)}{0.711} \\approx 50$ (exact $\\approx 47.8$).',
      },
    ],
    finalBox: '\\left(\\frac{Z^2}{A}\\right)_{\\text{crit}} = \\frac{2 a_s}{a_c} \\approx 47.8\\text{–}50 \\quad (\\text{Fissility } x = \\frac{E_c^0}{2E_s^0} \\ge 1)',
  },
  {
    id: 'der-quadrupole',
    unit: 1,
    title: 'Prove Electric Quadrupole Moment Q = 0 for a Spherical Nucleus',
    marks: '3M',
    years: '2023 (Q8a)',
    startEq: 'Q = \\frac{1}{e}\\int \\rho(\\mathbf{r})(3z^2 - r^2)\\,d\\tau',
    steps: [
      {
        label: 'Step 1 (Spherical Polar Substitution)',
        hint: 'Put z = r cos θ and dτ = r² sin θ dr dθ dφ; note ρ(r) has no angle dependence.',
        content: 'Since $\\rho(\\mathbf{r}) = \\rho(r)$ for a sphere, $3z^2 - r^2 = r^2(3\\cos^2\\theta - 1)$, giving $Q = \\frac{1}{e}\\int_0^R r^4\\rho(r)\\,dr \\int_0^{2\\pi} d\\phi \\int_0^\\pi (3\\cos^2\\theta - 1)\\sin\\theta\\,d\\theta$.',
      },
      {
        label: 'Step 2 (Evaluate θ-Integral via u = cos θ)',
        hint: 'Substitute u = cos θ, du = -sin θ dθ, limits +1 to -1.',
        content: '$\\int_0^\\pi (3\\cos^2\\theta - 1)\\sin\\theta\\,d\\theta = \\int_{-1}^{+1}(3u^2 - 1)\\,du = \\left[u^3 - u\\right]_{-1}^{+1} = (1 - 1) - (-1 + 1) = 0$.',
      },
      {
        label: 'Step 3 (Conditions for Non-Zero Q)',
        hint: 'State BOTH deformation (a ≠ b) AND spin I ≥ 1.',
        content: 'For an ellipsoid of semi-axes $a, b$: $Q = \\frac{2}{5}Z(a^2 - b^2)$ ($Q > 0$ prolate, $Q < 0$ oblate), observable ONLY when nuclear spin $I \\ge 1$.',
      },
    ],
    finalBox: 'Q_{\\text{sphere}} = 0; \\qquad Q_{\\text{ellipsoid}} = \\frac{2}{5}Z(a^2 - b^2) \\text{ for } I \\ge 1',
  },
  {
    id: 'der-rms',
    unit: 1,
    title: 'Derive Root Mean Square (RMS) Nuclear Radius R_rms = √(3/5) R',
    marks: '3M',
    years: 'CHEM7012 Syllabus Core',
    startEq: '\\langle r^2 \\rangle = \\frac{\\int_0^\\infty r^2 \\rho(r)\\,4\\pi r^2\\,dr}{\\int_0^\\infty \\rho(r)\\,4\\pi r^2\\,dr}',
    steps: [
      {
        label: 'Step 1 (Uniform Charge Sphere Assumption)',
        hint: 'Set ρ(r) = ρ₀ for 0 ≤ r ≤ R and 0 for r > R; cancel 4πρ₀.',
        content: 'Cancelling constant $4\\pi\\rho_0$ from numerator and denominator yields $\\langle r^2 \\rangle = \\frac{\\int_0^R r^4\\,dr}{\\int_0^R r^2\\,dr}$.',
      },
      {
        label: 'Step 2 (Integrate & Take Square Root)',
        hint: 'R⁵/5 divided by R³/3 = (3/5)R².',
        content: '$\\langle r^2 \\rangle = \\frac{R^5/5}{R^3/3} = \\frac{3}{5}R^2 \\implies R_{\\text{rms}} = \\sqrt{\\langle r^2 \\rangle} = \\sqrt{\\frac{3}{5}}\\,R \\approx 0.7746\\,R$.',
      },
    ],
    finalBox: 'R_{\\text{rms}} = \\sqrt{\\frac{3}{5}}\\,R \\approx 0.775\\,R \\approx 0.94\\,A^{1/3}\\text{ fm}',
  },
  {
    id: 'der-transient-lag',
    unit: 2,
    title: 'Transient Equilibrium Time-Lag Proof: Show x → 1/λ_B as λ_A/λ_B → 0',
    marks: '3–5M (2× PYQ!)',
    years: '2020 (New Q7), 2023 (Q2b)',
    startEq: 'A_A(t - x) = A_B(t) \\quad \\text{(after transient equilibrium)}',
    steps: [
      {
        label: 'Step 1 (Write Equilibrium Activity Expressions)',
        hint: 'In transient equilibrium, drop e^(-λ_B t) relative to e^(-λ_A t).',
        content: '$A_A(t - x) = A_A^0 e^{-\\lambda_A(t - x)}$ and $A_B(t) = \\frac{\\lambda_B}{\\lambda_B - \\lambda_A} A_A^0 e^{-\\lambda_A t}$.',
      },
      {
        label: 'Step 2 (Cancel Common Factor A_A⁰ e^(-λ_A t))',
        hint: 'Simplify e^(λ_A x) in terms of u = λ_A / λ_B.',
        content: '$e^{\\lambda_A x} = \\frac{\\lambda_B}{\\lambda_B - \\lambda_A} = \\frac{1}{1 - u}$, where $u = \\frac{\\lambda_A}{\\lambda_B} \\ll 1$.',
      },
      {
        label: 'Step 3 (Take ln & Apply Taylor Expansion)',
        hint: 'Use -ln(1 - u) = u + u²/2 + u³/3 + ...',
        content: '$\\lambda_A x = -\\ln(1 - u) = u + \\frac{u^2}{2} + \\frac{u^3}{3} + \\dots$. Divide by $\\lambda_A$ (using $u/\\lambda_A = 1/\\lambda_B$): $x = \\frac{1}{\\lambda_B}\\left(1 + \\frac{u}{2} + \\frac{u^2}{3} + \\dots\\right)$.',
      },
      {
        label: 'Step 4 (Take Limit u → 0)',
        hint: 'All higher powers of u vanish!',
        content: 'As $\\lambda_A/\\lambda_B \\to 0$, $x \\to \\frac{1}{\\lambda_B} = \\tau_B$ (mean life of daughter $B$).',
      },
    ],
    finalBox: '\\lim_{\\lambda_A/\\lambda_B \\to 0} x = \\frac{1}{\\lambda_B} = \\tau_B',
  },
  {
    id: 'der-special-bateman',
    unit: 2,
    title: 'Special Case of Successive Disintegration (λ₁ = λ₂ = λ)',
    marks: '3M',
    years: '2024 (Q2b)',
    startEq: '\\frac{dN_2}{dt} + \\lambda N_2 = \\lambda N_1^0 e^{-\\lambda t}',
    steps: [
      {
        label: 'Step 1 (Multiply by Integrating Factor e^(λt))',
        hint: 'Notice the right-hand side becomes constant λ N₁⁰!',
        content: '$\\frac{d}{dt}\\left(N_2 e^{\\lambda t}\\right) = \\lambda N_1^0 e^{-\\lambda t} \\cdot e^{\\lambda t} = \\lambda N_1^0$.',
      },
      {
        label: 'Step 2 (Integrate with Initial Condition N₂(0) = 0)',
        hint: 'Integral of constant λN₁⁰ from 0 to t is simply λN₁⁰ t.',
        content: '$N_2(t) e^{\\lambda t} = \\lambda N_1^0 t \\implies N_2(t) = \\lambda N_1^0\\,t\\,e^{-\\lambda t}$.',
      },
      {
        label: 'Step 3 (Find Time of Maximum Daughter Activity t_m)',
        hint: 'Differentiate N₂(t) w.r.t. t and set to zero.',
        content: '$\\frac{dN_2}{dt} = \\lambda N_1^0 e^{-\\lambda t}(1 - \\lambda t) = 0 \\implies t_m = \\frac{1}{\\lambda} = \\tau$ (mean life)!',
      },
    ],
    finalBox: 'N_2(t) = \\lambda N_1^0 t e^{-\\lambda t}, \\qquad t_m = \\frac{1}{\\lambda} = \\tau',
  },
  {
    id: 'der-saturation',
    unit: 2,
    title: 'Deduce Saturation Activity Expression in Neutron Activation Analysis (NAA)',
    marks: '5M (2× PYQ!)',
    years: '2021 (Q2), 2024 (Q2a)',
    startEq: '\\frac{dN^*}{dt} = R - \\lambda N^* = N\\sigma\\phi - \\lambda N^*',
    steps: [
      {
        label: 'Step 1 (Separate Variables / Integrating Factor)',
        hint: 'Production rate R = Nσφ is constant during irradiation; decay rate is λN*.',
        content: '$\\frac{dN^*}{R - \\lambda N^*} = dt$. Integrating from $N^*(0) = 0$ to $N^*(t)$: $-\\frac{1}{\\lambda}\\ln\\left(\\frac{R - \\lambda N^*}{R}\\right) = t$.',
      },
      {
        label: 'Step 2 (Solve for Induced Activity A = λN*)',
        hint: 'Exponentiate both sides.',
        content: '$A(t) = \\lambda N^*(t) = N\\sigma\\phi\\left(1 - e^{-\\lambda t}\\right) = A_{\\text{sat}}\\left(1 - e^{-0.693 t / T_{1/2}}\\right)$.',
      },
      {
        label: 'Step 3 (Saturation Limit t ≫ T₁/₂)',
        hint: 'At t = ∞, e^(-λt) → 0; note 50% at 1 half-life, 99% at ~6.6 half-lives.',
        content: 'When $t \\gg T_{1/2}$, $e^{-\\lambda t} \\to 0$ and activity reaches **Saturation Activity** $A_{\\text{sat}} = N\\sigma\\phi$ (production rate = decay rate).',
      },
    ],
    finalBox: 'A(t) = N\\sigma\\phi\\left(1 - e^{-\\lambda t}\\right), \\qquad A_{\\text{sat}} = N\\sigma\\phi',
  },
  {
    id: 'der-positron-threshold',
    unit: 3,
    title: 'Prove Positron (β⁺) Decay Requires Minimum 2m_e c² = 1.022 MeV Threshold',
    marks: '3M (4× PYQ!)',
    years: '2020, 2021, 2023, 2024',
    startEq: '^A_Z X \\longrightarrow {}^A_{Z-1} Y + {}^0_{+1}e + \\nu_e',
    steps: [
      {
        label: 'Step 1 (Write Nuclear Mass Energy Balance)',
        hint: 'Q_{β⁺} = [m_nuc(X) - m_nuc(Y) - m_e] c².',
        content: '$Q_{\\beta^+} = \\left[m_{\\text{nuc}}(X) - m_{\\text{nuc}}(Y) - m_e\\right]c^2$.',
      },
      {
        label: 'Step 2 (Convert Nuclear Masses to Atomic Masses M)',
        hint: 'Use m_nuc(X) = M(X) - Z m_e and m_nuc(Y) = M(Y) - (Z-1) m_e.',
        content: '$m_{\\text{nuc}}(X) - m_{\\text{nuc}}(Y) = [M(X) - Z m_e] - [M(Y) - (Z-1)m_e] = M(X) - M(Y) - m_e$.',
      },
      {
        label: 'Step 3 (Substitute Back into Q)',
        hint: 'Two electron masses appear: -m_e - m_e = -2m_e!',
        content: '$Q_{\\beta^+} = \\left[M(X) - M(Y) - 2m_e\\right]c^2 > 0 \\implies [M(X) - M(Y)]c^2 > 2m_e c^2 = 2(0.511) = 1.022\\text{ MeV}$. (In contrast, $K$-capture needs only $M(X) > M(Y)$!)',
      },
    ],
    finalBox: '[M(X) - M(Y)]c^2 > 2m_e c^2 = 1.022\\text{ MeV}',
  },
  {
    id: 'der-binomial-poisson',
    unit: 4,
    title: 'Derive Poisson Distribution from Binomial Distribution Law',
    marks: '4–8M (3× PYQ!)',
    years: '2022 (Q4), 2024 (Q4)',
    startEq: 'P(n) = \\frac{N!}{n!(N-n)!}\\,p^n (1-p)^{N-n}',
    steps: [
      {
        label: 'Step 1 (Apply Nuclear Counting Approximations)',
        hint: 'State all 3 conditions: N → ∞, p = λt ≪ 1, mean m = Np = finite.',
        content: 'For a radioactive sample counted for $t \\ll T_{1/2}$: $N \\to \\infty$, $p \\ll 1$, and $n \\ll N$, while average count $\\bar{n} = m = Np$ stays constant.',
      },
      {
        label: 'Step 2 (Simplify Factorial Ratio & p^n)',
        hint: 'N! / (N-n)! ≈ Nⁿ so Nⁿ pⁿ = (Np)ⁿ = mⁿ.',
        content: '$\\frac{N!}{(N-n)!} = N(N-1)\\cdots(N-n+1) \\approx N^n \\implies \\frac{N!}{(N-n)!}p^n \\approx (Np)^n = m^n$.',
      },
      {
        label: 'Step 3 (Simplify (1-p)^(N-n) via Exponential Limit)',
        hint: 'Use lim (1 - m/N)^N = e^(-m).',
        content: '$(1 - p)^{N-n} \\approx (1 - p)^N = \\left(1 - \\frac{m}{N}\\right)^N \\xrightarrow{N\\to\\infty} e^{-m}$.',
      },
      {
        label: 'Step 4 (Assemble & State Variance)',
        hint: 'Combine all pieces and note σ = √m.',
        content: '$P(n) = \\frac{m^n e^{-m}}{n!}$, with Mean $= m$, Variance $\\sigma^2 = m$, Standard Deviation $\\sigma = \\sqrt{m}$.',
      },
    ],
    finalBox: 'P(n) = \\frac{m^n e^{-m}}{n!}, \\qquad \\sigma = \\sqrt{m}',
  },
  {
    id: 'der-opt-time',
    unit: 4,
    title: 'Derive Optimum Counting Time Split T_(S+B) / T_B = √(R_(S+B) / R_B)',
    marks: '5M',
    years: 'Model Expected (Syllabus Core)',
    startEq: '\\sigma_{R_S}^2 = \\frac{R_{S+B}}{T_{S+B}} + \\frac{R_B}{T_B}, \\qquad T_{S+B} + T_B = T = \\text{const}',
    steps: [
      {
        label: 'Step 1 (Differentiate Net Rate Variance w.r.t. T_B)',
        hint: 'Set d(σ²)/dT_B = 0 and use dT_(S+B)/dT_B = -1.',
        content: '$\\frac{d(\\sigma_{R_S}^2)}{dT_B} = -\\frac{R_{S+B}}{T_{S+B}^2}\\frac{dT_{S+B}}{dT_B} - \\frac{R_B}{T_B^2} = \\frac{R_{S+B}}{T_{S+B}^2} - \\frac{R_B}{T_B^2} = 0$.',
      },
      {
        label: 'Step 2 (Solve for Optimal Ratio)',
        hint: 'Take square root of both sides.',
        content: '$\\frac{T_{S+B}^2}{T_B^2} = \\frac{R_{S+B}}{R_B} \\implies \\frac{T_{S+B}}{T_B} = \\sqrt{\\frac{R_{S+B}}{R_B}}$.',
      },
    ],
    finalBox: '\\frac{T_{S+B}}{T_B} = \\sqrt{\\frac{R_{S+B}}{R_B}}',
  },
  {
    id: 'der-vandeemter',
    unit: 6,
    title: 'Derive Optimum Flow Velocity (u_opt) & Minimum Plate Height (H_min) from Van Deemter Eq.',
    marks: '5M',
    years: 'Model Expected (MSCH202)',
    startEq: 'H = A + \\frac{B}{u} + C u',
    steps: [
      {
        label: 'Step 1 (First Derivative = 0 for Minimum H)',
        hint: 'Differentiate H with respect to linear velocity u.',
        content: '$\\frac{dH}{du} = 0 - \\frac{B}{u^2} + C = 0 \\implies u_{\\text{opt}}^2 = \\frac{B}{C} \\implies u_{\\text{opt}} = \\sqrt{\\frac{B}{C}}$.',
      },
      {
        label: 'Step 2 (Confirm Minimum via Second Derivative)',
        hint: 'd²H/du² = +2B/u³ > 0.',
        content: '$\\frac{d^2H}{du^2} = \\frac{2B}{u^3} > 0$, confirming a true minimum plate height (maximum column efficiency $N = L/H$).',
      },
      {
        label: 'Step 3 (Substitute u_opt back into H)',
        hint: 'Both B/u_opt and C·u_opt equal √(BC)!',
        content: '$H_{\\min} = A + \\frac{B}{\\sqrt{B/C}} + C\\sqrt{\\frac{B}{C}} = A + \\sqrt{BC} + \\sqrt{BC} = A + 2\\sqrt{BC}$.',
      },
    ],
    finalBox: 'u_{\\text{opt}} = \\sqrt{\\frac{B}{C}}, \\qquad H_{\\min} = A + 2\\sqrt{BC}',
  },
  {
    id: 'der-rock-dating',
    unit: 8,
    title: 'Derive Radiometric Rock-Dating Equation t = (1/λ) ln(1 + N_D / N_P)',
    marks: '5M',
    years: 'Model Expected (MSCH202)',
    startEq: 'N_P(t) = N_P^0 e^{-\\lambda t}, \\qquad N_D(t) = N_P^0 - N_P(t)',
    steps: [
      {
        label: 'Step 1 (Eliminate Unknown Initial Parent N_P⁰)',
        hint: 'Since N_P⁰ = N_P e^(λt), substitute into N_D = N_P⁰ - N_P.',
        content: '$N_D = N_P e^{\\lambda t} - N_P = N_P\\left(e^{\\lambda t} - 1\\right)$.',
      },
      {
        label: 'Step 2 (Isolate e^(λt) and Take Natural Log)',
        hint: 'Divide by N_P, add 1, then take ln.',
        content: '$e^{\\lambda t} = 1 + \\frac{N_D}{N_P} \\implies t = \\frac{1}{\\lambda}\\ln\\left(1 + \\frac{N_D}{N_P}\\right) = \\frac{T_{1/2}}{0.69315}\\ln\\left(1 + \\frac{N_D}{N_P}\\right)$.',
      },
    ],
    finalBox: 't = \\frac{1}{\\lambda}\\ln\\left(1 + \\frac{N_D}{N_P}\\right)',
  },
  {
    id: 'der-cherenkov',
    unit: 3,
    title: 'Derive Cherenkov Radiation Cone Angle cos θ = 1 / (β n)',
    marks: '5M',
    years: 'Model Expected (Syllabus Core)',
    startEq: 'v > \\frac{c}{n} \\quad (\\text{where } \\beta = v/c)',
    steps: [
      {
        label: 'Step 1 (Huygens Wavefront Geometry in Time Δt)',
        hint: 'Particle moves distance v·Δt while emitted light wave travels (c/n)·Δt.',
        content: 'In time $\\Delta t$, the charged particle travels distance $AB = v\\,\\Delta t$ while the spherical electromagnetic wavefront expands to radius $AC = \\frac{c}{n}\\,\\Delta t$.',
      },
      {
        label: 'Step 2 (Construct Right Triangle ABC)',
        hint: 'cos θ = adjacent / hypotenuse = AC / AB.',
        content: '$\\cos\\theta = \\frac{AC}{AB} = \\frac{(c/n)\\Delta t}{v\\Delta t} = \\frac{c}{nv} = \\frac{1}{\\beta n}$, requiring $\\beta > 1/n$ for coherent blue emission.',
      },
    ],
    finalBox: '\\cos\\theta = \\frac{1}{\\beta n}, \\qquad \\beta_{\\text{threshold}} = \\frac{1}{n}',
  },
];

/* ================= 11 DYNAMIC CHANGED-NUMBERS NUMERICAL GENERATORS ================= */
export interface GeneratedNumerical {
  title: string;
  unit: number;
  marks: string;
  problem: string;
  steps: string[];
  finalAnswer: string;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const NUMERICAL_GENERATORS: { id: string; label: string; unit: number; generate: () => GeneratedNumerical }[] = [
  {
    id: 'num-dmin',
    label: 'Closest Distance of Approach (d_min)',
    unit: 1,
    generate: () => {
      const target = pick([
        { name: 'Gold (Au)', Z: 79 },
        { name: 'Platinum (Pt)', Z: 78 },
        { name: 'Silver (Ag)', Z: 47 },
        { name: 'Copper (Cu)', Z: 29 },
        { name: 'Lead (Pb)', Z: 82 },
      ]);
      const E = pick([4.5, 5.0, 5.5, 6.0, 7.2, 8.0]);
      const d = (2.88 * target.Z) / E;
      return {
        title: 'Closest Distance of Approach (Burdwan 2024 Q8a Type)',
        unit: 1,
        marks: '2M',
        problem: `Calculate the closest distance of approach ($d_{\\min}$) of an $\\alpha$-particle of kinetic energy $${E.toFixed(1)}\\text{ MeV}$ approaching a ${target.name} nucleus ($Z = ${target.Z}$) head-on.`,
        steps: [
          `At closest approach, kinetic energy equals Coulomb potential energy: $d_{\\min} = \\frac{2 Z e^2}{4\\pi\\varepsilon_0 E} = \\frac{2.88\\,Z}{E\\text{ (MeV)}}\\text{ fm}$.`,
          `Substitute $Z = ${target.Z}$ and $E = ${E.toFixed(1)}\\text{ MeV}$: $d_{\\min} = \\frac{2.88 \\times ${target.Z}}{${E.toFixed(1)}} = ${d.toFixed(2)}\\text{ fm}$.`,
        ],
        finalAnswer: `d_{\\min} = ${d.toFixed(2)}\\text{ fm} = ${(d * 1e-15).toExponential(2)}\\text{ m}`,
      };
    },
  },
  {
    id: 'num-rutherford',
    label: 'Rutherford Head-On Scattering Fraction (3× PYQ!)',
    unit: 1,
    generate: () => {
      const E = pick([4.5, 5.0, 5.5, 6.0, 6.5]);
      const r = pick([8.0, 10.0, 12.0, 15.0]);
      const t = 1e-5;
      const n = (19.8 * 6.022e23) / 197;
      const dminCm = ((2.88 * 79) / E) * 1e-13;
      const f = ((n * t) / (r * r)) * Math.pow(dminCm / 4, 2);
      return {
        title: 'Rutherford Head-On Fraction per cm² (Burdwan 2020 & 2023 Type)',
        unit: 1,
        marks: '3M',
        problem: `What fraction of $\\alpha$-particles of energy $${E.toFixed(1)}\\text{ MeV}$ will be registered per $\\text{cm}^2$ on a screen $${r.toFixed(1)}\\text{ cm}$ away from a gold ($^{197}_{79}\\text{Au}$, $\\rho = 19.8\\text{ g cm}^{-3}$) foil of thickness $1\\times 10^{-5}\\text{ cm}$ for a head-on collision ($\\theta = 180^\\circ$)?`,
        steps: [
          `Number density $n = \\frac{19.8 \\times 6.022\\times 10^{23}}{197} = 6.053\\times 10^{22}\\text{ cm}^{-3} \\implies nt = 6.053\\times 10^{17}\\text{ cm}^{-2}$.`,
          `$d_{\\min} = \\frac{2.88\\times 79}{${E.toFixed(1)}}\\times 10^{-13}\\text{ cm} = ${dminCm.toExponential(3)}\\text{ cm} \\implies (d_{\\min}/4)^2 = ${Math.pow(dminCm / 4, 2).toExponential(3)}\\text{ cm}^2$.`,
          `$f = \\frac{nt}{r^2}\\left(\\frac{d_{\\min}}{4}\\right)^2 = \\frac{6.053\\times 10^{17}}{(${r.toFixed(1)})^2} \\times ${Math.pow(dminCm / 4, 2).toExponential(3)} = ${f.toExponential(2)}\\text{ cm}^{-2}$.`,
        ],
        finalAnswer: `f = ${f.toExponential(2)}\\text{ cm}^{-2}`,
      };
    },
  },
  {
    id: 'num-transient',
    label: 'Transient Equilibrium Peak Time t_m & A₂(t_m)',
    unit: 2,
    generate: () => {
      const pair = pick([
        { p: '^{99}\\text{Mo}', d: '^{99\\text{m}}\\text{Tc}', T1: 66, T2: 6, unit: 'h' },
        { p: '^{140}\\text{Ba}', d: '^{140}\\text{La}', T1: 12.8, T2: 1.68, unit: 'd' },
        { p: '^{132}\\text{Te}', d: '^{132}\\text{I}', T1: 78, T2: 2.3, unit: 'h' },
      ]);
      const A0 = pick([2.0, 4.0, 5.0, 8.0, 10.0]);
      const l1 = Math.LN2 / pair.T1;
      const l2 = Math.LN2 / pair.T2;
      const tm = Math.log(l2 / l1) / (l2 - l1);
      const A2m = A0 * Math.exp(-l1 * tm);
      return {
        title: 'Transient Peak Time & Daughter Activity (Burdwan 2020 & 2022 Type)',
        unit: 2,
        marks: '5M',
        problem: `For $${pair.p} \\xrightarrow{${pair.T1}\\text{ ${pair.unit}}} ${pair.d} \\xrightarrow{${pair.T2}\\text{ ${pair.unit}}} \\text{Stable}$, find the time $t_m$ of maximum daughter activity and calculate $A_2(t_m)$ if initial parent activity is $${A0.toFixed(1)}\\text{ mCi}$.`,
        steps: [
          `$\\lambda_1 = \\frac{0.69315}{${pair.T1}} = ${l1.toFixed(5)}\\text{ ${pair.unit}}^{-1}$, $\\lambda_2 = \\frac{0.69315}{${pair.T2}} = ${l2.toFixed(5)}\\text{ ${pair.unit}}^{-1}$.`,
          `$t_m = \\frac{1}{\\lambda_2 - \\lambda_1}\\ln\\left(\\frac{\\lambda_2}{\\lambda_1}\\right) = \\frac{\\ln(${(l2 / l1).toFixed(2)})}{${(l2 - l1).toFixed(5)}} = ${tm.toFixed(2)}\\text{ ${pair.unit}}$.`,
          `At peak $t_m$, $A_2(t_m) = A_1^0 e^{-\\lambda_1 t_m} = ${A0.toFixed(1)} \\times e^{-(${l1.toFixed(5)})(${tm.toFixed(2)})} = ${A2m.toFixed(2)}\\text{ mCi}$.`,
        ],
        finalAnswer: `t_m = ${tm.toFixed(2)}\\text{ ${pair.unit}}, \\qquad A_2(t_m) = ${A2m.toFixed(2)}\\text{ mCi}`,
      };
    },
  },
  {
    id: 'num-naa',
    label: 'Comparator Neutron Activation Analysis (NAA)',
    unit: 2,
    generate: () => {
      const mStd = pick([8.0, 10.5, 12.0, 15.0]);
      const AStd = pick([4200, 5600, 6400, 8000]);
      const ASmp = pick([2100, 3150, 4800, 5200]);
      const mSmp = (mStd * ASmp) / AStd;
      return {
        title: 'Comparator NAA Unknown Mass (Burdwan 2020 & 2023 Type)',
        unit: 2,
        marks: '3–5M',
        problem: `A standard containing $${mStd.toFixed(1)}\\ \\mu\\text{g}$ of aluminium and an unknown rock sample are irradiated identically in a thermal neutron flux. At the same decay time, the $^{28}\\text{Al}$ activity of the standard is $${AStd}\\text{ cpm}$ and that of the sample is $${ASmp}\\text{ cpm}$. Calculate the mass of Al in the sample.`,
        steps: [
          `Under identical flux, irradiation time, and cooling time: $\\frac{m_{\\text{sample}}}{m_{\\text{std}}} = \\frac{A_{\\text{sample}}}{A_{\\text{std}}}$.`,
          `$m_{\\text{sample}} = ${mStd.toFixed(1)}\\ \\mu\\text{g} \\times \\frac{${ASmp}}{${AStd}} = ${mSmp.toFixed(2)}\\ \\mu\\text{g}$.`,
        ],
        finalAnswer: `m_{\\text{Al}} = ${mSmp.toFixed(2)}\\ \\mu\\text{g}`,
      };
    },
  },
  {
    id: 'num-counting-opt',
    label: 'Optimal Counting Time Allocation (Unit 4)',
    unit: 4,
    generate: () => {
      const Rsb = pick([180, 250, 360, 400]);
      const Rb = pick([20, 25, 40, 50]);
      const T = pick([30, 40, 60]);
      const ratio = Math.sqrt(Rsb / Rb);
      const Tb = T / (1 + ratio);
      const Tsb = T - Tb;
      const sig = Math.sqrt(Rsb / Tsb + Rb / Tb);
      return {
        title: 'Optimal Counting Time Split & Net Rate Error (Unit 4)',
        unit: 4,
        marks: '5M',
        problem: `A sample + background gives gross count rate $R_{S+B} = ${Rsb}\\text{ cpm}$ and background alone gives $R_B = ${Rb}\\text{ cpm}$. If total available counting time is $T = ${T}\\text{ min}$, find the optimum times $T_{S+B}$ and $T_B$ and the minimum standard deviation $\\sigma_{R_S}$.`,
        steps: [
          `$\\frac{T_{S+B}}{T_B} = \\sqrt{\\frac{R_{S+B}}{R_B}} = \\sqrt{\\frac{${Rsb}}{${Rb}}} = ${ratio.toFixed(3)}$.`,
          `Since $T_{S+B} + T_B = ${T}\\text{ min}$, $T_B = \\frac{${T}}{1 + ${ratio.toFixed(3)}} = ${Tb.toFixed(2)}\\text{ min}$ and $T_{S+B} = ${Tsb.toFixed(2)}\\text{ min}$.`,
          `$\\sigma_{R_S} = \\sqrt{\\frac{${Rsb}}{${Tsb.toFixed(2)}} + \\frac{${Rb}}{${Tb.toFixed(2)}}} = ${sig.toFixed(2)}\\text{ cpm}$ on net rate $R_S = ${Rsb - Rb}\\text{ cpm}$.`,
        ],
        finalAnswer: `T_{S+B} = ${Tsb.toFixed(2)}\\text{ min},\\ T_B = ${Tb.toFixed(2)}\\text{ min},\\ R_S = ${Rsb - Rb} \\pm ${sig.toFixed(2)}\\text{ cpm}`,
      };
    },
  },
  {
    id: 'num-tga-oxalate',
    label: 'TGA CaC₂O₄·H₂O 3-Step Mass Losses (3× PYQ!)',
    unit: 5,
    generate: () => {
      const m0 = pick([15, 20, 25, 30, 50]);
      const l1 = (m0 * 18) / 146;
      const l2 = (m0 * 28) / 146;
      const l3 = (m0 * 44) / 146;
      const cao = (m0 * 56) / 146;
      return {
        title: 'TGA Stoichiometric Mass Loss of CaC₂O₄·H₂O (Burdwan 2021, 2022, 2024 Type)',
        unit: 5,
        marks: '5M',
        problem: `Calculate the exact weight loss (in mg) at each of the three TGA decomposition stages and the final $\\text{CaO}$ residue mass when $${m0}\\text{ mg}$ of $\\text{CaC}_2\\text{O}_4\\cdot\\text{H}_2\\text{O}$ (FW $= 146$) is heated from $25^\\circ\\text{C}$ to $950^\\circ\\text{C}$.`,
        steps: [
          `Stage I ($100\\text{–}250^\\circ\\text{C}$, $-\\text{H}_2\\text{O}$, MW $18$): $\\frac{18}{146}\\times ${m0} = ${l1.toFixed(2)}\\text{ mg}$ ($12.33\\%$).`,
          `Stage II ($400\\text{–}500^\\circ\\text{C}$, $-\\text{CO}$, MW $28$): $\\frac{28}{146}\\times ${m0} = ${l2.toFixed(2)}\\text{ mg}$ ($19.18\\%$).`,
          `Stage III ($700\\text{–}850^\\circ\\text{C}$, $-\\text{CO}_2$, MW $44$): $\\frac{44}{146}\\times ${m0} = ${l3.toFixed(2)}\\text{ mg}$ ($30.14\\%$).`,
          `Final $\\text{CaO}$ Residue ($>850^\\circ\\text{C}$, MW $56$): $\\frac{56}{146}\\times ${m0} = ${cao.toFixed(2)}\\text{ mg}$ ($38.36\\%$).`,
        ],
        finalAnswer: `\\Delta m_1=${l1.toFixed(2)}\\text{ mg},\\ \\Delta m_2=${l2.toFixed(2)}\\text{ mg},\\ \\Delta m_3=${l3.toFixed(2)}\\text{ mg},\\ \\text{CaO}=${cao.toFixed(2)}\\text{ mg}`,
      };
    },
  },
  {
    id: 'num-tga-carbonate',
    label: 'TGA Mixture Analysis: CaCO₃ + MgCO₃ (2× PYQ!)',
    unit: 5,
    generate: () => {
      const w1 = pick([4.4, 6.6, 8.8, 11.0]);
      const w2 = pick([8.8, 13.2, 17.6, 22.0]);
      const mMg = (w1 * 24.31) / 44.0;
      const mCa = (w2 * 40.08) / 44.0;
      return {
        title: 'Simultaneous Ca²⁺ & Mg²⁺ from Carbonate Mixture (Burdwan 2024 Type)',
        unit: 5,
        marks: '3M',
        problem: `A dolomite mixture of $\\text{MgCO}_3$ and $\\text{CaCO}_3$ loses $w_1 = ${w1.toFixed(1)}\\text{ mg}$ of $\\text{CO}_2$ between $350\\text{–}550^\\circ\\text{C}$ and $w_2 = ${w2.toFixed(1)}\\text{ mg}$ of $\\text{CO}_2$ between $650\\text{–}900^\\circ\\text{C}$. Calculate the masses of $\\text{Mg}^{2+}$ and $\\text{Ca}^{2+}$ present.`,
        steps: [
          `Step 1 ($350\\text{–}550^\\circ\\text{C}$, $\\text{MgCO}_3 \\to \\text{MgO} + \\text{CO}_2$): $m(\\text{Mg}^{2+}) = ${w1.toFixed(1)} \\times \\frac{24.31}{44.0} = ${mMg.toFixed(2)}\\text{ mg}$.`,
          `Step 2 ($650\\text{–}900^\\circ\\text{C}$, $\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2$): $m(\\text{Ca}^{2+}) = ${w2.toFixed(1)} \\times \\frac{40.08}{44.0} = ${mCa.toFixed(2)}\\text{ mg}$.`,
        ],
        finalAnswer: `m(\\text{Mg}^{2+}) = ${mMg.toFixed(2)}\\text{ mg}, \\qquad m(\\text{Ca}^{2+}) = ${mCa.toFixed(2)}\\text{ mg}`,
      };
    },
  },
  {
    id: 'num-vandeemter',
    label: 'Van Deemter Optimum Velocity & Plate Height',
    unit: 6,
    generate: () => {
      const A = pick([0.3, 0.4, 0.5, 0.6]);
      const B = pick([1.8, 2.0, 2.5, 3.2]);
      const C = pick([0.04, 0.05, 0.08, 0.1]);
      const uOpt = Math.sqrt(B / C);
      const hMin = A + 2 * Math.sqrt(B * C);
      return {
        title: 'Van Deemter Optimization (Unit 6 Model Numerical)',
        unit: 6,
        marks: '4M',
        problem: `For a packed chromatography column with $A = ${A.toFixed(2)}\\text{ mm}$, $B = ${B.toFixed(1)}\\text{ mm cm s}^{-1}$, and $C = ${C.toFixed(2)}\\text{ mm s cm}^{-1}$, calculate the optimum mobile phase velocity $u_{\\text{opt}}$ and minimum plate height $H_{\\min}$.`,
        steps: [
          `$u_{\\text{opt}} = \\sqrt{\\frac{B}{C}} = \\sqrt{\\frac{${B.toFixed(1)}}{${C.toFixed(2)}}} = ${uOpt.toFixed(2)}\\text{ cm s}^{-1}$.`,
          `$H_{\\min} = A + 2\\sqrt{BC} = ${A.toFixed(2)} + 2\\sqrt{${B.toFixed(1)} \\times ${C.toFixed(2)}} = ${hMin.toFixed(3)}\\text{ mm}$.`,
        ],
        finalAnswer: `u_{\\text{opt}} = ${uOpt.toFixed(2)}\\text{ cm s}^{-1}, \\qquad H_{\\min} = ${hMin.toFixed(3)}\\text{ mm}`,
      };
    },
  },
  {
    id: 'num-chrom-res',
    label: 'Chromatography Resolution (R_s), k′, α & Plates N',
    unit: 6,
    generate: () => {
      const tM = pick([1.0, 1.2, 1.5]);
      const t1 = +(tM + pick([4.0, 5.2, 6.4])).toFixed(2);
      const t2 = +(t1 + pick([1.2, 1.6, 2.0])).toFixed(2);
      const w1 = pick([0.6, 0.8]);
      const w2 = +(w1 + 0.1).toFixed(2);
      const k1 = (t1 - tM) / tM;
      const k2 = (t2 - tM) / tM;
      const alpha = k2 / k1;
      const Rs = (2 * (t2 - t1)) / (w1 + w2);
      const N2 = 16 * Math.pow(t2 / w2, 2);
      return {
        title: 'Column Resolution, Capacity Factor & Plate Number (Unit 6)',
        unit: 6,
        marks: '5M',
        problem: `An unretained solute elutes at $t_M = ${tM.toFixed(1)}\\text{ min}$. Two analytes elute at $t_{R1} = ${t1}\\text{ min}$ ($W_1 = ${w1}\\text{ min}$) and $t_{R2} = ${t2}\\text{ min}$ ($W_2 = ${w2}\\text{ min}$). Compute $k'_1, k'_2, \\alpha, N_2$, and resolution $R_s$.`,
        steps: [
          `$k'_1 = \\frac{${t1}-${tM}}{${tM}} = ${k1.toFixed(2)}$, $k'_2 = \\frac{${t2}-${tM}}{${tM}} = ${k2.toFixed(2)}$, selectivity $\\alpha = \\frac{k'_2}{k'_1} = ${alpha.toFixed(3)}$.`,
          `$N_2 = 16\\left(\\frac{t_{R2}}{W_2}\\right)^2 = 16\\left(\\frac{${t2}}{${w2}}\\right)^2 = ${Math.round(N2)}\\text{ plates}$.`,
          `$R_s = \\frac{2(t_{R2} - t_{R1})}{W_1 + W_2} = \\frac{2(${(t2 - t1).toFixed(2)})}{${(w1 + w2).toFixed(2)}} = ${Rs.toFixed(2)}$ (${Rs >= 1.5 ? 'Baseline resolved!' : 'Incomplete resolution < 1.5'}).`,
        ],
        finalAnswer: `\\alpha = ${alpha.toFixed(3)},\\ N_2 = ${Math.round(N2)},\\ R_s = ${Rs.toFixed(2)}`,
      };
    },
  },
  {
    id: 'num-rock-age',
    label: 'Radiometric Zircon Rock Dating (U–Pb)',
    unit: 8,
    generate: () => {
      const ratio = pick([0.15, 0.25, 0.35, 0.5, 0.8]);
      const T = 4.468; // Ga for U-238
      const age = (T / Math.LN2) * Math.log(1 + ratio);
      return {
        title: 'Radiometric $^{238}\\text{U} \\to {}^{206}\\text{Pb}$ Rock Dating (Unit 8)',
        unit: 8,
        marks: '4M',
        problem: `A zircon mineral grain shows an atomic ratio $^{206}\\text{Pb} / {}^{238}\\text{U} = ${ratio.toFixed(2)}$ (assuming zero initial radiogenic lead). Given $T_{1/2}(^{238}\\text{U}) = 4.468\\times 10^9\\text{ years}$, calculate the age of the rock.`,
        steps: [
          `Decay constant $\\lambda = \\frac{0.69315}{4.468\\times 10^9\\text{ yr}} = 1.551\\times 10^{-10}\\text{ yr}^{-1}$.`,
          `$t = \\frac{1}{\\lambda}\\ln\\left(1 + \\frac{N_D}{N_P}\\right) = \\frac{4.468\\times 10^9}{0.69315}\\ln(1 + ${ratio.toFixed(2)}) = ${age.toFixed(3)}\\times 10^9\\text{ years}$.`,
        ],
        finalAnswer: `t = ${age.toFixed(3)}\\text{ billion years (Ga)}`,
      };
    },
  },
  {
    id: 'num-mirror-radius',
    label: 'Mirror-Nuclei Coulomb Radius (Unit 1)',
    unit: 1,
    generate: () => {
      const pair = pick([
        { label: '$^7\\text{Li} - {}^7\\text{Be}$', A: 7, dE: 1.644 },
        { label: '$^{13}\\text{C} - {}^{13}\\text{N}$', A: 13, dE: 3.003 },
        { label: '$^{15}\\text{N} - {}^{15}\\text{O}$', A: 15, dE: 3.537 },
      ]);
      const R = (0.6 * 1.44 * pair.A) / pair.dE;
      const R0 = R / Math.cbrt(pair.A);
      return {
        title: 'Mirror-Pair Nuclear Radius Constant R₀ (Burdwan 2021 Q1 Type)',
        unit: 1,
        marks: '3M',
        problem: `For the mirror isobar pair ${pair.label} ($A = ${pair.A}$), the experimental Coulomb energy difference is $\\Delta E_c = ${pair.dE}\\text{ MeV}$. Estimate the nuclear radius $R$ and radius constant $R_0$.`,
        steps: [
          `Formula for mirror nuclei ($Z_2 = Z_1 + 1$, $2Z_1 + 1 = A$): $\\Delta E_c = \\frac{3}{5}\\frac{e^2}{4\\pi\\varepsilon_0}\\frac{A}{R} = \\frac{0.6 \\times 1.44\\,A}{R}$.`,
          `$R = \\frac{0.6 \\times 1.44 \\times ${pair.A}}{${pair.dE}} = ${R.toFixed(2)}\\text{ fm}$, giving $R_0 = \\frac{R}{A^{1/3}} = \\frac{${R.toFixed(2)}}{${Math.cbrt(pair.A).toFixed(3)}} = ${R0.toFixed(2)}\\text{ fm}$.`,
        ],
        finalAnswer: `R = ${R.toFixed(2)}\\text{ fm}, \\qquad R_0 = ${R0.toFixed(2)}\\text{ fm}`,
      };
    },
  },
];

/* ================= 4-DECK SUBJECTIVE RECALL CARDS ================= */
export interface RecallCard {
  id: string;
  deck: 'why' | 'formulas' | 'differences' | 'reactions';
  unit: number;
  marks: string;
  front: string;
  back: string;
}

export const SUBJECTIVE_RECALL_CARDS: RecallCard[] = [
  // Deck 1: 2–3M "Why / Give Reason"
  {
    id: 'rc-1',
    deck: 'why',
    unit: 1,
    marks: '2M (3× PYQ)',
    front: 'Why cannot coal be used as a nuclear fuel?',
    back: 'Coal burns via **chemical combustion** ($\\text{C}+\\text{O}_2\\to\\text{CO}_2$), releasing only $\\sim 4\\text{ eV/atom}$ from outer valence electrons. Its $^{12}\\text{C}$ nucleus is **doubly stable** near the $B/A$ peak ($7.68\\text{ MeV/nucleon}$) and cannot undergo exothermic fission ($A$ too small) or low-$T$ fusion (high Coulomb barrier).',
  },
  {
    id: 'rc-2',
    deck: 'why',
    unit: 1,
    marks: '2M (3× PYQ)',
    front: 'Why is the (4n + 1) radioactive series called the "artificial" series?',
    back: 'Its longest-lived member $^{237}\\text{Np}$ has $T_{1/2} = 2.14\\times 10^6\\text{ yr}$, which is **2,000× shorter than the Earth\'s age ($4.5\\times 10^9\\text{ yr}$)**. Every primordial atom decayed away long ago; it exists today only when artificially synthesized in nuclear reactors.',
  },
  {
    id: 'rc-3',
    deck: 'why',
    unit: 1,
    marks: '3M (2× PYQ)',
    front: 'Why does ²³⁸U emit α-particles rather than single protons or neutrons?',
    back: 'Because $^{4}\\text{He}$ has an extraordinarily high binding energy (**$28.3\\text{ MeV}$**, $7.07\\text{ MeV/nucleon}$), making $\\alpha$-emission **exothermic ($Q_\\alpha = +4.27\\text{ MeV} > 0$)**, whereas emitting a free proton or neutron is **endothermic ($Q < 0$)**.',
  },
  {
    id: 'rc-4',
    deck: 'why',
    unit: 1,
    marks: '3M',
    front: 'Why is there no stable odd–odd nucleus after ¹⁴N?',
    back: 'For even-$A$ isobars, the SEMF pairing term splits the mass parabola into two curves separated by $2\\delta$: **odd–odd nuclei sit on the upper curve** and always have a lower-energy **even–even neighbour** on the lower curve accessible via $\\beta^-$ or $\\beta^+/\\text{EC}$ decay!',
  },
  {
    id: 'rc-5',
    deck: 'why',
    unit: 1,
    marks: '3M',
    front: 'Why does ²³⁵U fission with slow thermal neutrons whereas ²³⁸U needs fast neutrons?',
    back: 'Capturing a thermal neutron converts $^{235}\\text{U}$ into **even–even** $^{236}\\text{U}^*$, gaining pairing bonus $B_n = 6.5\\text{ MeV} > E_f (5.7\\text{ MeV})$. $^{238}\\text{U}$ forms **even–odd** $^{239}\\text{U}^*$ with $B_n = 4.8\\text{ MeV} < E_f (6.2\\text{ MeV})$, needing $\\ge 1.4\\text{ MeV}$ fast neutrons.',
  },
  {
    id: 'rc-6',
    deck: 'why',
    unit: 3,
    marks: '3M (3× PYQ)',
    front: 'Why do neutrons penetrate thick Lead easily yet get stopped by Water or Paraffin?',
    back: 'Neutrons are **electrically uncharged**, so they experience zero Coulomb ionization with Lead\'s electrons and bounce elastically off heavy Pb nuclei with tiny energy loss. In hydrogen-rich **Water/Paraffin**, equal-mass $^1\\text{H}$ protons absorb up to **100% of neutron kinetic energy** in a single head-on collision!',
  },
  {
    id: 'rc-7',
    deck: 'why',
    unit: 5,
    marks: '3M (3× PYQ)',
    front: 'Why does AgNO₃ melt at 212°C yet show a completely flat TGA line up to 473°C?',
    back: 'TGA measures **mass change** only. Melting is a pure solid→liquid phase transition with **zero gas evolution** ($\\Delta m = 0$), so it appears as an endothermic peak on **DTA**, NOT a step on TGA!',
  },
  {
    id: 'rc-8',
    deck: 'why',
    unit: 5,
    marks: '3M',
    front: 'Why does MgCO₃ decompose much earlier (350–550°C) than CaCO₃ (650–900°C) in TGA?',
    back: '$\\text{Mg}^{2+}$ has a smaller ionic radius and higher **charge density / polarizing power** than $\\text{Ca}^{2+}$, distorting the $\\text{CO}_3^{2-}$ electron cloud strongly and weakening the C–O bond to release $\\text{CO}_2$ earlier.',
  },
  {
    id: 'rc-9',
    deck: 'why',
    unit: 7,
    marks: '2M (3× PYQ)',
    front: 'What is the latest glass technology for HLW immobilization and why is it superior?',
    back: '**Lead Iron Phosphate (LIP) Glass** — its aqueous corrosion/leaching rate is **$100\\text{–}1000\\times$ lower** than traditional borosilicate glass, melts at lower temperature ($\\sim 800\\text{–}1050^\\circ\\text{C}$ reducing $^{137}\\text{Cs}$ volatilization), and dissolves actinides cleanly.',
  },
  {
    id: 'rc-10',
    deck: 'why',
    unit: 8,
    marks: '3M',
    front: 'Why did Ray Davis\'s Homestake ³⁷Cl experiment detect only 1/3 of predicted solar neutrinos?',
    back: 'Solar core fusion produces only **electron neutrinos ($\\nu_e$)**, and $^{37}\\text{Cl}$ detects ONLY $\\nu_e$. En route to Earth, **Neutrino Oscillation** (MSW effect) converts ~2/3 of $\\nu_e$ into $\\nu_\\mu$ and $\\nu_\\tau$ — later proved by SNO heavy-water ($\\text{D}_2\\text{O}$) neutral-current detection!',
  },
  // Deck 2: Exact Formulas & Constants
  {
    id: 'rc-f1',
    deck: 'formulas',
    unit: 1,
    marks: '5M',
    front: 'Bethe–Weizsäcker SEMF with all 5 numerical constants',
    back: '$$B(Z,A) = 15.75A - 17.8A^{2/3} - 0.711\\frac{Z(Z-1)}{A^{1/3}} - 23.7\\frac{(A-2Z)^2}{A} \\pm \\frac{11.18}{A^{1/2}}\\text{ MeV}$$',
  },
  {
    id: 'rc-f2',
    deck: 'formulas',
    unit: 1,
    marks: '2–3M',
    front: 'Closest Approach d_min & Head-On Rutherford Fraction f_180°',
    back: '$$d_{\\min} = \\frac{2.88\\,Z}{E\\text{ (MeV)}}\\text{ fm}, \\qquad f_{180^\\circ} = \\frac{n\\,t}{r^2}\\left(\\frac{d_{\\min}}{4}\\right)^2$$',
  },
  {
    id: 'rc-f3',
    deck: 'formulas',
    unit: 2,
    marks: '3–5M',
    front: 'Bateman Transient Equilibrium Activity Ratio & Peak Time t_m',
    back: '$$A_2(t) = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1}A_1(t), \\qquad t_m = \\frac{1}{\\lambda_2 - \\lambda_1}\\ln\\left(\\frac{\\lambda_2}{\\lambda_1}\\right)$$',
  },
  {
    id: 'rc-f4',
    deck: 'formulas',
    unit: 3,
    marks: '3M',
    front: 'Bethe–Bloch Stopping Power Proportionality & Gamma Exponential Attenuation',
    back: '$$-\\frac{dE}{dx} \\propto \\frac{z^2 Z_{\\text{med}}}{v^2}, \\qquad I = I_0 e^{-\\mu x}, \\qquad x_{1/2} = \\frac{0.693}{\\mu}$$',
  },
  {
    id: 'rc-f5',
    deck: 'formulas',
    unit: 4,
    marks: '4–5M',
    front: 'Poisson Distribution Law & Optimal Counting Time Split',
    back: '$$P(n) = \\frac{m^n e^{-m}}{n!}\\ (\\sigma = \\sqrt{m}), \\qquad \\frac{T_{S+B}}{T_B} = \\sqrt{\\frac{R_{S+B}}{R_B}}$$',
  },
  {
    id: 'rc-f6',
    deck: 'formulas',
    unit: 6,
    marks: '5M',
    front: 'Van Deemter Equation, u_opt, H_min & Purnell Resolution Equation',
    back: '$$H = A + \\frac{B}{u} + Cu,\\quad u_{\\text{opt}} = \\sqrt{\\frac{B}{C}},\\quad R_s = \\frac{\\sqrt{N}}{4}\\left(\\frac{\\alpha-1}{\\alpha}\\right)\\left(\\frac{k\'_2}{1+k\'_2}\\right)$$',
  },
  // Deck 3: "State Differences Between..."
  {
    id: 'rc-d1',
    deck: 'differences',
    unit: 2,
    marks: '2M (PYQ 2023)',
    front: 'Differentiate Secular vs. Transient Radioactive Equilibrium (4 points)',
    back: '1. **Condition:** Secular $T_1 \\gg T_2$ ($\\lambda_1 \\ll \\lambda_2$); Transient $T_1 > T_2$ moderately ($\\lambda_1 < \\lambda_2$). 2. **Ratio:** Secular $A_2 = A_1$; Transient $A_2 > A_1$. 3. **Total Activity:** Secular nearly constant; Transient decays with parent $T_1$. 4. **Examples:** $^{226}\\text{Ra}\\to{}^{222}\\text{Rn}$ vs. $^{99}\\text{Mo}\\to{}^{99m}\\text{Tc}$.',
  },
  {
    id: 'rc-d2',
    deck: 'differences',
    unit: 3,
    marks: '2M (2× PYQ)',
    front: 'Differentiate X-rays vs. γ-rays (3 exam points)',
    back: '1. **Origin:** X-rays come from **atomic electron-shell transitions / bremsstrahlung**; $\\gamma$-rays come from **excited atomic nuclei**. 2. **Energy:** X-rays $\\sim 0.1\\text{–}100\\text{ keV}$; $\\gamma$-rays typically $100\\text{ keV–several MeV}$. 3. **Penetration:** $\\gamma$-rays are generally more penetrating (both are EM photons of identical nature at equal wavelength).',
  },
  {
    id: 'rc-d3',
    deck: 'differences',
    unit: 6,
    marks: '4M',
    front: 'Compare Normal-Phase (NP-HPLC) vs. Reversed-Phase (RP-HPLC)',
    back: '**NP-HPLC:** Polar stationary phase (bare silica) + Non-polar mobile phase (hexane) → **non-polar elutes first**. **RP-HPLC (80% of labs):** Non-polar C18 stationary phase + Polar mobile phase (MeOH/ACN + water) → **polar elutes first**; faster equilibration and water-compatible.',
  },
  {
    id: 'rc-d4',
    deck: 'differences',
    unit: 7,
    marks: '3–4M (3× PYQ)',
    front: 'Compare Chemical Fertilizer vs. Biofertilizer vs. Glass Fertilizer',
    back: '**Chemical:** High immediate water solubility → fast monsoon leaching & soil acidity. **Biofertilizer:** Living microbes (*Rhizobium, Azotobacter*) fixing N/P slowly, sensitive to heat/pH. **Glass Fertilizer:** Amorphous $\\text{P}_2\\text{O}_5$ matrix releasing macro + micronutrients via controlled slow ion-exchange with **zero leaching runoff**!',
  },
  // Deck 4: Key Reactions & Thermal Stages
  {
    id: 'rc-r1',
    deck: 'reactions',
    unit: 5,
    marks: '5M (3× PYQ)',
    front: 'All 3 TGA Stages of CaC₂O₄·H₂O (FW 146) with Exact Temperatures & % Losses',
    back: '1. $100\\text{–}250^\\circ\\text{C}$: $-\\text{H}_2\\text{O}$ ($18/146 = \\mathbf{12.3\\%}$). 2. $400\\text{–}500^\\circ\\text{C}$: $-\\text{CO}$ ($28/146 = \\mathbf{19.2\\%}$). 3. $700\\text{–}850^\\circ\\text{C}$: $-\\text{CO}_2$ ($44/146 = \\mathbf{30.1\\%}$). Final plateau $>850^\\circ\\text{C}$: **CaO ($38.4\\%$)**.',
  },
  {
    id: 'rc-r2',
    deck: 'reactions',
    unit: 5,
    marks: '3M (3× PYQ)',
    front: 'AgNO₃ TGA Decomposition Reaction, Temperature Window & Residual Mass %',
    back: 'Flat 100% up to $473^\\circ\\text{C}$ (melts at $212^\\circ\\text{C}$, zero weight loss). From $473\\text{–}608^\\circ\\text{C}$: $\\text{AgNO}_3(l) \\to \\text{Ag}(s) + \\text{NO}_2\\uparrow + \\frac{1}{2}\\text{O}_2\\uparrow$ (loses $36.5\\%$, leaves **$63.5\\%$ pure metallic Ag**).',
  },
  {
    id: 'rc-r3',
    deck: 'reactions',
    unit: 8,
    marks: '5M',
    front: 'Net Proton–Proton (p–p I) Fusion Chain & Energy Released in the Sun',
    back: '(i) $^1\\text{H}+{}^1\\text{H}\\to{}^2\\text{H}+e^++\\nu_e$ (×2); (ii) $^2\\text{H}+{}^1\\text{H}\\to{}^3\\text{He}+\\gamma$ (×2); (iii) $^3\\text{He}+{}^3\\text{He}\\to{}^4\\text{He}+2\\,^1\\text{H}$. **Net:** $4\\,^1\\text{H}\\to{}^4\\text{He}+2e^++2\\nu_e+\\mathbf{26.73\\text{ MeV}}$ (~98.5% of solar power).',
  },
];

/* ================= PHYSICAL CONSTANTS QUICK REFERENCE ================= */
export const CHEM_CONSTANTS = [
  { name: 'Electrostatic Constant e²/(4πε₀)', val: '1.440 MeV·fm', use: 'Closest approach d_min = 2.88 Z / E (MeV) fm' },
  { name: '1 Atomic Mass Unit (1 u)', val: '931.494 MeV/c²', use: 'Mass defect Δm → Binding energy B = Δm × 931.5 MeV' },
  { name: 'Electron Rest Energy (m_e c²)', val: '0.511 MeV', use: 'Positron decay threshold = 2 m_e c² = 1.022 MeV' },
  { name: 'Nuclear Magneton (μ_N)', val: '5.051 × 10⁻²⁷ J T⁻¹', use: 'Magnetic dipole moment μ = g_I I μ_N (= μ_B / 1836)' },
  { name: 'ln 2 (Decay Half-Life Constant)', val: '0.69315', use: 'λ = 0.69315 / T₁/₂  and  x₁/₂ = 0.69315 / μ' },
  { name: '1 Fermi (fm) & 1 Barn (b)', val: '1 fm = 10⁻¹³ cm · 1 b = 10⁻²⁴ cm²', use: 'Rutherford scattering & Neutron cross-section σ' },
  { name: 'Avogadro Number (N_A)', val: '6.022 × 10²³ mol⁻¹', use: 'Atom density n = ρ N_A / A' },
  { name: 'Nuclear Magic Numbers', val: '2, 8, 20, 28, 50, 82, 126', use: 'Extra nuclear stability spikes (Shell Model)' },
  { name: 'SEMF Constants (a_v, a_s, a_c, a_a, a_p)', val: '15.75, 17.8, 0.711, 23.7, 11.18 MeV', use: 'Liquid Drop Binding Energy & (Z²/A)_crit ≈ 47.8' },
  { name: 'Key TGA Formula Weights', val: 'CaC₂O₄·H₂O = 146 · AgNO₃ = 169.87 · MgCO₃ = 84.3 · CaCO₃ = 100.1', use: 'Unit 5 stoichiometric mass-loss calculations' },
];
