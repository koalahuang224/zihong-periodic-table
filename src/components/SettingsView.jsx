import React from 'react';
import { Sliders, Globe2, Sparkles } from 'lucide-react';

export default function SettingsView({ settings, setSettings }) {
  const update = (key, val) => setSettings((prev) => ({ ...prev, [key]: val }));
  const updateUnit = (key, val) =>
    setSettings((prev) => ({ ...prev, units: { ...prev.units, [key]: val } }));

  return (
    <div className="zp-page-container">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 30, fontWeight: 900 }}>設定</h1>
        <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 4 }}>
          調整 3D 電子動畫、全域科學單位與質量顯示精度
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {/* Column 1: Electron Animation */}
        <div className="zp-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 17, fontWeight: 800 }}>
            <Sliders size={18} color="#6366f1" /> 電子動畫與檢視
          </div>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
              開啟元素時的預設檢視
            </div>
            <div className="zp-nav-tabs" style={{ width: '100%' }}>
              {[
                { id: 'structure', label: '結構' },
                { id: 'orbital', label: '軌域' },
                { id: 'archive', label: '檔案' },
                { id: 'spectrum', label: '光譜' },
              ].map((v) => (
                <button
                  key={v.id}
                  className={`zp-nav-tab ${settings.defaultView === v.id ? 'active' : ''}`}
                  style={{ flex: 1, justifyContent: 'center' }}
                  onClick={() => update('defaultView', v.id)}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <label
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <span>自動播放 3D 電子軌道動畫</span>
            <input
              type="checkbox"
              checked={settings.autoPlay}
              onChange={(e) => update('autoPlay', e.target.checked)}
              style={{ width: 18, height: 18, accentColor: 'var(--accent-primary)' }}
            />
          </label>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, fontWeight: 600, marginBottom: 6 }}>
              <span>動畫速度</span>
              <span style={{ color: 'var(--accent-primary)' }}>{settings.animSpeed.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min="0.2"
              max="2.0"
              step="0.1"
              value={settings.animSpeed}
              onChange={(e) => update('animSpeed', Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
            />
          </div>

          <div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
              原子量顯示精度
            </div>
            <div className="zp-nav-tabs" style={{ width: '100%' }}>
              <button
                className={`zp-nav-tab ${settings.massMode === '3dec' ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => update('massMode', '3dec')}
              >
                保留 3 位小數
              </button>
              <button
                className={`zp-nav-tab ${settings.massMode === 'full' ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => update('massMode', 'full')}
              >
                完整精度
              </button>
            </div>
          </div>
        </div>

        {/* Column 2: Global Units */}
        <div className="zp-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 17, fontWeight: 800 }}>
            <Globe2 size={18} color="#10b981" /> 全域科學單位
          </div>

          <UnitGroup
            label="溫度單位"
            options={['°C', '°F', 'K']}
            value={settings.units.temp}
            onChange={(v) => updateUnit('temp', v)}
          />
          <UnitGroup
            label="密度單位"
            options={['g/cm³', 'kg/m³', 'lb/ft³']}
            value={settings.units.density}
            onChange={(v) => updateUnit('density', v)}
          />
          <UnitGroup
            label="能量單位（游離能 / 親和力）"
            options={['kJ/mol', 'eV']}
            value={settings.units.energy}
            onChange={(v) => updateUnit('energy', v)}
          />
        </div>

        {/* Column 3: Changelog / Info */}
        <div className="zp-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 17, fontWeight: 800 }}>
            <Sparkles size={18} color="#f59e0b" /> 版本日誌 (Changelog)
          </div>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <strong>v3.4.0 · 精密實驗室版</strong>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>2026-12</span>
            </div>
            <ul style={{ paddingLeft: 18, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <li>完整 118 種元素繁體中文週期表與亮/深色雙主題</li>
              <li>Three.js 3D 互動原子結構、電子雲、SPDF 軌域與殼層剖面</li>
              <li>400–750 nm 互動式原子發射光譜與游離態篩選</li>
              <li>44 種常見單原子／多原子離子與 3D 分子構型檢視</li>
              <li>7 大化學工具：方程式自動平衡、莫耳質量、溶解度、虛擬 pH、火焰工作室</li>
              <li>工作紙工作室：支援一鍵產生與列印練習卷與解答卷</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function UnitGroup({ label, options, value, onChange }) {
  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
        {label}
      </div>
      <div className="zp-nav-tabs" style={{ width: '100%' }}>
        {options.map((opt) => (
          <button
            key={opt}
            className={`zp-nav-tab ${value === opt ? 'active' : ''}`}
            style={{ flex: 1, justifyContent: 'center' }}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
