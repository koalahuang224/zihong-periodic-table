import React, { useState } from 'react';
import { X, RotateCcw } from 'lucide-react';
import { ELEMENT_BY_Z } from '../data/elements';

export const DEFAULT_CARD_CONFIG = {
  showNumber: true,
  showShells: false,
  showSymbol: true,
  showMass: false,
  mainContent: 'zh', // 'zh' | 'symbol'
  tableScale: 92, // % (controls overall periodic table size)
  mainFontScale: 100, // %
  symbolFontScale: 100, // %
  numberFontScale: 100, // %
  borderRadius: 20,
  borderWidth: 1.8,
  saturation: 110,
};

const PRESETS = [
  {
    id: 'classic',
    label: '經典預設',
    cfg: { ...DEFAULT_CARD_CONFIG },
  },
  {
    id: 'whiteboard',
    label: '電子白板特大',
    cfg: { ...DEFAULT_CARD_CONFIG, tableScale: 108, mainFontScale: 125, symbolFontScale: 125, numberFontScale: 115 },
  },
  {
    id: 'compact',
    label: '緊湊小盤面',
    cfg: { ...DEFAULT_CARD_CONFIG, tableScale: 78, mainFontScale: 105, symbolFontScale: 105 },
  },
  {
    id: 'detailed',
    label: '完整資料',
    cfg: { ...DEFAULT_CARD_CONFIG, showNumber: true, showShells: true, showSymbol: true, showMass: true, borderRadius: 16, mainFontScale: 88, symbolFontScale: 88 },
  },
];

export default function CardCustomizerModal({ config, onApply, onClose }) {
  const [draft, setDraft] = useState(config);
  const [previewZ, setPreviewZ] = useState(12); // Magnesium default preview
  const previewEl = ELEMENT_BY_Z[previewZ] || ELEMENT_BY_Z[12];

  const update = (key, val) => setDraft((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="zp-modal-backdrop" onClick={onClose}>
      <div
        className="zp-modal-shell"
        style={{ width: 'min(860px, 92vw)', height: 'min(620px, 86vh)', gridTemplateColumns: '280px 1fr' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Live Preview Card */}
        <div
          style={{
            background: 'var(--bg-modal-left-header)',
            borderRight: '1px solid var(--border-subtle)',
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 18,
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-secondary)' }}>即時卡片預覽</div>

          <div
            className="el-tile"
            style={{
              width: 148,
              height: 158,
              cursor: 'default',
              transform: 'none',
              '--tile-bg': `var(--cat-${previewEl.category}-bg)`,
              '--tile-border': `var(--cat-${previewEl.category}-border)`,
              '--tile-text': `var(--cat-${previewEl.category}-text)`,
              '--card-radius': `${draft.borderRadius}%`,
              '--card-border-w': `${draft.borderWidth}px`,
              '--card-sat': `${draft.saturation / 100}`,
            }}
          >
            {draft.showNumber && (
              <span
                className="el-num"
                style={{ fontSize: `${Math.round(16 * (draft.numberFontScale / 100))}px`, top: 10, left: 12 }}
              >
                {previewEl.z}
              </span>
            )}
            {draft.showShells && (
              <span className="el-shells-mini" style={{ fontSize: 11, top: 9, right: 10 }}>
                {previewEl.shells.map((s, i) => <span key={i}>{s}</span>)}
              </span>
            )}
            <span
              className="el-name-zh"
              style={{ fontSize: `${Math.round(48 * (draft.mainFontScale / 100))}px` }}
            >
              {draft.mainContent === 'symbol' ? previewEl.symbol : previewEl.nameZh}
            </span>
            {draft.showSymbol && (
              <span
                className="el-symbol"
                style={{ fontSize: `${Math.round(22 * (draft.symbolFontScale / 100))}px` }}
              >
                {draft.mainContent === 'symbol' ? previewEl.nameZh : previewEl.symbol}
              </span>
            )}
            {draft.showMass && (
              <span className="el-extra" style={{ fontSize: 12 }}>{previewEl.mass.toFixed(3)}</span>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 6 }}>
            {[1, 12, 79, 118].map((z) => {
              const e = ELEMENT_BY_Z[z];
              return (
                <button
                  key={z}
                  className={`zp-pill-btn ${previewZ === z ? 'primary' : ''}`}
                  style={{ fontSize: 12, padding: '4px 10px' }}
                  onClick={() => setPreviewZ(z)}
                >
                  {e.symbol} - {e.nameZh}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
          <div
            style={{
              padding: '18px 24px',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 800 }}>自訂元素卡片版面</h3>
            <button className="zp-icon-btn" onClick={onClose}>
              <X size={16} />
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Presets */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
                版面預設風格
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    className="zp-pill-btn"
                    onClick={() => setDraft(p.cfg)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Visibility toggles */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { key: 'showNumber', label: '顯示原子序 (左上角)' },
                { key: 'showShells', label: '顯示電子層分佈 (右上角)' },
                { key: 'showSymbol', label: '顯示副標符號 / 名稱' },
                { key: 'showMass', label: '顯示平均原子量' },
              ].map((item) => (
                <label
                  key={item.key}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 14,
                    background: 'var(--bg-surface-subtle)',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <span>{item.label}</span>
                  <input
                    type="checkbox"
                    checked={draft[item.key]}
                    onChange={(e) => update(item.key, e.target.checked)}
                    style={{ width: 17, height: 17, accentColor: 'var(--accent-primary)' }}
                  />
                </label>
              ))}
            </div>

            {/* Primary Display */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
                中央主要顯示內容
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  className={`zp-pill-btn ${draft.mainContent === 'zh' ? 'primary' : ''}`}
                  onClick={() => update('mainContent', 'zh')}
                >
                  繁體中文名稱優先（預設）
                </button>
                <button
                  className={`zp-pill-btn ${draft.mainContent === 'symbol' ? 'primary' : ''}`}
                  onClick={() => update('mainContent', 'symbol')}
                >
                  元素符號優先 (Au / C)
                </button>
              </div>
            </div>

            {/* Table & Font Size Sliders */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                盤面比例與文字大小調整
              </div>
              <SliderRow
                label="整體盤面比例"
                value={draft.tableScale ?? 92}
                unit="%"
                min={60}
                max={125}
                step={2}
                onChange={(v) => update('tableScale', v)}
              />
              <SliderRow
                label="主要名稱大小"
                value={draft.mainFontScale}
                unit="%"
                min={65}
                max={145}
                step={5}
                onChange={(v) => update('mainFontScale', v)}
              />
              <SliderRow
                label="副標符號大小"
                value={draft.symbolFontScale}
                unit="%"
                min={65}
                max={145}
                step={5}
                onChange={(v) => update('symbolFontScale', v)}
              />
              <SliderRow
                label="原子序大小"
                value={draft.numberFontScale}
                unit="%"
                min={65}
                max={145}
                step={5}
                onChange={(v) => update('numberFontScale', v)}
              />
            </div>

            {/* Exterior Sliders */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                卡片外觀
              </div>
              <SliderRow
                label="卡片圓角"
                value={draft.borderRadius}
                unit="%"
                min={0}
                max={34}
                step={2}
                onChange={(v) => update('borderRadius', v)}
              />
              <SliderRow
                label="邊框粗細"
                value={draft.borderWidth}
                unit="px"
                min={0}
                max={3.5}
                step={0.2}
                onChange={(v) => update('borderWidth', v)}
              />
              <SliderRow
                label="背景色彩飽和度"
                value={draft.saturation}
                unit="%"
                min={60}
                max={180}
                step={5}
                onChange={(v) => update('saturation', v)}
              />
            </div>
          </div>

          <div
            style={{
              padding: '14px 24px',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <button
              className="zp-pill-btn"
              onClick={() => setDraft({ ...DEFAULT_CARD_CONFIG })}
            >
              <RotateCcw size={14} /> 恢復預設
            </button>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="zp-pill-btn" onClick={onClose}>
                取消
              </button>
              <button
                className="zp-pill-btn primary"
                onClick={() => {
                  onApply(draft);
                  onClose();
                }}
              >
                儲存並套用
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SliderRow({ label, value, unit, min, max, step, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <span style={{ width: 120, fontSize: 13, fontWeight: 600 }}>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ flex: 1, accentColor: 'var(--accent-primary)' }}
      />
      <span style={{ width: 52, textAlign: 'right', fontSize: 13, fontWeight: 700 }}>
        {value}
        {unit}
      </span>
    </div>
  );
}
