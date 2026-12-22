import { UnitData } from '../types';

export const unit6: UnitData = {
  id: 'unit-6',
  number: 6,
  shortTitle: 'Chromatography, GC, HPLC & Ionic Liquids',
  title: 'Unit 6 · Separation Techniques: Chromatography, GC, HPLC & Ionic Liquids',
  hours: 7,
  stars: 4,
  accent: '#0891b2',
  subtitle:
    'Complete point-by-point notes covering chromatographic band broadening, Plate & Rate (Van Deemter) theory, column efficiency, resolution numericals, Gas Chromatography, HPLC, and Ionic Liquids as green solvents.',
  syllabusScope:
    'Chromatography: band broadening, column efficiency; column resolution, numerical problems, gas chromatography, high performance chromatography. Ionic liquids: synthesis, properties and applications, green solvent.',
  simulatorId: 'chromatography',
  topics: [
    {
      id: 'u6-band-broadening',
      number: '6.1',
      title: 'Chromatographic Theory: Band Broadening, Plate Theory (N, H) & Van Deemter Equation',
      syllabusTag: 'Chromatography: band broadening, column efficiency',
      stars: 5,
      readMinutes: 12,
      intro:
        'Chromatography separates chemical mixtures by continuously partitioning analytes between a fixed **stationary phase** and a flowing **mobile phase**. Even when a sample is injected as an ultra-narrow plug, its band inevitably widens as it travels down the column—a phenomenon called **Band Broadening** that governs **Column Efficiency** via Plate Theory and the Van Deemter Equation!',
      sections: [
        {
          heading: 'Plate Theory of Chromatography (Martin & Synge): Theoretical Plates (N) & HETP (H)',
          paragraphs: [
            'Martin and Synge (Nobel Prize 1952) imagined dividing a chromatographic column of length $L$ into $N$ thin, imaginary horizontal slices called **Theoretical Plates**, each thick enough for the solute to reach one complete distribution equilibrium between mobile and stationary phases. The thickness of one plate is the **Height Equivalent to a Theoretical Plate (HETP or $H$)**:',
            '$$H = \\frac{L}{N} \\implies N = \\frac{L}{H}$$',
            'Because a Gaussian peak\'s variance grows linearly with column length ($\\sigma^2 = H \\cdot L$), plate height physically equals variance per unit length ($H = \\sigma^2 / L$). **Smaller $H$ and larger $N$ mean narrower peaks and higher column efficiency!** Directly from an experimental chromatogram (retention time $t_R$, baseline peak width $W = 4\\sigma$, or width at half-height $W_{1/2} = 2.355\\sigma$), we calculate $N$ as:',
            '$$N = 16\\left(\\frac{t_R}{W}\\right)^2 = 5.54\\left(\\frac{t_R}{W_{1/2}}\\right)^2$$',
          ],
        },
        {
          heading: 'Rate Theory & Complete Physical Meaning of the Van Deemter Equation',
          paragraphs: [
            'Plate Theory treats equilibration as instantaneous, so it cannot explain why peak sharpness changes with mobile-phase flow velocity ($u$). **J. J. van Deemter (1956)** developed **Rate Theory**, showing that plate height $H$ is the sum of **three kinetic band-broadening mechanisms**:',
            '$$\\mathbf{H = A + \\frac{B}{u} + C u}$$',
            '**1. Eddy Diffusion / Multiple-Path Term ($A = 2\\lambda d_p$):** Inside a packed column, solute molecules wind around packing particles of diameter $d_p$ along different tortuous channels—some paths are slightly shorter, others longer—so identical molecules exit at slightly different times. **$A$ is independent of flow velocity $u$**. It is minimized by using small, uniformly sized, tightly packed particles; in unpacked **open-tubular capillary columns (WCOT)**, **$A = 0$**!',
            '**2. Longitudinal (Molecular) Diffusion Term ($B/u = 2\\gamma D_M / u$):** By Fick\'s law, solute molecules naturally diffuse axially outward from the high-concentration band centre toward the dilute edges. The slower the flow velocity $u$, the longer the solute sits in the column and the wider it spreads—hence the inverse $1/u$ dependence! Because gas diffusion coefficients ($D_M$) are $\\sim 10^4\\times$ larger than liquid ones, the **$B/u$ term is huge in GC** at low flow rates but almost negligible in HPLC.',
            '**3. Resistance to Mass Transfer Term ($Cu = (C_S + C_M)u$):** Partitioning solute molecules into and out of the stationary phase (and across stagnant mobile-phase pockets) takes finite time. At **high flow velocity $u$**, molecules in the fast-moving stream sweep far ahead of molecules temporarily lagged inside the stationary phase, stretching the band linearly with $u$. Minimized by using **very thin stationary-phase liquid films ($d_f$)**, **tiny porous particles ($3\\text{–}5\\ \\mu\\text{m}$ in HPLC)**, and **low-viscosity mobile phases**.',
          ],
          callout: {
            kind: 'derivation',
            title: 'Derivation of Optimum Mobile-Phase Velocity (u_opt) & Minimum Plate Height (H_min)',
            body: [
              'Plotting $H = A + \\frac{B}{u} + Cu$ against $u$ gives a characteristic **asymmetric U-shaped hyperbola** (**Fig. 6.1**). To find the exact flow velocity $u_{\\text{opt}}$ giving maximum column efficiency (minimum $H$), differentiate $H$ w.r.t. $u$ and set equal to zero:',
              '$$\\frac{dH}{du} = -\\frac{B}{u^2} + C = 0 \\implies \\frac{B}{u^2} = C \\implies \\mathbf{u_{\\text{opt}} = \\sqrt{\\frac{B}{C}}}$$',
              'Substituting $u_{\\text{opt}} = \\sqrt{B/C}$ back into the Van Deemter equation gives the lowest achievable plate height:',
              '$$H_{\\min} = A + B\\sqrt{\\frac{C}{B}} + C\\sqrt{\\frac{B}{C}} = \\mathbf{A + 2\\sqrt{BC}}$$',
              '*Worked Example:* If $A = 0.40\\text{ mm}$, $B = 2.0\\text{ mm cm s}^{-1}$, and $C = 0.05\\text{ mm s cm}^{-1}$: $u_{\\text{opt}} = \\sqrt{2.0/0.05} = \\mathbf{6.325\\text{ cm s}^{-1}}$ and $H_{\\min} = 0.40 + 2\\sqrt{0.10} = \\mathbf{1.032\\text{ mm}}$.',
            ],
          },
        },
      ],
      formulas: [
        { label: 'Theoretical Plates (N) & Plate Height (H)', latex: 'N = 16\\left(\\frac{t_R}{W}\\right)^2 = 5.54\\left(\\frac{t_R}{W_{1/2}}\\right)^2, \\qquad H = \\frac{L}{N}' },
        { label: 'Van Deemter Equation & Optimum Flow', latex: 'H = A + \\frac{B}{u} + Cu, \\qquad u_{\\text{opt}} = \\sqrt{\\frac{B}{C}}, \\qquad H_{\\min} = A + 2\\sqrt{BC}' },
      ],
      figures: [
        {
          id: 'fig-u6-vandeemter',
          src: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Van-Deemter.svg',
          title: 'Fig. 6.1 — Van Deemter Plot Showing Total Plate Height H vs. Flow Velocity u',
          caption: 'Decomposes total plate height H (black) into constant Eddy diffusion A (green), hyperbolic Longitudinal diffusion B/u (red), and linear Mass transfer Cu (blue), revealing the optimum velocity u_opt.',
          sourceLabel: 'Wikimedia Commons · Van Deemter Curve',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u6-pyq-1',
          question:
            'Explain the three physical causes of band broadening in column chromatography using the Van Deemter equation. Derive expressions for optimum velocity ($u_{\\text{opt}}$) and minimum plate height ($H_{\\min}$), and calculate both for $A = 0.40\\text{ mm}$, $B = 2.0\\text{ mm cm s}^{-1}$, and $C = 0.05\\text{ mm s cm}^{-1}$.',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 5,
          isModelExpected: true,
          answerBlocks: [
            '**Van Deemter Equation:** ==$H = A + \\frac{B}{u} + Cu$==, where $A = 2\\lambda d_p$ (**Eddy diffusion** from unequal path lengths around packing particles; zero in capillary columns), $B/u = 2\\gamma D_M/u$ (**Longitudinal axial diffusion**, large at low $u$ and much larger in GC than HPLC), and $Cu = (C_S + C_M)u$ (**Resistance to mass transfer** between stationary and mobile phases, dominant at high $u$).',
            '**Derivation:** Set $\\frac{dH}{du} = -\\frac{B}{u^2} + C = 0 \\implies$ ==$u_{\\text{opt}} = \\sqrt{\\frac{B}{C}}$ and $H_{\\min} = A + 2\\sqrt{BC}$==.',
            '**Calculation:** $u_{\\text{opt}} = \\sqrt{2.0/0.05} = \\sqrt{40} = \\mathbf{6.325\\text{ cm s}^{-1}}$; $H_{\\min} = 0.40 + 2\\sqrt{2.0 \\times 0.05} = 0.40 + 0.632 = \\mathbf{1.032\\text{ mm}}$.',
          ],
          figure: {
            id: 'pyq-fig-u6-vandeemter',
            src: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Van-Deemter.svg',
            title: 'Exam Graph — Van Deemter Curve Showing A, B/u, Cu & u_opt',
            caption: 'Always sketch the hyperbolic B/u curve, rising Cu line, horizontal A line, and U-shaped total H curve with u_opt marked at the trough!',
            sourceLabel: 'Wikimedia Commons · Van Deemter Curve',
            sourceType: 'web-verified',
          },
        },
      ],
    },
    {
      id: 'u6-resolution-numericals',
      number: '6.2',
      title: 'Column Resolution (Rₛ), Capacity Factor (k′), Selectivity (α), Purnell Equation & Numerical Problems',
      syllabusTag: 'Column resolution, numerical problems',
      stars: 5,
      readMinutes: 12,
      intro:
        'A sharp peak alone does not guarantee separation if two compounds elute at nearly the same retention time! **Column Resolution ($R_s$)** quantitatively measures how cleanly two adjacent peaks separate, and the **Purnell Master Equation** shows exactly how to tune column length ($N$), thermodynamics ($\\alpha$), and retention ($k\'$) to achieve baseline separation ($R_s \\ge 1.5$).',
      sections: [
        {
          heading: 'Retention Parameters (t_M, t_R, k′, α) & Resolution Definition',
          paragraphs: [
            '1. **Dead Time ($t_M$):** Elution time of an unretained species (travels strictly at mobile-phase speed). **Adjusted Retention Time:** $t_R\' = t_R - t_M$ (actual time spent inside the stationary phase).',
            '2. **Capacity (Retention) Factor ($k\'$):** Ratio of time spent in stationary phase to mobile phase: $$k\' = \\frac{t_R - t_M}{t_M} = K\\frac{V_S}{V_M}$$ Ideal operating window is **$1 \\le k\' \\le 10$** (if $k\' < 1$, peaks elute too fast near the void volume with poor resolution; if $k\' > 10$, analysis wastes time and peaks flatten out).',
            '3. **Selectivity (Separation) Factor ($\\alpha$):** Ratio of capacity factors for a later-eluting peak 2 and earlier-eluting peak 1: $$\\alpha = \\frac{k_2\'}{k_1\'} = \\frac{t_{R2} - t_M}{t_{R1} - t_M} = \\frac{K_2}{K_1} \\ge 1$$ If $\\alpha = 1$, both solutes have identical partition constants and **no column length can ever separate them**!',
            '4. **Column Resolution ($R_s$):** Defined as peak separation divided by average baseline peak width: $$R_s = \\frac{t_{R2} - t_{R1}}{\\frac{1}{2}(W_1 + W_2)} = \\frac{2(t_{R2} - t_{R1})}{W_1 + W_2}$$ **$R_s = 1.0$** gives ~98% separation (2% overlap); **$R_s = 1.5$** represents complete **baseline separation** ($<0.3\\%$ overlap, mandatory for accurate quantitative peak integration!).',
          ],
        },
        {
          heading: 'Purnell Master Resolution Equation & Optimization Strategy',
          paragraphs: [
            'Substituting $W \\approx 4 t_{R2}/\\sqrt{N}$ and expressing $t_{R2} - t_{R1}$ in terms of $\\alpha$ and $k_2\'$ yields the **Purnell Fundamental Resolution Equation**:',
            '$$\\mathbf{R_s = \\underbrace{\\frac{\\sqrt{N}}{4}}_{\\text{Efficiency}} \\cdot \\underbrace{\\left(\\frac{\\alpha - 1}{\\alpha}\\right)}_{\\text{Selectivity}} \\cdot \\underbrace{\\left(\\frac{k_2\'}{1 + k_2\'}\\right)}_{\\text{Retention}}}$$',
            'Examining all three independent levers tells analysts how to fix overlapping peaks smartly: (1) **Efficiency ($\\sqrt{N}$):** Since $R_s \\propto \\sqrt{N} \\propto \\sqrt{L}$, **doubling $R_s$ by lengthening the column requires a $4\\times$ longer column** (quadrupling run time and back-pressure!). (2) **Retention ($k_2\'/(1+k_2\')$):** Raising $k\'$ from $0.5$ to $3$ boosts resolution substantially (by lowering GC oven temp or reducing % organic solvent in RP-HPLC), but plateaus rapidly beyond $k\' \\approx 5\\text{–}10$. (3) **Selectivity ($(\\alpha - 1)/\\alpha$ — Most Powerful Lever!):** Changing stationary phase chemistry, mobile-phase solvent type, or pH to raise $\\alpha$ just slightly from $1.05$ to $1.10$ nearly **doubles $R_s$** without lengthening the column!',
          ],
        },
      ],
      formulas: [
        { label: 'Capacity Factor (k′), Selectivity (α) & Resolution (Rₛ)', latex: "k' = \\frac{t_R - t_M}{t_M}, \\qquad \\alpha = \\frac{k_2'}{k_1'}, \\qquad R_s = \\frac{2(t_{R2} - t_{R1})}{W_1 + W_2}" },
        { label: 'Purnell Master Resolution Equation', latex: "R_s = \\frac{\\sqrt{N}}{4}\\left(\\frac{\\alpha - 1}{\\alpha}\\right)\\left(\\frac{k_2'}{1 + k_2'}\\right)" },
      ],
      pyqs: [
        {
          id: 'u6-pyq-2',
          question:
            'On a $30.0\\text{ cm}$ column, an unretained compound elutes at $t_M = 1.20\\text{ min}$ while solutes A and B elute at $t_{R1} = 8.40\\text{ min}$ ($W_1 = 0.60\\text{ min}$) and $t_{R2} = 9.60\\text{ min}$ ($W_2 = 0.68\\text{ min}$). Calculate $k_1\'$, $k_2\'$, $\\alpha$, and $R_s$. Also find $N$ and $H$ for a solute with $t_R = 16.40\\text{ min}$ and $W = 1.11\\text{ min}$ on this column.',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 5,
          isModelExpected: true,
          answerBlocks: [
            '**1. Capacity Factors ($k_1\', k_2\'$):** $k_1\' = \\frac{8.40 - 1.20}{1.20} = \\mathbf{6.00}$; $k_2\' = \\frac{9.60 - 1.20}{1.20} = \\mathbf{7.00}$.',
            '**2. Selectivity ($\\alpha$):** $\\alpha = \\frac{k_2\'}{k_1\'} = \\frac{7.00}{6.00} = \\mathbf{1.167}$.',
            '**3. Resolution ($R_s$):** $R_s = \\frac{2(9.60 - 8.40)}{0.60 + 0.68} = \\frac{2.40}{1.28} = \\mathbf{1.875}$ ($> 1.5 \\implies$ complete baseline separation!).',
            '**4. Plate Number ($N$) & HETP ($H$):** $N = 16\\left(\\frac{16.40}{1.11}\\right)^2 = 16 \\times 218.29 = \\mathbf{3493\\text{ plates}}$; $H = \\frac{300\\text{ mm}}{3492.7} = \\mathbf{0.0859\\text{ mm}}$ ($0.00859\\text{ cm}$).',
          ],
        },
        {
          id: 'u6-pyq-3',
          question:
            'Two solutes show selectivity $\\alpha = 1.10$ and $k_2\' = 5.0$ on a column of plate height $H = 0.25\\text{ mm}$. Using the Purnell equation, calculate the minimum theoretical plates ($N$) and column length ($L$) required for baseline separation ($R_s = 1.50$).',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '4M',
          stars: 4,
          isModelExpected: true,
          answerBlocks: [
            'Rearranging Purnell\'s equation $R_s = \\frac{\\sqrt{N}}{4}\\left(\\frac{\\alpha - 1}{\\alpha}\\right)\\left(\\frac{k_2\'}{1 + k_2\'}\\right)$ for $N$: $$N = 16 R_s^2 \\left(\\frac{\\alpha}{\\alpha - 1}\\right)^2 \\left(\\frac{1 + k_2\'}{k_2\'}\\right)^2$$',
            'Substituting $R_s = 1.50$, $\\frac{\\alpha}{\\alpha - 1} = \\frac{1.10}{0.10} = 11.0$, and $\\frac{1 + k_2\'}{k_2\'} = \\frac{6.0}{5.0} = 1.20$: $$N = 16(2.25)(121)(1.44) = \\mathbf{6273\\text{ plates}}$$',
            'Required column length: $L = N \\cdot H = 6272.6 \\times 0.25\\text{ mm} = 1568\\text{ mm} = \\mathbf{156.8\\text{ cm}}\\ (\\mathbf{1.57\\text{ m}})$.',
          ],
        },
      ],
    },
    {
      id: 'u6-gc',
      number: '6.3',
      title: 'Gas Chromatography (GC): Principle (GSC & GLC), Instrumentation, Columns & Detectors',
      syllabusTag: 'Gas chromatography',
      stars: 4,
      readMinutes: 11,
      intro:
        'Gas Chromatography (GC) separates volatile, thermally stable compounds (boiling point up to $\\sim 350^\\circ\\text{C}$) by vaporizing them into an inert **carrier gas** stream that carries them through a heated coiled column. Notice a crucial distinction: unlike HPLC, the GC mobile phase (carrier gas) is purely a **mechanical conveyor**—it does not interact chemically with solutes, so separation depends solely on vapour pressure and solute–stationary-phase affinity!',
      sections: [
        {
          heading: 'Modes of GC (GSC vs. GLC) & Full Component-by-Component Instrumentation',
          paragraphs: [
            '**Two GC Modes:** (1) **Gas–Solid Chromatography (GSC)** uses a solid adsorbent stationary phase (silica gel, alumina, molecular sieves, porous polymers) governed by surface adsorption—ideal for separating permanent low-boiling gases ($\\text{H}_2, \\text{O}_2, \\text{N}_2, \\text{CO}, \\text{CO}_2, \\text{CH}_4$), though non-linear isotherms can cause tailing. (2) **Gas–Liquid Chromatography (GLC — >95% of all GC!)** uses a thin film of high-boiling, thermally stable liquid (e.g. polydimethylsiloxane OV-1/DB-1 or polyethylene glycol Carbowax) coated on solid support or capillary wall, governed by clean linear **partition**.',
            '**Five Core Components of a Gas Chromatograph (**Fig. 6.2 & Fig. 6.3**):**',
            '1. **Carrier Gas Supply & Flow Controller:** High-purity, dry, chemically inert gas—**Helium (He)**, **Nitrogen ($\\text{N}_2$)**, or **Hydrogen ($\\text{H}_2$)**—passed through molecular-sieve traps to remove trace $\\text{O}_2/\\text{H}_2\\text{O}$ and regulated by electronic mass-flow controllers.',
            '2. **Heated Injection Port:** Microsyringe injects $0.1\\text{–}2\\ \\mu\\text{L}$ liquid sample through a self-sealing silicone septum into a heated flash-vaporizer ($\\sim 50^\\circ\\text{C}$ above the highest-boiling component). Capillary columns use **split injection** (vents 95–99% of vapour to avoid overloading) or **splitless injection** (for trace ppm/ppb analysis).',
            '3. **Thermostatted Column Oven & Columns:** Forced-air precision oven ($\\pm 0.1^\\circ\\text{C}$) capable of **Isothermal** operation or **Temperature Programming** (linearly ramping temperature from e.g. $50^\\circ\\text{C} \\to 300^\\circ\\text{C}$ to separate wide-boiling mixtures cleanly without late peak broadening!). Columns are either **Packed Columns** ($1\\text{–}3\\text{ m}$ glass/SS tubes, $2\\text{–}4\\text{ mm}$ i.d., $N \\sim 2000$) or **Open-Tubular Capillary Columns (WCOT/PLOT)** ($15\\text{–}100\\text{ m}$ fused silica, $0.1\\text{–}0.53\\text{ mm}$ i.d., **$A = 0$**, $N > 100,000\\text{ plates}$!).',
            '4. **Detectors:** Mounted in a heated block to prevent sample condensation—see **Table 6.1** comparing the three classic exam detectors (**TCD, FID, ECD**).',
            '5. **Data System / Recorder:** Integrates peak areas (proportional to concentration) and compares retention times against standards.',
          ],
        },
      ],
      tables: [
        {
          title: 'Table 6.1 — Major Gas Chromatography Detectors Compared (TCD vs. FID vs. ECD)',
          headers: ['Detector', 'Operating Principle', 'Nature & Selectivity', 'Sensitivity & Best Application'],
          rows: [
            ['TCD (Thermal Conductivity / Katharometer)', 'Measures drop in thermal conductivity of He/H₂ carrier gas across a heated Wheatstone-bridge filament when analyte elutes', 'Universal, Non-destructive (sample recoverable)', 'Moderate ($\\sim 10^{-9}\\text{ g/mL}$); permanent gases ($\\text{O}_2, \\text{N}_2, \\text{CO}_2, \\text{H}_2\\text{O}$) & organics'],
            ['FID (Flame Ionization Detector)', 'Organics burn in an $\\text{H}_2$/air flame forming $\\text{CHO}^+$ ions & free electrons collected at a polarizing electrode', 'Selective to C–H organics; Destructive; blind to $\\text{H}_2\\text{O}, \\text{CO}_2, \\text{N}_2$', 'High ($\\sim 10^{-12}\\text{ g/s}$), huge $10^7$ linear range; hydrocarbons, drugs, solvents'],
            ['ECD (Electron Capture Detector)', 'Radioactive $^{63}\\text{Ni}$ $\\beta$-foil ionizes $\\text{N}_2$ carrier gas; electronegative analytes capture thermal electrons, reducing standing current', 'Highly selective to halogens (Cl, F, Br), nitro & peroxide groups; Non-destructive', 'Ultra-high ($\\sim 10^{-15}\\text{ g/s}$, femtogram!); trace chlorinated pesticides (DDT, PCBs)'],
          ],
        },
      ],
      figures: [
        {
          id: 'fig-u6-gc-schematic',
          src: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Gas_chromatograph.png',
          title: 'Fig. 6.2 — Schematic Flow Diagram of a Gas Chromatograph (GC)',
          caption: 'Carrier gas cylinder, flow regulator, heated sample injector, thermostatted column oven, detector, and data recorder.',
          sourceLabel: 'Wikimedia Commons · GC Schematic',
          sourceType: 'web-verified',
        },
        {
          id: 'fig-u6-gc-oven',
          src: 'https://upload.wikimedia.org/wikipedia/commons/7/74/GC_Oven_inside.jpg',
          title: 'Fig. 6.3 — Inside a Capillary Gas Chromatograph Oven',
          caption: 'Coiled fused-silica WCOT capillary column (A = 0, >100,000 plates) mounted inside a temperature-programmable forced-air oven.',
          sourceLabel: 'Wikimedia Commons · Real GC Oven',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [],
    },
    {
      id: 'u6-hplc',
      number: '6.4',
      title: 'High-Performance Liquid Chromatography (HPLC): Principle, Modes, Instrumentation & GC vs. HPLC',
      syllabusTag: 'High performance liquid chromatography (HPLC)',
      stars: 4,
      readMinutes: 11,
      intro:
        'Nearly 80% of all chemical, pharmaceutical, and biological compounds (proteins, amino acids, sugars, ionic salts, high-MW drugs, explosives) are either non-volatile or decompose on heating—making GC impossible. **HPLC** conquers this barrier by forcing a liquid mobile phase under high pressure ($100\\text{–}400\\text{ bar}$) through tightly packed micro-particle columns ($3\\text{–}5\\ \\mu\\text{m}$) at room temperature!',
      sections: [
        {
          heading: 'Normal-Phase vs. Reversed-Phase HPLC & Isocratic vs. Gradient Elution',
          paragraphs: [
            '**1. Normal-Phase HPLC (NP-HPLC):** Uses a **polar stationary phase** (bare silica $-\\text{SiOH}$ or cyano/amino-bonded silica) and a **non-polar organic mobile phase** (hexane, dichloromethane). Polar solutes cling strongly to silica, so **non-polar solutes elute first** and increasing mobile-phase polarity speeds up elution.',
            '**2. Reversed-Phase HPLC (RP-HPLC — >80% of all HPLC work!):** Uses a **non-polar hydrophobic stationary phase** (silica chemically bonded with $\\text{C}_{18}$ octadecylsilane or $\\text{C}_8$ chains) and a **polar aqueous mobile phase** (water/buffer mixed with methanol or acetonitrile). Here hydrophobic solutes stick strongly to the $\\text{C}_{18}$ bristles, so **polar solutes elute first** and increasing the organic % (e.g. acetonitrile) speeds up elution! RP-HPLC is fast, reproducible, inexpensive, and handles aqueous biological/pharmaceutical samples effortlessly.',
            '**3. Isocratic vs. Gradient Elution (Solving the General Elution Problem):** In **Isocratic Elution**, solvent composition stays constant throughout the run—fine for simple 2–3 component mixtures, but for complex mixtures with widely differing polarities, early peaks bunch together while late peaks crawl out as flat, broad humps. **Gradient Elution** programmatically increases mobile-phase strength during the run (e.g. ramping $10\\% \\to 90\\%$ acetonitrile in RP-HPLC), sharpening late peaks and cutting analysis time—playing the exact role of **Temperature Programming in GC**!',
          ],
        },
        {
          heading: 'HPLC Instrumentation & Common Detectors',
          paragraphs: [
            'A modern HPLC system (**Fig. 6.4**) includes: (1) **Solvent Reservoirs & Inline Vacuum Degasser** (dissolved air bubbles ruin pump check-valves and spike detector baselines); (2) **High-Pressure Reciprocating Piston Pump** (delivers pulse-free $0.5\\text{–}2\\text{ mL/min}$ flow at up to $400\\text{ bar}$ [or $1000+\\text{ bar}$ in UHPLC] with binary/quaternary gradient mixing valves); (3) **Rheodyne 6-Port Sample-Loop Injector** (fills a fixed $5\\text{–}20\\ \\mu\\text{L}$ steel loop at atmospheric pressure, then rotates smoothly into the high-pressure stream without stopping flow); (4) **Guard Column + Analytical Column** (short disposable guard cartridge protects the main $5\\text{–}25\\text{ cm} \\times 4.6\\text{ mm}$ stainless-steel column packed with $3\\text{–}5\\ \\mu\\text{m}$ $\\text{C}_{18}$ silica); and (5) **Detectors**:',
            '• **UV–Vis & Photodiode Array (PDA) Detector:** Most common (~75% of analyses); high sensitivity ($\\text{ng}$), compatible with gradient elution; PDA captures full UV spectra of every eluting peak simultaneously to verify peak purity.',
            '• **Fluorescence Detector:** Ultra-high sensitivity ($\\text{pg}$/fg) and selectivity for fluorescent aromatics/derivatized amino acids.',
            '• **Refractive Index (RI) Detector:** Universal (detects non-UV-absorbing sugars, alcohols, polymers), but lower sensitivity, temperature-sensitive, and **incompatible with gradient elution**.',
            '• **Mass Spectrometer (LC–MS):** Gold standard for structural confirmation and trace forensic/clinical quantitation.',
          ],
        },
      ],
      tables: [
        {
          title: 'Table 6.2 — Complete Comparison Between GC and HPLC',
          headers: ['Feature', 'Gas Chromatography (GC)', 'High-Performance Liquid Chromatography (HPLC)'],
          rows: [
            ['Mobile Phase Role', 'Inert gas (He, N₂, H₂) — passive carrier only', 'Liquid solvent (H₂O, MeOH, ACN, hexane) — actively tunes selectivity ($\\alpha$)!'],
            ['Eligible Samples', 'Volatile & thermally stable compounds (BP $< 350^\\circ\\text{C}$)', 'Any soluble compound — non-volatile, ionic, high-MW, thermolabile drugs/proteins'],
            ['Operating Temp & Pressure', 'Elevated ($50\\text{–}350^\\circ\\text{C}$, temp programming); low pressure ($1\\text{–}5\\text{ bar}$)', 'Ambient ($20\\text{–}50^\\circ\\text{C}$, gradient elution); very high pressure ($100\\text{–}400\\text{ bar}$)'],
            ['Typical Columns', 'Capillary WCOT ($15\\text{–}100\\text{ m}$) or packed ($1\\text{–}3\\text{ m}$)', 'Stainless steel ($5\\text{–}25\\text{ cm}$) packed with $3\\text{–}5\\ \\mu\\text{m}$ $\\text{C}_{18}$/silica'],
            ['Primary Detectors', 'FID, TCD, ECD, GC–MS', 'UV–Vis / PDA, Fluorescence, RI, LC–MS'],
          ],
        },
      ],
      figures: [
        {
          id: 'fig-u6-hplc',
          src: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Liquid_Chromatography_Mass_Spectrometer.png',
          title: 'Fig. 6.4 — Schematic of High-Performance Liquid Chromatography (HPLC / LC–MS)',
          caption: 'Illustrates solvent reservoirs, high-pressure pump, sample loop injector, analytical column, and detection/data unit.',
          sourceLabel: 'Wikimedia Commons · HPLC / LC-MS Schematic',
          sourceType: 'web-verified',
        },
      ],
      pyqs: [
        {
          id: 'u6-pyq-4',
          question:
            'Compare TCD, FID, and ECD detectors in Gas Chromatography. Differentiate between Normal-Phase and Reversed-Phase HPLC, and explain how Gradient Elution solves the general elution problem.',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 4,
          isModelExpected: true,
          answerBlocks: [
            '**1. GC Detectors:** **TCD** is universal and non-destructive (thermal conductivity change in He/H₂; detects permanent gases & $\\text{H}_2\\text{O}$); **FID** is destructive and organic-selective ($\\text{H}_2$/air flame ionization; blind to $\\text{H}_2\\text{O}/\\text{CO}_2$, huge $10^7$ linear range); **ECD** uses a $^{63}\\text{Ni}$ $\\beta$-source and is ultra-sensitive ($\\text{fg}$) and selective for electronegative halogens/pesticides (DDT, PCBs).',
            '**2. NP-HPLC vs. RP-HPLC:** NP-HPLC uses polar silica stationary phase + non-polar mobile phase (non-polar elutes first); RP-HPLC uses non-polar $\\text{C}_{18}$ stationary phase + polar aqueous mobile phase (polar elutes first; used in >80% of HPLC).',
            '**3. Gradient Elution:** Progressively ramps mobile-phase organic strength (e.g. $10\\% \\to 90\\%$ acetonitrile) during the run so both weakly retained early peaks and strongly retained late peaks elute cleanly as sharp peaks within a short analysis time.',
          ],
        },
      ],
    },
    {
      id: 'u6-il-synthesis',
      number: '6.5',
      title: 'Ionic Liquids: Structure, Why Liquid Below 100°C & Two-Step Synthesis',
      syllabusTag: 'Ionic liquids: synthesis',
      stars: 4,
      readMinutes: 8,
      intro:
        'Conventional inorganic salts like NaCl melt above $800^\\circ\\text{C}$ because tiny symmetric ions pack tightly into a rigid crystal lattice. **Ionic Liquids (ILs)** are organic molten salts engineered with bulky, lopsided cations and charge-delocalized anions so they stay **liquid below $100^\\circ\\text{C}$**—often right at room temperature (**RTILs**)!',
      sections: [
        {
          heading: 'Structural Design — Why Ionic Liquids Stay Liquid at Room Temperature',
          paragraphs: [
            'By definition, an **Ionic Liquid** is a salt composed **100% of ions** (zero molecular solvent) with a melting point below **$100^\\circ\\text{C}$**. Their remarkably low melting points arise from three deliberate structural features that slash crystal lattice energy ($U_{\\text{lattice}}$):',
            '1. **Bulky, Asymmetric Organic Cations:** Common cations include **1-alkyl-3-methylimidazolium ($[\\text{RMIM}]^+$)** (e.g. 1-butyl-3-methylimidazolium, $[\\text{BMIM}]^+$), **N-alkylpyridinium**, **tetraalkylammonium ($\\text{R}_4\\text{N}^+$)**, and **tetraalkylphosphonium ($\\text{R}_4\\text{P}^+$)**. Their irregular shape and flexible alkyl tails prevent neat geometric stacking.',
            '2. **Weakly Coordinating, Charge-Delocalized Anions:** Typical anions include **tetrafluoroborate ($\\text{BF}_4^-$)**, **hexafluorophosphate ($\\text{PF}_6^-$)**, **bis(trifluoromethanesulfonyl)imide ($\\text{NTf}_2^-$)**, **triflate ($\\text{CF}_3\\text{SO}_3^-$)**, and **acetate/halides**. Spreading the negative charge over many electronegative atoms weakens Coulomb attraction and hydrogen-bond rigidity.',
          ],
        },
        {
          heading: 'Two-Step Synthesis of Typical Imidazolium Ionic Liquids ([BMIM][PF₆] & [BMIM][BF₄])',
          paragraphs: [
            'Most modern air- and water-stable ionic liquids are synthesized via a classic **two-step route**:',
            '**Step 1 — Quaternization (Menshutkin $S_N2$ Alkylation):** A tertiary heterocyclic amine such as **1-methylimidazole** is refluxed ($70\\text{–}80^\\circ\\text{C}$, $24\\text{–}48\\text{ h}$, or accelerated cleanly in minutes via ultrasonic/microwave heating) with a haloalkane such as **1-chlorobutane** ($n\\text{-C}_4\\text{H}_9\\text{Cl}$) to form the halide salt intermediate:',
            '$$\\text{1-Methylimidazole} + n\\text{-C}_4\\text{H}_9\\text{Cl} \\xrightarrow{70\\text{–}80^\\circ\\text{C}} [\\text{BMIM}]^+\\text{Cl}^-$$',
            '**Step 2 — Anion Metathesis (Ion Exchange):** The halide intermediate $[\\text{BMIM}]\\text{Cl}$ is treated with a metal salt or acid of the desired anion (such as $\\text{KPF}_6$, $\\text{HPF}_6$, $\\text{NaBF}_4$, or $\\text{LiNTf}_2$) in water or acetone to swap $\\text{Cl}^-$ for the target anion:',
            '$$[\\text{BMIM}]^+\\text{Cl}^- + \\text{KPF}_6 \\xrightarrow{\\text{H}_2\\text{O}} [\\text{BMIM}]^+[\\text{PF}_6]^-\\text{ (hydrophobic IL layer)} + \\text{KCl (aq)}$$',
            '$$[\\text{BMIM}]^+\\text{Cl}^- + \\text{NaBF}_4 \\xrightarrow{\\text{acetone}} [\\text{BMIM}]^+[\\text{BF}_4]^- + \\text{NaCl}\\downarrow$$',
            '*(For Lewis-acidic first-generation ILs, $[\\text{EMIM}]\\text{Cl}$ is simply mixed directly with anhydrous $\\text{AlCl}_3$ to yield $[\\text{EMIM}][\\text{AlCl}_4]$ / $[\\text{Al}_2\\text{Cl}_7]$ without a separate metathesis step.)*',
          ],
        },
      ],
      pyqs: [],
    },
    {
      id: 'u6-il-properties-green',
      number: '6.6',
      title: 'Physicochemical Properties & Applications of Ionic Liquids as Green Solvents',
      syllabusTag: 'Ionic liquids: properties and applications, green solvent',
      stars: 4,
      readMinutes: 9,
      intro:
        'Volatile organic compounds (VOCs) like benzene, dichloromethane, and chloroform account for the majority of chemical-industry air pollution and fire hazards. Ionic liquids earned the famous label **"Designer Green Solvents"** because they exhibit virtually **zero vapour pressure** while letting chemists dial in exact solubility, density, and polarity simply by swapping ions!',
      sections: [
        {
          heading: 'Unique Physicochemical Properties of Ionic Liquids',
          paragraphs: [
            '1. **Negligible Vapour Pressure & Non-Flammability:** Because strong long-range electrostatic forces hold the ions together, ILs do not evaporate even under vacuum—eliminating toxic VOC air emissions, smog formation, and flash-fire hazards.',
            '2. **Wide Liquidus Range & High Thermal Stability:** Remain liquid over spans exceeding $300^\\circ\\text{C}$ (often $-40^\\circ\\text{C}$ to $+300\\text{–}400^\\circ\\text{C}$), far wider than water ($0\\text{–}100^\\circ\\text{C}$) or organic solvents.',
            '3. **Tunable "Designer" Solubility:** Simply swapping the anion flips water miscibility completely—for example, **$[\\text{BMIM}][\\text{BF}_4]$ is completely water-miscible**, whereas **$[\\text{BMIM}][\\text{PF}_6]$ is completely water-immiscible** (forming clean two-phase liquid–liquid extraction systems with water!). They dissolve polar salts, non-polar organics, transition-metal catalysts, and even biopolymers like cellulose.',
            '4. **Wide Electrochemical Window ($4\\text{–}6\\text{ V}$) & High Ionic Conductivity:** Far broader than aqueous electrolytes ($1.23\\text{ V}$), ideal for batteries, supercapacitors, and electrodeposition of reactive metals.',
            '5. **Easy Recyclability:** Volatile reaction products can be distilled or extracted cleanly with supercritical $\\text{CO}_2$, leaving the intact IL + catalyst behind for repeated reuse.',
          ],
        },
        {
          heading: 'Major Analytical, Separation & Green Chemistry Applications (and Limitations)',
          paragraphs: [
            '**1. Green Liquid–Liquid Extraction & Metal/Actinide Separation:** Hydrophobic ILs like $[\\text{BMIM}][\\text{PF}_6]$ combined with crown ethers or TBP replace hazardous chlorinated solvents ($\\text{CHCl}_3, \\text{CCl}_4$) for extracting heavy metals ($\\text{Hg}^{2+}, \\text{Cd}^{2+}, \\text{Pb}^{2+}$), organic dyes, and **fission products/actinides ($\\text{Sr}^{2+}, \\text{Cs}^+, \\text{UO}_2^{2+}$)** in nuclear fuel reprocessing!',
            '**2. Chromatography (GC Stationary Phases & HPLC Additives):** Due to zero volatility and thermal stability $>300^\\circ\\text{C}$, ILs serve as **dual-nature capillary GC stationary phases** (separating both polar and non-polar analytes cleanly) and as **RP-HPLC mobile-phase additives** that coat residual acidic silanol ($\\text{Si–OH}$) groups on silica to eliminate peak tailing of basic drugs.',
            '**3. Green Organic Synthesis & Catalysis:** Serve simultaneously as solvent and Lewis-acid/Brønsted-acid catalyst in Friedel–Crafts alkylations, Diels–Alder cycloadditions, Heck/Suzuki couplings, and biodiesel synthesis—giving higher selectivity and easy catalyst recycling.',
            '**4. Biomass Dissolution & $\\text{CO}_2$ Capture:** Dissolve raw cellulose ($[\\text{BMIM}]\\text{Cl}$) without harsh derivatization and capture industrial flue-gas $\\text{CO}_2$ selectively.',
            '**Balanced Critical Limitations:** Higher viscosity than ordinary solvents (slowing mass transfer), higher manufacturing cost, and moisture hydrolysis of fluorinated anions like $\\text{PF}_6^-$ slowly releasing corrosive $\\text{HF}$—driving modern green chemistry toward **bio-based biodegradable ILs** (choline + amino acid/fatty acid anions).',
          ],
        },
      ],
      pyqs: [
        {
          id: 'u6-pyq-5',
          question:
            'What are Ionic Liquids? Explain why they are liquid below $100^\\circ\\text{C}$ and known as "designer green solvents". Write the two-step synthesis of $[\\text{BMIM}][\\text{PF}_6]$ and discuss four applications in analytical and green chemistry.',
          years: ['Model Expected (MSCH202)'],
          repeatCount: 0,
          marks: '5M',
          stars: 4,
          isModelExpected: true,
          answerBlocks: [
            '**Definition & Structural Reason:** Ionic liquids are salts composed exclusively of ions that melt below $100^\\circ\\text{C}$ (many at room temperature). Pairing a bulky, asymmetric organic cation ($[\\text{BMIM}]^+$) with a weakly coordinating, charge-delocalized anion ($\\text{BF}_4^-, \\text{PF}_6^-$) lowers lattice energy and prevents tight crystalline packing.',
            '**Why "Designer Green Solvents":** They are "green" because their **negligible vapour pressure** prevents VOC air pollution and flammability while allowing easy recycling, and "designer" because hydrophobicity and polarity can be tuned at will (e.g. $[\\text{BMIM}][\\text{BF}_4]$ is water-miscible vs. $[\\text{BMIM}][\\text{PF}_6]$ water-immiscible).',
            '**Two-Step Synthesis of $[\\text{BMIM}][\\text{PF}_6]$:** (1) *Quaternization:* $\\text{1-Methylimidazole} + n\\text{-C}_4\\text{H}_9\\text{Cl} \\xrightarrow{70\\text{–}80^\\circ\\text{C}} [\\text{BMIM}]\\text{Cl}$. (2) *Anion Metathesis:* $[\\text{BMIM}]\\text{Cl} + \\text{KPF}_6 \\xrightarrow{\\text{H}_2\\text{O}} [\\text{BMIM}][\\text{PF}_6] + \\text{KCl}$.',
            '**Four Applications:** (1) Green liquid–liquid extraction of heavy metals & nuclear actinides replacing $\\text{CHCl}_3$; (2) Thermally stable **GC capillary stationary phases** & **HPLC silanol-blocking additives**; (3) Recyclable solvent/catalyst media for Friedel–Crafts & Diels–Alder reactions; (4) Cellulose biomass dissolution & electrochemical batteries.',
          ],
        },
      ],
    },
  ],
};
