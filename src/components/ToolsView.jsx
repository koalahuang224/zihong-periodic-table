import React, { useState } from 'react';
import {
  Scale,
  Calculator,
  Grid3X3,
  FlaskConical,
  Atom,
  Shapes,
  Flame,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { balanceEquation, calculateMolarMass } from '../utils/chemistry';
import { ELEMENT_BY_Z, wavelengthToColor } from '../data/elements';
import Atom3DCanvas from './Atom3DCanvas';
import Molecule3DCanvas from './Molecule3DCanvas';
import ChemFormula from './ChemFormula';

const TOOL_CARDS = [
  { id: 'balancer', num: 1, title: '方程式平衡工具', desc: '自動平衡複雜的化學方程式，並提供視覺化的化學計量原子核對回饋。', icon: Scale, color: '#f97316', bg: '#ffedd5' },
  { id: 'molar', num: 2, title: '莫耳質量', desc: '立即計算分子量，支援括號與水合物，提供各元素質量百分比明細。', icon: Calculator, color: '#a16207', bg: '#fef3c7' },
  { id: 'solubility', num: 3, title: '溶解度表', desc: '快速查閱常見離子化合物水溶性與沉澱顏色的互動矩陣與規則。', icon: Grid3X3, color: '#059669', bg: '#d1fae5' },
  { id: 'lab', num: 4, title: '虛擬實驗室', desc: '互動式酸鹼滴定與指示劑變色燒杯，即時觀察 pH 與水溶液中離子變化。', icon: FlaskConical, color: '#4f46e5', bg: '#e0e7ff' },
  { id: 'spdf', num: 5, title: 'SPDF 軌域圖譜', desc: '探索原子 s、p、d、f 軌域形狀，並操作互動式 3D 機率密度波函數模型。', icon: Atom, color: '#7c3aed', bg: '#ede9fe' },
  { id: 'vsepr', num: 6, title: '分子構型 (VSEPR)', desc: '搭建 3D 分子，探索化學鍵、孤對電子對與 VSEPR 價層電子對互斥幾何構型。', icon: Shapes, color: '#2563eb', bg: '#dbeafe' },
  { id: 'flame', num: 7, title: '火焰工作室', desc: '暗室中的金屬焰色反應與彩虹火焰模擬，檢視每種金屬的特徵焰色與光譜。', icon: Flame, color: '#ea580c', bg: '#ffedd5', beta: true },
];

export default function ToolsView({ activeTool, setActiveTool, darkTheme }) {
  if (!activeTool) {
    return (
      <div className="zp-page-container">
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <h1 style={{ fontSize: 36, fontWeight: 900, letterSpacing: '-0.02em' }}>化學工具</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 6 }}>
            9-12 年級化學工具與互動實驗室
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
            gap: 18,
          }}
        >
          {TOOL_CARDS.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.id}
                className="zp-card zp-card-hover"
                style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14 }}
                onClick={() => setActiveTool(t.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: t.bg,
                      color: t.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        top: 4,
                        left: 6,
                        fontSize: 9.5,
                        fontWeight: 800,
                        opacity: 0.7,
                      }}
                    >
                      {t.num}
                    </span>
                    <Icon size={22} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {t.beta && <span className="beta-badge">Beta</span>}
                    <div className="zp-icon-btn" style={{ width: 32, height: 32 }}>
                      <ArrowRight size={15} />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>{t.title}</h3>
                  <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {t.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const currentMeta = TOOL_CARDS.find((t) => t.id === activeTool);

  return (
    <div className="zp-page-container">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
        <button className="zp-pill-btn" onClick={() => setActiveTool(null)}>
          <ArrowLeft size={15} /> 返回工具列表
        </button>
        <h2 style={{ fontSize: 22, fontWeight: 800 }}>{currentMeta?.title}</h2>
        {currentMeta?.beta && <span className="beta-badge">Beta</span>}
      </div>

      {activeTool === 'balancer' && <EquationBalancerTool />}
      {activeTool === 'molar' && <MolarMassTool />}
      {activeTool === 'solubility' && <SolubilityTool />}
      {activeTool === 'lab' && <VirtualPhLabTool />}
      {activeTool === 'spdf' && <SpdfAtlasTool darkTheme={darkTheme} />}
      {activeTool === 'vsepr' && <VseprTool darkTheme={darkTheme} />}
      {activeTool === 'flame' && <FlameStudioTool />}
    </div>
  );
}

/* 1. Equation Balancer */
function EquationBalancerTool() {
  const [input, setInput] = useState('Fe + O2 -> Fe2O3');
  const [result, setResult] = useState(() => balanceEquation('Fe + O2 -> Fe2O3'));

  const presets = [
    'Fe + O2 -> Fe2O3',
    'C3H8 + O2 -> CO2 + H2O',
    'Al + H2SO4 -> Al2(SO4)3 + H2',
    'KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2',
    'Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O',
  ];

  const runBalance = (eq = input) => {
    setInput(eq);
    setResult(balanceEquation(eq));
  };

  return (
    <div className="zp-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && runBalance()}
          placeholder="輸入化學方程式，例如：C3H8 + O2 -> CO2 + H2O"
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: 14,
            border: '1.5px solid var(--border-subtle)',
            background: 'var(--bg-input)',
            fontSize: 16,
            fontWeight: 600,
          }}
        />
        <button className="zp-pill-btn primary" style={{ padding: '0 22px' }} onClick={() => runBalance()}>
          自動平衡
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', alignSelf: 'center', marginRight: 4 }}>快速範例：</span>
        {presets.map((p) => (
          <button key={p} className="zp-pill-btn" style={{ fontSize: 12.5, padding: '6px 12px' }} onClick={() => runBalance(p)}>
            <ChemFormula text={p} />
          </button>
        ))}
      </div>

      {result.error ? (
        <div style={{ padding: 14, borderRadius: 14, background: '#fee2e2', color: '#991b1b', fontWeight: 600 }}>
          {result.error}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              padding: 24,
              borderRadius: 18,
              background: 'var(--bg-surface-subtle)',
              fontSize: 26,
              fontWeight: 800,
              textAlign: 'center',
              letterSpacing: '0.02em',
            }}
          >
            {result.reactants.map((r, i) => (
              <span key={i}>
                {i > 0 && ' + '}
                {r.coef > 1 && <span style={{ color: 'var(--accent-primary)', marginRight: 3 }}>{r.coef}</span>}
                <ChemFormula text={r.formula} />
              </span>
            ))}
            <span style={{ margin: '0 14px', color: 'var(--text-muted)' }}>→</span>
            {result.products.map((p, i) => (
              <span key={i}>
                {i > 0 && ' + '}
                {p.coef > 1 && <span style={{ color: 'var(--accent-primary)', marginRight: 3 }}>{p.coef}</span>}
                <ChemFormula text={p.formula} />
              </span>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: 10 }}>
            {result.atomCheck.map((a) => (
              <div
                key={a.el}
                style={{
                  padding: '11px 15px',
                  borderRadius: 14,
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  whiteSpace: 'nowrap',
                }}
              >
                <strong>{a.el} 原子</strong>
                <span style={{ fontSize: 13, color: '#10b981', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <CheckCircle2 size={14} /> 左 {a.left} = 右 {a.right}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* 2. Molar Mass Calculator */
function MolarMassTool() {
  const [formula, setFormula] = useState('H2SO4');
  const data = calculateMolarMass(formula);
  const examples = ['H2O', 'H2SO4', 'C6H12O6', 'Ca(OH)2', 'Al2(SO4)3', 'CuSO4·5H2O'];

  return (
    <div className="zp-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', gap: 10 }}>
        <input
          value={formula}
          onChange={(e) => setFormula(e.target.value)}
          placeholder="輸入化學式，例如：Al2(SO4)3 或 CuSO4·5H2O"
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: 14,
            border: '1.5px solid var(--border-subtle)',
            background: 'var(--bg-input)',
            fontSize: 18,
            fontWeight: 700,
          }}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
        {examples.map((ex) => (
          <button key={ex} className="zp-pill-btn" style={{ fontSize: 13, padding: '6px 12px' }} onClick={() => setFormula(ex)}>
            <ChemFormula text={ex} />
          </button>
        ))}
      </div>

      {data.error ? (
        <div style={{ padding: 14, borderRadius: 14, background: '#fee2e2', color: '#991b1b', fontWeight: 600 }}>
          {data.error}
        </div>
      ) : (
        <>
          <div
            style={{
              padding: 20,
              borderRadius: 18,
              background: 'var(--bg-surface-subtle)',
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-secondary)' }}>
              <ChemFormula text={formula} style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-primary)', marginRight: 10 }} />
              總莫耳質量
            </span>
            <span style={{ fontSize: 34, fontWeight: 900, color: 'var(--accent-primary)' }}>
              {data.totalMass.toFixed(3)} <span style={{ fontSize: 16, fontWeight: 700 }}>g/mol</span>
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {data.breakdown.map((b) => (
              <div
                key={b.symbol}
                style={{
                  padding: '12px 16px',
                  borderRadius: 14,
                  border: '1px solid var(--border-subtle)',
                  display: 'grid',
                  gridTemplateColumns: '110px 1fr 120px 90px',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 15 }}>
                  {b.symbol} ({b.nameZh}) × {b.count}
                </div>
                <div style={{ height: 8, borderRadius: 999, background: 'var(--bg-pill-track)', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${b.percent}%`,
                      height: '100%',
                      background: `var(--cat-${b.category}-dot, var(--accent-primary))`,
                      borderRadius: 999,
                    }}
                  />
                </div>
                <div style={{ textAlign: 'right', fontSize: 13.5, fontWeight: 700 }}>
                  {b.subtotal.toFixed(3)} g
                </div>
                <div style={{ textAlign: 'right', fontSize: 13.5, fontWeight: 800, color: 'var(--accent-primary)' }}>
                  {b.percent.toFixed(1)}%
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* 3. Interactive Solubility Chart */
function SolubilityTool() {
  const cations = ['Na⁺ / K⁺ / NH₄⁺', 'Ca²⁺', 'Ba²⁺', 'Mg²⁺', 'Al³⁺', 'Fe²⁺/³⁺', 'Cu²⁺', 'Ag⁺', 'Pb²⁺'];
  const anions = ['NO₃⁻', 'Cl⁻', 'SO₄²⁻', 'CO₃²⁻', 'OH⁻', 'S²⁻'];
  // S = 易溶, P = 微溶, I = 難溶沉澱
  const grid = {
    'Na⁺ / K⁺ / NH₄⁺': ['S', 'S', 'S', 'S', 'S', 'S'],
    'Ca²⁺': ['S', 'S', 'P', 'I', 'P', 'S'],
    'Ba²⁺': ['S', 'S', 'I', 'I', 'S', 'S'],
    'Mg²⁺': ['S', 'S', 'S', 'I', 'I', 'P'],
    'Al³⁺': ['S', 'S', 'S', 'I', 'I', 'I'],
    'Fe²⁺/³⁺': ['S', 'S', 'S', 'I', 'I', 'I'],
    'Cu²⁺': ['S', 'S', 'S', 'I', 'I', 'I'],
    'Ag⁺': ['S', 'I', 'P', 'I', 'I', 'I'],
    'Pb²⁺': ['S', 'I', 'I', 'I', 'I', 'I'],
  };

  const badge = (code) => {
    if (code === 'S') return { text: '易溶 (aq)', bg: '#dcfce7', col: '#166534' };
    if (code === 'P') return { text: '微溶', bg: '#fef3c7', col: '#92400e' };
    return { text: '沉澱 (s)', bg: '#fee2e2', col: '#991b1b' };
  };

  return (
    <div className="zp-card" style={{ overflowX: 'auto' }}>
      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginBottom: 14 }}>
        黃金口訣：<strong>鉀鈉銨硝皆易溶</strong>；氯化物不溶 <strong>Ag⁺、Pb²⁺</strong>；硫酸鹽不溶 <strong>Ba²⁺、Pb²⁺</strong>（Ca²⁺ 微溶）。
      </p>
      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 6 }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', padding: 8, fontSize: 13 }}>陽離子 \ 陰離子</th>
            {anions.map((a) => (
              <th key={a} style={{ padding: 8, fontSize: 14, fontWeight: 800 }}>
                {a}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cations.map((c) => (
            <tr key={c}>
              <td style={{ padding: '8px 10px', fontWeight: 800, fontSize: 13.5 }}>{c}</td>
              {grid[c].map((code, idx) => {
                const b = badge(code);
                return (
                  <td key={idx} style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        padding: '8px 6px',
                        borderRadius: 10,
                        background: b.bg,
                        color: b.col,
                        fontWeight: 700,
                        fontSize: 12.5,
                      }}
                    >
                      {b.text}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* 4. Virtual pH & Indicator Lab */
function VirtualPhLabTool() {
  const [ph, setPh] = useState(7.0);
  const [indicator, setIndicator] = useState('universal');

  const getLiquidColor = () => {
    if (indicator === 'phenolphthalein') {
      return ph < 8.2 ? 'rgba(226,232,240,0.45)' : ph < 10 ? 'rgba(244,114,182,0.75)' : 'rgba(219,39,119,0.88)';
    }
    if (indicator === 'litmus') {
      return ph < 5.5 ? '#ef4444' : ph > 8.0 ? '#3b82f6' : '#a855f7';
    }
    if (indicator === 'btb') {
      return ph < 6.0 ? '#facc15' : ph > 7.6 ? '#2563eb' : '#22c55e';
    }
    // Universal indicator spectrum pH 0..14
    const stops = ['#dc2626','#ea580c','#f97316','#f59e0b','#eab308','#84cc16','#22c55e','#10b981','#14b8a6','#06b6d4','#0284c7','#2563eb','#4f46e5','#7c3aed','#6b21a8'];
    return stops[Math.min(14, Math.max(0, Math.round(ph)))];
  };

  const sampleSubstances = [
    { name: '胃酸 (HCl)', ph: 1.5 },
    { name: '檸檬汁', ph: 2.4 },
    { name: '黑咖啡', ph: 5.0 },
    { name: '純水', ph: 7.0 },
    { name: '小蘇打水', ph: 8.5 },
    { name: '氨水', ph: 11.2 },
    { name: '漂白水 / NaOH', ph: 13.0 },
  ];

  const col = getLiquidColor();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
      <div
        className="zp-card"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 420,
          gap: 18,
        }}
      >
        {/* Interactive Beaker */}
        <div
          style={{
            width: 220,
            height: 250,
            border: '4px solid var(--border-strong)',
            borderTop: 'none',
            borderRadius: '0 0 32px 32px',
            position: 'relative',
            overflow: 'hidden',
            background: 'rgba(148,163,184,0.06)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '72%',
              background: col,
              opacity: 0.85,
              transition: 'background 0.35s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: 32,
              fontWeight: 900,
              textShadow: '0 2px 10px rgba(0,0,0,0.35)',
            }}
          >
            pH {ph.toFixed(1)}
          </div>
        </div>
        <div style={{ fontSize: 15, fontWeight: 700 }}>
          {ph < 6.8 ? '酸性溶液 ([H⁺] > [OH⁻])' : ph > 7.2 ? '鹼性溶液 ([OH⁻] > [H⁺])' : '中性溶液 ([H⁺] = [OH⁻])'}
        </div>
      </div>

      <div className="zp-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
            調整溶液 pH 值：{ph.toFixed(1)}
          </div>
          <input
            type="range"
            min="0"
            max="14"
            step="0.1"
            value={ph}
            onChange={(e) => setPh(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
          />
        </div>

        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
            選擇酸鹼指示劑
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              { id: 'universal', label: '廣用指示劑 (紅→綠→紫)' },
              { id: 'phenolphthalein', label: '酚酞 (無色 → 粉紅)' },
              { id: 'btb', label: '溴瑞香草酚藍 BTB (黃→綠→藍)' },
              { id: 'litmus', label: '石蕊指示劑 (紅→紫→藍)' },
            ].map((ind) => (
              <button
                key={ind.id}
                className={`zp-pill-btn ${indicator === ind.id ? 'primary' : ''}`}
                onClick={() => setIndicator(ind.id)}
              >
                {ind.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
            倒入常見溶液
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {sampleSubstances.map((s) => (
              <button key={s.name} className="zp-pill-btn" style={{ fontSize: 12 }} onClick={() => setPh(s.ph)}>
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. SPDF 3D Orbital Atlas */
function SpdfAtlasTool({ darkTheme }) {
  const [orb, setOrb] = useState('3d_z2');
  const list = [
    { id: '1s', name: '1s 軌域', shape: '球形對稱 (l=0, m=0)' },
    { id: '2s', name: '2s 軌域', shape: '同心雙層球形節面 (l=0)' },
    { id: '2p_z', name: '2pz 軌域', shape: '啞鈴形沿 Z 軸 (l=1, m=0)' },
    { id: '2p_x', name: '2px 軌域', shape: '啞鈴形沿 X 軸 (l=1, m=±1)' },
    { id: '2p_y', name: '2py 軌域', shape: '啞鈴形沿 Y 軸 (l=1, m=±1)' },
    { id: '3d_z2', name: '3dz² 軌域', shape: '啞鈴加赤道環 (l=2, m=0)' },
    { id: '3d_xz', name: '3dxz 軌域', shape: '四葉花瓣形 (l=2, m=±1)' },
    { id: '3d_xy', name: '3dxy 軌域', shape: '四葉花瓣形 (l=2, m=±2)' },
    { id: '3d_x2y2', name: '3dx²-y² 軌域', shape: '沿坐標軸四葉形 (l=2)' },
    { id: '4f_z3', name: '4fz³ 軌域', shape: '複雜雙環多葉形 (l=3, m=0)' },
  ];
  const current = list.find((o) => o.id === orb);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 18, height: 540 }}>
      <div className="zp-card" style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>
          選擇原子軌域波函數
        </div>
        {list.map((o) => (
          <button
            key={o.id}
            className={`zp-pill-btn ${orb === o.id ? 'primary' : ''}`}
            style={{ justifyContent: 'space-between', borderRadius: 12, padding: '9px 12px' }}
            onClick={() => setOrb(o.id)}
          >
            <span>{o.name}</span>
          </button>
        ))}
      </div>
      <div className="zp-card" style={{ padding: 0, overflow: 'hidden', position: 'relative', background: '#05070c' }}>
        <div style={{ position: 'absolute', top: 16, left: 20, zIndex: 10, color: '#f8fafc' }}>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{current.name}</div>
          <div style={{ fontSize: 12.5, color: '#94a3b8' }}>{current.shape} · 拖曳旋轉 3D 機率雲</div>
        </div>
        <Atom3DCanvas
          element={ELEMENT_BY_Z[26]}
          mode="orbital"
          orbitalSubMode="orbital"
          selectedOrbitalType={orb}
          isPlaying={true}
          speed={0.7}
          darkTheme={darkTheme}
        />
      </div>
    </div>
  );
}

/* 6. VSEPR 3D Molecular Shapes */
function VseprTool({ darkTheme }) {
  const shapes = [
    {
      id: 'linear', name: '直線形 (CO₂ / BeCl₂)', formula: 'AX₂', angle: '180°',
      atoms: [{ el: 'C', pos: [0,0,0], color: '#334155', r: 0.52 }, { el: 'O', pos: [1.5,0,0], color: '#ef4444', r: 0.44 }, { el: 'O', pos: [-1.5,0,0], color: '#ef4444', r: 0.44 }],
      bonds: [[0,1,2],[0,2,2]], lonePairs: [],
    },
    {
      id: 'trigonal-planar', name: '平面三角形 (BF₃)', formula: 'AX₃', angle: '120°',
      atoms: [{ el: 'B', pos: [0,0,0], color: '#10b981', r: 0.5 }, { el: 'F', pos: [0,1.45,0], color: '#84cc16', r: 0.42 }, { el: 'F', pos: [1.26,-0.72,0], color: '#84cc16', r: 0.42 }, { el: 'F', pos: [-1.26,-0.72,0], color: '#84cc16', r: 0.42 }],
      bonds: [[0,1,1],[0,2,1],[0,3,1]], lonePairs: [],
    },
    {
      id: 'bent', name: '彎曲形 (H₂O)', formula: 'AX₂E₂', angle: '104.5°',
      atoms: [{ el: 'O', pos: [0,0.2,0], color: '#ef4444', r: 0.54 }, { el: 'H', pos: [0.95,-0.55,0], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.95,-0.55,0], color: '#e2e8f0', r: 0.34 }],
      bonds: [[0,1,1],[0,2,1]], lonePairs: [[0,0.7,0.75],[0,0.7,-0.75]],
    },
    {
      id: 'tetrahedral', name: '正四面體 (CH₄)', formula: 'AX₄', angle: '109.5°',
      atoms: [{ el: 'C', pos: [0,0,0], color: '#334155', r: 0.54 }, { el: 'H', pos: [0.9,0.9,0.9], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [0.9,-0.9,-0.9], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.9,0.9,-0.9], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.9,-0.9,0.9], color: '#e2e8f0', r: 0.34 }],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1]], lonePairs: [],
    },
    {
      id: 'pyramidal', name: '三角錐形 (NH₃)', formula: 'AX₃E', angle: '107°',
      atoms: [{ el: 'N', pos: [0,0.28,0], color: '#3b82f6', r: 0.52 }, { el: 'H', pos: [1.05,-0.35,0], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.52,-0.35,0.91], color: '#e2e8f0', r: 0.34 }, { el: 'H', pos: [-0.52,-0.35,-0.91], color: '#e2e8f0', r: 0.34 }],
      bonds: [[0,1,1],[0,2,1],[0,3,1]], lonePairs: [[0,1,0]],
    },
    {
      id: 'octahedral', name: '正八面體 (SF₆)', formula: 'AX₆', angle: '90°',
      atoms: [{ el: 'S', pos: [0,0,0], color: '#eab308', r: 0.54 }, { el: 'F', pos: [1.45,0,0], color: '#84cc16', r: 0.4 }, { el: 'F', pos: [-1.45,0,0], color: '#84cc16', r: 0.4 }, { el: 'F', pos: [0,1.45,0], color: '#84cc16', r: 0.4 }, { el: 'F', pos: [0,-1.45,0], color: '#84cc16', r: 0.4 }, { el: 'F', pos: [0,0,1.45], color: '#84cc16', r: 0.4 }, { el: 'F', pos: [0,0,-1.45], color: '#84cc16', r: 0.4 }],
      bonds: [[0,1,1],[0,2,1],[0,3,1],[0,4,1],[0,5,1],[0,6,1]], lonePairs: [],
    },
  ];
  const [sel, setSel] = useState(shapes[2]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 18, height: 540 }}>
      <div className="zp-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>選擇 VSEPR 幾何構型</div>
        {shapes.map((s) => (
          <button
            key={s.id}
            className={`zp-pill-btn ${sel.id === s.id ? 'primary' : ''}`}
            style={{ justifyContent: 'space-between', borderRadius: 12, padding: '10px 12px' }}
            onClick={() => setSel(s)}
          >
            <span>{s.name}</span>
            <span style={{ opacity: 0.75, fontSize: 11.5 }}>{s.formula}</span>
          </button>
        ))}
      </div>
      <div className="zp-card" style={{ padding: 0, overflow: 'hidden', position: 'relative' }}>
        <div style={{ position: 'absolute', top: 16, left: 20, zIndex: 10 }}>
          <div style={{ fontSize: 19, fontWeight: 800 }}>{sel.name}</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            VSEPR 型式：{sel.formula} · 理想鍵角：{sel.angle} {sel.lonePairs.length > 0 ? '· 藍色半透明瓣為孤對電子' : ''}
          </div>
        </div>
        <Molecule3DCanvas atoms={sel.atoms} bonds={sel.bonds} lonePairs={sel.lonePairs} darkTheme={darkTheme} />
      </div>
    </div>
  );
}

/* 7. Flame Studio Beta */
function FlameStudioTool() {
  const metals = [
    { sym: 'Li', name: '鋰鹽 (Li⁺)', colorName: '深洋紅色', core: '#ff1e56', outer: '#be123c', wl: [670.8, 610.4] },
    { sym: 'Na', name: '鈉鹽 (Na⁺)', colorName: '明亮金黃色', core: '#fde047', outer: '#f59e0b', wl: [589.0, 589.6] },
    { sym: 'K', name: '鉀鹽 (K⁺)', colorName: '淡紫羅蘭色', core: '#e9d5ff', outer: '#a855f7', wl: [404.4, 766.5] },
    { sym: 'Ca', name: '鈣鹽 (Ca²⁺)', colorName: '磚紅色 / 橘紅', core: '#fb923c', outer: '#ea580c', wl: [616.2, 622.0] },
    { sym: 'Sr', name: '鍶鹽 (Sr²⁺)', colorName: '鮮豔緋紅色', core: '#f43f5e', outer: '#e11d48', wl: [606.0, 674.4] },
    { sym: 'Ba', name: '鋇鹽 (Ba²⁺)', colorName: '蘋果黃綠色', core: '#bef264', outer: '#65a30d', wl: [524.2, 553.5] },
    { sym: 'Cu', name: '銅鹽 (Cu²⁺)', colorName: '翠藍綠色', core: '#2dd4bf', outer: '#059669', wl: [510.6, 521.8] },
  ];
  const [metal, setMetal] = useState(metals[6]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}>
      <div
        className="zp-card"
        style={{
          background: '#05060a',
          color: '#f8fafc',
          minHeight: 460,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 28,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', letterSpacing: '0.08em' }}>FLAME STUDIO · 暗室焰色反應</div>
          <h3 style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
            {metal.name} — {metal.colorName}
          </h3>
        </div>

        {/* Glowing Procedural Flame */}
        <div style={{ position: 'relative', width: 160, height: 220, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
          <div
            style={{
              width: 90,
              height: 170,
              borderRadius: '50% 50% 42% 42% / 68% 68% 32% 32%',
              background: `radial-gradient(circle at 50% 72%, #ffffff 0%, ${metal.core} 38%, ${metal.outer} 75%, transparent 100%)`,
              filter: 'blur(3px)',
              boxShadow: `0 0 60px ${metal.core}, 0 0 110px ${metal.outer}`,
              transition: 'all 0.35s ease',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: -16,
              width: 34,
              height: 36,
              background: 'linear-gradient(90deg, #475569, #94a3b8, #334155)',
              borderRadius: '4px 4px 0 0',
            }}
          />
        </div>

        {/* Mini Emission Spectrum */}
        <div style={{ width: '100%' }}>
          <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6 }}>特徵發射光譜線 (400–750 nm)</div>
          <div style={{ position: 'relative', height: 42, borderRadius: 10, background: '#0b0e17', border: '1px solid rgba(255,255,255,0.1)' }}>
            {metal.wl.map((w) => {
              const clamped = Math.min(745, Math.max(390, w));
              const pct = ((clamped - 380) / (750 - 380)) * 100;
              const col = wavelengthToColor(clamped);
              return (
                <div
                  key={w}
                  style={{
                    position: 'absolute',
                    left: `${pct}%`,
                    top: 0,
                    bottom: 0,
                    width: 4,
                    background: col,
                    boxShadow: `0 0 12px ${col}`,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="zp-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>
          點選金屬鹽放入本生燈火焰
        </div>
        {metals.map((m) => (
          <button
            key={m.sym}
            className={`zp-pill-btn ${metal.sym === m.sym ? 'primary' : ''}`}
            style={{ justifyContent: 'space-between', borderRadius: 14, padding: '11px 14px' }}
            onClick={() => setMetal(m)}
          >
            <span>{m.name}</span>
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: m.core,
                boxShadow: `0 0 8px ${m.core}`,
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
