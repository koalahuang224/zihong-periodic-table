import React, { useState } from 'react';
import { X, Pause, Play, FlaskConical } from 'lucide-react';
import { ION_GROUPS } from '../data/ions';
import Molecule3DCanvas from './Molecule3DCanvas';

export default function IonsView({ darkTheme }) {
  const [selectedIon, setSelectedIon] = useState(null);
  const [viewStyle, setViewStyle] = useState('ball-stick');
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="zp-page-container" style={{ maxWidth: 1520 }}>
      {ION_GROUPS.map((group) => (
        <section key={group.id} style={{ marginBottom: 28 }}>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: 'var(--text-secondary)',
              paddingBottom: 8,
              borderBottom: '1px solid var(--border-subtle)',
              marginBottom: 14,
            }}
          >
            {group.title}
          </h3>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(92px, 1fr))',
              gap: 10,
            }}
          >
            {group.ions.map((ion) => (
              <button
                key={ion.id}
                className="el-tile"
                style={{
                  aspectRatio: '1 / 1',
                  '--tile-bg': `var(--cat-${ion.colorKey}-bg)`,
                  '--tile-border': `var(--cat-${ion.colorKey}-border)`,
                  '--tile-text': `var(--cat-${ion.colorKey}-text)`,
                  borderRadius: 20,
                }}
                onClick={() => setSelectedIon(ion)}
              >
                <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.15 }}>
                  {ion.formula}
                  {ion.sub && <sub style={{ fontSize: 12 }}>{ion.sub}</sub>}
                  {ion.formula2 && ion.formula2}
                  <sup style={{ fontSize: 12, marginLeft: 1 }}>{ion.sup}</sup>
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4, opacity: 0.88 }}>
                  {ion.nameZh}
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}

      {/* 3D Ion Detail Modal */}
      {selectedIon && (
        <div className="zp-modal-backdrop" onClick={() => setSelectedIon(null)}>
          <div className="zp-modal-shell" onClick={(e) => e.stopPropagation()}>
            {/* Left Info Pane */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderRight: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
              }}
            >
              <div
                style={{
                  padding: '22px',
                  background: 'var(--bg-modal-left-header)',
                  borderBottom: '1px solid var(--border-subtle)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 900 }}>
                  {selectedIon.formula}
                  {selectedIon.sub && <sub style={{ fontSize: 18 }}>{selectedIon.sub}</sub>}
                  {selectedIon.formula2 && selectedIon.formula2}
                  <sup style={{ fontSize: 18, color: 'var(--accent-primary)' }}>{selectedIon.sup}</sup>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{selectedIon.nameZh}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selectedIon.nameEn}</div>
                </div>
              </div>

              <div style={{ padding: 18, flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <IonInfoRow label="離子類型" value={selectedIon.type} />
                <IonInfoRow label="來源結構" value={selectedIon.source} />
                <IonInfoRow label="淨電荷" value={selectedIon.charge} />
                <IonInfoRow label="莫耳質量" value={`${selectedIon.molarMass} g/mol`} />
                <IonInfoRow label="質子 / 電子" value={`${selectedIon.protons} p⁺ / ${selectedIon.electrons} e⁻`} />
                <IonInfoRow label="分子構型" value={selectedIon.geometry} />
                <IonInfoRow label="鍵角" value={selectedIon.bondAngle} />

                <div
                  style={{
                    marginTop: 8,
                    padding: 13,
                    borderRadius: 15,
                    background: 'var(--bg-surface-subtle)',
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 4 }}>
                    水中狀態與指示劑
                  </div>
                  <div>{selectedIon.inWater}</div>
                  <div style={{ marginTop: 4, color: 'var(--accent-primary)', fontWeight: 600 }}>
                    指示劑：{selectedIon.indicator}
                  </div>
                </div>

                <div
                  style={{
                    padding: 13,
                    borderRadius: 15,
                    background: 'var(--bg-surface-subtle)',
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 11.5,
                      color: 'var(--text-muted)',
                      marginBottom: 4,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <FlaskConical size={13} /> 化學反應性
                  </div>
                  <div>{selectedIon.reactivity}</div>
                </div>
              </div>
            </div>

            {/* Right 3D Ion Model */}
            <div style={{ position: 'relative', height: '100%' }}>
              <button
                onClick={() => setSelectedIon(null)}
                className="zp-icon-btn"
                style={{ position: 'absolute', top: 16, right: 16, zIndex: 20 }}
              >
                <X size={16} />
              </button>

              {selectedIon.bondAngle !== '—' && (
                <div
                  style={{
                    position: 'absolute',
                    top: 18,
                    left: 20,
                    zIndex: 20,
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 12.5,
                    fontWeight: 700,
                  }}
                >
                  {selectedIon.geometry} · 鍵角 {selectedIon.bondAngle}
                </div>
              )}

              <Molecule3DCanvas
                atoms={selectedIon.atoms}
                bonds={selectedIon.bonds}
                viewStyle={viewStyle}
                isPlaying={isPlaying}
                darkTheme={darkTheme}
              />

              <div
                style={{
                  position: 'absolute',
                  bottom: 18,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <button
                  className="zp-icon-btn"
                  onClick={() => setIsPlaying((p) => !p)}
                  title={isPlaying ? '暫停旋轉' : '自動旋轉'}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                </button>
                <div className="zp-nav-tabs">
                  <button
                    className={`zp-nav-tab ${viewStyle === 'ball-stick' ? 'active' : ''}`}
                    onClick={() => setViewStyle('ball-stick')}
                  >
                    球棍模型
                  </button>
                  <button
                    className={`zp-nav-tab ${viewStyle === 'space-fill' ? 'active' : ''}`}
                    onClick={() => setViewStyle('space-fill')}
                  >
                    比例模型
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function IonInfoRow({ label, value }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 13.5,
        padding: '6px 4px',
        borderBottom: '1px dashed var(--border-subtle)',
      }}
    >
      <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{label}</span>
      <span style={{ fontWeight: 700 }}>{value}</span>
    </div>
  );
}
