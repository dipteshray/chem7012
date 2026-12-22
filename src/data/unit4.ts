import { UnitData } from '../types';

export const unit4: UnitData = {
  id: 'unit-4',
  number: 4,
  shortTitle: 'Counting Statistics & Optimization',
  title: 'Unit 4 · Statistical Methods in Analytical Chemistry',
  hours: 7,
  stars: 5,
  accent: '#14663f',
  subtitle:
    'Complete point-by-point notes covering probability, Binomial distribution derivation (mean & variance), radioactivity as a statistical phenomenon, standard deviation of counting data, Poisson distribution, error propagation & counting optimization.',
  syllabusScope:
    'Application of counting statistics in analytical and nuclear measurements: probability and binomial distribution, radioactivity as a statistical phenomenon, standard deviation of counting data, Poisson distribution, optimization of counting experiments.',
  simulatorId: 'counting',
  topics: [
    {
      id: 'u4-binomial',
      number: '4.1',
      title: 'Probability Foundations & Complete Derivation of Binomial Distribution Law (Mean & Variance)',
      syllabusTag: 'Probability and binomial distribution',
      stars: 5,
      readMinutes: 13,
      intro:
        'Every time you count a radioactive source for 1 minute with a Geiger–Müller counter, you get a slightly different number—say 89, 120, 94, 110, 105...—even when the instrument is working flawlessly! That random spread is NOT experimental error; it is an intrinsic quantum-statistical law of nature governed first by the **Binomial Distribution**.',
      sections: [
        {
          heading: 'Basic Probability & Average Value of a Discrete Distribution',
          paragraphs: [
            'Suppose a large set contains $N_0$ total outcomes of which $n_i$ belong to kind $i$ (so $\\sum_i n_i = N_0$). The **probability ($P_i$)** of randomly drawing kind $i$ is $P_i = \\frac{n_i}{N_0}$, satisfying normalization $\\sum_i P_i = 1$. If each outcome carries numerical value $x_i$, the **arithmetic mean (expected value)** is $\\bar{x} = \\sum_i P_i x_i$.',
            'For any individual measurement $x_i$, its **deviation from the mean** is $\\Delta_i = x_i - \\bar{x}$. Because positive and negative deviations cancel identically ($\\sum \\Delta_i = 0$), spread is measured by the **Variance ($\\sigma^2 = \\overline{\\Delta^2} = \\overline{x^2} - \\bar{x}^2$)** and its square root, the **Root Mean Square Standard Deviation ($\\sigma$)**.',
          ],
          callout: {
            kind: 'example',
            title: 'Worked Class Example — 10-Minute Radioactive Counting Data Table',
            body: [
              'Ten consecutive 1-minute counts of a steady source gave: `89, 120, 94, 110, 105, 108, 85, 83, 101, 95` (Sum $= 990$).',
              '• **Mean:** $\\bar{x} = 990 / 10 = \\mathbf{99\\text{ cpm}}$.',
              '• **Deviations ($\\Delta_i = x_i - 99$):** `-10, +21, -5, +11, +6, +9, -14, -16, +2, -4` (Check: $\\sum \\Delta_i = 0$).',
              '• **Squared Deviations ($\\Delta_i^2$):** `100, 441, 25, 121, 36, 81, 196, 256, 4, 16` (Sum $= 1276$).',
              '• **Mean Square Deviation (Variance):** $\\sigma^2 = 1276 / 10 = 127.6 \\implies$ **RMS Standard Deviation:** $\\sigma = \\sqrt{127.6} = \\mathbf{11.3\\text{ cpm}}$ (closely matching the theoretical Poisson value $\\sqrt{99} = 9.95$!).',
            ],
          },
        },
        {
          heading: 'Step-by-Step Derivation of the Binomial Distribution Law W(r)',
          paragraphs: [
            'Consider $n$ independent, identical trials (or $n$ radioactive atoms), where each single trial has only two mutually exclusive outcomes: **Success** (e.g., an atom decays during time $t$) with constant probability **$p$**, or **Failure** (atom survives) with probability **$q = 1 - p$** (so $p + q = 1$). We seek the exact probability **$W(r)$** of observing *exactly $r$ successes* and $(n - r)$ failures.',
          ],
          callout: {
            kind: 'derivation',
            title: 'Complete Derivation of W(r), Normalization, Mean (r̄ = np) & Variance (σ² = npq)',
            body: [
              '**1. Derivation of $W(r)$:** The probability of one specific sequence in which the first $r$ objects succeed and the remaining $(n-r)$ fail is $p^r q^{n-r}$. Next, count how many distinct ways we can choose which $r$ objects out of $n$ succeed: the 1st can be picked in $n$ ways, 2nd in $(n-1)$, ..., $r$-th in $(n-r+1)$ ways, giving $n(n-1)\\cdots(n-r+1) = \\frac{n!}{(n-r)!}$ ordered arrangements. Since the order among the $r$ identical successes does not matter, divide by $r!$ permutations. Multiplying the number of combinations by $p^r q^{n-r}$ gives the **Binomial Distribution Law**:',
              '$$\\mathbf{W(r) = \\frac{n!}{(n - r)!\\,r!}\\,p^r q^{n-r} = {}^nC_r\\,p^r q^{n-r}}$$',
              '**2. Normalization Check:** By the binomial theorem, $\\sum_{r=0}^n W(r) = \\sum_{r=0}^n {}^nC_r p^r q^{n-r} = (p + q)^n = 1^n = \\mathbf{1}$.',
              '**3. Generating-Function Proof of Mean ($\\bar{r} = np$):** Introduce a dummy variable $x$ by replacing $p$ with $px$ in the binomial expansion:',
              '$$(px + q)^n = \\sum_{r=0}^n {}^nC_r (px)^r q^{n-r} = \\sum_{r=0}^n x^r W(r)$$',
              'Differentiate both sides once with respect to $x$: $$n p (px + q)^{n-1} = \\sum_{r=0}^n r\\,x^{r-1} W(r)$$ Now set $x = 1$ (using $p + q = 1$): $$n p (1)^{n-1} = \\sum_{r=0}^n r\\,W(r) \\implies \\mathbf{\\bar{r} = np}$$',
              '**4. Generating-Function Proof of Variance ($\\sigma_r^2 = npq = np(1-p)$):** Differentiate a second time with respect to $x$: $$n(n - 1) p^2 (px + q)^{n-2} = \\sum_{r=0}^n r(r - 1)\\,x^{r-2} W(r)$$ Set $x = 1$: $$n(n - 1) p^2 = \\sum_{r=0}^n r^2 W(r) - \\sum_{r=0}^n r W(r) = \\overline{r^2} - \\bar{r} \\implies \\overline{r^2} = n(n-1)p^2 + np$$ Finally, substitute into Variance $\\sigma_r^2 = \\overline{r^2} - (\\bar{r})^2$:',
              '$$\\sigma_r^2 = [n(n - 1)p^2 + np] - (np)^2 = n^2 p^2 - np^2 + np - n^2 p^2 = np(1 - p) = \\mathbf{npq}$$',
              'Taking the square root gives the **Binomial Standard Deviation**: **$\\sigma_r = \\sqrt{npq} = \\sqrt{np(1 - p)}$**.',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Binomial Distribution Law', latex: 'W(r) = \\frac{n!}{(n-r)!\\,r!}\\,p^r q^{n-r}, \\qquad p + q = 1' },
        { label: 'Binomial Mean, Variance & SD', latex: '\\bar{r} = np, \\qquad \\sigma_r^2 = np(1-p) = npq, \\qquad \\sigma_r = \\sqrt{npq}' },
      ],
      pyqs: [
        {
          id: 'u4-pyq-binomial',
          question: '(a) Derive the binomial distribution law mentioning the meaning of all symbols used in the context of statistical data analysis. (b) Prove that $\\bar{r} = np$. (c) Hence, derive the equation of Variance in terms of probability of success ($p$).',
          years: ['2022 (Q4a, b)', '2024 (Q2a, b, c)'],
          repeatCount: 2,
          marks: '4M (2022) / 8M (2024)',
          stars: 5,
          answerBlocks: [
            '**(a) Binomial Distribution Law:** Let $n =$ total number of independent trials (or radioactive atoms), $r =$ number of observed successes (decays), $p =$ probability of success in a single trial, $q = 1 - p =$ probability of failure, and $W(r) =$ probability of exactly $r$ successes. Any single ordered sequence of $r$ successes and $(n-r)$ failures has probability $p^r q^{n-r}$. The number of distinct unordered ways to choose $r$ objects out of $n$ is ${}^nC_r = \\frac{n!}{(n-r)!\\,r!}$. Multiplying both gives: $$W(r) = \\frac{n!}{(n-r)!\\,r!}\\,p^r q^{n-r}$$',
            '**(b) Proof of Mean ($\\bar{r} = np$):** From the binomial expansion $(px + q)^n = \\sum_{r=0}^n x^r W(r)$, differentiate both sides w.r.t. $x$: $$n p(px + q)^{n-1} = \\sum_{r=0}^n r x^{r-1} W(r)$$ Putting $x = 1$ (since $p + q = 1$) gives $\\sum_{r=0}^n r W(r) = \\mathbf{\\bar{r} = np}$.',
            '**(c) Derivation of Variance in Terms of $p$:** Differentiate once more w.r.t. $x$: $$n(n-1)p^2(px + q)^{n-2} = \\sum_{r=0}^n r(r-1)x^{r-2} W(r)$$ Putting $x = 1$ yields $n(n-1)p^2 = \\overline{r^2} - \\bar{r} \\implies \\overline{r^2} = n(n-1)p^2 + np$. Therefore: $$\\sigma_r^2 = \\overline{r^2} - \\bar{r}^2 = n^2 p^2 - np^2 + np - n^2 p^2 = \\mathbf{np(1 - p)}$$',
          ],
          examTip: 'Full 8-mark blockbuster question in 2024 AND 4 marks in 2022! The $(px+q)^n$ generating-function trick is Prof. D. Das\'s exact classroom method.',
        },
      ],
    },
    {
      id: 'u4-radioactivity-sd',
      number: '4.2',
      title: 'Radioactivity as a Statistical Phenomenon & Standard Deviation of Counting Data',
      syllabusTag: 'Radioactivity as a statistical phenomenon, standard deviation of counting data',
      stars: 5,
      readMinutes: 9,
      intro:
        'Applying the Binomial Distribution directly to a collection of $N_0$ radioactive atoms explains why counting precision depends solely on the **total number of counts collected ($M$)**—giving the single most useful practical rule in nuclear laboratories: **$\\sigma = \\sqrt{M}$**!',
      sections: [
        {
          heading: 'Applying Binomial Statistics to Radioactive Decay',
          paragraphs: [
            'Consider a sample containing $N_0$ identical radioactive nuclei with decay constant $\\lambda$, observed for a counting period $t$. Each nucleus independently either **survives** with probability $q = e^{-\\lambda t}$ or **decays** with probability $p = 1 - e^{-\\lambda t}$. Substituting $n = N_0$, $p = 1 - e^{-\\lambda t}$, and $q = e^{-\\lambda t}$ into the Binomial formulas immediately yields:',
            '• **Expected (Mean) Number of Disintegrations ($M = \\bar{r}$):** $$M = N_0 p = N_0\\left(1 - e^{-\\lambda t}\\right)$$',
            '• **Exact Standard Deviation ($\\sigma_M$):** $$\\sigma_M = \\sqrt{N_0 p q} = \\sqrt{N_0(1 - e^{-\\lambda t})e^{-\\lambda t}} = \\mathbf{\\sqrt{M\\,e^{-\\lambda t}}}$$',
            '**Practical Laboratory Limit ($t \\ll t_{1/2}$, i.e. $\\lambda t \\ll 1$):** Whenever the counting duration $t$ is much shorter than the isotope\'s half-life, $e^{-\\lambda t} \\approx 1$, so the standard deviation of a single total count $M$ reduces cleanly to:',
            '$$\\mathbf{\\sigma_M = \\sqrt{M}} \\qquad \\text{and Relative (Fractional) Standard Deviation} \\qquad \\mathbf{\\frac{\\sigma_M}{M} = \\frac{1}{\\sqrt{M}}}$$',
          ],
          callout: {
            kind: 'example',
            title: 'Counting Precision Rule — Why Collecting More Counts Slashes % Error',
            body: [
              'Suppose a sample emits at a steady rate of $100\\text{ cpm}$. Compare counting for $1\\text{ min}$, $10\\text{ min}$, and $100\\text{ min}$:',
              '• **1 min ($M = 100$ counts):** $\\sigma = \\sqrt{100} = 10 \\implies$ Relative SD $= \\frac{10}{100} = \\mathbf{10\\%}$ (Rate $= 100 \\pm 10\\text{ cpm}$).',
              '• **10 min ($M = 1000$ counts):** $\\sigma = \\sqrt{1000} = 31.6 \\implies$ Relative SD $= \\mathbf{3.16\\%}$ (Rate $= 100 \\pm 3.16\\text{ cpm}$).',
              '• **100 min ($M = 10,000$ counts):** $\\sigma = \\sqrt{10,000} = 100 \\implies$ Relative SD $= \\mathbf{1.0\\%}$ (Rate $= 100 \\pm 1.0\\text{ cpm}$)!',
              '**Golden Rule:** To achieve **$1\\%$ relative precision** ($\\sigma/M = 0.01$), you MUST collect at least **$M = 10,000$ total counts**! For **$0.1\\%$ precision**, you need $1,000,000$ counts.',
            ],
          },
        },
        {
          heading: 'Standard Deviation of Count Rate (R = M / t) & Confidence Intervals',
          paragraphs: [
            'If $M$ counts are recorded during counting time $t$, the **count rate** is $R = M / t$. Since $t$ is measured accurately with negligible error, the standard deviation of the count rate is:',
            '$$\\sigma_R = \\frac{\\sigma_M}{t} = \\frac{\\sqrt{M}}{t} = \\mathbf{\\sqrt{\\frac{R}{t}}}$$',
            'In terms of confidence levels (for $M > 20$ where Poisson approaches the symmetric Gaussian bell curve): **$68.3\\%$** of repeat counts fall within $\\bar{M} \\pm 1\\sigma$, **$95.5\\%$** within $\\bar{M} \\pm 2\\sigma$ (often called the 95% confidence level at $\\pm 1.96\\sigma$), and **$99.7\\%$** within $\\bar{M} \\pm 3\\sigma$. The **Probable Error ($E_p = 0.6745\\,\\sigma$)** marks the 50% confidence band.',
          ],
        },
      ],
      formulas: [
        { label: 'Radioactive Count SD & Rate SD', latex: '\\sigma_M = \\sqrt{M e^{-\\lambda t}} \\approx \\sqrt{M}, \\qquad \\sigma_R = \\frac{\\sqrt{M}}{t} = \\sqrt{\\frac{R}{t}}' },
        { label: 'Relative % Standard Deviation', latex: '\\%\\,\\text{RSD} = \\frac{100}{\\sqrt{M}}\\%' },
      ],
      pyqs: [],
    },
    {
      id: 'u4-poisson',
      number: '4.3',
      title: 'Poisson Distribution: Step-by-Step Derivation from Binomial & Radioactive Counting Conditions',
      syllabusTag: 'Poisson distribution',
      stars: 5,
      readMinutes: 10,
      intro:
        'Computing $n!$ in the Binomial formula is completely impossible when $n \\sim 10^{20}$ radioactive atoms! Fortunately, in real radioactivity experiments $n$ is enormous ($n \\to \\infty$) while single-atom decay probability $p$ is tiny ($p \\ll 1$) and the mean count $\\bar{r} = np$ stays finite—reducing Binomial smoothly into the exact **Poisson Distribution**!',
      sections: [
        {
          heading: 'Exact Mathematical Derivation of Poisson Distribution from Binomial',
          paragraphs: [
            'Start with the Binomial Distribution $W(r) = \\frac{n!}{(n-r)!\\,r!}\\,p^r (1 - p)^{n-r}$ and impose the **three Poisson conditions**: (1) $n \\to \\infty$ (vast number of radioactive atoms); (2) $p \\ll 1$ (very small decay probability per atom during observation time, meaning $t \\ll t_{1/2}$); and (3) finite constant mean $\\bar{r} = np$ (so $p = \\bar{r}/n$).',
          ],
          callout: {
            kind: 'derivation',
            title: 'Step-by-Step Limit Proof (PYQ 2022 Q4c)',
            body: [
              '**Step 1 — Expand Factorials & Substitute $p = \\bar{r}/n$:** $$W(r) = \\frac{n(n-1)(n-2)\\cdots[n - (r-1)]}{r!}\\left(\\frac{\\bar{r}}{n}\\right)^r \\left(1 - \\frac{\\bar{r}}{n}\\right)^{n-r}$$',
              '**Step 2 — Distribute the $n^r$ Denominator Across the $r$ Factors in the Numerator:** $$W(r) = \\frac{\\bar{r}^r}{r!}\\left[1 \\cdot \\left(1 - \\frac{1}{n}\\right)\\left(1 - \\frac{2}{n}\\right)\\cdots\\left(1 - \\frac{r-1}{n}\\right)\\right] \\cdot \\frac{\\left(1 - \\frac{\\bar{r}}{n}\\right)^n}{\\left(1 - \\frac{\\bar{r}}{n}\\right)^r}$$',
              '**Step 3 — Take the Limit $n \\to \\infty$ (with $r$ and $\\bar{r}$ Finite):** Every term $\\left(1 - \\frac{k}{n}\\right) \\to 1$, the denominator $\\left(1 - \\frac{\\bar{r}}{n}\\right)^r \\to 1$, and by the fundamental exponential limit $\\lim_{n\\to\\infty}\\left(1 - \\frac{\\bar{r}}{n}\\right)^n = e^{-\\bar{r}}$. Hence:',
              '$$\\mathbf{W(r) = \\frac{\\bar{r}^r}{r!}\\,e^{-\\bar{r}}}$$',
              '**Step 4 — Variance & SD of Poisson Distribution:** Since $p \\ll 1 \\implies q = 1 - p \\approx 1$, the Binomial variance $\\sigma^2 = npq$ becomes **$\\sigma^2 = np = \\bar{r}$** (a hallmark of Poisson statistics: **Variance equals Mean!**), giving **$\\sigma = \\sqrt{\\bar{r}}$**.',
            ],
          },
        },
        {
          heading: 'Worked Class Problem — Binomial Probability for 4 Atoms Over One Half-Life',
          paragraphs: [
            'When $n$ is very small (e.g. $n = 4$ atoms observed for exactly one half-life $t = t_{1/2}$, where $p = 1 - e^{-\\ln 2} = 0.5$ and $q = 0.5$), Poisson does **NOT** apply ($p$ is large, $n$ is tiny!) and we must use exact Binomial probabilities: $W(r) = {}^4C_r (0.5)^4 = {}^4C_r / 16$. This gives $W(0) = 1/16$, $W(1) = 4/16$, $W(2) = 6/16$ (most probable, $\\bar{r} = np = 2$), $W(3) = 4/16$, and $W(4) = 1/16$ (sum $= 16/16 = 1$). Once $n \\gg 1$ and $p \\ll 1$, Poisson becomes exact, and once $\\bar{r} > 20$, Poisson becomes practically indistinguishable from the symmetric **Gaussian (Normal) Distribution** $W(r) = \\frac{1}{\\sqrt{2\\pi\\bar{r}}}\\exp\\left[-\\frac{(r - \\bar{r})^2}{2\\bar{r}}\\right]$!',
          ],
        },
      ],
      formulas: [
        { label: 'Poisson Distribution Law & Variance', latex: 'W(r) = \\frac{\\bar{r}^r}{r!}\\,e^{-\\bar{r}}, \\qquad \\sigma^2 = \\bar{r}, \\qquad \\sigma = \\sqrt{\\bar{r}}' },
      ],
      figures: [
        {
          id: 'fig-u4-poisson',
          src: 'https://upload.wikimedia.org/wikipedia/commons/1/16/Poisson_pmf.svg',
          title: 'Fig. 4.1 — Poisson Probability Mass Function for Mean Counts λ = 1, 4, and 10',
          caption: 'Asymmetric at tiny counts (λ = 1), becoming progressively more symmetric and bell-shaped (approaching the Gaussian distribution) as mean count increases.',
          sourceLabel: 'Wikimedia Commons · Poisson PMF',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u4-pyq-poisson',
          question: 'Starting from the binomial distribution, derive the expression for the Poisson distribution. Mention the condition that a radioactive counting experiment must satisfy so that Poisson distribution may be applied.',
          years: ['2022 (Q4c)'],
          repeatCount: 1,
          marks: '4M (3 + 1)',
          stars: 5,
          answerBlocks: [
            '**Derivation from Binomial:** Start from $W(r) = \\frac{n!}{(n-r)!\\,r!}p^r(1-p)^{n-r}$ and substitute $p = \\bar{r}/n$: $$W(r) = \\frac{\\bar{r}^r}{r!}\\left[1\\left(1-\\frac{1}{n}\\right)\\cdots\\left(1-\\frac{r-1}{n}\\right)\\right]\\frac{(1-\\bar{r}/n)^n}{(1-\\bar{r}/n)^r}$$ Taking the limit $n \\to \\infty$ with finite $\\bar{r}$: every $(1 - k/n) \\to 1$, $(1 - \\bar{r}/n)^r \\to 1$, and $\\lim_{n\\to\\infty}(1 - \\bar{r}/n)^n = e^{-\\bar{r}}$, yielding the **Poisson Distribution**: $$W(r) = \\frac{\\bar{r}^r}{r!}\\,e^{-\\bar{r}}$$',
            '**Conditions for Radioactive Counting Experiments:** (1) The sample must contain an **extremely large number of radioactive nuclei ($n \\to \\infty$)**; (2) The **counting time $t$ must be very short compared to the half-life ($t \\ll t_{1/2}$)** so that the decay probability per nucleus $p = 1 - e^{-\\lambda t} \\ll 1$ and the average activity $\\bar{r} = np$ remains constant during the count.',
          ],
          examTip: 'Never forget the $+1$ mark condition ($t \\ll t_{1/2}$ and $n \\to \\infty$) — examiners specifically check for $t \\ll t_{1/2}$!',
        },
      ],
    },
    {
      id: 'u4-error-propagation',
      number: '4.4',
      title: 'Propagation of Errors in Analytical & Radioactive Counting Measurements',
      syllabusTag: 'Standard deviation & error propagation in counting data',
      stars: 4,
      readMinutes: 8,
      intro:
        'In real experiments we never measure a radioactive sample in complete isolation—cosmic rays and natural surroundings always add a **background count ($B$)** that must be subtracted from the gross **(Source + Background) count ($S+B$)**. How do the random uncertainties of $S+B$ and $B$ combine? They ALWAYS add in **quadrature** (never linearly)!',
      sections: [
        {
          heading: 'General Error Propagation Formula & Rules for Sum, Difference, Product & Quotient',
          paragraphs: [
            'If a derived quantity $u = f(x, y, z, \\dots)$ depends on independent measured variables $x, y, z$ with standard deviations $\\sigma_x, \\sigma_y, \\sigma_z$, taking first-order differentials and averaging squared deviations (cross terms $\\overline{\\Delta x\\Delta y} = 0$ for independent variables!) yields the **Master Error Propagation Equation**:',
            '$$\\sigma_u^2 = \\left(\\frac{\\partial u}{\\partial x}\\right)^2 \\sigma_x^2 + \\left(\\frac{\\partial u}{\\partial y}\\right)^2 \\sigma_y^2 + \\left(\\frac{\\partial u}{\\partial z}\\right)^2 \\sigma_z^2 + \\dots$$',
            'Two everyday counting rules follow immediately:',
            '1. **Addition or Subtraction ($u = x \\pm y$):** Both $\\partial u/\\partial x = 1$ and $\\partial u/\\partial y = \\pm 1$ square to $+1$, so variances **ALWAYS ADD** even when you subtract background! $$\\sigma_{x \\pm y} = \\sqrt{\\sigma_x^2 + \\sigma_y^2}$$ Thus for net source count $M_S = M_{S+B} - M_B$: **$\\sigma_S = \\sqrt{M_{S+B} + M_B}$**, and for net count rate $R_S = R_{S+B} - R_B$: **$\\sigma_{R_S} = \\sqrt{\\frac{R_{S+B}}{T_{S+B}} + \\frac{R_B}{T_B}}$**.',
            '2. **Multiplication or Division ($u = x \\cdot y$ or $u = x / y$):** Relative variances add in quadrature: $\\left(\\frac{\\sigma_u}{u}\\right)^2 = \\left(\\frac{\\sigma_x}{x}\\right)^2 + \\left(\\frac{\\sigma_y}{y}\\right)^2$.',
          ],
          callout: {
            kind: 'example',
            title: 'Worked Class Examples (Direct from Prof. D. Das Notes)',
            body: [
              '**Example 1 (Background Subtraction):** A sample + background gave $1071$ counts in $10\\text{ min}$, and background alone gave $521$ counts in $10\\text{ min}$. Net sample counts $= 1071 - 521 = 550$. Standard deviation $= \\sqrt{1071 + 521} = \\sqrt{1592} = \\mathbf{39.9}$ counts. Thus net count $= \\mathbf{550 \\pm 39.9}$ (or net rate $= \\mathbf{55.0 \\pm 4.0\\text{ cpm}}$).',
              '**Example 2 (Count Rate Precision):** $1120$ counts are recorded in $5.0\\text{ s}$. Count rate $R = 1120 / 5 = 224\\text{ cps}$; standard deviation $\\sigma_R = \\frac{\\sqrt{1120}}{5} = \\frac{33.47}{5} = \\mathbf{6.7\\text{ cps}}$. Reported result: **$\\mathbf{224 \\pm 6.7\\text{ cps}}$**.',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Net Source Count Rate & Standard Deviation', latex: 'R_S = R_{S+B} - R_B, \\qquad \\sigma_S = \\sqrt{\\frac{R_{S+B}}{T_{S+B}} + \\frac{R_B}{T_B}}' },
      ],
      pyqs: [],
    },
    {
      id: 'u4-optimization',
      number: '4.5',
      title: 'Optimization of Counting Experiments (Minimum-Error Time Allocation Derivation & Numerical)',
      syllabusTag: 'Optimization of counting experiments',
      stars: 5,
      readMinutes: 11,
      intro:
        'Suppose you only have a fixed total laboratory time $T = T_{S+B} + T_B$ (say 20 minutes) to count both your radioactive sample ($S+B$) and the background ($B$). Should you split the time equally (10 min + 10 min)? **NO!** Calculus proves that allocating time in proportion to the square root of each count rate strictly minimizes your final uncertainty—and this exact derivation is the climax of Prof. D. Das\'s Unit 4 lectures!',
      sections: [
        {
          heading: 'Calculus Derivation of the Optimum Counting-Time Ratio',
          paragraphs: [
            'Let total available time $T = T_{S+B} + T_B$ be fixed (so $dT_{S+B} + dT_B = 0 \\implies \\frac{dT_B}{dT_{S+B}} = -1$). We want to choose $T_{S+B}$ and $T_B$ to **minimize the variance $\\sigma_S^2$** of the net source count rate $R_S = R_{S+B} - R_B$:',
          ],
          callout: {
            kind: 'derivation',
            title: 'Exact Derivation of T_(S+B) / T_B = √(R_(S+B) / R_B)',
            body: [
              '**Step 1 — Write Variance of Net Count Rate:** $$\\sigma_S^2 = \\frac{R_{S+B}}{T_{S+B}} + \\frac{R_B}{T_B}$$',
              '**Step 2 — Differentiate w.r.t. $T_{S+B}$ and Set Equal to Zero (Minimum Condition):** $$\\frac{d(\\sigma_S^2)}{dT_{S+B}} = -\\frac{R_{S+B}}{T_{S+B}^2} - \\frac{R_B}{T_B^2}\\frac{dT_B}{dT_{S+B}} = 0$$',
              '**Step 3 — Substitute $\\frac{dT_B}{dT_{S+B}} = -1$:** $$-\\frac{R_{S+B}}{T_{S+B}^2} + \\frac{R_B}{T_B^2} = 0 \\implies \\frac{T_{S+B}^2}{T_B^2} = \\frac{R_{S+B}}{R_B}$$',
              '**Step 4 — Take Square Root (Golden Optimization Equation):** $$\\mathbf{\\frac{T_{S+B}}{T_B} = \\sqrt{\\frac{R_{S+B}}{R_B}}}$$',
              '**Physical Meaning:** (a) When the sample is very strong ($R_{S+B} \\gg R_B$), spend almost all your time counting the sample ($T_{S+B} \\gg T_B$); (b) When the sample is ultra-weak ($R_{S+B} \\approx R_B$), divide the time nearly **50 : 50** ($T_{S+B} \\approx T_B$)!',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Optimal Counting Time Split (Fixed Total Time T)', latex: '\\frac{T_{S+B}}{T_B} = \\sqrt{\\frac{R_{S+B}}{R_B}}, \\qquad T_{S+B} + T_B = T' },
      ],
      pyqs: [
        {
          id: 'u4-pyq-optimization-worked',
          question: 'Derive the optimum time-allocation condition $\\frac{T_{S+B}}{T_B} = \\sqrt{\\frac{R_{S+B}}{R_B}}$ for minimizing error in a fixed total counting time $T$. A preliminary 20-minute experiment gave $846$ counts in $10\\text{ min}$ for Source + Background and $73$ counts in $10\\text{ min}$ for Background alone. Compare the net count rate and standard deviation for (i) equal 10+10 min split vs. (ii) optimal 20-min split.',
          years: ['Model Expected (Prof. D. Das Class Problem)'],
          repeatCount: 0,
          marks: '5M',
          stars: 5,
          isModelExpected: true,
          answerBlocks: [
            '**Rates from Preliminary Run:** $R_{S+B} = 846 / 10 = 84.6\\text{ cpm}$; $R_B = 73 / 10 = 7.3\\text{ cpm}$; Net Source Rate $R_S = 84.6 - 7.3 = \\mathbf{77.3\\text{ cpm}}$.',
            '**(i) Equal 10 + 10 min Split ($T_{S+B} = 10\\text{ min}, T_B = 10\\text{ min}$):** $$\\sigma_S = \\sqrt{\\frac{84.6}{10} + \\frac{7.3}{10}} = \\sqrt{8.46 + 0.73} = \\sqrt{9.19} = \\mathbf{\\pm 3.03\\text{ cpm}}$$ Result: **$77.3 \\pm 3.03\\text{ cpm}$** *(Note: always add variances in quadrature, never add individual SDs linearly!)*.',
            '**(ii) Optimal 20-min Split:** First compute optimal time ratio: $$\\frac{T_{S+B}}{T_B} = \\sqrt{\\frac{84.6}{7.3}} = \\sqrt{11.589} = \\mathbf{3.404}$$ Since $T_{S+B} + T_B = 20\\text{ min} \\implies 4.404\\,T_B = 20 \\implies \\mathbf{T_B = 4.54\\text{ min}}$ and **$\\mathbf{T_{S+B} = 15.46\\text{ min}}$**. Now compute the optimized standard deviation: $$\\sigma_{S,\\text{opt}} = \\sqrt{\\frac{84.6}{15.46} + \\frac{7.3}{4.54}} = \\sqrt{5.472 + 1.608} = \\sqrt{7.080} = \\mathbf{\\pm 2.66\\text{ cpm}}$$',
            '**Conclusion:** Reallocating the exact same 20 minutes from $10/10$ to $15.46/4.54\\text{ min}$ cuts the uncertainty from $\\pm 3.03\\text{ cpm}$ down to **$\\pm 2.66\\text{ cpm}$**—a **$1.14\\times$ precision boost** for free!',
          ],
          examTip: 'This exact numerical ($84.6$ and $7.3\\text{ cpm}$) is directly from Prof. D. Das\'s Burdwan lecture notes—memorize the clean $3.404$ ratio!',
        },
      ],
    },
  ],
};
