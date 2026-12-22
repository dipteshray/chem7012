import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';

/* 1. UNIT 1 ANIMATION: Liquid Drop Nuclear Fission & Quadrupole Shape Visualizer */
const FissionAnimation: React.FC = () => {
  const [stage, setStage] = useState(0); // 0: Neutron approaches, 1: Compound 236U*, 2: Elongated Dumbbell, 3: Scission + 3n + 200 MeV
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setStage((s) => (s + 1) % 4), 2100);
    return () => window.clearInterval(id);
  }, [playing]);

  const captions = [
    'Step 1: Slow thermal neutron (0.025 eV) approaches spherical ²³⁵U nucleus.',
    'Step 2: Capture forms excited compound nucleus ²³⁶U* (Bₙ = 6.5 MeV > E_f = 5.7 MeV!).',
    'Step 3: Surface tension fights Coulomb repulsion — drop stretches into dumbbell neck.',
    'Step 4: Scission! Splits into ¹⁴¹Ba + ⁹²Kr + 3 prompt neutrons + ~200 MeV energy!',
  ];

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Visual Concept Animation · Unit 1</span>
          <h4>Bohr–Wheeler Liquid Drop Fission of ²³⁵U</h4>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="pill-btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Play'}
          </button>
          <button className="pill-btn" onClick={() => setStage((s) => (s + 1) % 4)}>Next Step →</button>
        </div>
      </div>

      <div className="anim-stage">
        <svg viewBox="0 0 460 150" className="anim-svg" role="img" aria-label="Liquid drop fission animation">
          {/* Incoming thermal neutron */}
          {stage === 0 && (
            <g className="anim-fade-in">
              <circle cx="80" cy="75" r="8" fill="#06b6d4" />
              <line x1="94" y1="75" x2="155" y2="75" stroke="#06b6d4" strokeWidth="2.5" strokeDasharray="5 4" />
              <polygon points="158,75 148,70 148,80" fill="#06b6d4" />
              <text x="80" y="103" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="700">¹n (thermal)</text>
              <circle cx="230" cy="75" r="40" fill="url(#uGrad)" stroke="#4f46e5" strokeWidth="2.5" />
              <text x="230" y="80" textAnchor="middle" fontSize="14" fill="#fff" fontWeight="800">²³⁵U</text>
            </g>
          )}

          {/* Excited compound 236U* */}
          {stage === 1 && (
            <g className="anim-fade-in">
              <ellipse cx="230" cy="75" rx="52" ry="38" fill="url(#exGrad)" stroke="#d97706" strokeWidth="3" className="anim-pulse" />
              <text x="230" y="80" textAnchor="middle" fontSize="15" fill="#fff" fontWeight="800">²³⁶U* (Excited)</text>
              <text x="230" y="132" textAnchor="middle" fontSize="11" fill="#d97706" fontWeight="700">Pairing bonus Bₙ = 6.5 MeV clears fission barrier!</text>
            </g>
          )}

          {/* Dumbbell necking */}
          {stage === 2 && (
            <g className="anim-fade-in">
              <path
                d="M150,75 C150,42 195,42 215,63 C225,68 235,68 245,63 C265,42 310,42 310,75 C310,108 265,108 245,87 C235,82 225,82 215,87 C195,108 150,108 150,75 Z"
                fill="url(#exGrad)"
                stroke="#e11d48"
                strokeWidth="2.5"
              />
              <text x="180" y="79" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">+</text>
              <text x="280" y="79" textAnchor="middle" fontSize="12" fill="#fff" fontWeight="800">+</text>
              <line x1="168" y1="30" x2="125" y2="30" stroke="#e11d48" strokeWidth="2" />
              <line x1="292" y1="30" x2="335" y2="30" stroke="#e11d48" strokeWidth="2" />
              <text x="230" y="133" textAnchor="middle" fontSize="11" fill="#e11d48" fontWeight="700">Coulomb Repulsion (&gt; Surface Tension) pinches neck!</text>
            </g>
          )}

          {/* Scission into Ba + Kr + 3n */}
          {stage === 3 && (
            <g className="anim-fade-in">
              <circle cx="130" cy="75" r="30" fill="#4f46e5" />
              <text x="130" y="79" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="800">¹⁴¹Ba</text>
              <circle cx="330" cy="75" r="26" fill="#059669" />
              <text x="330" y="79" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="800">⁹²Kr</text>
              {/* 3 prompt neutrons */}
              <circle cx="220" cy="30" r="6" fill="#06b6d4" />
              <circle cx="235" cy="75" r="6" fill="#06b6d4" />
              <circle cx="225" cy="118" r="6" fill="#06b6d4" />
              <text x="260" y="34" fontSize="10" fill="#0891b2" fontWeight="700">n</text>
              <text x="255" y="79" fontSize="10" fill="#0891b2" fontWeight="700">n</text>
              <text x="260" y="122" fontSize="10" fill="#0891b2" fontWeight="700">n</text>
              <text x="230" y="143" textAnchor="middle" fontSize="12" fill="#d97706" fontWeight="800">⚡ ~200 MeV Released + Chain Reaction!</text>
            </g>
          )}

          <defs>
            <radialGradient id="uGrad" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#3730a3" />
            </radialGradient>
            <radialGradient id="exGrad" cx="40%" cy="35%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#dc2626" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <div className="anim-caption">{captions[stage]}</div>
    </div>
  );
};

/* 2. UNIT 2 ANIMATION: Live Successive Disintegration A -> B -> C Atom Counter */
const DecayChainAnimation: React.FC = () => {
  const [mode, setMode] = useState<'secular' | 'transient' | 'none'>('transient');
  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % 36), 350);
    return () => window.clearInterval(id);
  }, [playing]);

  const t = tick * 0.25;
  const l1 = mode === 'secular' ? 0.01 : mode === 'transient' ? 0.14 : 0.9;
  const l2 = mode === 'secular' ? 0.85 : mode === 'transient' ? 0.65 : 0.15;
  const n1 = Math.exp(-l1 * t);
  const n2 = (l1 / (l2 - l1)) * (Math.exp(-l1 * t) - Math.exp(-l2 * t));
  const a1 = l1 * n1;
  const a2 = l2 * n2;
  const scale = mode === 'secular' ? 1 / l1 : mode === 'transient' ? 1 / l1 : 1 / l1;
  const p1 = Math.min(100, Math.round(a1 * scale * 85));
  const p2 = Math.min(100, Math.round(a2 * scale * 85));

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Visual Concept Animation · Unit 2</span>
          <h4>Live Activity Flow: Parent (A) → Daughter (B) → Stable (C)</h4>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(['secular', 'transient', 'none'] as const).map((m) => (
            <button key={m} className={`pill-btn ${mode === m ? 'active' : ''}`} onClick={() => { setMode(m); setTick(0); }}>
              {m === 'secular' ? 'Secular' : m === 'transient' ? 'Transient' : 'No Eq.'}
            </button>
          ))}
          <button className="pill-btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={13} /> : <Play size={13} />}
          </button>
        </div>
      </div>

      <div className="anim-bars">
        <div className="anim-bar-row">
          <span style={{ width: 98, fontWeight: 700, fontSize: '0.82rem', color: '#4f46e5' }}>Parent A₁(t)</span>
          <div className="anim-bar-track"><div className="anim-bar-fill" style={{ width: `${p1}%`, background: '#4f46e5' }} /></div>
          <span className="anim-bar-num">{p1}%</span>
        </div>
        <div className="anim-bar-row">
          <span style={{ width: 98, fontWeight: 700, fontSize: '0.82rem', color: '#0891b2' }}>Daughter A₂(t)</span>
          <div className="anim-bar-track"><div className="anim-bar-fill" style={{ width: `${p2}%`, background: '#06b6d4' }} /></div>
          <span className="anim-bar-num">{p2}%</span>
        </div>
      </div>
      <div className="anim-caption">
        {mode === 'secular'
          ? 'Secular (λ₁ ≪ λ₂): Parent stays flat while Daughter builds smoothly until A₂ = A₁!'
          : mode === 'transient'
          ? 'Transient (λ₁ < λ₂): Watch Daughter overtake Parent after peak tₘ so A₂ > A₁ while both decay together!'
          : 'No Equilibrium (λ₁ > λ₂): Short-lived Parent dies quickly; Daughter peaks and lingers with its own long half-life!'}
      </div>
    </div>
  );
};

/* 3. UNIT 3 ANIMATION: Penetration Power of α, β, γ & Neutrons */
const RadiationPenetrationAnim: React.FC = () => {
  const [pulse, setPulse] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setPulse((p) => (p + 1) % 100), 45);
    return () => window.clearInterval(id);
  }, [playing]);

  const xAlpha = Math.min(130, 40 + pulse * 1.8);
  const xBeta = Math.min(235, 40 + pulse * 2.5);
  const xGamma = Math.min(350, 40 + pulse * 3.6);
  const xNeutron = Math.min(435, 40 + pulse * 4.2);

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Visual Concept Animation · Unit 3</span>
          <h4>Stopping Power &amp; Penetration: α vs. β vs. γ vs. Neutron</h4>
        </div>
        <button className="pill-btn" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <div className="anim-stage">
        <svg viewBox="0 0 460 165" className="anim-svg" role="img" aria-label="Radiation penetration animation">
          {/* Shields */}
          <rect x="132" y="14" width="10" height="130" fill="#fde68a" stroke="#d97706" rx="2" />
          <text x="137" y="158" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="700">Paper</text>

          <rect x="235" y="14" width="16" height="130" fill="#cbd5e1" stroke="#475569" rx="2" />
          <text x="243" y="158" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="700">Al Foil</text>

          <rect x="335" y="14" width="28" height="130" fill="#64748b" stroke="#1e293b" rx="2" />
          <text x="349" y="158" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="700">Thick Pb</text>

          <rect x="422" y="14" width="24" height="130" fill="#bae6fd" stroke="#0284c7" rx="2" />
          <text x="434" y="158" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="700">H₂O</text>

          {/* Alpha */}
          <text x="18" y="36" fontSize="12" fill="#e11d48" fontWeight="800">α²⁺</text>
          <line x1="42" y1="32" x2={xAlpha} y2="32" stroke="#e11d48" strokeWidth="3" />
          <circle cx={xAlpha} cy="32" r="5" fill="#e11d48" />

          {/* Beta */}
          <text x="18" y="69" fontSize="12" fill="#2563eb" fontWeight="800">β⁻</text>
          <line x1="42" y1="65" x2={xBeta} y2="65" stroke="#2563eb" strokeWidth="2.2" strokeDasharray="4 2" />
          <circle cx={xBeta} cy="65" r="4" fill="#2563eb" />

          {/* Gamma */}
          <text x="18" y="102" fontSize="12" fill="#d97706" fontWeight="800">γ</text>
          <line x1="42" y1="98" x2={xGamma} y2="98" stroke="#d97706" strokeWidth="2" strokeDasharray="6 3" />
          <circle cx={xGamma} cy="98" r="4" fill="#d97706" />

          {/* Neutron */}
          <text x="18" y="135" fontSize="12" fill="#059669" fontWeight="800">¹n</text>
          <line x1="42" y1="131" x2={xNeutron} y2="131" stroke="#059669" strokeWidth="2.2" />
          <circle cx={xNeutron} cy="131" r="4.5" fill="#059669" />
        </svg>
      </div>
      <div className="anim-caption">
        Heavy α²⁺ has huge z²/V² stopping power (stopped by paper!); β⁻ zig-zags into Al; uncharged γ attenuates exponentially in Lead; uncharged neutrons zip past Lead and require H-rich Water/Concrete!
      </div>
    </div>
  );
};

/* 4. UNIT 4 ANIMATION: Live Stochastic Poisson Geiger Clicker */
const PoissonClickerAnim: React.FC = () => {
  const [bins, setBins] = useState<number[]>(Array(13).fill(0));
  const [playing, setPlaying] = useState(true);
  const [trials, setTrials] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      // Knuth algorithm for Poisson(lambda = 5)
      const L = Math.exp(-5);
      let k = 0, p = 1;
      do { k++; p *= Math.random(); } while (p > L);
      const val = Math.min(12, k - 1);
      setBins((prev) => {
        const next = [...prev];
        next[val] += 1;
        return next;
      });
      setTrials((t) => t + 1);
    }, 180);
    return () => window.clearInterval(id);
  }, [playing]);

  const maxBin = Math.max(1, ...bins);

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Visual Concept Animation · Unit 4</span>
          <h4>Live Stochastic GM Counter Building a Poisson Curve (r̄ = 5, σ = √5 ≈ 2.24)</h4>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="pill-btn" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Play'}
          </button>
          <button className="pill-btn" onClick={() => { setBins(Array(13).fill(0)); setTrials(0); }}>
            <RotateCcw size={13} /> Reset
          </button>
        </div>
      </div>
      <div className="poisson-bars">
        {bins.map((count, r) => (
          <div key={r} className="poisson-col">
            <div className="poisson-bar" style={{ height: `${Math.max(4, (count / maxBin) * 86)}px`, background: r === 5 ? '#059669' : '#4f46e5' }} />
            <span className="poisson-lbl">{r}</span>
          </div>
        ))}
      </div>
      <div className="anim-caption">
        Trials sampled live: <strong>{trials}</strong>. Watch random 1-second nuclear counts naturally sculpt the exact Poisson distribution peaking at r̄ = 5!
      </div>
    </div>
  );
};

/* 5. UNIT 5 ANIMATION: Live TGA Furnace Heating CaC2O4·H2O */
const TgaFurnaceAnim: React.FC = () => {
  const [temp, setTemp] = useState(50);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTemp((t) => (t >= 920 ? 50 : t + 18));
    }, 170);
    return () => window.clearInterval(id);
  }, [playing]);

  const stage =
    temp < 110 ? 0 : temp < 250 ? 1 : temp < 400 ? 2 : temp < 500 ? 3 : temp < 700 ? 4 : temp < 850 ? 5 : 6;
  const massPct =
    stage === 0 ? 100 : stage === 1 ? 94 : stage === 2 ? 87.7 : stage === 3 ? 78 : stage === 4 ? 68.5 : stage === 5 ? 52 : 38.4;
  const phase =
    stage <= 1 ? 'CaC₂O₄·H₂O' : stage <= 3 ? 'Anhydrous CaC₂O₄' : stage <= 5 ? 'CaCO₃' : 'CaO (Final Oxide)';
  const gas = stage === 1 ? '−H₂O ↑ (12.3%)' : stage === 3 ? '−CO ↑ (19.2%)' : stage === 5 ? '−CO₂ ↑ (30.1%)' : 'Stable Horizontal Plateau';

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Visual Concept Animation · Unit 5</span>
          <h4>Live TGA Furnace Heating 20 mg CaC₂O₄·H₂O ({temp}°C)</h4>
        </div>
        <button className="pill-btn" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 10, margin: '10px 0' }}>
        <div className="sim-metric"><div className="sim-metric-val" style={{ color: temp > 650 ? '#e11d48' : '#d97706' }}>{temp}°C</div><div className="sim-metric-lbl">Furnace Temperature</div></div>
        <div className="sim-metric"><div className="sim-metric-val">{massPct.toFixed(1)}%</div><div className="sim-metric-lbl">Mass Remaining</div></div>
        <div className="sim-metric"><div className="sim-metric-val" style={{ fontSize: '0.88rem' }}>{phase}</div><div className="sim-metric-lbl">Solid in Crucible</div></div>
        <div className="sim-metric"><div className="sim-metric-val" style={{ fontSize: '0.84rem', color: 'var(--emerald)' }}>{gas}</div><div className="sim-metric-lbl">Gas Evolution</div></div>
      </div>
      <div className="anim-bar-track" style={{ height: 14 }}>
        <div className="anim-bar-fill" style={{ width: `${massPct}%`, background: 'linear-gradient(90deg, #4f46e5, #e11d48)' }} />
      </div>
      <div className="anim-caption">Watch the crucible mass drop step-by-step across the exact 3 Burdwan PYQ stages (12.3% → 19.2% → 30.1%) down to 38.4% CaO!</div>
    </div>
  );
};

/* 6. UNIT 6 ANIMATION: Chromatographic Band Separation & Broadening */
const ChromatographyAnim: React.FC = () => {
  const [pos, setPos] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setPos((p) => (p + 2) % 100), 65);
    return () => window.clearInterval(id);
  }, [playing]);

  const xFast = 35 + pos * 3.8;
  const xSlow = 35 + pos * 2.55;
  const wFast = 10 + pos * 0.22;
  const wSlow = 10 + pos * 0.3;

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Visual Concept Animation · Unit 6</span>
          <h4>Live Column Separation &amp; Band Broadening (Fast A vs. Slow B)</h4>
        </div>
        <button className="pill-btn" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <div className="anim-stage">
        <svg viewBox="0 0 460 90" className="anim-svg" role="img" aria-label="Chromatography band separation animation">
          <rect x="20" y="22" width="420" height="44" rx="22" fill="var(--bg)" stroke="var(--border-strong)" strokeWidth="2.5" />
          <ellipse cx={Math.min(415, xSlow)} cy="44" rx={wSlow} ry="16" fill="rgba(245, 158, 11, 0.78)" />
          <ellipse cx={Math.min(415, xFast)} cy="44" rx={wFast} ry="16" fill="rgba(6, 182, 212, 0.8)" />
          <text x={Math.min(415, xFast)} y="48" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="800">A</text>
          <text x={Math.min(415, xSlow)} y="48" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="800">B</text>
        </svg>
      </div>
      <div className="anim-caption">
        Notice BOTH effects simultaneously: solute A (low k′) pulls ahead of solute B (higher k′), while both bands steadily broaden along the column (Van Deemter H = A + B/u + Cu)!
      </div>
    </div>
  );
};

/* 7. UNIT 7 ANIMATION: Glass Network Vitrification & Slow-Release Ion Exchange */
const GlassNetworkAnim: React.FC = () => {
  const [view, setView] = useState<'hlw' | 'fert'>('hlw');

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Visual Concept Explorer · Unit 7</span>
          <h4>{view === 'hlw' ? 'Amorphous Glass Locking HLW Radionuclides' : 'Controlled Slow-Release Phosphate Glass Fertilizer'}</h4>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className={`pill-btn ${view === 'hlw' ? 'active' : ''}`} onClick={() => setView('hlw')}>HLW Vitrification</button>
          <button className={`pill-btn ${view === 'fert' ? 'active' : ''}`} onClick={() => setView('fert')}>Glass Fertilizer</button>
        </div>
      </div>
      <div className="anim-stage">
        <svg viewBox="0 0 460 120" className="anim-svg" role="img" aria-label="Glass network structure visual">
          {/* Random 3D amorphous glass backbone lines */}
          <polyline points="55,60 120,30 190,65 260,28 335,62 405,35" fill="none" stroke="#64748b" strokeWidth="3" />
          <polyline points="55,60 125,95 190,65 270,96 335,62 400,94" fill="none" stroke="#64748b" strokeWidth="3" />
          {[55, 190, 335].map((x) => (
            <g key={x}>
              <circle cx={x} cy="62" r="14" fill="#4f46e5" />
              <text x={x} y="66" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="800">{view === 'hlw' ? 'Si/B' : 'P₂O₅'}</text>
            </g>
          ))}
          {/* Guest ions inside random cages */}
          <circle cx="122" cy="62" r="13" fill={view === 'hlw' ? '#e11d48' : '#16a34a'} className="anim-pulse" />
          <text x="122" y="66" textAnchor="middle" fontSize="9.5" fill="#fff" fontWeight="800">{view === 'hlw' ? '¹³⁷Cs' : 'K⁺'}</text>

          <circle cx="265" cy="62" r="13" fill={view === 'hlw' ? '#d97706' : '#0891b2'} className="anim-pulse" />
          <text x="265" y="66" textAnchor="middle" fontSize="9.5" fill="#fff" fontWeight="800">{view === 'hlw' ? '⁹⁰Sr' : 'Zn²⁺'}</text>

          <circle cx="395" cy="64" r="13" fill={view === 'hlw' ? '#7c3aed' : '#d97706'} className="anim-pulse" />
          <text x="395" y="68" textAnchor="middle" fontSize="9.5" fill="#fff" fontWeight="800">{view === 'hlw' ? 'Pu⁴⁺' : 'Fe²⁺'}</text>
        </svg>
      </div>
      <div className="anim-caption">
        {view === 'hlw'
          ? 'Universal Matrix: Disordered Si/B/P glass cages chemically immobilize 30+ radioactive cations (Cs⁺, Sr²⁺, Pu⁴⁺) with ultra-low aqueous leaching (100–1000× better in LIP glass!).'
          : 'Slow-Release Glass Fertilizer: Phosphate chains (P₂O₅) gradually release macro (K⁺, Ca²⁺) & micro (Zn²⁺, Fe²⁺, Cu²⁺) nutrients via gentle H⁺ ion exchange with zero monsoon runoff!'}
      </div>
    </div>
  );
};

/* 8. UNIT 8 ANIMATION: Solar Neutrino Flavour Oscillation (Sun -> Earth) */
const NeutrinoOscillationAnim: React.FC = () => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % 60), 75);
    return () => window.clearInterval(id);
  }, [playing]);

  const x = 75 + step * 5.4;
  const flavour = step < 18 ? 'νₑ' : step < 40 ? 'ν_μ' : 'ν_τ';
  const color = step < 18 ? '#06b6d4' : step < 40 ? '#9333ea' : '#f59e0b';

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Visual Concept Animation · Unit 8</span>
          <h4>Solar Neutrino Flavour Oscillation (Solving the Homestake 1/3 Deficit!)</h4>
        </div>
        <button className="pill-btn" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <div className="anim-stage">
        <svg viewBox="0 0 460 110" className="anim-svg" role="img" aria-label="Solar neutrino oscillation animation">
          <circle cx="46" cy="55" r="32" fill="#f59e0b" />
          <text x="46" y="59" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="800">SUN</text>

          <line x1="80" y1="55" x2="395" y2="55" stroke="var(--border-strong)" strokeDasharray="4 4" strokeWidth="2" />

          <circle cx={x} cy="55" r="14" fill={color} />
          <text x={x} y="59" textAnchor="middle" fontSize="11" fill="#fff" fontWeight="800">{flavour}</text>

          <circle cx="416" cy="55" r="22" fill="#2563eb" />
          <text x="416" y="59" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="800">EARTH</text>
          <text x="416" y="92" textAnchor="middle" fontSize="9.5" fill="currentColor" fontWeight="700">SNO D₂O sees all 3!</text>
        </svg>
      </div>
      <div className="anim-caption">
        Born as pure electron neutrinos (νₑ) in the Sun’s p–p fusion core, 2/3 morph into μ/τ flavours en route—invisible to Homestake ³⁷Cl, but 100% detected by SNO heavy water!
      </div>
    </div>
  );
};

/* EXTRA ANIMATION A (UNIT 1): Odd-A vs Even-A Mass Parabola Explorer */
const MassParabolaAnim: React.FC = () => {
  const [parity, setParity] = useState<'odd' | 'even'>('even');
  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Bonus Concept Visual · Unit 1</span>
          <h4>Isobaric Mass Parabolas ({parity === 'odd' ? 'Odd-A: 1 Stable Isobar' : 'Even-A: Why Odd–Odd Nuclei Are Unstable!'})</h4>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className={`pill-btn ${parity === 'odd' ? 'active' : ''}`} onClick={() => setParity('odd')}>Odd-A (1 Curve)</button>
          <button className={`pill-btn ${parity === 'even' ? 'active' : ''}`} onClick={() => setParity('even')}>Even-A (2 Curves)</button>
        </div>
      </div>
      <div className="anim-stage">
        <svg viewBox="0 0 460 155" className="anim-svg" role="img" aria-label="Isobaric mass parabola">
          <line x1="40" y1="138" x2="425" y2="138" stroke="var(--border-strong)" strokeWidth="2" />
          <text x="232" y="152" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="700">Atomic Number (Z) →</text>
          {parity === 'odd' ? (
            <>
              <path d="M 80 28 Q 230 220 380 28" fill="none" stroke="#4f46e5" strokeWidth="3" />
              <circle cx="145" cy="83" r="6" fill="#06b6d4" />
              <circle cx="195" cy="117" r="6" fill="#06b6d4" />
              <circle cx="230" cy="124" r="8" fill="#059669" className="anim-pulse" />
              <circle cx="275" cy="112" r="6" fill="#e11d48" />
              <circle cx="325" cy="74" r="6" fill="#e11d48" />
              <text x="230" y="106" textAnchor="middle" fontSize="10" fill="#059669" fontWeight="800">Single Stable Z₀</text>
              <text x="125" y="72" fontSize="10" fill="#0891b2" fontWeight="700">β⁻ ↘</text>
              <text x="320" y="62" fontSize="10" fill="#e11d48" fontWeight="700">↙ β⁺/EC</text>
            </>
          ) : (
            <>
              <path d="M 80 18 Q 230 185 380 18" fill="none" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="5 4" />
              <path d="M 80 48 Q 230 225 380 48" fill="none" stroke="#059669" strokeWidth="3" />
              <text x="355" y="24" fontSize="9.5" fill="#e11d48" fontWeight="800">Odd–Odd (+δ)</text>
              <text x="350" y="66" fontSize="9.5" fill="#059669" fontWeight="800">Even–Even (−δ)</text>
              <circle cx="185" cy="118" r="7" fill="#059669" />
              <circle cx="230" cy="96" r="7" fill="#e11d48" className="anim-pulse" />
              <circle cx="275" cy="118" r="7" fill="#059669" />
              <text x="230" y="82" textAnchor="middle" fontSize="10" fill="#e11d48" fontWeight="800">Odd–Odd decays BOTH ways (β⁻ &amp; β⁺)!</text>
            </>
          )}
        </svg>
      </div>
      <div className="anim-caption">
        {parity === 'odd'
          ? 'For Odd-A isobars (δ = 0), all nuclei lie on ONE parabola → exactly ONE stable isobar at the bottom Z₀!'
          : 'For Even-A isobars, pairing splits the curve by 2δ! Odd–odd nuclei sit on the upper curve and always tumble down to stable even–even neighbours (explaining why no stable odd–odd nucleus exists after ¹⁴N!).'}
      </div>
    </div>
  );
};

/* EXTRA ANIMATION B (UNIT 1): Prolate / Spherical / Oblate Quadrupole Moment */
const QuadrupoleShapeAnim: React.FC = () => {
  const [shape, setShape] = useState<'prolate' | 'sphere' | 'oblate'>('prolate');
  const rx = shape === 'prolate' ? 32 : shape === 'sphere' ? 44 : 62;
  const ry = shape === 'prolate' ? 56 : shape === 'sphere' ? 44 : 30;
  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Bonus Concept Visual · Unit 1</span>
          <h4>Nuclear Charge Shape &amp; Electric Quadrupole Moment Q = (2/5)Z(a² − b²)</h4>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className={`pill-btn ${shape === 'prolate' ? 'active' : ''}`} onClick={() => setShape('prolate')}>Prolate (Q &gt; 0)</button>
          <button className={`pill-btn ${shape === 'sphere' ? 'active' : ''}`} onClick={() => setShape('sphere')}>Sphere (Q = 0)</button>
          <button className={`pill-btn ${shape === 'oblate' ? 'active' : ''}`} onClick={() => setShape('oblate')}>Oblate (Q &lt; 0)</button>
        </div>
      </div>
      <div className="anim-stage">
        <svg viewBox="0 0 460 140" className="anim-svg" role="img" aria-label="Nuclear quadrupole shape">
          <line x1="230" y1="8" x2="230" y2="132" stroke="var(--accent)" strokeDasharray="4 3" strokeWidth="2" />
          <text x="242" y="20" fontSize="10" fill="var(--accent)" fontWeight="800">Spin Axis (z)</text>
          <ellipse cx="230" cy="72" rx={rx} ry={ry} fill="rgba(79, 70, 229, 0.85)" stroke="#38bdf8" strokeWidth="3" style={{ transition: 'all 0.35s ease' }} />
          <text x="230" y="76" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">
            {shape === 'prolate' ? 'a > b · Q > 0' : shape === 'sphere' ? 'a = b · Q = 0' : 'a < b · Q < 0'}
          </text>
        </svg>
      </div>
      <div className="anim-caption">
        {shape === 'prolate'
          ? 'Prolate (Cigar / Rugby-ball, a > b): Positive Q > 0 (e.g., Deuteron ²H, ¹⁷⁶Lu). Observable only when nuclear spin I ≥ 1!'
          : shape === 'sphere'
          ? 'Spherically Symmetric (a = b): ∫(3cos²θ − 1)sinθ dθ = 0 → Q = 0 identically (all I = 0 & I = 1/2 nuclei show zero spectroscopic Q!).'
          : 'Oblate (Pancake / Flattened, a < b): Negative Q < 0 (e.g., ¹⁷O, ³⁵Cl).'}
      </div>
    </div>
  );
};

/* EXTRA ANIMATION C (UNIT 3): Bragg Peak Specific Ionization Curve */
const BraggPeakAnim: React.FC = () => {
  const [depth, setDepth] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setDepth((d) => (d + 2) % 100), 65);
    return () => window.clearInterval(id);
  }, [playing]);

  const x = 45 + depth * 3.7;
  // Sharp Bragg peak near depth 78–86%, then steep drop to 0
  const y =
    depth < 65
      ? 105 - depth * 0.35
      : depth < 84
      ? 82 - Math.sin(((depth - 65) / 19) * Math.PI) * 62
      : 122;

  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Bonus Concept Visual · Unit 3</span>
          <h4>Bragg Peak: Why Heavy α-Particles Dump Maximum Ionization Right Before Stopping!</h4>
        </div>
        <button className="pill-btn" onClick={() => setPlaying((p) => !p)}>
          {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <div className="anim-stage">
        <svg viewBox="0 0 460 145" className="anim-svg" role="img" aria-label="Bragg curve animation">
          <line x1="40" y1="125" x2="430" y2="125" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="40" y1="18" x2="40" y2="125" stroke="var(--border-strong)" strokeWidth="2" />
          <path d="M 45 105 L 285 82 Q 325 14 352 122 L 420 122" fill="none" stroke="#e11d48" strokeWidth="3" />
          <circle cx={x} cy={y} r="7" fill="#4f46e5" />
          <text x="322" y="20" textAnchor="middle" fontSize="10.5" fill="#e11d48" fontWeight="800">Bragg Peak (−dE/dx ∝ 1/v²)</text>
          <text x="235" y="140" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="700">Penetration Depth (x) → Mean Range R</text>
        </svg>
      </div>
      <div className="anim-caption">
        As an α-particle slows down (v ↓), Bethe–Bloch stopping power (−dE/dx ∝ z²/v²) skyrockets into the sharp Bragg Peak just before it picks up 2 electrons and stops cleanly at range R!
      </div>
    </div>
  );
};

/* EXTRA ANIMATION D (UNIT 5): DTA Differential Thermocouple Peak Animator */
const DtaDifferentialAnim: React.FC = () => {
  const [phase, setPhase] = useState<'endo' | 'exo'>('endo');
  return (
    <div className="anim-card">
      <div className="anim-head">
        <div>
          <span className="anim-badge"><Sparkles size={12} /> Bonus Concept Visual · Unit 5</span>
          <h4>DTA Differential Signal (ΔT = T_sample − T_reference): Endothermic vs. Exothermic Peaks</h4>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className={`pill-btn ${phase === 'endo' ? 'active' : ''}`} onClick={() => setPhase('endo')}>Endothermic (↓)</button>
          <button className={`pill-btn ${phase === 'exo' ? 'active' : ''}`} onClick={() => setPhase('exo')}>Exothermic (↑)</button>
        </div>
      </div>
      <div className="anim-stage">
        <svg viewBox="0 0 460 135" className="anim-svg" role="img" aria-label="DTA curve animation">
          <line x1="35" y1="68" x2="430" y2="68" stroke="var(--border-strong)" strokeDasharray="5 4" strokeWidth="1.8" />
          <text x="58" y="60" fontSize="9.5" fill="var(--text-soft)" fontWeight="700">Baseline ΔT = 0</text>
          {phase === 'endo' ? (
            <>
              <path d="M 40 68 L 160 68 Q 225 145 290 68 L 420 68" fill="none" stroke="#2563eb" strokeWidth="3.5" className="anim-fade-in" />
              <text x="225" y="126" textAnchor="middle" fontSize="11" fill="#2563eb" fontWeight="800">T_s &lt; T_r (Heat Absorbed: Melting, Dehydration)</text>
            </>
          ) : (
            <>
              <path d="M 40 68 L 160 68 Q 225 -10 290 68 L 420 68" fill="none" stroke="#e11d48" strokeWidth="3.5" className="anim-fade-in" />
              <text x="225" y="24" textAnchor="middle" fontSize="11" fill="#e11d48" fontWeight="800">T_s &gt; T_r (Heat Released: Crystallization, Oxidation)</text>
            </>
          )}
        </svg>
      </div>
      <div className="anim-caption">
        Boersma DTA Rule: Peak area A = ±(m·ΔH)/(g·k) is proportional to enthalpy change ΔH. Faster heating rate β sharpens peak height and shifts peak temperature slightly higher (PYQ 2020/2023)!
      </div>
    </div>
  );
};

export const UnitConceptAnimation: React.FC<{ unitNumber: number }> = ({ unitNumber }) => {
  const [subTab, setSubTab] = useState(0);
  useEffect(() => setSubTab(0), [unitNumber]);

  if (unitNumber === 1) {
    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
          {['²³⁵U Fission Animation', 'Mass Parabolas (Odd/Even-A)', 'Quadrupole Shape (Q)'].map((lbl, idx) => (
            <button key={lbl} className={`pill-btn ${subTab === idx ? 'active' : ''}`} onClick={() => setSubTab(idx)}>
              ✨ {lbl}
            </button>
          ))}
        </div>
        {subTab === 0 ? <FissionAnimation /> : subTab === 1 ? <MassParabolaAnim /> : <QuadrupoleShapeAnim />}
      </div>
    );
  }
  if (unitNumber === 2) return <DecayChainAnimation />;
  if (unitNumber === 3) {
    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
          {['α/β/γ/n Shielding Penetration', 'Bragg Peak Curve'].map((lbl, idx) => (
            <button key={lbl} className={`pill-btn ${subTab === idx ? 'active' : ''}`} onClick={() => setSubTab(idx)}>
              ✨ {lbl}
            </button>
          ))}
        </div>
        {subTab === 0 ? <RadiationPenetrationAnim /> : <BraggPeakAnim />}
      </div>
    );
  }
  if (unitNumber === 4) return <PoissonClickerAnim />;
  if (unitNumber === 5) {
    return (
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
          {['Live TGA Furnace (CaC₂O₄·H₂O)', 'DTA Endo/Exo Peaks (ΔT)'].map((lbl, idx) => (
            <button key={lbl} className={`pill-btn ${subTab === idx ? 'active' : ''}`} onClick={() => setSubTab(idx)}>
              ✨ {lbl}
            </button>
          ))}
        </div>
        {subTab === 0 ? <TgaFurnaceAnim /> : <DtaDifferentialAnim />}
      </div>
    );
  }
  if (unitNumber === 6) return <ChromatographyAnim />;
  if (unitNumber === 7) return <GlassNetworkAnim />;
  if (unitNumber === 8) return <NeutrinoOscillationAnim />;
  return null;
};
