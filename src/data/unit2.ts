import { UnitData } from '../types';

export const unit2: UnitData = {
  id: 'unit-2',
  number: 2,
  shortTitle: 'Radioactive Equilibrium & NAA',
  title: 'Unit 2 · Radioactive Equilibrium & Activation Analysis',
  hours: 7,
  stars: 5,
  accent: '#0891b2',
  subtitle:
    'Complete point-by-point notes covering first-order decay kinetics, successive disintegration, Bateman equation, secular/transient/no equilibrium, special chains, radioelement formation & Neutron Activation Analysis.',
  syllabusScope:
    'Successive disintegration, Bateman equation, secular and transient equilibrium, no equilibrium; analysis of special types of successive disintegration, formation of radioelement in a nuclear reaction, activation analysis (introductory).',
  simulatorId: 'equilibrium',
  topics: [
    {
      id: 'u2-kinetics',
      number: '2.1',
      title: 'First-Order Decay Kinetics, Activity Units, Branching Decay & Composite Mixtures',
      syllabusTag: 'Fundamentals of radioactive disintegration kinetics',
      stars: 4,
      readMinutes: 9,
      intro:
        'Radioactive disintegration is a purely random, memoryless quantum process unaffected by temperature, pressure, or chemical bonding. Every single nucleus has the exact same decay probability $\\lambda\\,dt$ per unit time, which leads mathematically to first-order exponential decay and forms the foundation for every chain equation in Unit 2.',
      sections: [
        {
          heading: 'Survival Probability Derivation of the Radioactive Decay Law',
          paragraphs: [
            'Suppose a radioactive atom has a constant decay probability $\\lambda$ per unit time. Divide a finite time interval $t$ into $n$ tiny equal sub-intervals of duration $\\Delta t = t/n$. The probability that a given atom decays during one sub-interval is $\\lambda\\Delta t = \\lambda t/n$, so the probability that it **survives** one sub-interval is $(1 - \\lambda t/n)$. Since consecutive intervals are independent, the probability $S(t)$ that the atom survives all $n$ intervals is $(1 - \\lambda t/n)^n$. Taking the continuous limit $n \\to \\infty$:',
            '$$S(t) = \\lim_{n\\to\\infty}\\left(1 - \\frac{\\lambda t}{n}\\right)^n = e^{-\\lambda t}$$',
            'If $N_0$ radioactive nuclei are present at $t = 0$, the expected number surviving at time $t$ is **$N(t) = N_0 e^{-\\lambda t}$**. Differentiating gives the first-order rate law **$-\\frac{dN}{dt} = \\lambda N = A$** (where $A$ is the theoretical **Activity**; experimentally, a counter with efficiency $\\epsilon < 1$ records count rate $A_{\\text{exp}} = \\epsilon \\lambda N$).',
            'Setting $N = N_0/2$ yields the **Half-Life** $t_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.693}{\\lambda}$, while the **Mean (Average) Life** is $\\tau = \\frac{1}{\\lambda} = 1.443\\,t_{1/2}$. The SI unit of activity is the **Becquerel ($1\\text{ Bq} = 1\\text{ disintegration/s}$)**, and the classical unit is the **Curie ($1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ dps} = 3.7 \\times 10^{10}\\text{ Bq}$)** ($1\\text{ mCi} = 3.7 \\times 10^7\\text{ Bq}$, $1\\ \\mu\\text{Ci} = 3.7 \\times 10^4\\text{ Bq}$).',
          ],
        },
        {
          heading: 'Branching (Parallel) Decay & Resolution of Composite Mixture Curves',
          paragraphs: [
            'Many radionuclides decay simultaneously along two or more competing pathways (for instance, $^{40}\\text{K}$ decays by both $\\beta^-$ and EC, and $^{227}\\text{Ac}$ decays by both $\\alpha$ and $\\beta^-$). If parent $A$ decays to $B$ with constant $\\lambda_B$ and to $C$ with constant $\\lambda_C$, the total rate of disappearance of $A$ is $-\\frac{dN_A}{dt} = (\\lambda_B + \\lambda_C)N_A$, so the **total decay constant adds linearly**: $$\\lambda_{\\text{total}} = \\lambda_B + \\lambda_C, \\qquad \\frac{1}{T_{1/2}} = \\frac{1}{(t_{1/2})_B} + \\frac{1}{(t_{1/2})_C}$$ The branching fraction going to product $B$ is simply $f_B = \\lambda_B / \\lambda_{\\text{total}}$.',
            '**Composite Mixture Resolution:** When an independent mixture contains a short-lived nuclide ($A$, large $\\lambda_A$) and a long-lived nuclide ($B$, small $\\lambda_B$), plotting $\\ln A_{\\text{total}}$ vs. $t$ produces a curved line initially that becomes a **straight line** at large $t$ once short-lived $A$ has vanished ($A_{\\text{total}} \\approx A_B^0 e^{-\\lambda_B t}$). Extrapolating this straight tail back to $t = 0$ gives pure $A_B(t)$, and subtracting $A_B(t)$ from $A_{\\text{total}}(t)$ isolates pure $A_A(t)$ so both half-lives can be read off graphically!',
          ],
          callout: {
            kind: 'example',
            title: 'Worked Class Example — Branching Decay of ²²⁷Ac & Weight of ¹⁴C',
            body: [
              '1. $^{227}\\text{Ac}$ ($t_{1/2} = 21.8\\text{ yr}$) decays $1.2\\%$ to $^{227}\\text{Th}$ and $98.8\\%$ to $^{223}\\text{Fr}$. Total $\\lambda = \\frac{0.693}{21.8} = 3.18 \\times 10^{-2}\\text{ yr}^{-1}$. Thus $\\lambda_{\\text{Th}} = 0.012 \\times 3.18 \\times 10^{-2} = \\mathbf{3.82 \\times 10^{-4}\\text{ yr}^{-1}}$ and $\\lambda_{\\text{Fr}} = 0.988 \\times 3.18 \\times 10^{-2} = \\mathbf{3.14 \\times 10^{-2}\\text{ yr}^{-1}}$.',
              '2. Mass of $^{14}\\text{C}$ ($t_{1/2} = 5730\\text{ yr} = 1.807 \\times 10^{11}\\text{ s}$) having activity $1\\text{ mCi} = 3.7 \\times 10^7\\text{ dps}$: $\\lambda = \\frac{0.693}{1.807 \\times 10^{11}} = 3.835 \\times 10^{-12}\\text{ s}^{-1}$, so $N = A/\\lambda = 9.65 \\times 10^{18}\\text{ atoms}$, giving mass $m = \\frac{9.65 \\times 10^{18}}{6.022 \\times 10^{23}} \\times 14 = \\mathbf{0.224\\text{ mg}}$.',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Exponential Decay, Half-Life & Units', latex: 'N(t) = N_0 e^{-\\lambda t}, \\quad t_{1/2} = \\frac{0.693}{\\lambda}, \\quad 1\\text{ Ci} = 3.7 \\times 10^{10}\\text{ Bq}' },
        { label: 'Branching Decay Law', latex: '\\lambda_{\\text{tot}} = \\lambda_1 + \\lambda_2 + \\dots, \\qquad \\frac{1}{T_{1/2}} = \\sum_i \\frac{1}{(t_{1/2})_i}' },
      ],
      pyqs: [],
    },
    {
      id: 'u2-bateman',
      number: '2.2',
      title: 'Successive Disintegration & Complete Derivation of the Bateman Equation',
      syllabusTag: 'Successive disintegration, Bateman equation',
      stars: 5,
      readMinutes: 12,
      intro:
        'In radioactive decay chains, a parent nucleus $A$ decays into a daughter $B$ which is *itself* radioactive and decays into granddaughter $C$, and so on: $N_1 \\xrightarrow{\\lambda_1} N_2 \\xrightarrow{\\lambda_2} N_3 \\xrightarrow{\\lambda_3} \\dots \\xrightarrow{\\lambda_n} N_n$. Harry Bateman (1910) solved this coupled system of first-order differential equations in closed form—giving one of the most important equations in nuclear chemistry.',
      sections: [
        {
          heading: 'Step-by-Step Integrating Factor Derivation for Daughter N₂(t)',
          paragraphs: [
            'Consider the chain $1 \\xrightarrow{\\lambda_1} 2 \\xrightarrow{\\lambda_2} 3$ starting with a **freshly purified parent** at $t = 0$ ($N_1 = N_1^0$, $N_2^0 = 0$, $N_3^0 = 0$). At any time $t$, parent atoms decay simply as $N_1(t) = N_1^0 e^{-\\lambda_1 t}$. Meanwhile, daughter atoms $N_2$ are simultaneously *formed* from $N_1$ at rate $\\lambda_1 N_1$ and *lost* by their own decay at rate $\\lambda_2 N_2$:',
          ],
          callout: {
            kind: 'derivation',
            title: 'Complete Derivation of N₂(t) and General Bateman Coefficients',
            body: [
              '**Step 1 — Differential Equation for $N_2$:** $$\\frac{dN_2}{dt} = \\lambda_1 N_1 - \\lambda_2 N_2 \\implies \\frac{dN_2}{dt} + \\lambda_2 N_2 = \\lambda_1 N_1^0 e^{-\\lambda_1 t}$$',
              '**Step 2 — Multiply Both Sides by Integrating Factor $e^{\\lambda_2 t}$:** $$e^{\\lambda_2 t}\\frac{dN_2}{dt} + \\lambda_2 e^{\\lambda_2 t} N_2 = \\frac{d}{dt}\\left(N_2 e^{\\lambda_2 t}\\right) = \\lambda_1 N_1^0 e^{(\\lambda_2 - \\lambda_1)t}$$',
              '**Step 3 — Integrate Both Sides (assuming $\\lambda_1 \\ne \\lambda_2$):** $$N_2 e^{\\lambda_2 t} = \\frac{\\lambda_1 N_1^0}{\\lambda_2 - \\lambda_1} e^{(\\lambda_2 - \\lambda_1)t} + K$$',
              '**Step 4 — Apply Initial Condition ($N_2 = 0$ at $t = 0$):** $0 = \\frac{\\lambda_1 N_1^0}{\\lambda_2 - \\lambda_1} + K \\implies K = -\\frac{\\lambda_1 N_1^0}{\\lambda_2 - \\lambda_1}$. Dividing through by $e^{\\lambda_2 t}$ yields the exact daughter population and daughter activity ($A_2 = \\lambda_2 N_2$):',
              '$$N_2(t) = \\frac{\\lambda_1}{\\lambda_2 - \\lambda_1} N_1^0 \\left(e^{-\\lambda_1 t} - e^{-\\lambda_2 t}\\right), \\qquad A_2(t) = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1} A_1^0 \\left(e^{-\\lambda_1 t} - e^{-\\lambda_2 t}\\right)$$',
              '*(If an initial amount $N_2^0 \\ne 0$ was also present at $t = 0$, simply add $+ N_2^0 e^{-\\lambda_2 t}$!)*',
              '**Step 5 — Extension to 3rd Member $N_3(t)$ & General $n$-th Member (Bateman Equation):** Substituting $N_2(t)$ into $\\frac{dN_3}{dt} + \\lambda_3 N_3 = \\lambda_2 N_2$ and repeating the integrating-factor procedure yields Bateman\'s general symmetric formula for the $n$-th member of any chain (starting with pure parent $N_1^0$ and all $\\lambda_i$ distinct):',
              '$$N_n(t) = C_1 e^{-\\lambda_1 t} + C_2 e^{-\\lambda_2 t} + \\dots + C_n e^{-\\lambda_n t} = \\sum_{i=1}^n C_i e^{-\\lambda_i t}$$',
              'where each coefficient $C_i$ is: $$C_i = \\frac{\\lambda_1 \\lambda_2 \\cdots \\lambda_{n-1}}{\\prod_{j=1,\\,j\\ne i}^n (\\lambda_j - \\lambda_i)}\\,N_1^0$$',
              'For example, for the 3rd member ($n = 3$): $C_1 = \\frac{\\lambda_1\\lambda_2 N_1^0}{(\\lambda_2-\\lambda_1)(\\lambda_3-\\lambda_1)}$, $C_2 = \\frac{\\lambda_1\\lambda_2 N_1^0}{(\\lambda_1-\\lambda_2)(\\lambda_3-\\lambda_2)}$, and $C_3 = \\frac{\\lambda_1\\lambda_2 N_1^0}{(\\lambda_1-\\lambda_3)(\\lambda_2-\\lambda_3)}$.',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Two-Member Daughter Population & Activity', latex: 'N_2(t) = \\frac{\\lambda_1}{\\lambda_2 - \\lambda_1}N_1^0(e^{-\\lambda_1 t} - e^{-\\lambda_2 t}), \\qquad A_2(t) = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1}A_1^0(e^{-\\lambda_1 t} - e^{-\\lambda_2 t})' },
        { label: 'General Bateman Solution (n-th Member)', latex: 'N_n(t) = \\sum_{i=1}^n C_i e^{-\\lambda_i t}, \\qquad C_i = \\frac{\\lambda_1\\lambda_2\\cdots\\lambda_{n-1}}{\\prod_{j\\ne i}(\\lambda_j - \\lambda_i)}\\,N_1^0' },
      ],
      pyqs: [],
    },
    {
      id: 'u2-equilibria',
      number: '2.3',
      title: 'Secular Equilibrium, Transient Equilibrium, No Equilibrium & Maximum Daughter Activity (t_m)',
      syllabusTag: 'Secular and transient equilibrium, no equilibrium',
      stars: 5,
      readMinutes: 14,
      intro:
        'Depending on whether the parent half-life ($T_1$) is vastly longer, moderately longer, or shorter than the daughter half-life ($T_2$), the daughter equation $A_2(t) = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1}A_1^0(e^{-\\lambda_1 t} - e^{-\\lambda_2 t})$ produces three classic kinetic regimes—and ALL THREE curves plus the $t_m$ numerical are Burdwan exam favourites!',
      sections: [
        {
          heading: 'Time of Maximum Daughter Activity (t_m) — Exact Derivation',
          paragraphs: [
            'Starting with pure parent ($N_2^0 = 0$), daughter $N_2(t)$ initially rises from zero, reaches a peak maximum at time $t_m$, and then declines. At the exact peak, $\\frac{dN_2}{dt} = 0$:',
          ],
          callout: {
            kind: 'derivation',
            title: 'Derivation of t_m and Activity Identity at t_m',
            body: [
              'Differentiating $N_2(t) = \\frac{\\lambda_1 N_1^0}{\\lambda_2 - \\lambda_1}(e^{-\\lambda_1 t} - e^{-\\lambda_2 t})$ and setting $\\frac{dN_2}{dt} = 0$ at $t = t_m$:',
              '$$-\\lambda_1 e^{-\\lambda_1 t_m} + \\lambda_2 e^{-\\lambda_2 t_m} = 0 \\implies e^{(\\lambda_2 - \\lambda_1)t_m} = \\frac{\\lambda_2}{\\lambda_1} \\implies \\mathbf{t_m = \\frac{1}{\\lambda_2 - \\lambda_1}\\ln\\left(\\frac{\\lambda_2}{\\lambda_1}\\right) = \\frac{2.303}{\\lambda_2 - \\lambda_1}\\log_{10}\\left(\\frac{\\lambda_2}{\\lambda_1}\\right)}$$',
              '**Crucial Exam Shortcut:** Since $\\frac{dN_2}{dt} = \\lambda_1 N_1 - \\lambda_2 N_2 = 0$ at $t = t_m$, the daughter activity at maximum is ALWAYS **identically equal to the parent activity at $t_m$**:',
              '$$\\mathbf{A_2(t_m) = A_1(t_m) = A_1^0 e^{-\\lambda_1 t_m}}$$',
              'Notice that on the logarithmic graph of Transient Equilibrium (**Fig. 2.1**), the parent line $A_1(t)$ passes straight through the exact peak of the daughter curve $A_2(t)$ at $t = t_m$!',
            ],
          },
        },
        {
          heading: 'Case 1: Secular (Permanent) Equilibrium (λ₁ ≪ λ₂, T₁ ≫ T₂)',
          paragraphs: [
            'When the parent has an enormously longer half-life than the daughter (typically $T_1 > 10^4 T_2$, e.g. $^{238}\\text{U}[4.5\\times 10^9\\text{ yr}] \\to {}^{234}\\text{Th}[24.1\\text{ d}]$, $^{226}\\text{Ra}[1600\\text{ yr}] \\to {}^{222}\\text{Rn}[3.82\\text{ d}]$, $^{90}\\text{Sr}[28.8\\text{ yr}] \\to {}^{90}\\text{Y}[64\\text{ h}]$, or $^{144}\\text{Ce}[285\\text{ d}] \\to {}^{144}\\text{Pr}[17.3\\text{ min}] \\to {}^{144}\\text{Nd}$), we have $\\lambda_1 \\ll \\lambda_2$, so $\\lambda_2 - \\lambda_1 \\approx \\lambda_2$ and $e^{-\\lambda_1 t} \\approx 1$ over laboratory timescales. The daughter equation simplifies to:',
            '$$N_2(t) = \\frac{\\lambda_1}{\\lambda_2}N_1^0\\left(1 - e^{-\\lambda_2 t}\\right) \\implies A_2(t) = A_1^0\\left(1 - e^{-\\lambda_2 t}\\right)$$',
            'After roughly $7\\text{–}10$ daughter half-lives ($e^{-\\lambda_2 t} \\to 0$), **Secular Equilibrium** is established: **$A_2 = A_1$** (i.e. $\\lambda_1 N_1 = \\lambda_2 N_2$, so $\\frac{N_1}{N_2} = \\frac{T_1}{T_2}$). Total activity $A_1 + A_2$ rises to $2A_1^0$ and stays practically flat (**Fig. 2.2**). In a long secular chain, $A_1 = A_2 = A_3 = \\dots = A_n$, which allows measuring the half-life of an ultra-long-lived parent from the weight ratio $N_1/N_2$!',
          ],
        },
        {
          heading: 'Case 2: Transient Equilibrium (λ₁ < λ₂, T₁ > T₂)',
          paragraphs: [
            'When the parent lives moderately longer than the daughter ($T_1/T_2 \\sim 2\\text{ to }100$, e.g. **$^{99}\\text{Mo}[66\\text{ h}] \\to {}^{99\\text{m}}\\text{Tc}[6\\text{ h}]$** hospital cow generator, $^{140}\\text{Ba}[12.8\\text{ d}] \\to {}^{140}\\text{La}[40.2\\text{ h}]$, or $^{234}\\text{Th} \\to {}^{234}\\text{Pa}$), $e^{-\\lambda_1 t}$ decreases noticeably during observation. At sufficiently large $t$ ($t \\gg T_2$), $e^{-\\lambda_2 t}$ vanishes relative to $e^{-\\lambda_1 t}$, yielding **Transient Equilibrium**:',
            '$$N_2(t) \\approx \\frac{\\lambda_1}{\\lambda_2 - \\lambda_1}N_1(t) \\implies \\mathbf{\\frac{A_2(t)}{A_1(t)} = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1} = \\frac{T_1}{T_1 - T_2} > 1}$$',
            'Notice two iconic features (**Fig. 2.1**): (1) after $t > t_m$, the **daughter activity actually exceeds the parent activity** ($A_2 > A_1$) by the constant factor $\\frac{\\lambda_2}{\\lambda_2 - \\lambda_1}$; and (2) BOTH parent and daughter decay parallel to each other at the **parent\'s half-life $T_1$**!',
          ],
        },
        {
          heading: 'Case 3: No Equilibrium (λ₁ > λ₂, T₁ < T₂)',
          paragraphs: [
            'When the parent is **shorter-lived** than the daughter ($\\lambda_1 > \\lambda_2$, $T_1 < T_2$, e.g. $^{218}\\text{Po}[3.05\\text{ min}] \\to {}^{214}\\text{Pb}[26.8\\text{ min}]$), the parent decays away rapidly while the longer-lived daughter accumulates to a peak at $t_m$ and then decays purely with its **own longer half-life $T_2$** ($e^{-\\lambda_1 t} \\ll e^{-\\lambda_2 t}$ at large $t$). Because the ratio $A_2/A_1 = \\frac{\\lambda_2}{\\lambda_1 - \\lambda_2}(e^{(\\lambda_1 - \\lambda_2)t} - 1)$ grows exponentially without bound, **no equilibrium is ever established** (**Fig. 2.3**).',
          ],
        },
      ],
      formulas: [
        { label: 'Time & Activity at Peak Daughter', latex: 't_m = \\frac{1}{\\lambda_2 - \\lambda_1}\\ln\\left(\\frac{\\lambda_2}{\\lambda_1}\\right), \\qquad A_2(t_m) = A_1(t_m) = A_1^0 e^{-\\lambda_1 t_m}' },
        { label: 'Secular vs. Transient Ratio', latex: '\\text{Secular: } A_2 = A_1; \\qquad \\text{Transient: } A_2 = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1}A_1 > A_1' },
      ],
      tables: [
        {
          title: 'Table 2.1 — Complete Comparison Between Secular and Transient Equilibria (PYQ 2023 Q2a)',
          headers: ['Property', 'Secular Equilibrium', 'Transient Equilibrium'],
          rows: [
            ['Half-Life Condition', '$T_1 \\gg T_2$ (typically $T_1 > 10^4\\,T_2$); $T_1 \\gg$ observation time', '$T_1 > T_2$ (ratio $\\sim 2\\text{–}100$); parent decays noticeably during observation'],
            ['Decay Constant Relation', '$\\lambda_1 \\ll \\lambda_2$ ($\\lambda_2 - \\lambda_1 \\approx \\lambda_2$, $e^{-\\lambda_1 t} \\approx 1$)', '$\\lambda_1 < \\lambda_2$ ($\\lambda_2 - \\lambda_1$ cannot neglect $\\lambda_1$)'],
            ['Daughter Activity Equation', '$A_2(t) = A_1^0(1 - e^{-\\lambda_2 t})$', '$A_2(t) = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1}A_1^0(e^{-\\lambda_1 t} - e^{-\\lambda_2 t})$'],
            ['Equilibrium Activity Ratio', '$A_2 / A_1 = 1$ (daughter equals parent)', '$A_2 / A_1 = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1} > 1$ (daughter exceeds parent!)'],
            ['Apparent Decay of Daughter', 'Practically constant (zero decay slope)', 'Decays parallel to parent with parent half-life $T_1$'],
            ['Classic Examples', '$^{238}\\text{U} \\to {}^{234}\\text{Th}$; $^{226}\\text{Ra} \\to {}^{222}\\text{Rn}$; $^{90}\\text{Sr} \\to {}^{90}\\text{Y}$', '$^{99}\\text{Mo}(66\\text{ h}) \\to {}^{99\\text{m}}\\text{Tc}(6\\text{ h})$; $^{140}\\text{Ba} \\to {}^{140}\\text{La}$'],
          ],
        },
      ],
      figures: [
        {
          id: 'fig-u2-transient',
          src: '/images/cropped/crop_u2_transient.png',
          title: 'Fig. 2.1 — Transient Equilibrium Curve (λ₁ < λ₂)',
          caption: 'Log activity vs. time showing daughter rising to cross parent at tₘ, then exceeding parent activity and decaying parallel with half-life T₁.',
          sourceLabel: 'Cropped from Class Notes (Analytical Chemistry.pdf p. 1)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-u2-secular',
          src: '/images/cropped/crop_u2_secular.png',
          title: 'Fig. 2.2 — Secular Equilibrium Curve (λ₁ ≪ λ₂)',
          caption: 'Parent activity remains essentially horizontal while daughter grows asymptotically until A₂ = A₁ and total activity reaches 2A₁.',
          sourceLabel: 'Cropped from Class Notes (Analytical Chemistry.pdf p. 2)',
          sourceType: 'cropped-note',
        },
        {
          id: 'fig-u2-no-eq',
          src: '/images/cropped/crop_u2_no_eq.png',
          title: 'Fig. 2.3 — Case of No Equilibrium (λ₁ > λ₂)',
          caption: 'Short-lived parent decays rapidly while longer-lived daughter peaks at tₘ and thereafter decays purely with its own half-life T₂.',
          sourceLabel: 'Cropped from Class Notes (Analytical Chemistry.pdf p. 3)',
          sourceType: 'cropped-note',
        },
      ],
      pyqs: [
        {
          id: 'u2-pyq-mo99-tc99m',
          question: 'Determine the time for the maximum activity of the daughter in the following decay: $^{99}\\text{Mo} \\xrightarrow{66\\text{ h}} {}^{99\\text{m}}\\text{Tc} \\xrightarrow{6\\text{ h}} {}^{99}\\text{Tc}$. Hence find out the activity of daughter ($^{99\\text{m}}\\text{Tc}$) at that time, if initially the parent activity ($^{99}\\text{Mo}$) was $4.0\\text{ mCi}$.',
          years: ['2020 (Old Q1)', '2022 (Q2a)'],
          repeatCount: 2,
          marks: '5M (3 + 2)',
          stars: 5,
          answerBlocks: [
            '**Step 1 — Calculate Decay Constants ($\\lambda_1, \\lambda_2$):** $$\\lambda_1 = \\frac{\\ln 2}{T_1} = \\frac{0.69315}{66\\text{ h}} = 0.010502\\text{ h}^{-1}, \\qquad \\lambda_2 = \\frac{\\ln 2}{T_2} = \\frac{0.69315}{6\\text{ h}} = 0.115525\\text{ h}^{-1}$$ Notice $\\lambda_2 / \\lambda_1 = T_1 / T_2 = 66 / 6 = 11.0$ and $\\lambda_2 - \\lambda_1 = 0.10502\\text{ h}^{-1}$.',
            '**Step 2 — Time of Maximum Daughter Activity ($t_m$):** $$t_m = \\frac{1}{\\lambda_2 - \\lambda_1}\\ln\\left(\\frac{\\lambda_2}{\\lambda_1}\\right) = \\frac{\\ln(11.0)}{0.10502\\text{ h}^{-1}} = \\frac{2.3979}{0.10502} = \\mathbf{22.83\\text{ hours}}$$ ==Exact answer: $t_m = 22.83\\text{ hours}$.==',
            '**Step 3 — Daughter Activity at $t_m$:** At the peak $t = t_m$, ==$\\frac{dN_2}{dt} = 0 \\implies A_2(t_m) = A_1(t_m) = A_1^0 e^{-\\lambda_1 t_m}$==: $$A_2(t_m) = 4.0\\text{ mCi} \\times e^{-(0.010502)(22.83)} = 4.0 \\times e^{-0.2398} = 4.0 \\times 0.7868 = \\mathbf{3.15\\text{ mCi}}$$',
          ],
          figure: {
            id: 'pyq-fig-u2-transient',
            src: '/images/cropped/crop_u2_transient.png',
            title: 'Exam Graph — Transient Equilibrium Crossing Point A₂(t_m) = A₁(t_m)',
            caption: 'Notice how the daughter curve crosses the parent curve precisely at its peak t_m = 22.83 h before overtaking it!',
            sourceLabel: 'Cropped from Your Class Notes (DD SIR 1ST SEM)',
            sourceType: 'cropped-note',
          },
          examTip: 'Using $A_2(t_m) = A_1^0 e^{-\\lambda_1 t_m}$ saves 5 lines of messy algebra and guarantees zero rounding errors! (Exact: $22.83\\text{ h}$ and $3.15\\text{ mCi}$.)',
        },
        {
          id: 'u2-pyq-transient-lag',
          question: 'Consider the transient equilibrium: $A \\xrightarrow{\\lambda_A} B \\xrightarrow{\\lambda_B} C$. If the activity of $A$ at time $(t - x)$ is equal to the activity of $B$ at time $t$, after reaching equilibrium, show that $x \\to 1/\\lambda_B$ as $\\lambda_A/\\lambda_B \\to 0$.',
          years: ['2020 (New Q7)', '2023 (Q2b)'],
          repeatCount: 2,
          marks: '3–5M',
          stars: 5,
          answerBlocks: [
            '**Step 1 — Write Equilibrium Activities:** After transient equilibrium is attained ($e^{-\\lambda_B t} \\ll e^{-\\lambda_A t}$): $$A_A(t) = A_A^0 e^{-\\lambda_A t} \\implies A_A(t - x) = A_A^0 e^{-\\lambda_A(t - x)}$$ $$A_B(t) = \\frac{\\lambda_B}{\\lambda_B - \\lambda_A} A_A^0 e^{-\\lambda_A t}$$',
            '**Step 2 — Equate $A_A(t - x) = A_B(t)$:** $$A_A^0 e^{-\\lambda_A t}\\,e^{\\lambda_A x} = \\frac{\\lambda_B}{\\lambda_B - \\lambda_A} A_A^0 e^{-\\lambda_A t} \\implies e^{\\lambda_A x} = \\frac{1}{1 - (\\lambda_A/\\lambda_B)}$$',
            '**Step 3 — Take Natural Logarithm & Apply Taylor Series:** Let $u = \\lambda_A / \\lambda_B \\ll 1$. Taking $\\ln$ on both sides: $$\\lambda_A x = -\\ln(1 - u) = u + \\frac{u^2}{2} + \\frac{u^3}{3} + \\dots$$ Divide both sides by $\\lambda_A$ (remembering $u / \\lambda_A = 1 / \\lambda_B$): $$x = \\frac{1}{\\lambda_B}\\left(1 + \\frac{u}{2} + \\frac{u^2}{3} + \\dots\\right)$$',
            '**Step 4 — Take the Limit $u = \\lambda_A/\\lambda_B \\to 0$:** All higher terms vanish, proving ==$x \\to \\frac{1}{\\lambda_B} = \\tau_B$ (the mean life of daughter B)==!',
          ],
          examTip: 'Asked TWICE (2020 & 2023)! Memorize the clean Taylor expansion $-\\ln(1-u) = u + u^2/2 + \\dots$ — it makes this proof just 5 crystal-clear lines!',
        },
        {
          id: 'u2-pyq-diff-sec-trans',
          question: 'Differentiate between transient equilibrium and secular equilibrium.',
          years: ['2023 (Q2a)'],
          repeatCount: 1,
          marks: '2M',
          stars: 5,
          answerBlocks: [
            '**1. Half-Life / $\\lambda$ Condition:** Secular requires $T_1 \\gg T_2$ ($\\lambda_1 \\ll \\lambda_2$, e.g. $T_1 > 10^4 T_2$); Transient requires $T_1 > T_2$ moderately ($\\lambda_1 < \\lambda_2$, $T_1/T_2 \\sim 2\\text{–}100$).',
            '**2. Equilibrium Activity Ratio:** In Secular, daughter activity equals parent activity ($A_2 = A_1$); in Transient, daughter activity **exceeds** parent activity ($A_2 = \\frac{\\lambda_2}{\\lambda_2 - \\lambda_1}A_1 > A_1$).',
            '**3. Time Evolution:** In Secular, total activity stays essentially constant ($e^{-\\lambda_1 t} \\approx 1$); in Transient, both parent and daughter decay noticeably at the parent\'s half-life $T_1$.',
            '**4. Examples:** Secular: $^{226}\\text{Ra} \\to {}^{222}\\text{Rn}$ or $^{238}\\text{U} \\to {}^{234}\\text{Th}$; Transient: $^{99}\\text{Mo}(66\\text{ h}) \\to {}^{99\\text{m}}\\text{Tc}(6\\text{ h})$.',
          ],
        },
      ],
    },
    {
      id: 'u2-special-disintegration',
      number: '2.4',
      title: 'Analysis of Special Types of Successive Disintegration (Equal Decay Constants λ₁ = λ₂)',
      syllabusTag: 'Analysis of special types of successive disintegration',
      stars: 4,
      readMinutes: 9,
      intro:
        'What happens to the standard Bateman formula if two members of a decay chain happen to have **identical decay constants** ($\\lambda_1 = \\lambda_2 = \\lambda$)? Plugging $\\lambda_1 = \\lambda_2$ directly into $\\frac{\\lambda_1}{\\lambda_2 - \\lambda_1}(e^{-\\lambda_1 t} - e^{-\\lambda_2 t})$ gives the indeterminate form $0/0$! Solving the differential equation directly (or via L\'Hôpital\'s rule) resolves this cleanly—and Burdwan asked a 3-step equal-$\\lambda$ chain directly in 2023!',
      sections: [
        {
          heading: 'Special Case: Two-Step Chain with Equal Constants (λ₁ = λ₂ = λ)',
          paragraphs: [
            'For $A \\xrightarrow{\\lambda} B \\xrightarrow{\\lambda} C$ with $N_A(0) = N_0$ and $N_B(0) = 0$, the differential equation for $B$ is $\\frac{dN_B}{dt} + \\lambda N_B = \\lambda N_0 e^{-\\lambda t}$. Multiplying both sides by the integrating factor $e^{\\lambda t}$ gives: $$\\frac{d}{dt}\\left(N_B e^{\\lambda t}\\right) = \\lambda N_0$$ Integrating directly gives $N_B e^{\\lambda t} = \\lambda N_0 t + K$. Since $N_B(0) = 0 \\implies K = 0$, we get the exact closed-form solution:',
            '$$N_B(t) = \\lambda N_0\\,t\\,e^{-\\lambda t}, \\qquad A_B(t) = \\lambda^2 N_0\\,t\\,e^{-\\lambda t} = \\lambda A_0\\,t\\,e^{-\\lambda t}$$',
            'Setting $\\frac{dN_B}{dt} = 0$ immediately shows that daughter $B$ reaches its maximum at **$t_m = \\frac{1}{\\lambda} = \\tau$** (exactly one mean life!), where $N_B(t_m) = N_0 / e \\approx 0.368\\,N_0$ and $A_B(t_m) = A_A(t_m) = A_0 / e$.',
          ],
        },
        {
          heading: 'Special Case: Three-Step Chain with Repeated λ (A → B → C → D, λ_A = λ_B = λ, λ_C = λ₁)',
          paragraphs: [
            'Extending one step further to $A \\xrightarrow{\\lambda} B \\xrightarrow{\\lambda} C \\xrightarrow{\\lambda_1}$ substitutes $N_B(t) = A_0 t e^{-\\lambda t}$ (since $A_0 = \\lambda N_0$) into the differential equation for $C$: $\\frac{dN_C}{dt} + \\lambda_1 N_C = \\lambda A_0 t e^{-\\lambda t}$. Multiplying by $e^{\\lambda_1 t}$ and integrating by parts gives the exact 2023 Burdwan exam formula solved step-by-step right below!',
          ],
        },
      ],
      formulas: [
        { label: 'Equal-λ Daughter & Peak Time', latex: 'N_B(t) = \\lambda N_0\\,t\\,e^{-\\lambda t}, \\qquad t_m = \\frac{1}{\\lambda} = \\tau' },
      ],
      pyqs: [
        {
          id: 'u2-pyq-special-bateman',
          question: 'Consider the following decay scheme: $A \\xrightarrow{\\lambda} B \\xrightarrow{\\lambda} C \\xrightarrow{\\lambda_1}$. Derive an expression for the activity of $C$ at any time $t$, if at $t = 0$, the activity of $A = A_0$ and activity of $B =$ activity of $C = 0$.',
          years: ['2023 (Q2c)'],
          repeatCount: 1,
          marks: '3M',
          stars: 4,
          answerBlocks: [
            '**Step 1 — Activity of $A$ and $B$:** Given $A_A(0) = \\lambda N_A^0 = A_0$, we have $A_A(t) = A_0 e^{-\\lambda t}$. For $B$: $\\frac{dN_B}{dt} + \\lambda N_B = A_0 e^{-\\lambda t}$. Multiplying by $e^{\\lambda t}$ gives $\\frac{d}{dt}(N_B e^{\\lambda t}) = A_0 \\implies N_B = A_0 t e^{-\\lambda t}$ (using $N_B(0)=0$). Thus $A_B(t) = \\lambda N_B = \\lambda A_0 t e^{-\\lambda t}$.',
            '**Step 2 — Differential Equation for $C$:** $$\\frac{dN_C}{dt} + \\lambda_1 N_C = \\lambda N_B = \\lambda A_0\\,t\\,e^{-\\lambda t}$$ Multiply both sides by integrating factor $e^{\\lambda_1 t}$ and let $\\alpha = \\lambda_1 - \\lambda$: $$\\frac{d}{dt}\\left(N_C e^{\\lambda_1 t}\\right) = \\lambda A_0\\,t\\,e^{\\alpha t}$$',
            '**Step 3 — Integrate by Parts** (using $\\int t e^{\\alpha t}dt = e^{\\alpha t}\\left[\\frac{t}{\\alpha} - \\frac{1}{\\alpha^2}\\right]$): $$N_C e^{\\lambda_1 t} = \\lambda A_0 e^{\\alpha t}\\left(\\frac{t}{\\alpha} - \\frac{1}{\\alpha^2}\\right) + K$$ Applying $N_C(0) = 0$ gives $K = +\\frac{\\lambda A_0}{\\alpha^2}$.',
            '**Step 4 — Final Activity of $C$ ($A_C = \\lambda_1 N_C$):** Divide by $e^{\\lambda_1 t}$ and multiply by $\\lambda_1$ (restoring $\\alpha = \\lambda_1 - \\lambda$): $$A_C(t) = \\frac{\\lambda \\lambda_1 A_0}{(\\lambda_1 - \\lambda)^2}\\left[\\left((\\lambda_1 - \\lambda)t - 1\\right)e^{-\\lambda t} + e^{-\\lambda_1 t}\\right]$$',
          ],
          examTip: 'Always verify $t = 0$ as a sanity check: $[(-1)(1) + 1] = 0 \\implies A_C(0) = 0$, confirming your sign and constant $K$ are 100% right!',
        },
      ],
    },
    {
      id: 'u2-formation-radioelement',
      number: '2.5',
      title: 'Formation of a Radioelement in a Nuclear Reaction (Growth Law, Saturation & Half-Saturation)',
      syllabusTag: 'Formation of radioelement in a nuclear reaction',
      stars: 5,
      readMinutes: 10,
      intro:
        'When we place a stable target element inside a nuclear reactor (constant neutron flux $\\Phi$), stable target nuclei convert into a radioactive indicator nuclide at a constant production rate $R$—while simultaneously the newly produced radioisotope begins decaying at rate $\\lambda N$. Solving this simple balance equation yields the Master Activation Equation used throughout nuclear chemistry!',
      sections: [
        {
          heading: 'Derivation of the Growth Equation & Saturation Activity (A_sat)',
          paragraphs: [
            'Let a target contain $N_t = \\frac{m \\cdot f \\cdot N_A}{M}$ stable target atoms (where $m$ is sample mass, $f$ is isotopic abundance, $M$ is atomic mass, $N_A$ is Avogadro\'s number) irradiated in a steady neutron flux $\\Phi$ ($\\text{neutrons cm}^{-2}\\text{ s}^{-1}$) with activation cross-section $\\sigma$ ($\\text{cm}^2$). Because only a tiny fraction of target atoms is consumed, the **production rate $R = N_t \\Phi \\sigma$** remains constant. Meanwhile, newly formed radioactive nuclei ($N$) decay at rate $\\lambda N$:',
          ],
          callout: {
            kind: 'derivation',
            title: 'Complete Derivation of Produced Activity A(t), Saturation Activity & Half-Saturation Time',
            body: [
              '**Step 1 — Rate Balance Equation:** $$\\frac{dN}{dt} = R - \\lambda N = N_t \\Phi \\sigma - \\lambda N \\implies \\frac{dN}{dt} + \\lambda N = N_t \\Phi \\sigma$$',
              '**Step 2 — Multiply by Integrating Factor $e^{\\lambda t}$ & Integrate:** $$\\frac{d}{dt}\\left(N e^{\\lambda t}\\right) = N_t \\Phi \\sigma e^{\\lambda t} \\implies N e^{\\lambda t} = \\frac{N_t \\Phi \\sigma}{\\lambda} e^{\\lambda t} + K$$ Since $N = 0$ at $t = 0$, $K = -\\frac{N_t \\Phi \\sigma}{\\lambda}$. Dividing by $e^{\\lambda t}$ and multiplying by $\\lambda$ gives the **Produced Activity $A(t) = \\lambda N(t)$**:',
              '$$\\mathbf{A(t) = N_t \\Phi \\sigma \\left(1 - e^{-\\lambda t}\\right)}$$',
              'The factor $S = (1 - e^{-\\lambda t})$ is called the **Saturation Factor**.',
              '**Step 3 — Saturation Activity ($A_{\\text{sat}}$):** As irradiation time becomes very long ($t \\to \\infty$, practically $t \\ge 7\\,t_{1/2}$), $e^{-\\lambda t} \\to 0$ and the decay rate equals the production rate ($\\lambda N = R$). Thus the maximum attainable activity is: $$\\mathbf{A_{\\text{sat}} = \\lim_{t\\to\\infty} A(t) = N_t \\Phi \\sigma}$$',
              '**Step 4 — Proof of Half-Saturation Time ($t = t_{1/2}$):** For half-saturation, $A(t) = \\frac{1}{2}A_{\\text{sat}}$: $$N_t \\Phi \\sigma (1 - e^{-\\lambda t}) = \\frac{1}{2}N_t \\Phi \\sigma \\implies 1 - e^{-\\lambda t} = \\frac{1}{2} \\implies e^{-\\lambda t} = \\frac{1}{2} \\implies \\lambda t = \\ln 2 \\implies \\mathbf{t = \\frac{\\ln 2}{\\lambda} = t_{1/2}}$$',
              'In practical irradiations, we rarely irradiate longer than $2\\text{–}3\\,t_{1/2}$ (which already achieves $75\\%\\text{–}87.5\\%$ of $A_{\\text{sat}}$!) because longer irradiation gives diminishing returns.',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Master Activation Growth Equation', latex: 'A(t) = N_t \\Phi \\sigma (1 - e^{-\\lambda t}), \\qquad A_{\\text{sat}} = N_t \\Phi \\sigma' },
        { label: 'After Cooling Time t_d', latex: 'A(t_{\\text{irr}}, t_d) = N_t \\Phi \\sigma (1 - e^{-\\lambda t_{\\text{irr}}}) e^{-\\lambda t_d}' },
      ],
      pyqs: [
        {
          id: 'u2-pyq-saturation',
          question: '(a) Deduce the expression for saturation activity in nuclear activation analysis considering the produced activity $A = N_t \\Phi \\sigma (1 - e^{-\\lambda t})$. (b) Prove that the irradiation time ($t$) equals the half-life of the produced indicator radionuclide to achieve half saturation.',
          years: ['2021 (Q3)', '2022 (Q1a, b)'],
          repeatCount: 2,
          marks: '5M (2.5 + 2.5)',
          stars: 5,
          answerBlocks: [
            '**(a) Saturation Activity ($A_{\\text{sat}}$):** Given $A = N_t \\Phi \\sigma (1 - e^{-\\lambda t})$, where $N_t =$ target nuclei, $\\Phi =$ neutron flux ($\\text{cm}^{-2}\\text{ s}^{-1}$), $\\sigma =$ activation cross-section ($\\text{cm}^2$), $\\lambda =$ decay constant of indicator nuclide, and $t =$ irradiation time. As $t$ increases, $e^{-\\lambda t}$ decreases exponentially. When irradiation is prolonged ($t \\to \\infty$, i.e. $t \\gg t_{1/2}$), $e^{-\\lambda t} \\to 0$ and the rate of radioactive decay exactly balances the rate of formation ($\\frac{dN}{dt} = 0$). Hence: $$A_{\\text{sat}} = \\lim_{t\\to\\infty} N_t \\Phi \\sigma (1 - e^{-\\lambda t}) = \\mathbf{N_t \\Phi \\sigma}$$',
            '**(b) Proof for Half-Saturation ($A = \\frac{1}{2}A_{\\text{sat}}$):** Substitute $A = \\frac{1}{2}N_t \\Phi \\sigma$ into the activity equation: $$N_t \\Phi \\sigma (1 - e^{-\\lambda t}) = \\frac{1}{2} N_t \\Phi \\sigma \\implies 1 - e^{-\\lambda t} = \\frac{1}{2} \\implies e^{-\\lambda t} = \\frac{1}{2}$$ Taking natural logarithms on both sides: $$-\\lambda t = -\\ln 2 \\implies \\mathbf{t = \\frac{\\ln 2}{\\lambda} = t_{1/2}}$$ Thus the irradiation time needed to reach 50% of saturation activity equals exactly one half-life of the produced indicator radionuclide.',
          ],
          examTip: 'Easy, guaranteed 5/5 marks asked in BOTH 2021 and 2022! Always define every symbol ($N_t, \\Phi, \\sigma, \\lambda, t$) clearly.',
        },
        {
          id: 'u2-pyq-bi209',
          question: 'Considering the $^{209}\\text{Bi} \\xrightarrow[n]{\\sigma = 0.2\\text{ b}} {}^{210}\\text{Bi} \\xrightarrow[T_{1/2} = 5.0\\text{ d}]{\\beta^-} {}^{210}\\text{Po}$ reaction, calculate the disintegration rate of $^{210}\\text{Bi}$ obtained by irradiating $1.0\\text{ g}$ of $^{209}\\text{Bi}$ (100% abundance) in a neutron flux of $1.0 \\times 10^{12}\\text{ n cm}^{-2}\\text{ s}^{-1}$ for $3.0\\text{ h}$.',
          years: ['2022 (Q1c)'],
          repeatCount: 1,
          marks: '3M',
          stars: 5,
          answerBlocks: [
            '**Step 1 — Number of Target $^{209}\\text{Bi}$ Nuclei ($N_t$):** $$N_t = \\frac{m \\cdot N_A}{M} = \\frac{1.0 \\times 6.022 \\times 10^{23}}{209} = \\mathbf{2.881 \\times 10^{21}\\text{ atoms}}$$',
            '**Step 2 — Saturation Activity ($A_{\\text{sat}} = N_t \\Phi \\sigma$):** Given $\\sigma = 0.2\\text{ b} = 0.2 \\times 10^{-24}\\text{ cm}^2$ and $\\Phi = 1.0 \\times 10^{12}\\text{ cm}^{-2}\\text{ s}^{-1}$: $$A_{\\text{sat}} = (2.881 \\times 10^{21})(1.0 \\times 10^{12})(0.2 \\times 10^{-24}) = \\mathbf{5.763 \\times 10^8\\text{ dps}}$$',
            '**Step 3 — Saturation Factor for $t = 3.0\\text{ h}$ ($T_{1/2} = 5.0\\text{ d} = 120\\text{ h}$):** $$\\lambda t = \\frac{0.69315 \\times 3.0\\text{ h}}{120\\text{ h}} = 0.017329 \\implies 1 - e^{-0.017329} = 1 - 0.98282 = \\mathbf{0.01718}$$',
            '**Step 4 — Disintegration Rate of $^{210}\\text{Bi}$ at $3.0\\text{ h}$:** $$A(3\\text{ h}) = A_{\\text{sat}}(1 - e^{-\\lambda t}) = (5.763 \\times 10^8)(0.01718) = \\mathbf{9.90 \\times 10^6\\text{ dps}}\\ (\\mathbf{0.268\\text{ mCi}})$$',
          ],
          examTip: 'Keep both $t$ ($3\\text{ h}$) and $T_{1/2}$ ($5\\text{ d} = 120\\text{ h}$) in hours inside $\\lambda t$ so units cancel cleanly! *(Note: the 2022 question paper had a printing typo writing $^{209}\\text{Bi}$ twice; the product is $^{210}\\text{Bi}$.)*',
        },
      ],
    },
    {
      id: 'u2-activation-analysis',
      number: '2.6',
      title: 'Activation Analysis (Introductory): Principle, Comparator Method, INAA, RNAA, FNAA & CPAA',
      syllabusTag: 'Activation analysis (introductory)',
      stars: 5,
      readMinutes: 11,
      intro:
        'Neutron Activation Analysis (NAA), invented by George de Hevesy and Hilde Levi (1936), is one of the most sensitive trace-element analytical techniques ever discovered—capable of detecting parts-per-billion ($\\text{ng/g}$) or even parts-per-trillion levels of over 70 elements non-destructively in archaeological artifacts, lunar rocks, forensic hair samples, and environmental sediments!',
      sections: [
        {
          heading: 'Basic Principle & Absolute vs. Comparator Method',
          paragraphs: [
            'In **Nuclear Activation Analysis**, a stable sample is bombarded with nuclear projectiles (usually thermal neutrons in a reactor), converting stable isotopes of the trace analyte into radioactive **indicator radionuclides** via $(n,\\gamma)$ capture: $^A_Z X + {}^1_0 n \\to {}^{A+1}_Z X^* \\xrightarrow{\\gamma} {}^{A+1}_Z X$. Each indicator radionuclide decays with a unique **half-life ($t_{1/2}$)** and emits characteristic **$\\gamma$-ray energies** (measured on an HPGe spectrometer)—identifying *which* element is present qualitatively, while the **$\\gamma$-ray intensity (count rate)** quantifies *how much* element is present!',
            'Because exact reactor flux $\\Phi$, cross-section $\\sigma$, and detector efficiency $\\epsilon$ are difficult to measure absolutely, analysts use the **Comparator (Relative) Method**: a **standard** containing a known mass $m_{\\text{std}}$ of the element and the **unknown sample** ($m_{\\text{unk}}$) are irradiated **simultaneously** in the exact same position in the reactor (so $\\Phi, \\sigma, t_{\\text{irr}}, \\epsilon$ cancel out completely!). Correcting both measured count rates ($R_{\\text{std}}, R_{\\text{unk}}$) back to the end of irradiation ($t = 0$) using $R_0 = R(t_d)\\,e^{+\\lambda t_d}$ yields:',
            '$$\\frac{m_{\\text{unk}}}{m_{\\text{std}}} = \\frac{R_{0,\\text{unk}}}{R_{0,\\text{std}}} = \\frac{R_{\\text{unk}}(t_2)\\,e^{\\lambda t_2}}{R_{\\text{std}}(t_1)\\,e^{\\lambda t_1}} = \\frac{R_{\\text{unk}}}{R_{\\text{std}}}\\,e^{\\lambda(t_2 - t_1)}$$',
          ],
        },
        {
          heading: 'Major Variants of Activation Analysis & Complementarity of CPAA and NAA',
          paragraphs: [
            '1. **INAA (Instrumental Neutron Activation Analysis):** Purely non-destructive—sample is irradiated with thermal neutrons and counted directly by high-resolution $\\gamma$-spectroscopy without any chemical dissolution.',
            '2. **RNAA (Radiochemical Neutron Activation Analysis):** When interfering matrix nuclides (like intense $^{24}\\text{Na}$ in biological/seawater samples) drown out the trace peak, chemical separation is performed *after* irradiation—requiring **zero reagent-blank correction** because any contaminant added after irradiation is non-radioactive!',
            '3. **FNAA (Fast Neutron Activation Analysis):** Uses fast $14\\text{ MeV}$ neutrons from a $(d,t)$ neutron generator via $(n,p)$, $(n,\\alpha)$, or $(n,2n)$ reactions—ideal for light elements like **Oxygen ($^{16}\\text{O}(n,p)^{16}\\text{N}$)**, Nitrogen, and Silicon that have tiny thermal $(n,\\gamma)$ cross-sections.',
            '4. **CPAA (Charged Particle Activation Analysis):** Uses accelerated protons ($p$), deuterons ($d$), $^3\\text{He}$, or $\\alpha$-particles from a cyclotron to determine ultra-trace **light elements (B, C, N, O, F)** on **near-surface layers** (few $\\mu\\text{m}$ depth), since charged particles stop rapidly in matter.',
            '**Why CPAA and NAA Are Complementary:** Thermal **NAA** penetrates deep into **bulk** samples and gives phenomenal sensitivity for **medium-to-heavy elements ($Z > 15$)**, but performs poorly for very light elements (C, N, O, B) whose $(n,\\gamma)$ cross-sections are tiny or give stable/pure-$\\beta$ products. Conversely, **CPAA** cannot probe deep bulk interiors (short range) and suffers Coulomb barrier suppression for heavy $Z$ nuclei—making it ideal precisely for **light elements (B, C, N, O) in surface layers**! Together, NAA and CPAA cover the entire periodic table from bulk to surface.',
          ],
        },
      ],
      formulas: [
        { label: 'Comparator NAA Formula (with Decay Time Correction)', latex: 'm_{\\text{unk}} = m_{\\text{std}} \\cdot \\frac{R_{\\text{unk}}}{R_{\\text{std}}} \\cdot e^{\\lambda (t_2 - t_1)}' },
      ],
      pyqs: [
        {
          id: 'u2-pyq-al28-naa',
          question: 'Write down the principle of nuclear activation analysis. A standard containing $10.5\\ \\mu\\text{g}$ of Al and an unknown sample weighing $240.0\\text{ mg}$ were irradiated simultaneously in a reactor. The standard was counted $5.0\\text{ min}$ after the irradiation end ($^{28}\\text{Al}$ rate $= 5.37 \\times 10^3\\text{ cpm}$), and the sample was counted $10.0\\text{ min}$ after irradiation end ($^{28}\\text{Al}$ rate $= 1.37 \\times 10^3\\text{ cpm}$). Calculate the concentration of Al in the sample in $\\mu\\text{g/g}$. [Given: $T_{1/2}(^{28}\\text{Al}) = 2.25\\text{ min}$].',
          years: ['2020 (New Q8)', '2023 (Q1a)'],
          repeatCount: 2,
          marks: '5M',
          stars: 5,
          answerBlocks: [
            '**Basic Principle of NAA:** Stable target atoms in a sample are irradiated with thermal neutrons to form radioactive indicator isotopes via $(n,\\gamma)$ reactions. Measuring the unique half-life and characteristic $\\gamma$-ray energies identifies the element qualitatively, while comparing the decay-corrected count rate against a co-irradiated standard quantifies its mass down to $\\text{ppb}$ levels.',
            '**Step 1 — Decay Constant of $^{28}\\text{Al}$:** $$\\lambda = \\frac{\\ln 2}{T_{1/2}} = \\frac{0.69315}{2.25\\text{ min}} = \\mathbf{0.30807\\text{ min}^{-1}}$$',
            '**Step 2 — Correct Both Rates to End of Irradiation ($t = 0$) or Use Time Difference $\\Delta t = t_2 - t_1 = 10.0 - 5.0 = 5.0\\text{ min}$:** $$e^{\\lambda(t_2 - t_1)} = e^{0.30807 \\times 5.0} = e^{1.5403} = \\mathbf{4.6661}$$',
            '**Step 3 — Mass of Al in Unknown Sample ($m_{\\text{Al}}$):** $$m_{\\text{Al}} = m_{\\text{std}} \\cdot \\frac{R_{\\text{unk}}}{R_{\\text{std}}} \\cdot e^{\\lambda(t_2 - t_1)} = 10.5\\ \\mu\\text{g} \\times \\frac{1.37 \\times 10^3}{5.37 \\times 10^3} \\times 4.6661 = \\mathbf{12.50\\ \\mu\\text{g}}$$',
            '**Step 4 — Concentration of Al in $\\mu\\text{g/g}$ (Sample Mass $= 240.0\\text{ mg} = 0.2400\\text{ g}$):** $$\\text{Concentration} = \\frac{12.50\\ \\mu\\text{g}}{0.2400\\text{ g}} = \\mathbf{52.08\\ \\mu\\text{g/g}}\\ (\\text{ppm})$$',
          ],
          examTip: 'Do NOT stop at $12.50\\ \\mu\\text{g}$! Always divide by sample mass in grams ($0.240\\text{ g}$) to report the final answer in **$\\mu\\text{g/g}$** ($52.08\\ \\mu\\text{g/g}$).',
        },
        {
          id: 'u2-pyq-cpaa-naa',
          question: '(a) Write the full forms of (i) RNAA, (ii) FNAA, and (iii) CPAA. (b) "CPAA and NAA are complementary to each other" — Defend the statement with reason.',
          years: ['2022 (Q2b)', '2023 (Q1b)'],
          repeatCount: 2,
          marks: '4.5M (1.5 + 3)',
          stars: 5,
          answerBlocks: [
            '**(a) Full Forms:** (i) **RNAA** = Radiochemical Neutron Activation Analysis; (ii) **FNAA** = Fast Neutron Activation Analysis; (iii) **CPAA** = Charged Particle Activation Analysis.',
            '**(b) Why CPAA and NAA Are Complementary:**',
            '1. **Elemental Range:** Thermal **NAA** has extremely high sensitivity for **medium and heavy elements ($Z > 15$)**, but very low sensitivity for light elements (B, C, N, O, F) whose thermal $(n,\\gamma)$ cross-sections are negligible or yield stable products. **CPAA** (using $p, d, ^3\\text{He}, \\alpha$ beams) excels precisely at ultra-trace determination of **light elements (B, C, N, O)** because light nuclei have low Coulomb barriers, whereas heavy nuclei repel charged projectiles.',
            '2. **Sample Depth:** Uncharged neutrons penetrate deeply to give **bulk** elemental composition in NAA, whereas charged particles lose energy rapidly and have short ranges, making CPAA ideal for **surface and thin-film** analysis.',
            'Hence NAA (bulk + heavy/medium elements) and CPAA (surface + light elements) fill each other\'s blind spots seamlessly!',
          ],
        },
      ],
    },
  ],
};
