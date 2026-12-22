import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  ReferenceLine,
} from 'recharts';
import { Sliders, FlaskConical } from 'lucide-react';

/* 1. UNIT 1 SIMULATOR: SEMF Binding Energy & Fissionability Explorer */
const SemfSimulator: React.FC = () => {
  const [Z, setZ] = useState(92);
  const [A, setA] = useState(235);

  const calc = useMemo(() => {
    const N = Math.max(1, A - Z);
    const av = 15.75, as = 17.8, ac = 0.711, aa = 23.7, ap = 11.18;
    const Ev = av * A;
    const Es = -as * Math.pow(A, 2 / 3);
    const Ec = -ac * (Z * (Z - 1)) / Math.pow(A, 1 / 3);
    const Ea = -aa * Math.pow(A - 2 * Z, 2) / A;
    const delta =
      A % 2 === 1
        ? 0
        : Z % 2 === 0 && N % 2 === 0
        ? ap / Math.pow(A, 0.5)
        : -ap / Math.pow(A, 0.5);
    const BE = Ev + Es + Ec + Ea + delta;
    const bePerA = BE / A;
    const z2OverA = (Z * Z) / A;
    const fissionStatus =
      z2OverA >= 47
        ? 'Spontaneous Fission (Critical!)'
        : z2OverA >= 35
        ? 'Fissile with Thermal/Fast Neutrons'
        : 'Stable Against Fission';

    const bars = [
      { term: 'Volume', val: Number(Ev.toFixed(1)) },
      { term: 'Surface', val: Number(Es.toFixed(1)) },
      { term: 'Coulomb', val: Number(Ec.toFixed(1)) },
      { term: 'Asymmetry', val: Number(Ea.toFixed(1)) },
      { term: 'Pairing', val: Number(delta.toFixed(1)) },
    ];
    return { N, BE, bePerA, z2OverA, fissionStatus, bars };
  }, [Z, A]);

  return (
    <div className="simulator-box">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <FlaskConical size={18} color="var(--accent)" />
        <h3>Interactive Lab 1 · Weizsäcker SEMF &amp; Fissionability (Z²/A) Explorer</h3>
      </div>
      <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: '0 0 10px' }}>
        Slide atomic number (Z) and mass number (A) or click a classic exam nuclide to inspect all 5 Liquid Drop terms live.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        {[
          { label: '⁵⁶Fe (Peak Stability)', z: 26, a: 56 },
          { label: '¹⁶O (Light)', z: 8, a: 16 },
          { label: '²³⁵U (Thermal Fissile)', z: 92, a: 235 },
          { label: '²³⁸U (Fast Fissile)', z: 92, a: 238 },
          { label: '²⁵²Cf (Spont. Fission)', z: 98, a: 252 },
        ].map((p) => (
          <button
            key={p.label}
            className={`pill-btn ${Z === p.z && A === p.a ? 'active' : ''}`}
            onClick={() => { setZ(p.z); setA(p.a); }}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="sim-controls">
        <label>
          Atomic Number Z = {Z}
          <input type="range" min={2} max={110} value={Z} onChange={(e) => {
            const nz = Number(e.target.value);
            setZ(nz);
            if (A < nz * 2) setA(Math.min(270, Math.round(nz * 2.3)));
          }} />
        </label>
        <label>
          Mass Number A = {A} (N = {calc.N})
          <input type="range" min={Math.max(4, Z)} max={270} value={A} onChange={(e) => setA(Number(e.target.value))} />
        </label>
      </div>
      <div className="sim-metrics">
        <div className="sim-metric">
          <div className="sim-metric-val">{calc.BE.toFixed(1)} MeV</div>
          <div className="sim-metric-lbl">Total Binding Energy (B)</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">{calc.bePerA.toFixed(2)} MeV</div>
          <div className="sim-metric-lbl">BE per Nucleon (B/A)</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">{calc.z2OverA.toFixed(2)}</div>
          <div className="sim-metric-lbl">Fissionability (Z²/A)</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val" style={{ fontSize: '0.82rem' }}>{calc.fissionStatus}</div>
          <div className="sim-metric-lbl">Bohr–Wheeler Regime</div>
        </div>
      </div>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <BarChart data={calc.bars} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="term" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <ReferenceLine y={0} stroke="#888" />
            <Bar dataKey="val" name="Energy Contribution (MeV)" fill="#0f5e52" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/* 2. UNIT 2 SIMULATOR: Radioactive Equilibrium Live Curve Lab */
const EquilibriumSimulator: React.FC = () => {
  const [t1, setT1] = useState(66); // Parent half-life (h), default 99Mo = 66h
  const [t2, setT2] = useState(6);  // Daughter half-life (h), default 99mTc = 6h

  const { regime, tm, data } = useMemo(() => {
    const l1 = Math.LN2 / t1;
    const l2 = Math.LN2 / t2;
    let reg = 'Transient Equilibrium (λ₁ < λ₂)';
    if (t1 >= t2 * 100) reg = 'Secular Equilibrium (λ₁ ≪ λ₂)';
    else if (t1 <= t2) reg = 'No Equilibrium (λ₁ ≥ λ₂)';

    const tmVal = l1 !== l2 ? Math.log(l2 / l1) / (l2 - l1) : 1 / l1;
    const maxT = Math.min(240, Math.max(24, Math.round(Math.max(tmVal * 3.2, t2 * 5))));
    const pts = [];
    const A10 = 100;
    for (let i = 0; i <= 40; i++) {
      const t = (maxT * i) / 40;
      const A1 = A10 * Math.exp(-l1 * t);
      const A2 =
        Math.abs(l2 - l1) < 1e-6
          ? A10 * l1 * t * Math.exp(-l1 * t)
          : A10 * (l2 / (l2 - l1)) * (Math.exp(-l1 * t) - Math.exp(-l2 * t));
      pts.push({
        t: Number(t.toFixed(1)),
        parent: Number(Math.max(0.05, A1).toFixed(2)),
        daughter: Number(Math.max(0.05, A2).toFixed(2)),
        total: Number((A1 + A2).toFixed(2)),
      });
    }
    return { regime: reg, tm: tmVal, data: pts };
  }, [t1, t2]);

  return (
    <div className="simulator-box">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <Sliders size={18} color="var(--accent)" />
        <h3>Interactive Lab 2 · Secular, Transient & No Equilibrium Simulator</h3>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, margin: '8px 0 10px' }}>
        <button className={`pill-btn ${t1 === 66 && t2 === 6 ? 'active' : ''}`} onClick={() => { setT1(66); setT2(6); }}>
          Transient (⁹⁹Mo 66h → ⁹⁹ᵐTc 6h — PYQ!)
        </button>
        <button className={`pill-btn ${t1 === 1000 && t2 === 2 ? 'active' : ''}`} onClick={() => { setT1(1000); setT2(2); }}>
          Secular (T₁ ≫ T₂)
        </button>
        <button className={`pill-btn ${t1 === 2 && t2 === 15 ? 'active' : ''}`} onClick={() => { setT1(2); setT2(15); }}>
          No Equilibrium (T₁ &lt; T₂)
        </button>
      </div>
      <div className="sim-controls">
        <label>
          Parent Half-Life (T₁) = {t1} h
          <input type="range" min={1} max={1000} value={t1} onChange={(e) => setT1(Number(e.target.value))} />
        </label>
        <label>
          Daughter Half-Life (T₂) = {t2} h
          <input type="range" min={1} max={60} value={t2} onChange={(e) => setT2(Number(e.target.value))} />
        </label>
      </div>
      <div className="sim-metrics">
        <div className="sim-metric">
          <div className="sim-metric-val" style={{ fontSize: '0.86rem' }}>{regime}</div>
          <div className="sim-metric-lbl">Active Equilibrium Regime</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">{tm.toFixed(2)} h</div>
          <div className="sim-metric-lbl">Time of Max Daughter Activity (tₘ)</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">{(t1 / t2).toFixed(1)}×</div>
          <div className="sim-metric-lbl">Ratio T₁ / T₂ (= λ₂ / λ₁)</div>
        </div>
      </div>
      <div style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="t" tick={{ fontSize: 11 }} label={{ value: 'Time (h)', position: 'insideBottomRight', offset: -4, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="parent" name="Parent A₁(t)" stroke="#0f5e52" strokeWidth={2.2} dot={false} />
            <Line type="monotone" dataKey="daughter" name="Daughter A₂(t)" stroke="#175d7a" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="total" name="Total A₁+A₂" stroke="#8a5a00" strokeDasharray="5 4" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/* 3. UNIT 4 SIMULATOR: Binomial -> Poisson & Optimal Counting Time Lab */
const CountingSimulator: React.FC = () => {
  const [sbRate, setSbRate] = useState(84.6);
  const [bRate, setBRate] = useState(7.3);
  const [totalTime, setTotalTime] = useState(20);
  const [mu, setMu] = useState(6);

  const stats = useMemo(() => {
    const ratio = Math.sqrt(sbRate / bRate);
    const tB = totalTime / (1 + ratio);
    const tSB = totalTime - tB;
    const eqTime = totalTime / 2;
    const sigEq = Math.sqrt(sbRate / eqTime + bRate / eqTime);
    const sigOpt = Math.sqrt(sbRate / tSB + bRate / tB);

    const poissonData = [];
    let fact = 1;
    for (let r = 0; r <= 18; r++) {
      if (r > 0) fact *= r;
      const pPois = (Math.pow(mu, r) * Math.exp(-mu)) / fact;
      const nBin = 50;
      const p = Math.min(0.95, mu / nBin);
      // Binomial PMF
      let comb = 1;
      for (let k = 1; k <= r; k++) comb = (comb * (nBin - k + 1)) / k;
      const pBin = comb * Math.pow(p, r) * Math.pow(1 - p, nBin - r);
      poissonData.push({
        r,
        poisson: Number((pPois * 100).toFixed(2)),
        binomial: Number((pBin * 100).toFixed(2)),
      });
    }
    return { ratio, tB, tSB, sigEq, sigOpt, poissonData };
  }, [sbRate, bRate, totalTime, mu]);

  return (
    <div className="simulator-box">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <Sliders size={18} color="var(--accent)" />
        <h3>Interactive Lab 3 · Binomial → Poisson Convergence & Optimal Counting Time</h3>
      </div>
      <div className="sim-controls">
        <label>
          Source + Bg Rate (S+B) = {sbRate} cpm
          <input type="range" min={15} max={200} step={0.1} value={sbRate} onChange={(e) => setSbRate(Number(e.target.value))} />
        </label>
        <label>
          Background Rate (B) = {bRate} cpm
          <input type="range" min={1} max={50} step={0.1} value={bRate} onChange={(e) => setBRate(Number(e.target.value))} />
        </label>
        <label>
          Total Time (T) = {totalTime} min
          <input type="range" min={10} max={100} value={totalTime} onChange={(e) => setTotalTime(Number(e.target.value))} />
        </label>
        <label>
          Mean Count (r̄ = np) = {mu}
          <input type="range" min={1} max={12} value={mu} onChange={(e) => setMu(Number(e.target.value))} />
        </label>
      </div>
      <div className="sim-metrics">
        <div className="sim-metric">
          <div className="sim-metric-val">{stats.tSB.toFixed(2)} / {stats.tB.toFixed(2)} m</div>
          <div className="sim-metric-lbl">Optimal Split (T<sub>S+B</sub> / T<sub>B</sub>)</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">±{stats.sigEq.toFixed(2)} cpm</div>
          <div className="sim-metric-lbl">Equal-Time SD (σ<sub>S</sub>)</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">±{stats.sigOpt.toFixed(2)} cpm</div>
          <div className="sim-metric-lbl">Optimized SD (Lower Error!)</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">{(stats.sigEq / stats.sigOpt).toFixed(2)}×</div>
          <div className="sim-metric-lbl">Precision Improvement</div>
        </div>
      </div>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <BarChart data={stats.poissonData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="r" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} unit="%" />
            <Tooltip />
            <Legend />
            <Bar dataKey="binomial" name="Binomial (n=50)" fill="#0f5e52" radius={[4, 4, 0, 0]} />
            <Bar dataKey="poisson" name="Poisson Limit (n→∞)" fill="#14663f" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/* 4. UNIT 5 SIMULATOR: Interactive TGA Explorer (CaC2O4·H2O & AgNO3) */
const TgaSimulator: React.FC = () => {
  const [sample, setSample] = useState<'oxalate' | 'agno3'>('oxalate');
  const [temp, setTemp] = useState(500);

  const tga = useMemo(() => {
    if (sample === 'oxalate') {
      const curve = [
        { T: 25, pct: 100 }, { T: 100, pct: 100 }, { T: 180, pct: 92 }, { T: 250, pct: 87.7 },
        { T: 390, pct: 87.7 }, { T: 450, pct: 76 }, { T: 500, pct: 68.5 },
        { T: 690, pct: 68.5 }, { T: 780, pct: 50 }, { T: 850, pct: 38.4 }, { T: 980, pct: 38.4 },
      ];
      let species = 'CaC₂O₄·H₂O (Intact Monohydrate)';
      let gas = 'None (Stable Plateau)';
      let rem = 100;
      if (temp > 100 && temp < 250) { species = 'Dehydrating → Anhydrous CaC₂O₄'; gas = '−H₂O (12.3%, 2.46 mg / 20 mg)'; rem = 100 - ((temp - 100) / 150) * 12.3; }
      else if (temp >= 250 && temp < 400) { species = 'Anhydrous CaC₂O₄ (Stable)'; gas = 'None (Plateau 2)'; rem = 87.7; }
      else if (temp >= 400 && temp < 500) { species = 'Decomposing → CaCO₃'; gas = '−CO (19.2%, 3.84 mg / 20 mg)'; rem = 87.7 - ((temp - 400) / 100) * 19.2; }
      else if (temp >= 500 && temp < 700) { species = 'CaCO₃ (Stable Plateau 3)'; gas = 'None'; rem = 68.5; }
      else if (temp >= 700 && temp < 850) { species = 'Decarbonating → CaO'; gas = '−CO₂ (30.1%, 6.02 mg / 20 mg)'; rem = 68.5 - ((temp - 700) / 150) * 30.1; }
      else if (temp >= 850) { species = 'CaO (Final Oxide Residue)'; gas = 'Complete (Total Loss = 61.6%)'; rem = 38.4; }
      return { curve, species, gas, rem };
    } else {
      const curve = [
        { T: 25, pct: 100 }, { T: 473, pct: 100 }, { T: 540, pct: 80 }, { T: 608, pct: 63.5 }, { T: 900, pct: 63.5 },
      ];
      let species = 'AgNO₃ (Thermally Stable up to 473°C)';
      let gas = 'None';
      let rem = 100;
      if (temp > 473 && temp < 608) { species = 'Decomposing AgNO₃ → Metallic Ag'; gas = '−NO₂ + ½O₂ (36.5% loss)'; rem = 100 - ((temp - 473) / 135) * 36.5; }
      else if (temp >= 608) { species = 'Pure Metallic Silver (Ag) Residue'; gas = 'Complete (63.5% mass remains)'; rem = 63.5; }
      return { curve, species, gas, rem };
    }
  }, [sample, temp]);

  return (
    <div className="simulator-box">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <FlaskConical size={18} color="var(--accent)" />
        <h3>Interactive Lab 4 · Live TGA Decomposition Explorer (PYQ 2020–2024!)</h3>
      </div>
      <div style={{ display: 'flex', gap: 8, margin: '8px 0 10px' }}>
        <button className={`pill-btn ${sample === 'oxalate' ? 'active' : ''}`} onClick={() => setSample('oxalate')}>
          CaC₂O₄·H₂O (20 mg — PYQ 2021, 2022, 2024)
        </button>
        <button className={`pill-btn ${sample === 'agno3' ? 'active' : ''}`} onClick={() => setSample('agno3')}>
          AgNO₃ (PYQ 2020, 2023)
        </button>
      </div>
      <div className="sim-controls">
        <label>
          Furnace Temperature = {temp} °C
          <input type="range" min={25} max={950} value={temp} onChange={(e) => setTemp(Number(e.target.value))} />
        </label>
      </div>
      <div className="sim-metrics">
        <div className="sim-metric">
          <div className="sim-metric-val">{tga.rem.toFixed(1)}%</div>
          <div className="sim-metric-lbl">Mass Remaining</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val" style={{ fontSize: '0.84rem' }}>{tga.species}</div>
          <div className="sim-metric-lbl">Solid Phase Present</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val" style={{ fontSize: '0.84rem' }}>{tga.gas}</div>
          <div className="sim-metric-lbl">Evolved Species</div>
        </div>
      </div>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <LineChart data={tga.curve} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="T" type="number" domain={[0, 1000]} unit="°C" tick={{ fontSize: 11 }} />
            <YAxis domain={[30, 105]} unit="%" tick={{ fontSize: 11 }} />
            <Tooltip />
            <ReferenceLine x={temp} stroke="#9c2b3f" strokeWidth={2} label={{ value: `${temp}°C`, fill: '#9c2b3f', fontSize: 11 }} />
            <Line type="linear" dataKey="pct" name="% Weight Remaining" stroke="#0f5e52" strokeWidth={2.6} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/* 5. UNIT 6 SIMULATOR: Van Deemter Curve & Column Efficiency Lab */
const ChromatographySimulator: React.FC = () => {
  const [A, setA] = useState(0.5);
  const [B, setB] = useState(1.8);
  const [C, setC] = useState(0.08);

  const vd = useMemo(() => {
    const uOpt = Math.sqrt(B / C);
    const hMin = A + 2 * Math.sqrt(B * C);
    const pts = [];
    for (let u = 1; u <= 20; u += 0.5) {
      pts.push({
        u: Number(u.toFixed(1)),
        H: Number((A + B / u + C * u).toFixed(3)),
        Bterm: Number((B / u).toFixed(3)),
        Cterm: Number((C * u).toFixed(3)),
      });
    }
    return { uOpt, hMin, pts };
  }, [A, B, C]);

  return (
    <div className="simulator-box">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <Sliders size={18} color="var(--accent)" />
        <h3>Interactive Lab 5 · Van Deemter Equation (H = A + B/u + Cu) Visualizer</h3>
      </div>
      <div className="sim-controls">
        <label>
          Eddy Diffusion A = {A} mm
          <input type="range" min={0} max={2} step={0.1} value={A} onChange={(e) => setA(Number(e.target.value))} />
        </label>
        <label>
          Longitudinal Diffusion B = {B}
          <input type="range" min={0.2} max={5} step={0.2} value={B} onChange={(e) => setB(Number(e.target.value))} />
        </label>
        <label>
          Mass Transfer C = {C}
          <input type="range" min={0.02} max={0.3} step={0.01} value={C} onChange={(e) => setC(Number(e.target.value))} />
        </label>
      </div>
      <div className="sim-metrics">
        <div className="sim-metric">
          <div className="sim-metric-val">{vd.uOpt.toFixed(2)} cm/s</div>
          <div className="sim-metric-lbl">Optimum Velocity (u_opt = √(B/C))</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">{vd.hMin.toFixed(2)} mm</div>
          <div className="sim-metric-lbl">Minimum Plate Height (H_min)</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">{Math.round(1000 / vd.hMin)}</div>
          <div className="sim-metric-lbl">Max Plates N (for 1 m column)</div>
        </div>
      </div>
      <div style={{ width: '100%', height: 225 }}>
        <ResponsiveContainer>
          <LineChart data={vd.pts} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="u" tick={{ fontSize: 11 }} label={{ value: 'Flow Velocity u', position: 'insideBottomRight', offset: -4, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <ReferenceLine x={Number(vd.uOpt.toFixed(1))} stroke="#14663f" strokeDasharray="4 4" label={{ value: 'u_opt', fill: '#14663f', fontSize: 11 }} />
            <Line type="monotone" dataKey="H" name="Total Plate Height H" stroke="#0f5e52" strokeWidth={2.6} dot={false} />
            <Line type="monotone" dataKey="Bterm" name="B/u (Longitudinal)" stroke="#8a5a00" strokeDasharray="4 3" dot={false} />
            <Line type="monotone" dataKey="Cterm" name="Cu (Mass Transfer)" stroke="#175d7a" strokeDasharray="4 3" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/* 6. UNIT 7 SIMULATOR: Phosphate Glass Fertilizer Weight Loss & pH vs. Time (PYQ 2024 Q4d!) */
const GlassFertilizerSimulator: React.FC = () => {
  const [day, setDay] = useState(30);
  const [k2oPct, setK2oPct] = useState(15);

  const curve = useMemo(() => {
    // Higher K2O (network modifier) increases dissolution rate and shifts steady pH slightly higher
    const rateScale = 0.65 + (k2oPct / 15) * 0.35;
    const pts = [];
    for (let d = 0; d <= 60; d += 3) {
      // Smooth concave-down cumulative weight loss (initial surface washout -> controlled diffusion)
      const wtLoss = Number((28 * rateScale * (1 - Math.exp(-d / 22)) + 0.14 * rateScale * d).toFixed(2));
      // pH starts at 7.0 (neutral water), dips early (~5.3-5.8) from acidic phosphate release, then rises & stabilizes near 6.9-7.4 via K+/Ca2+ <-> H+ exchange
      const dip = -1.65 * Math.exp(-Math.pow((d - 4) / 5.5, 2));
      const baseRise = (0.2 + (k2oPct - 15) * 0.025) * (1 - Math.exp(-d / 18));
      const ph = d === 0 ? 7.0 : Number((7.0 + dip + baseRise).toFixed(2));
      pts.push({ day: d, wtLoss, ph });
    }
    return pts;
  }, [k2oPct]);

  const currentPt = useMemo(() => {
    return curve.reduce((prev, curr) =>
      Math.abs(curr.day - day) < Math.abs(prev.day - day) ? curr : prev
    );
  }, [curve, day]);

  return (
    <div className="simulator-box">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
        <FlaskConical size={18} color="var(--accent)" />
        <h3>Interactive Lab 6 · Phosphate Glass Fertilizer Leaching: Weight Loss &amp; pH vs. Time (PYQ 2024 Q4d!)</h3>
      </div>
      <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', margin: '0 0 10px' }}>
        Adjust immersion time and K₂O modifier content (55% P₂O₅ system) to inspect controlled nutrient release and leachate pH stabilization.
      </p>
      <div className="sim-controls">
        <label>
          Immersion Time = {day} days
          <input type="range" min={0} max={60} step={3} value={day} onChange={(e) => setDay(Number(e.target.value))} />
        </label>
        <label>
          Network Modifier K₂O Content = {k2oPct}%
          <input type="range" min={8} max={25} step={1} value={k2oPct} onChange={(e) => setK2oPct(Number(e.target.value))} />
        </label>
      </div>
      <div className="sim-metrics">
        <div className="sim-metric">
          <div className="sim-metric-val">{currentPt.wtLoss.toFixed(1)}%</div>
          <div className="sim-metric-lbl">Cumulative Weight Loss</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val">pH {currentPt.ph.toFixed(2)}</div>
          <div className="sim-metric-lbl">Leachate Solution pH</div>
        </div>
        <div className="sim-metric">
          <div className="sim-metric-val" style={{ fontSize: '0.82rem' }}>
            {day <= 7 ? 'Initial Acidic Phosphate Hydration' : day <= 24 ? 'Ion Exchange (K⁺ ↔ H⁺) Recovery' : 'Steady Controlled Nutrient Release'}
          </div>
          <div className="sim-metric-lbl">Dominant Mechanism</div>
        </div>
      </div>
      <div style={{ width: '100%', height: 235 }}>
        <ResponsiveContainer>
          <LineChart data={curve} margin={{ top: 8, right: 18, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
            <XAxis dataKey="day" tick={{ fontSize: 11 }} label={{ value: 'Time (Days)', position: 'insideBottomRight', offset: -4, fontSize: 11 }} />
            <YAxis yAxisId="left" domain={[0, 55]} unit="%" tick={{ fontSize: 11 }} />
            <YAxis yAxisId="right" orientation="right" domain={[4.5, 8.0]} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Legend />
            <ReferenceLine yAxisId="left" x={currentPt.day} stroke="#94a3b8" strokeDasharray="3 3" />
            <Line yAxisId="left" type="monotone" dataKey="wtLoss" name="Cumulative Weight Loss (%)" stroke="#14663f" strokeWidth={2.5} dot={false} />
            <Line yAxisId="right" type="monotone" dataKey="ph" name="Leachate pH (Right Axis)" stroke="#0f5e52" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const UnitSimulator: React.FC<{ id?: string }> = ({ id }) => {
  if (id === 'semf') return <SemfSimulator />;
  if (id === 'equilibrium') return <EquilibriumSimulator />;
  if (id === 'counting') return <CountingSimulator />;
  if (id === 'tga') return <TgaSimulator />;
  if (id === 'chromatography') return <ChromatographySimulator />;
  if (id === 'glass-fertilizer') return <GlassFertilizerSimulator />;
  return null;
};
