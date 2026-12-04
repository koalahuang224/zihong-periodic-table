import React, { useState, useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Lock,
  Unlock,
  Zap,
  AlertTriangle,
  Sparkles,
  BookOpen,
  ExternalLink,
  ZoomIn,
  Atom,
} from 'lucide-react';
import Atom3DCanvas from './Atom3DCanvas';
import { ELEMENT_IMAGES } from '../data/elementImages';
import {
  formatTemp,
  formatDensity,
  formatEnergy,
  formatMass,
  wavelengthToColor,
} from '../data/elements';

const SHELL_LETTERS = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
const SHELL_CAPACITIES = [2, 8, 18, 32, 50, 72, 98];

const ORBITAL_CHOICES = [
  { id: '1s', label: '1s' },
  { id: '2s', label: '2s' },
  { id: '2p_z', label: '2p_z' },
  { id: '2p_x', label: '2p_x' },
  { id: '3d_z2', label: '3d_z²' },
  { id: '3d_xz', label: '3d_xz' },
  { id: '3d_x2y2', label: '3d_x²-y²' },
  { id: '4f_z3', label: '4f_z³' },
];

export default function ElementModal({
  element,
  onClose,
  onNavigate,
  settings,
  darkTheme,
}) {
  const [rightTab, setRightTab] = useState(settings.defaultView || 'structure');
  const [cardIndex, setCardIndex] = useState(0);
  const [cardLocked, setCardLocked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(settings.autoPlay);
  const [orbitalSubMode, setOrbitalSubMode] = useState('cloud');
  const [selectedOrbitalType, setSelectedOrbitalType] = useState('3d_z2');
  const [selectedShellIdx, setSelectedShellIdx] = useState(null);
  const [shellAppearance, setShellAppearance] = useState('translucent');
  const [specFilter, setSpecFilter] = useState('ALL');
  const [pinnedLine, setPinnedLine] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedShellIdx(null);
    setPinnedLine(null);
    setLightboxOpen(false);
    if (!cardLocked) setCardIndex(0);
  }, [element?.z]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'ArrowRight') onNavigate(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onNavigate]);

  if (!element) return null;

  const filteredSpectrum = element.spectrum.filter(
    (s) => specFilter === 'ALL' || s.stage === specFilter
  );

  return (
    <div className="zp-modal-backdrop" onClick={onClose}>
      {/* Prev / Next Floating Arrows */}
      <button
        className="zp-modal-nav-arrow"
        style={{ left: 18 }}
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(-1);
        }}
        title="上一個元素 (←)"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        className="zp-modal-nav-arrow"
        style={{ right: 18 }}
        onClick={(e) => {
          e.stopPropagation();
          onNavigate(1);
        }}
        title="下一個元素 (→)"
      >
        <ChevronRight size={22} />
      </button>

      {/* Main Split-Pane Dialog */}
      <div className="zp-modal-shell" onClick={(e) => e.stopPropagation()}>
        {/* LEFT PANE */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            borderRight: '1px solid var(--border-subtle)',
            background: 'var(--bg-surface)',
            height: '100%',
            overflow: 'hidden',
          }}
        >
          {/* Element Header — Large Whiteboard Typography */}
          <div
            style={{
              padding: '20px 22px 16px',
              background: 'var(--bg-modal-left-header)',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-end',
                  fontSize: 20,
                  fontWeight: 800,
                  lineHeight: 1.1,
                }}
              >
                <span>{element.massNumber}</span>
                <span style={{ opacity: 0.75 }}>{element.z}</span>
              </div>
              <span style={{ fontSize: 58, fontWeight: 900, letterSpacing: '-0.03em', lineHeight: 0.95 }}>
                {element.symbol}
              </span>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 44, fontWeight: 900, lineHeight: 1.02 }}>{element.nameZh}</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)', fontWeight: 700, marginTop: 2 }}>
                {element.nameEn}
              </div>
            </div>
          </div>

          {/* Left Body: switches to Orbital Control Panel when rightTab === 'orbital', else 4-Card Carousel */}
          <div
            style={{
              flex: 1,
              padding: '18px 18px 10px',
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            {rightTab === 'orbital' ? (
              <div
                style={{
                  flex: 1,
                  background: 'var(--bg-modal-card-soft)',
                  borderRadius: 20,
                  padding: 16,
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600 }}>電子組態</div>
                  <div style={{ fontSize: 16, fontWeight: 800, marginTop: 3 }}>{element.config}</div>
                </div>

                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 6 }}>
                    顯示模式
                  </div>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(3, 1fr)',
                      gap: 4,
                      background: 'var(--bg-pill-track)',
                      padding: 3,
                      borderRadius: 999,
                    }}
                  >
                    {[
                      { id: 'cloud', label: '電子雲' },
                      { id: 'orbital', label: '軌域' },
                      { id: 'shells', label: '電子層' },
                    ].map((m) => (
                      <button
                        key={m.id}
                        className={`zp-nav-tab ${orbitalSubMode === m.id ? 'active' : ''}`}
                        style={{ justifyContent: 'center', padding: '5px 6px', fontSize: 12.5 }}
                        onClick={() => setOrbitalSubMode(m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {orbitalSubMode === 'orbital' && (
                  <div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 6 }}>
                      波函數軌域選擇
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {ORBITAL_CHOICES.map((o) => (
                        <button
                          key={o.id}
                          className={`zp-pill-btn ${selectedOrbitalType === o.id ? 'primary' : ''}`}
                          style={{ padding: '4px 9px', fontSize: 12 }}
                          onClick={() => setSelectedOrbitalType(o.id)}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {orbitalSubMode === 'shells' && (
                  <div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 6 }}>
                      外觀
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {[
                        { id: 'translucent', label: '半透明' },
                        { id: 'solid', label: '實體剖面' },
                      ].map((ap) => (
                        <button
                          key={ap.id}
                          className={`zp-pill-btn ${shellAppearance === ap.id ? 'primary' : ''}`}
                          style={{ padding: '4px 12px', fontSize: 12 }}
                          onClick={() => setShellAppearance(ap.id)}
                        >
                          {ap.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 6 }}>
                    電子層篩選
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {element.shells.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedShellIdx(selectedShellIdx === i ? null : i)}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 9,
                          border:
                            selectedShellIdx === i
                              ? '2px solid var(--accent-primary)'
                              : '1.5px solid var(--border-strong)',
                          background: selectedShellIdx === i ? 'var(--accent-soft)' : 'var(--bg-surface)',
                          fontWeight: 700,
                          fontSize: 12.5,
                          cursor: 'pointer',
                        }}
                      >
                        {SHELL_LETTERS[i]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 11.5,
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>各層電子數</span>
                    <span>{element.electrons} e⁻</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {element.shells.map((cnt, i) => {
                      const cap = SHELL_CAPACITIES[i] || 32;
                      const pct = Math.min(100, (cnt / cap) * 100);
                      return (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}>
                          <span style={{ width: 14, fontWeight: 700 }}>{SHELL_LETTERS[i]}</span>
                          <div
                            style={{
                              flex: 1,
                              height: 5,
                              borderRadius: 999,
                              background: 'var(--border-subtle)',
                              overflow: 'hidden',
                            }}
                          >
                            <div
                              style={{
                                width: `${pct}%`,
                                height: '100%',
                                background: 'var(--text-primary)',
                                borderRadius: 999,
                              }}
                            />
                          </div>
                          <span style={{ width: 38, textAlign: 'right', fontSize: 11, color: 'var(--text-secondary)' }}>
                            {cnt}/{cap}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              /* 4-Card Carousel Deck */
              <div
                style={{
                  flex: 1,
                  borderRadius: 22,
                  padding: 18,
                  background: darkTheme ? 'var(--bg-modal-card)' : '#c7d3e0',
                  color: darkTheme ? 'var(--text-primary)' : '#1e293b',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  overflowY: 'auto',
                }}
              >
                {cardIndex === 0 && (
                  <>
                    <InfoRow label="類型" value={element.categoryZh} />
                    <InfoRow label="族 / 週期" value={`${element.group} / ${element.period}`} />
                    <InfoRow label="STP 下的相態" value={element.phaseZh} />
                    <InfoRow label="電子區塊" value={element.block} />

                    <div
                      style={{
                        marginTop: 6,
                        background: darkTheme ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.45)',
                        borderRadius: 16,
                        padding: 12,
                        flex: 1,
                      }}
                    >
                      <div style={{ fontSize: 11.5, fontWeight: 700, textAlign: 'center', opacity: 0.65, marginBottom: 10 }}>
                        常見離子
                      </div>
                      {element.commonIons.length === 0 ? (
                        <div
                          style={{
                            background: darkTheme ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.6)',
                            borderRadius: 12,
                            padding: '10px 14px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: 13.5,
                          }}
                        >
                          <strong>{element.symbol}</strong>
                          <span style={{ opacity: 0.65 }}>無常見單原子離子</span>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {element.commonIons.map((ion, idx) => (
                            <div
                              key={idx}
                              style={{
                                background: darkTheme ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.65)',
                                borderRadius: 12,
                                padding: '8px 12px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: 13,
                              }}
                            >
                              <strong>{ion.formula}</strong>
                              <span>{ion.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}

                {cardIndex === 1 && (
                  <>
                    <InfoRow label="平均原子量" value={formatMass(element.mass, settings.massMode)} />
                    <InfoRow label="電子組態" value={element.config} />
                    <InfoRow label="價電子 e⁻" value={String(element.valence)} />

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginTop: 4 }}>
                      {[
                        { val: element.protons, unit: 'p⁺', label: '質子', col: '#ef4444' },
                        { val: element.neutrons, unit: 'n⁰', label: '中子', col: '#64748b' },
                        { val: element.electrons, unit: 'e⁻', label: '電子', col: '#3b82f6' },
                      ].map((p) => (
                        <div
                          key={p.label}
                          style={{
                            background: darkTheme ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.65)',
                            borderRadius: 12,
                            padding: '9px 6px',
                            textAlign: 'center',
                          }}
                        >
                          <div style={{ fontSize: 16, fontWeight: 800, color: p.col }}>
                            {p.val}
                            <span style={{ fontSize: 11 }}>{p.unit}</span>
                          </div>
                          <div style={{ fontSize: 11, opacity: 0.72 }}>{p.label}</div>
                        </div>
                      ))}
                    </div>

                    <div style={{ marginTop: 6 }}>
                      <div style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.7, marginBottom: 6 }}>
                        主要同位素
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        {element.isotopes.map((iso, i) => (
                          <div
                            key={i}
                            style={{
                              background: darkTheme ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.6)',
                              borderRadius: 11,
                              padding: '8px 12px',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              fontSize: 13,
                            }}
                          >
                            <strong>
                              <sup>{iso.massNumber}</sup>
                              {element.symbol}
                            </strong>
                            <span style={{ fontSize: 12, opacity: 0.75 }}>{iso.neutrons} n⁰</span>
                            <span
                              style={{
                                fontSize: 11,
                                fontWeight: 700,
                                padding: '2px 8px',
                                borderRadius: 999,
                                background: iso.stable ? '#dcfce7' : '#fee2e2',
                                color: iso.stable ? '#166534' : '#991b1b',
                              }}
                            >
                              {iso.stable ? '穩定' : '放射性'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {cardIndex === 2 && (
                  <>
                    <div>
                      <div style={{ fontSize: 11.5, fontWeight: 700, opacity: 0.7, marginBottom: 6 }}>
                        氧化態（深色為常見）
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {element.oxidationStates.common.map((ox) => (
                          <span
                            key={`c-${ox}`}
                            style={{
                              padding: '3px 9px',
                              borderRadius: 8,
                              background: '#1e293b',
                              color: '#fff',
                              fontWeight: 700,
                              fontSize: 12,
                            }}
                          >
                            {ox > 0 ? `+${ox}` : ox}
                          </span>
                        ))}
                        {element.oxidationStates.possible.map((ox) => (
                          <span
                            key={`p-${ox}`}
                            style={{
                              padding: '3px 8px',
                              borderRadius: 8,
                              background: 'rgba(255,255,255,0.55)',
                              color: '#334155',
                              fontWeight: 600,
                              fontSize: 12,
                            }}
                          >
                            {ox > 0 ? `+${ox}` : ox}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7, marginTop: 4 }}>
                      <PropTile label="第一游離能" val={formatEnergy(element.ionizationEnergy, settings.units.energy)} dark={darkTheme} />
                      <PropTile label="電子親和力" val={formatEnergy(element.electronAffinity, settings.units.energy)} dark={darkTheme} />
                      <PropTile label="電負度" val={element.electronegativity ? `${element.electronegativity} 鮑林` : 'N/A'} dark={darkTheme} />
                      <PropTile label="密度" val={formatDensity(element.density, settings.units.density)} dark={darkTheme} />
                      <PropTile label="熔點" val={formatTemp(element.meltingPoint, settings.units.temp)} dark={darkTheme} />
                      <PropTile label="沸點" val={formatTemp(element.boilingPoint, settings.units.temp)} dark={darkTheme} />
                      <PropTile label="原子半徑" val={element.atomicRadius ? `${element.atomicRadius} pm` : 'N/A'} dark={darkTheme} />
                      <PropTile label="比熱" val={element.specificHeat ? `${element.specificHeat} J/g°C` : 'N/A'} dark={darkTheme} />
                    </div>
                  </>
                )}

                {cardIndex === 3 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 11, fontSize: 13 }}>
                    <InfoRow label="發現年份" value={element.year} />
                    <InfoRow label="發現者" value={element.discoverer} />
                    <div
                      style={{
                        background: darkTheme ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.58)',
                        borderRadius: 12,
                        padding: 11,
                      }}
                    >
                      <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.7, marginBottom: 4 }}>
                        STSE 科學與社會
                      </div>
                      <div style={{ lineHeight: 1.5 }}>{element.stse}</div>
                    </div>
                    <div
                      style={{
                        background: darkTheme ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.58)',
                        borderRadius: 12,
                        padding: 11,
                      }}
                    >
                      <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.7, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Zap size={12} /> 常見用途
                      </div>
                      <div style={{ lineHeight: 1.5 }}>{element.uses}</div>
                    </div>
                    <div
                      style={{
                        background: darkTheme ? 'rgba(239,68,68,0.16)' : 'rgba(254,226,226,0.72)',
                        borderRadius: 12,
                        padding: 11,
                      }}
                    >
                      <div style={{ fontSize: 11, fontWeight: 700, color: darkTheme ? '#fca5a5' : '#991b1b', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                        <AlertTriangle size={12} /> 安全與危害
                      </div>
                      <div style={{ lineHeight: 1.5 }}>{element.hazards}</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Left Footer: 4-Dot Pagination + Lock */}
          {rightTab !== 'orbital' && (
            <div
              style={{
                padding: '10px 16px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
              }}
            >
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setCardIndex(idx)}
                  style={{
                    width: cardIndex === idx ? 18 : 7,
                    height: 7,
                    borderRadius: 999,
                    border: 'none',
                    background: cardIndex === idx ? 'var(--text-primary)' : 'var(--border-strong)',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                  }}
                  title={['分類與離子', '原子結構與同位素', '物理與化學性質', '歷史與應用'][idx]}
                />
              ))}
              <button
                onClick={() => setCardLocked((l) => !l)}
                title={cardLocked ? '已鎖定卡片頁碼' : '切換元素時重設頁碼'}
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  color: cardLocked ? 'var(--accent-primary)' : 'var(--text-muted)',
                  marginLeft: 6,
                  display: 'flex',
                }}
              >
                {cardLocked ? <Lock size={14} /> : <Unlock size={14} />}
              </button>
            </div>
          )}
        </div>

        {/* RIGHT PANE: 3D Atom / Orbital / Archive / Spectrum */}
        <div
          style={{
            position: 'relative',
            height: '100%',
            background:
              rightTab === 'orbital' || rightTab === 'spectrum'
                ? '#05070c'
                : darkTheme
                ? '#11131a'
                : '#fbfbfc',
            overflow: 'hidden',
          }}
        >
          {/* Top-right Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              zIndex: 30,
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid rgba(148,163,184,0.28)',
              background: rightTab === 'orbital' || rightTab === 'spectrum' ? 'rgba(255,255,255,0.12)' : 'var(--bg-surface)',
              color: rightTab === 'orbital' || rightTab === 'spectrum' ? '#f8fafc' : 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>

          {/* 3D Canvas for 結構 & 軌域 */}
          {(rightTab === 'structure' || rightTab === 'orbital') && (
            <>
              {rightTab === 'orbital' && (
                <div
                  style={{
                    position: 'absolute',
                    top: 16,
                    left: 20,
                    zIndex: 20,
                    fontSize: 12,
                    color: 'rgba(248,250,252,0.65)',
                    fontFamily: 'monospace',
                  }}
                >
                  r = {element.atomicRadius || '—'} pm · 拖曳旋轉 / 滾輪縮放
                </div>
              )}
              <Atom3DCanvas
                element={element}
                mode={rightTab}
                orbitalSubMode={orbitalSubMode}
                selectedOrbitalType={selectedOrbitalType}
                selectedShellIndex={selectedShellIdx}
                shellAppearance={shellAppearance}
                isPlaying={isPlaying}
                speed={settings.animSpeed}
                darkTheme={darkTheme}
              />
            </>
          )}

          {/* 檔案 (Archive / Profile with High-Res Wikimedia Commons Photo) */}
          {rightTab === 'archive' && (() => {
            const imgData = ELEMENT_IMAGES[element.z];
            const wikiFallbackUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(element.nameEn)}`;
            return (
              <div style={{ padding: '32px 32px 92px', height: '100%', overflowY: 'auto' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(240px, 310px) 1fr',
                    gap: 20,
                    marginBottom: 18,
                    alignItems: 'stretch',
                  }}
                >
                  {/* Real Element Photo Card */}
                  <div
                    style={{
                      position: 'relative',
                      borderRadius: 20,
                      overflow: 'hidden',
                      border: '1px solid var(--border-subtle)',
                      background: darkTheme ? '#0d1017' : '#f1efe9',
                      minHeight: 220,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  >
                    {imgData ? (
                      <>
                        <img
                          src={imgData.thumb}
                          alt={`${element.nameZh} (${element.nameEn}) 實物樣本`}
                          onClick={() => setLightboxOpen(true)}
                          style={{
                            width: '100%',
                            height: 230,
                            objectFit: 'cover',
                            display: 'block',
                            cursor: 'zoom-in',
                          }}
                        />
                        <button
                          onClick={() => setLightboxOpen(true)}
                          title="放大檢視高畫質原圖"
                          style={{
                            position: 'absolute',
                            top: 10,
                            right: 10,
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            border: 'none',
                            background: 'rgba(15,23,42,0.62)',
                            color: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            backdropFilter: 'blur(6px)',
                          }}
                        >
                          <ZoomIn size={15} />
                        </button>
                        <div
                          style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            padding: '8px 12px',
                            background: 'linear-gradient(transparent, rgba(0,0,0,0.75))',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: 11,
                            color: '#f8fafc',
                          }}
                        >
                          <span style={{ fontWeight: 600 }}>Wikimedia Commons · 公領域/CC</span>
                          <a
                            href={imgData.original}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: '#93c5fd', display: 'inline-flex', alignItems: 'center', gap: 3, textDecoration: 'none', fontWeight: 700 }}
                          >
                            原圖 <ExternalLink size={11} />
                          </a>
                        </div>
                      </>
                    ) : (
                      <div style={{ padding: 20, textAlign: 'center', color: 'var(--text-secondary)' }}>
                        <Atom size={36} style={{ opacity: 0.45, marginBottom: 8 }} />
                        <div style={{ fontSize: 13.5, fontWeight: 700 }}>人工合成／超重放射性元素</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.5 }}>
                          半衰期極短，尚無巨觀實物樣本照片
                        </div>
                        <a
                          href={wikiFallbackUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="zp-pill-btn"
                          style={{ marginTop: 12, fontSize: 12, textDecoration: 'none' }}
                        >
                          維基百科條目 <ExternalLink size={12} />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Element Title & Quick Meta */}
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div
                        style={{
                          width: 64,
                          height: 64,
                          borderRadius: 18,
                          background: `var(--cat-${element.category}-bg)`,
                          border: `2px solid var(--cat-${element.category}-border)`,
                          color: `var(--cat-${element.category}-text)`,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <span style={{ fontSize: 11, fontWeight: 700 }}>{element.z}</span>
                        <span style={{ fontSize: 24, fontWeight: 900, lineHeight: 1 }}>{element.symbol}</span>
                      </div>
                      <div>
                        <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--accent-primary)', letterSpacing: '0.04em' }}>
                          ELEMENT ARCHIVE · 元素檔案
                        </div>
                        <h2 style={{ fontSize: 26, fontWeight: 800, marginTop: 2 }}>
                          {element.nameZh} ({element.nameEn})
                        </h2>
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                          {element.categoryZh} · 第 {element.period} 週期 · 第 {element.group} 族 · {element.block} 區
                        </div>
                      </div>
                    </div>

                    <div className="zp-card" style={{ padding: 15 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 14, marginBottom: 6 }}>
                        <BookOpen size={15} color="#6366f1" /> 發現歷史
                      </div>
                      <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        發現年份：<strong>{element.year}</strong>　｜　發現者：<strong>{element.discoverer}</strong>
                      </p>
                      <a
                        href={imgData?.wikiUrl || wikiFallbackUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          marginTop: 8,
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: 'var(--accent-primary)',
                          textDecoration: 'none',
                        }}
                      >
                        前往維基百科深入閱讀 <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div className="zp-card" style={{ padding: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 14, marginBottom: 6 }}>
                      <Sparkles size={15} color="#10b981" /> 電子殼層分佈
                    </div>
                    <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      各層電子數：<strong>{element.shells.join(' , ')}</strong>
                      <br />
                      電子組態：<strong>{element.config}</strong>
                    </p>
                  </div>
                  <div className="zp-card" style={{ padding: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 14, marginBottom: 6 }}>
                      <Zap size={15} color="#f59e0b" /> 工業與生活應用
                    </div>
                    <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {element.uses}
                    </p>
                  </div>
                  <div className="zp-card" style={{ padding: 16, gridColumn: '1 / -1' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 14, marginBottom: 6 }}>
                      <AlertTriangle size={15} color="#ef4444" /> 安全須知與 STSE
                    </div>
                    <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                      {element.hazards}　·　{element.stse}
                    </p>
                  </div>
                </div>

                {lightboxOpen && imgData && (
                  <div
                    onClick={() => setLightboxOpen(false)}
                    style={{
                      position: 'fixed',
                      inset: 0,
                      zIndex: 400,
                      background: 'rgba(0,0,0,0.86)',
                      backdropFilter: 'blur(8px)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 32,
                      cursor: 'zoom-out',
                    }}
                  >
                    <img
                      src={imgData.original}
                      alt={element.nameZh}
                      style={{
                        maxWidth: '90vw',
                        maxHeight: '82vh',
                        borderRadius: 16,
                        boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
                      }}
                    />
                    <div style={{ color: '#e2e8f0', fontSize: 13, marginTop: 12 }}>
                      {element.nameZh} ({element.nameEn}) — 圖片來源：Wikimedia Commons（點擊任意處關閉）
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* 光譜 (Atomic Emission Spectrum 400-750 nm) */}
          {rightTab === 'spectrum' && (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '40px 44px 96px',
                color: '#f8fafc',
              }}
            >
              {/* Stage Filter Top Right */}
              <div
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 64,
                  display: 'flex',
                  gap: 4,
                  background: 'rgba(255,255,255,0.08)',
                  padding: 4,
                  borderRadius: 999,
                }}
              >
                {['ALL', 'I', 'II'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setSpecFilter(st)}
                    style={{
                      border: 'none',
                      background: specFilter === st ? 'rgba(255,255,255,0.22)' : 'transparent',
                      color: '#f8fafc',
                      padding: '4px 14px',
                      borderRadius: 999,
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {st === 'ALL' ? '全部' : st}
                  </button>
                ))}
              </div>

              <div style={{ marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <div>
                  <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600 }}>原子發射光譜 · 可見光波段</div>
                  <div style={{ fontSize: 20, fontWeight: 800 }}>
                    {element.nameZh} ({element.symbol}) Emission Spectrum
                  </div>
                </div>
                {pinnedLine && (
                  <div
                    style={{
                      padding: '5px 12px',
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.1)',
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    λ = {pinnedLine.wl} nm · 游離態 {pinnedLine.stage} · 相對強度 {Math.round(pinnedLine.intensity * 100)}%
                  </div>
                )}
              </div>

              {/* Spectrum Canvas */}
              <div
                style={{
                  position: 'relative',
                  height: 300,
                  borderRadius: 18,
                  background: 'radial-gradient(circle at 50% 50%, #0d111a 0%, #030407 100%)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  overflow: 'hidden',
                }}
              >
                {filteredSpectrum.map((line, i) => {
                  const pct = ((line.wl - 380) / (750 - 380)) * 100;
                  const col = wavelengthToColor(line.wl);
                  const isPinned = pinnedLine?.wl === line.wl;
                  return (
                    <div
                      key={i}
                      onClick={() => setPinnedLine(line)}
                      title={`${line.wl} nm (${line.stage})`}
                      style={{
                        position: 'absolute',
                        left: `${pct}%`,
                        top: 0,
                        bottom: 0,
                        width: isPinned ? 4 : 2.5,
                        background: col,
                        opacity: 0.35 + line.intensity * 0.65,
                        boxShadow: `0 0 ${10 + line.intensity * 18}px ${col}`,
                        cursor: 'pointer',
                        transition: 'width 0.12s',
                      }}
                    />
                  );
                })}
              </div>

              {/* Wavelength Scale Axis */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 10,
                  fontSize: 12,
                  color: '#94a3b8',
                  fontFamily: 'monospace',
                }}
              >
                <span>400 nm</span>
                <span>450</span>
                <span>500</span>
                <span>550</span>
                <span>600</span>
                <span>650</span>
                <span>700</span>
                <span>750 nm</span>
              </div>
            </div>
          )}

          {/* Bottom Floating Dock: [Pause/Play] + [結構 | 軌域 | 檔案 | 光譜] */}
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 30,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            {(rightTab === 'structure' || rightTab === 'orbital') && (
              <button
                onClick={() => setIsPlaying((p) => !p)}
                title={isPlaying ? '暫停動畫' : '播放動畫'}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  border: '1px solid rgba(148,163,184,0.25)',
                  background: rightTab === 'orbital' ? 'rgba(30,41,59,0.85)' : 'var(--bg-pill-track)',
                  color: rightTab === 'orbital' ? '#f8fafc' : 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)',
                }}
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
              </button>
            )}

            <div
              style={{
                display: 'flex',
                gap: 3,
                padding: 4,
                borderRadius: 999,
                background:
                  rightTab === 'orbital' || rightTab === 'spectrum'
                    ? 'rgba(30,41,59,0.82)'
                    : 'var(--bg-pill-track)',
                border: '1px solid rgba(148,163,184,0.22)',
                backdropFilter: 'blur(12px)',
              }}
            >
              {[
                { id: 'structure', label: '結構' },
                { id: 'orbital', label: '軌域' },
                { id: 'archive', label: '檔案' },
                { id: 'spectrum', label: '光譜' },
              ].map((t) => {
                const active = rightTab === t.id;
                const darkDock = rightTab === 'orbital' || rightTab === 'spectrum';
                return (
                  <button
                    key={t.id}
                    onClick={() => setRightTab(t.id)}
                    style={{
                      border: 'none',
                      padding: '6px 16px',
                      borderRadius: 999,
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: active
                        ? darkDock
                          ? 'rgba(255,255,255,0.2)'
                          : 'var(--bg-surface)'
                        : 'transparent',
                      color: darkDock ? '#f8fafc' : active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      boxShadow: active && !darkDock ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                      transition: 'all 0.15s',
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
      <span style={{ fontSize: 14, opacity: 0.76, fontWeight: 700 }}>{label}</span>
      <span style={{ fontSize: 18, fontWeight: 800, textAlign: 'right' }}>{value}</span>
    </div>
  );
}

function PropTile({ label, val, dark }) {
  return (
    <div
      style={{
        background: dark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.62)',
        borderRadius: 12,
        padding: '9px 11px',
      }}
    >
      <div style={{ fontSize: 11.5, opacity: 0.75, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 15, fontWeight: 800, marginTop: 2 }}>{val}</div>
    </div>
  );
}
