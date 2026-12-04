import React, { useState, useRef, useEffect } from 'react';
import {
  Maximize2,
  Minimize2,
  Moon,
  Sun,
  Search,
  X,
  ChevronDown,
  FileSpreadsheet,
  GraduationCap,
} from 'lucide-react';
import { ELEMENTS, formatMass } from '../data/elements';

export default function Navbar({
  activeTab,
  setActiveTab,
  labSubTab,
  setLabSubTab,
  darkTheme,
  setDarkTheme,
  onSelectElement,
  massMode,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [labMenuOpen, setLabMenuOpen] = useState(false);
  const searchRef = useRef(null);
  const labRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        if (!query) setSearchOpen(false);
      }
      if (labRef.current && !labRef.current.contains(e.target)) {
        setLabMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [query]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const results = query.trim()
    ? ELEMENTS.filter((el) => {
        const q = query.trim().toLowerCase();
        return (
          String(el.z) === q ||
          el.symbol.toLowerCase().includes(q) ||
          el.nameZh.includes(q) ||
          el.nameEn.toLowerCase().includes(q) ||
          el.categoryZh.includes(q)
        );
      }).slice(0, 12)
    : [];

  return (
    <header className="zp-navbar">
      {/* Left: Brand Logo */}
      <div className="zp-brand" onClick={() => setActiveTab('table')}>
        <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
          <defs>
            <linearGradient id="zhGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="50%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="9" fill="url(#zhGrad)" />
          <text
            x="16"
            y="22"
            textAnchor="middle"
            fill="white"
            fontSize="16"
            fontWeight="800"
            fontFamily="Noto Sans TC, Microsoft JhengHei, sans-serif"
          >
            子
          </text>
        </svg>
        <span className="zp-brand-text" style={{ letterSpacing: '0.02em' }}>
          子閎小教室
        </span>
      </div>

      {/* Center: 5-Tab Pill Bar */}
      <nav className="zp-nav-center">
        <div className="zp-nav-tabs">
          <button
            className={`zp-nav-tab ${activeTab === 'table' ? 'active' : ''}`}
            onClick={() => setActiveTab('table')}
          >
            週期表
          </button>
          <button
            className={`zp-nav-tab ${activeTab === 'ions' ? 'active' : ''}`}
            onClick={() => setActiveTab('ions')}
          >
            離子
          </button>
          <button
            className={`zp-nav-tab ${activeTab === 'tools' ? 'active' : ''}`}
            onClick={() => setActiveTab('tools')}
          >
            工具
          </button>

          {/* Learning Lab Dropdown */}
          <div ref={labRef} style={{ position: 'relative' }}>
            <button
              className={`zp-nav-tab ${activeTab === 'lab' ? 'active' : ''}`}
              onClick={() => setLabMenuOpen((v) => !v)}
            >
              學習實驗場 <ChevronDown size={13} />
            </button>
            {labMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 10px)',
                  left: 0,
                  width: 190,
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 16,
                  boxShadow: 'var(--shadow-lg)',
                  padding: 6,
                  zIndex: 120,
                }}
              >
                <button
                  className="pt-dock-btn"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setLabSubTab('worksheet');
                    setActiveTab('lab');
                    setLabMenuOpen(false);
                  }}
                >
                  <FileSpreadsheet size={15} /> 工作紙工作室
                </button>
                <button
                  className="pt-dock-btn"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setLabSubTab('quiz');
                    setActiveTab('lab');
                    setLabMenuOpen(false);
                  }}
                >
                  <GraduationCap size={15} /> 元素複習測驗
                </button>
              </div>
            )}
          </div>

          <button
            className={`zp-nav-tab ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            設定
          </button>
        </div>
      </nav>

      {/* Right: Fullscreen, Dark Mode, Live Search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button
          className="zp-icon-btn"
          title="切換全螢幕"
          onClick={toggleFullscreen}
        >
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>

        <button
          className="zp-icon-btn"
          title={darkTheme ? '切換亮色模式' : '切換深色模式'}
          onClick={() => setDarkTheme((d) => !d)}
        >
          {darkTheme ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <div ref={searchRef} className="zp-search-wrap">
          {searchOpen ? (
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <Search
                size={14}
                style={{
                  position: 'absolute',
                  left: 12,
                  color: 'var(--text-muted)',
                  pointerEvents: 'none',
                }}
              />
              <input
                autoFocus
                className="zp-search-input"
                placeholder="搜尋元素、符號、序數..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setQuery('');
                    setSearchOpen(false);
                  } else if (e.key === 'Enter' && results.length > 0) {
                    onSelectElement(results[0]);
                    setQuery('');
                    setSearchOpen(false);
                  }
                }}
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  style={{
                    position: 'absolute',
                    right: 10,
                    border: 'none',
                    background: 'transparent',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    display: 'flex',
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          ) : (
            <button
              className="zp-icon-btn"
              title="搜尋元素"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={15} />
            </button>
          )}

          {searchOpen && query.trim() && (
            <div className="zp-search-dropdown">
              {results.length === 0 ? (
                <div style={{ padding: '14px 12px', fontSize: 13, color: 'var(--text-muted)', textAlign: 'center' }}>
                  找不到符合「{query}」的元素
                </div>
              ) : (
                results.map((el) => (
                  <button
                    key={el.z}
                    className="zp-search-item"
                    onClick={() => {
                      onSelectElement(el);
                      setQuery('');
                      setSearchOpen(false);
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: `var(--cat-${el.category}-bg)`,
                        border: `1.5px solid var(--cat-${el.category}-border)`,
                        color: `var(--cat-${el.category}-text)`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: 13,
                        flexShrink: 0,
                      }}
                    >
                      <span style={{ fontSize: 8, opacity: 0.75, lineHeight: 1 }}>{el.z}</span>
                      <span>{el.symbol}</span>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>
                        {el.nameZh}{' '}
                        <span style={{ fontWeight: 500, fontSize: 12, color: 'var(--text-muted)' }}>
                          {el.nameEn}
                        </span>
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                        {el.categoryZh} · {formatMass(el.mass, massMode)}
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
