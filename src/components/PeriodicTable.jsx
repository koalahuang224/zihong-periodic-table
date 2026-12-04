import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronDown, LayoutGrid, Flame, RotateCcw } from 'lucide-react';
import {
  ELEMENTS,
  CATEGORIES,
  formatMass,
} from '../data/elements';

const PROPERTY_OPTIONS = [
  { id: 'meltingPoint', label: '熔點', unit: '°C', type: 'numeric' },
  { id: 'boilingPoint', label: '沸點', unit: '°C', type: 'numeric' },
  { id: 'density', label: '密度', unit: 'g/cm³', type: 'numeric' },
  { id: 'electronegativity', label: '電負度', unit: '', type: 'numeric' },
  { id: 'ionizationEnergy', label: '第一游離能', unit: 'kJ/mol', type: 'numeric' },
  { id: 'electronAffinity', label: '電子親和力', unit: 'kJ/mol', type: 'numeric' },
  { id: 'atomicRadius', label: '原子半徑', unit: 'pm', type: 'numeric' },
  { id: 'specificHeat', label: '比熱', unit: 'J/(g·°C)', type: 'numeric' },
];

const CLASS_OPTIONS = [
  { id: 'category', label: '類別', type: 'class' },
  { id: 'block', label: '電子區塊', type: 'class' },
  { id: 'metalType', label: '金屬類型', type: 'class' },
  { id: 'phase', label: '相態 (STP)', type: 'class' },
];

const BLOCK_STYLES = {
  s: { bg: '#ffd2d6', border: '#f4a4ac', text: '#5a2127', label: 's 區' },
  p: { bg: '#d7f3ca', border: '#9cd984', text: '#224b18', label: 'p 區' },
  d: { bg: '#fff3b6', border: '#e8d573', text: '#524512', label: 'd 區' },
  f: { bg: '#e7d5ff', border: '#c4a3f5', text: '#3f2268', label: 'f 區' },
};

const PHASE_STYLES = {
  Gas: { bg: '#d4e8ff', border: '#9bc3f8', text: '#1c3a5e', label: '氣體' },
  Liquid: { bg: '#c9efe2', border: '#89d4bb', text: '#154b3b', label: '液體' },
  Solid: { bg: '#ffe2bd', border: '#f0bf82', text: '#593915', label: '固體' },
  Unknown: { bg: '#e6e8ec', border: '#cbd0d8', text: '#4b5563', label: '未知' },
};

const METAL_STYLES = {
  金屬: { bg: '#fff3b6', border: '#e8d573', text: '#524512', label: '金屬' },
  類金屬: { bg: '#c9efe2', border: '#89d4bb', text: '#154b3b', label: '類金屬' },
  非金屬: { bg: '#d7f3ca', border: '#9cd984', text: '#224b18', label: '非金屬' },
  未知: { bg: '#e6e8ec', border: '#cbd0d8', text: '#4b5563', label: '未知' },
};

function heatmapColor(t, darkTheme) {
  // Smooth blue -> cyan -> green -> yellow -> orange -> red matching Zperiod screenshot
  const clamped = Math.max(0, Math.min(1, t));
  const hue = (1 - clamped) * 205; // 205 (sky blue) -> 0 (red)
  const sat = darkTheme ? 68 : 88;
  const light = darkTheme ? 34 : 62;
  return {
    bg: `hsl(${hue}, ${sat}%, ${light}%)`,
    border: `hsl(${hue}, ${sat}%, ${darkTheme ? 48 : 48}%)`,
    text: darkTheme ? '#f8fafc' : '#111827',
  };
}

export default function PeriodicTable({
  onSelectElement,
  onOpenCustomizer,
  onOpenFlameStudio,
  cardConfig,
  darkTheme,
  units,
  massMode,
}) {
  const [infoMode, setInfoMode] = useState('category');
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [activePhase, setActivePhase] = useState(null);
  const popoverRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        setPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const currentNumericProp = PROPERTY_OPTIONS.find((p) => p.id === infoMode);

  // Compute min/max for numeric heatmaps
  const propBounds = useMemo(() => {
    if (!currentNumericProp) return { min: 0, max: 100 };
    const vals = ELEMENTS.map((e) => e[currentNumericProp.id]).filter((v) => v !== null && v !== undefined);
    return {
      min: Math.floor(Math.min(...vals)),
      max: Math.ceil(Math.max(...vals)),
    };
  }, [currentNumericProp]);

  const [rangeMin, setRangeMin] = useState(0);
  const [rangeMax, setRangeMax] = useState(100);

  useEffect(() => {
    setRangeMin(propBounds.min);
    setRangeMax(propBounds.max);
  }, [propBounds]);

  const activeModeLabel =
    [...CLASS_OPTIONS, ...PROPERTY_OPTIONS].find((o) => o.id === infoMode)?.label || '類別';

  const formatPropValue = (el, propId) => {
    const v = el[propId];
    if (v === null || v === undefined) return 'N/A';
    if (propId === 'meltingPoint' || propId === 'boilingPoint') {
      if (units.temp === 'K') return `${Math.round(v + 273.15)}`;
      if (units.temp === '°F') return `${Math.round((v * 9) / 5 + 32)}`;
      return `${Math.round(v)}`;
    }
    if (propId === 'density') return v < 0.01 ? v.toFixed(4) : v < 1 ? v.toFixed(2) : v.toFixed(1);
    if (propId === 'electronegativity' || propId === 'specificHeat') return v.toFixed(2);
    return `${Math.round(v)}`;
  };

  return (
    <div
      className="pt-wrapper"
      style={{
        '--card-radius': `${cardConfig.borderRadius}%`,
        '--card-border-w': `${cardConfig.borderWidth}px`,
        '--card-sat': `${cardConfig.saturation / 100}`,
        '--main-font-scale': `${(cardConfig.mainFontScale ?? 100) / 100}`,
        '--sym-font-scale': `${(cardConfig.symbolFontScale ?? 100) / 100}`,
        '--num-font-scale': `${(cardConfig.numberFontScale ?? 100) / 100}`,
      }}
    >
      {/* Main 18-Column Grid */}
      <div className="pt-grid">
        {/* Column Numbers Row */}
        <div />
        {Array.from({ length: 18 }, (_, i) => (
          <div key={`g-${i + 1}`} className="pt-group-label">
            {i + 1}
          </div>
        ))}

        {/* Period Labels (Rows 1..7) */}
        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={`p-${i + 1}`}
            className="pt-period-label"
            style={{ gridColumn: 1, gridRow: i + 2 }}
          >
            {i + 1}
          </div>
        ))}

        {/* Element Info Switcher Pill right next to Hydrogen (Row 1, Col 2..3) */}
        <div
          ref={popoverRef}
          style={{
            gridColumn: '3 / span 2',
            gridRow: 2,
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            zIndex: 35,
            paddingLeft: 4,
          }}
        >
          <button
            className="zp-pill-btn"
            style={{
              height: 36,
              padding: '0 14px',
              background: 'var(--bg-surface)',
              boxShadow: 'var(--shadow-sm)',
              whiteSpace: 'nowrap',
            }}
            onClick={() => setPopoverOpen((v) => !v)}
          >
            <span>
              {activeModeLabel}
              {currentNumericProp && currentNumericProp.unit
                ? ` ${currentNumericProp.id === 'meltingPoint' || currentNumericProp.id === 'boilingPoint' ? units.temp : currentNumericProp.unit}`
                : ''}
            </span>
            <ChevronDown size={14} />
          </button>

          {popoverOpen && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                left: 0,
                width: 340,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 20,
                boxShadow: 'var(--shadow-lg)',
                padding: 14,
                zIndex: 80,
              }}
            >
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
                分類檢視
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                {CLASS_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    className={`zp-pill-btn ${infoMode === opt.id ? 'primary' : ''}`}
                    style={{ fontSize: 12, padding: '5px 11px' }}
                    onClick={() => {
                      setInfoMode(opt.id);
                      setActiveCategory(null);
                      setActivePhase(null);
                      setPopoverOpen(false);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
                物理與化學性質（熱力圖）
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {PROPERTY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    className={`zp-pill-btn ${infoMode === opt.id ? 'primary' : ''}`}
                    style={{ fontSize: 12, padding: '5px 11px' }}
                    onClick={() => {
                      setInfoMode(opt.id);
                      setActiveCategory(null);
                      setPopoverOpen(false);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Heatmap Dual-Handle Slider (when numeric property is active) */}
        {currentNumericProp && (
          <div
            style={{
              gridColumn: '5 / span 13',
              gridRow: 2,
              display: 'flex',
              alignItems: 'center',
              zIndex: 20,
            }}
          >
            <div className="heatmap-bar" style={{ width: '100%' }}>
              <span style={{ fontSize: 12.5, fontWeight: 700, minWidth: 64 }}>
                {rangeMin} {currentNumericProp.unit}
              </span>
              <div className="dual-range-wrap">
                <div className="dual-range-track" />
                <input
                  type="range"
                  className="dual-range-input"
                  min={propBounds.min}
                  max={propBounds.max}
                  value={rangeMin}
                  onChange={(e) => setRangeMin(Math.min(Number(e.target.value), rangeMax))}
                />
                <input
                  type="range"
                  className="dual-range-input"
                  min={propBounds.min}
                  max={propBounds.max}
                  value={rangeMax}
                  onChange={(e) => setRangeMax(Math.max(Number(e.target.value), rangeMin))}
                />
              </div>
              <span style={{ fontSize: 12.5, fontWeight: 700, minWidth: 68, textAlign: 'right' }}>
                {rangeMax} {currentNumericProp.unit}
              </span>
              <button
                className="zp-pill-btn"
                style={{ padding: '4px 10px', fontSize: 12 }}
                onClick={() => {
                  setRangeMin(propBounds.min);
                  setRangeMax(propBounds.max);
                }}
              >
                <RotateCcw size={12} /> 重設
              </button>
            </div>
          </div>
        )}

        {/* Phase Filter Bar (when phase mode is active) */}
        {infoMode === 'phase' && (
          <div
            style={{
              gridColumn: '5 / span 10',
              gridRow: 2,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            {Object.entries(PHASE_STYLES).map(([key, st]) => (
              <button
                key={key}
                className={`zp-pill-btn ${activePhase === key ? 'primary' : ''}`}
                style={{ padding: '5px 12px', fontSize: 12.5 }}
                onClick={() => setActivePhase(activePhase === key ? null : key)}
              >
                <span className="pt-legend-dot" style={{ background: st.border }} />
                {st.label}
              </button>
            ))}
          </div>
        )}

        {/* Center Category Legend Card (Rows 3..4, Cols 5..12) */}
        {infoMode === 'category' && (
          <div
            style={{
              gridColumn: '5 / span 8',
              gridRow: '3 / span 2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px 8px',
            }}
          >
            <div className="pt-legend-card" style={{ width: '100%' }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`pt-legend-pill ${activeCategory === cat.id ? 'active' : ''}`}
                  onMouseEnter={() => setActiveCategory(cat.id)}
                  onMouseLeave={() => setActiveCategory(null)}
                  onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                >
                  <span
                    className="pt-legend-dot"
                    style={{ background: `var(--cat-${cat.id}-dot)` }}
                  />
                  <span>{cat.zh}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Placeholder Tiles for 57-71 Lanthanides & 89-103 Actinides */}
        <div
          className="el-tile"
          style={{
            gridColumn: 4,
            gridRow: 7,
            '--tile-bg': 'var(--cat-lanthanide-bg)',
            '--tile-border': 'var(--cat-lanthanide-border)',
            '--tile-text': 'var(--cat-lanthanide-text)',
          }}
          onMouseEnter={() => setActiveCategory('lanthanide')}
          onMouseLeave={() => setActiveCategory(null)}
        >
          <span className="el-num">57-71</span>
          <span className="el-name-zh" style={{ fontSize: 'clamp(11px, 1.05vw, 15px)' }}>鑭系</span>
          <span className="el-symbol">La-Lu</span>
        </div>

        <div
          className="el-tile"
          style={{
            gridColumn: 4,
            gridRow: 8,
            '--tile-bg': 'var(--cat-actinide-bg)',
            '--tile-border': 'var(--cat-actinide-border)',
            '--tile-text': 'var(--cat-actinide-text)',
          }}
          onMouseEnter={() => setActiveCategory('actinide')}
          onMouseLeave={() => setActiveCategory(null)}
        >
          <span className="el-num">89-103</span>
          <span className="el-name-zh" style={{ fontSize: 'clamp(11px, 1.05vw, 15px)' }}>錒系</span>
          <span className="el-symbol">Ac-Lr</span>
        </div>

        {/* Spacer row before f-block */}
        <div style={{ gridColumn: '1 / -1', gridRow: 9, height: 14 }} />

        {/* All 118 Element Tiles */}
        {ELEMENTS.map((el) => {
          const rowPos = el.gridRow >= 9 ? el.gridRow + 1 : el.gridRow + 1;
          const colPos = el.gridCol + 1;

          let tileStyle = {
            gridColumn: colPos,
            gridRow: rowPos,
            '--tile-bg': `var(--cat-${el.category}-bg)`,
            '--tile-border': `var(--cat-${el.category}-border)`,
            '--tile-text': `var(--cat-${el.category}-text)`,
          };

          let isDimmed = false;
          let isNaStripe = false;
          let mainDisplay = el.nameZh;
          let subDisplay = el.symbol;

          if (infoMode === 'category') {
            if (activeCategory && el.category !== activeCategory) isDimmed = true;
          } else if (infoMode === 'block') {
            const st = BLOCK_STYLES[el.block];
            tileStyle['--tile-bg'] = st.bg;
            tileStyle['--tile-border'] = st.border;
            tileStyle['--tile-text'] = st.text;
          } else if (infoMode === 'metalType') {
            const st = METAL_STYLES[el.metalType] || METAL_STYLES['未知'];
            tileStyle['--tile-bg'] = st.bg;
            tileStyle['--tile-border'] = st.border;
            tileStyle['--tile-text'] = st.text;
          } else if (infoMode === 'phase') {
            const st = PHASE_STYLES[el.phase] || PHASE_STYLES.Unknown;
            tileStyle['--tile-bg'] = st.bg;
            tileStyle['--tile-border'] = st.border;
            tileStyle['--tile-text'] = st.text;
            mainDisplay = st.label;
            if (activePhase && el.phase !== activePhase) isDimmed = true;
          } else if (currentNumericProp) {
            const rawVal = el[currentNumericProp.id];
            if (rawVal === null || rawVal === undefined || rawVal < rangeMin || rawVal > rangeMax) {
              isNaStripe = true;
              mainDisplay = rawVal === null || rawVal === undefined ? 'N/A' : formatPropValue(el, currentNumericProp.id);
            } else {
              const t = (rawVal - propBounds.min) / Math.max(1e-6, propBounds.max - propBounds.min);
              const hm = heatmapColor(t, darkTheme);
              tileStyle['--tile-bg'] = hm.bg;
              tileStyle['--tile-border'] = hm.border;
              tileStyle['--tile-text'] = hm.text;
              mainDisplay = formatPropValue(el, currentNumericProp.id);
            }
          }

          return (
            <button
              key={el.z}
              className={`el-tile ${isDimmed ? 'dimmed' : ''} ${isNaStripe ? 'na-stripe' : ''}`}
              style={tileStyle}
              onClick={() => onSelectElement(el)}
              title={`${el.z} ${el.nameZh} (${el.symbol} · ${el.nameEn})`}
            >
              {cardConfig.showNumber && <span className="el-num">{el.z}</span>}
              {cardConfig.showShells && (
                <span className="el-shells-mini">
                  {el.shells.slice(0, 4).map((s, idx) => (
                    <span key={idx}>{s}</span>
                  ))}
                </span>
              )}
              <span
                className="el-name-zh"
                style={{
                  fontSize: currentNumericProp
                    ? 'clamp(10px, 1.0vw, 15px)'
                    : undefined,
                }}
              >
                {cardConfig.mainContent === 'symbol' ? el.symbol : mainDisplay}
              </span>
              {cardConfig.showSymbol && (
                <span className="el-symbol">
                  {cardConfig.mainContent === 'symbol' ? el.nameZh : subDisplay}
                </span>
              )}
              {cardConfig.showMass && (
                <span className="el-extra">{formatMass(el.mass, massMode)}</span>
              )}
            </button>
          );
        })}

        {/* Bottom-Left Floating Dock (aligned beneath Period 7, Col 1-3) */}
        <div
          style={{
            gridColumn: '2 / span 3',
            gridRow: '10 / span 2',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            gap: 6,
            paddingTop: 4,
          }}
        >
          <div className="pt-floating-dock">
            <button className="pt-dock-btn" onClick={onOpenCustomizer}>
              <LayoutGrid size={15} />
              <span>自訂版面</span>
            </button>
            <button className="pt-dock-btn" onClick={onOpenFlameStudio}>
              <Flame size={15} color="#f97316" />
              <span>火焰工作室</span>
              <span className="beta-badge">Beta</span>
            </button>
          </div>
          <div style={{ fontSize: 10.5, color: 'var(--text-muted)', paddingLeft: 6 }}>
            互動元素週期表 · 118 種元素與 3D 模型
          </div>
        </div>
      </div>
    </div>
  );
}
