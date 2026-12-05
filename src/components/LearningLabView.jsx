import React, { useState } from 'react';
import {
  Printer,
  Calendar,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  XCircle,
  Check,
  Shuffle,
  ArrowLeft,
  SlidersHorizontal,
  ClipboardList,
  Eye,
  EyeOff,
  Trophy,
  RotateCcw,
  FlaskConical,
  Swords,
} from 'lucide-react';
import { ELEMENTS } from '../data/elements';
import { COMMON_FORMULAS } from '../data/compounds';
import ChemFormula from './ChemFormula';
import PkBattleQuiz from './PkBattleQuiz';

const REACTION_BANK = [
  { type: 'synthesis', typeZh: '化合反應', diff: 'easy', parts: ['H2', 'O2'], prod: ['H2O'], coefs: [2, 1, 2] },
  { type: 'synthesis', typeZh: '化合反應', diff: 'easy', parts: ['Na', 'Cl2'], prod: ['NaCl'], coefs: [2, 1, 2] },
  { type: 'synthesis', typeZh: '化合反應', diff: 'easy', parts: ['Mg', 'O2'], prod: ['MgO'], coefs: [2, 1, 2] },
  { type: 'synthesis', typeZh: '化合反應', diff: 'medium', parts: ['Fe', 'O2'], prod: ['Fe2O3'], coefs: [4, 3, 2] },
  { type: 'synthesis', typeZh: '化合反應', diff: 'medium', parts: ['Al', 'S'], prod: ['Al2S3'], coefs: [2, 3, 1] },
  { type: 'synthesis', typeZh: '化合反應', diff: 'medium', parts: ['N2', 'H2'], prod: ['NH3'], coefs: [1, 3, 2] },
  { type: 'synthesis', typeZh: '化合反應', diff: 'medium', parts: ['Li', 'N2'], prod: ['Li3N'], coefs: [6, 1, 2] },
  { type: 'synthesis', typeZh: '化合反應', diff: 'hard', parts: ['P4', 'O2'], prod: ['P4O10'], coefs: [1, 5, 1] },

  { type: 'decomposition', typeZh: '分解反應', diff: 'easy', parts: ['H2O2'], prod: ['H2O', 'O2'], coefs: [2, 2, 1] },
  { type: 'decomposition', typeZh: '分解反應', diff: 'easy', parts: ['CaCO3'], prod: ['CaO', 'CO2'], coefs: [1, 1, 1] },
  { type: 'decomposition', typeZh: '分解反應', diff: 'easy', parts: ['H2CO3'], prod: ['H2O', 'CO2'], coefs: [1, 1, 1] },
  { type: 'decomposition', typeZh: '分解反應', diff: 'medium', parts: ['Al2O3'], prod: ['Al', 'O2'], coefs: [2, 4, 3] },
  { type: 'decomposition', typeZh: '分解反應', diff: 'medium', parts: ['Mg(OH)2'], prod: ['MgO', 'H2O'], coefs: [1, 1, 1] },
  { type: 'decomposition', typeZh: '分解反應', diff: 'medium', parts: ['KClO3'], prod: ['KCl', 'O2'], coefs: [2, 2, 3] },
  { type: 'decomposition', typeZh: '分解反應', diff: 'medium', parts: ['NaHCO3'], prod: ['Na2CO3', 'H2O', 'CO2'], coefs: [2, 1, 1, 1] },
  { type: 'decomposition', typeZh: '分解反應', diff: 'hard', parts: ['Pb(NO3)2'], prod: ['PbO', 'NO2', 'O2'], coefs: [2, 2, 4, 1] },

  { type: 'single', typeZh: '單置換反應', diff: 'easy', parts: ['Zn', 'HCl'], prod: ['ZnCl2', 'H2'], coefs: [1, 2, 1, 1] },
  { type: 'single', typeZh: '單置換反應', diff: 'medium', parts: ['Al', 'H2SO4'], prod: ['Al2(SO4)3', 'H2'], coefs: [2, 3, 1, 3] },
  { type: 'single', typeZh: '單置換反應', diff: 'medium', parts: ['Cu', 'AgNO3'], prod: ['Cu(NO3)2', 'Ag'], coefs: [1, 2, 1, 2] },
  { type: 'single', typeZh: '單置換反應', diff: 'hard', parts: ['Fe2O3', 'Al'], prod: ['Al2O3', 'Fe'], coefs: [1, 2, 1, 2] },

  { type: 'double', typeZh: '雙置換反應', diff: 'easy', parts: ['AgNO3', 'NaCl'], prod: ['AgCl', 'NaNO3'], coefs: [1, 1, 1, 1] },
  { type: 'double', typeZh: '雙置換反應', diff: 'medium', parts: ['BaCl2', 'Na2SO4'], prod: ['BaSO4', 'NaCl'], coefs: [1, 1, 1, 2] },
  { type: 'double', typeZh: '雙置換反應', diff: 'hard', parts: ['Ca(OH)2', 'H3PO4'], prod: ['Ca3(PO4)2', 'H2O'], coefs: [3, 2, 1, 6] },

  { type: 'combustion', typeZh: '燃燒反應', diff: 'easy', parts: ['CH4', 'O2'], prod: ['CO2', 'H2O'], coefs: [1, 2, 1, 2] },
  { type: 'combustion', typeZh: '燃燒反應', diff: 'medium', parts: ['C3H8', 'O2'], prod: ['CO2', 'H2O'], coefs: [1, 5, 3, 4] },
  { type: 'combustion', typeZh: '燃燒反應', diff: 'hard', parts: ['C2H5OH', 'O2'], prod: ['CO2', 'H2O'], coefs: [1, 3, 2, 3] },
  { type: 'combustion', typeZh: '燃燒反應', diff: 'hard', parts: ['C6H6', 'O2'], prod: ['CO2', 'H2O'], coefs: [2, 15, 12, 6] },
];

const REACTION_META = [
  { id: 'synthesis', label: '化合反應', pattern: 'A + B → AB' },
  { id: 'decomposition', label: '分解反應', pattern: 'AB → A + B' },
  { id: 'single', label: '單置換反應', pattern: 'A + BC → AC + B' },
  { id: 'double', label: '雙置換反應', pattern: 'AB + CD → AD + CB' },
  { id: 'combustion', label: '燃燒反應', pattern: '碳氫化合物 + O2' },
];

// Fisher-Yates unbiased shuffle
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randomSheetCode() {
  return '#' + Math.random().toString(36).substring(2, 8).toUpperCase();
}

export default function LearningLabView({ subTab, setSubTab }) {
  return (
    <div style={{ maxWidth: 1620, margin: '0 auto', padding: '18px 24px 48px' }}>
      <div className="no-print" style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
        <div className="zp-nav-tabs">
          <button
            className={`zp-nav-tab ${subTab === 'worksheet' ? 'active' : ''}`}
            onClick={() => setSubTab('worksheet')}
          >
            工作紙工作室
          </button>
          <button
            className={`zp-nav-tab ${subTab === 'quiz' ? 'active' : ''}`}
            onClick={() => setSubTab('quiz')}
          >
            元素複習測驗
          </button>
        </div>
      </div>

      {subTab === 'worksheet' ? <WorksheetStudio /> : <ElementQuiz />}
    </div>
  );
}

/* ============================================================================
 * WORKSHEET STUDIO (Matches Zperiod's wide tactile sage-green split-pane studio)
 * ============================================================================ */
function WorksheetStudio() {
  const [practiceType, setPracticeType] = useState('balance'); // balance | classify | mixed
  const [count, setCount] = useState(10);
  const [selectedTypes, setSelectedTypes] = useState(['synthesis', 'decomposition']);
  const [difficulty, setDifficulty] = useState('medium');
  const [viewMode, setViewMode] = useState('print'); // print | practice | answer
  const [showDate, setShowDate] = useState(false);
  const [sheetCode, setSheetCode] = useState(randomSheetCode);
  const [items, setItems] = useState(() => buildWorksheet(10, ['synthesis', 'decomposition'], 'medium'));
  const [userInputs, setUserInputs] = useState({});
  const [graded, setGraded] = useState(false);

  const toggleType = (t) => {
    setSelectedTypes((prev) =>
      prev.includes(t) ? (prev.length > 1 ? prev.filter((x) => x !== t) : prev) : [...prev, t]
    );
  };

  const handleGenerate = () => {
    setItems(buildWorksheet(count, selectedTypes, difficulty));
    setSheetCode(randomSheetCode());
    setUserInputs({});
    setGraded(false);
  };

  const diffZh = difficulty === 'easy' ? '簡單' : difficulty === 'medium' ? '中等' : '困難';
  const activeTypeNames = REACTION_META.filter((r) => selectedTypes.includes(r.id)).map((r) => r.label);

  // Compute interactive practice score
  const checkItemCorrect = (item) => {
    return item.coefs.every((expected, idx) => {
      const val = (userInputs[`${item.id}-${idx}`] || '').trim();
      const num = val === '' ? 1 : Number(val);
      return num === expected;
    });
  };
  const correctCount = graded ? items.filter(checkItemCorrect).length : 0;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '286px 1fr',
        gap: 20,
        alignItems: 'stretch',
        minHeight: 'calc(100vh - 150px)',
      }}
    >
      {/* Left Sage-Green Control Sidebar */}
      <aside
        className="no-print"
        style={{
          background: 'var(--bg-surface-subtle)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 22,
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em' }}>工作紙工作室</div>

        {/* Practice Type */}
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 7 }}>
            練習類型
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {[
              { id: 'balance', label: '配平' },
              { id: 'classify', label: '判斷類型' },
              { id: 'mixed', label: '綜合' },
            ].map((p) => (
              <SageBtn
                key={p.id}
                active={practiceType === p.id}
                onClick={() => setPracticeType(p.id)}
              >
                {p.label}
              </SageBtn>
            ))}
          </div>
        </div>

        {/* Question Count */}
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 7 }}>
            題目數量
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 5 }}>
            {[5, 10, 20, 30, 50].map((n) => (
              <SageBtn key={n} active={count === n} onClick={() => setCount(n)} compact>
                {n}
              </SageBtn>
            ))}
          </div>
        </div>

        {/* Reaction Types Card List */}
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 7 }}>
            反應類型
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {REACTION_META.map((t) => {
              const checked = selectedTypes.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleType(t.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '9px 11px',
                    borderRadius: 12,
                    border: checked ? '1.5px solid #4a8b4c' : '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 9,
                    transition: 'all 0.14s ease',
                  }}
                >
                  <span
                    style={{
                      width: 16,
                      height: 16,
                      marginTop: 2,
                      borderRadius: 4,
                      border: checked ? 'none' : '1.5px solid var(--border-strong)',
                      background: checked ? '#4a8b4c' : 'transparent',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {checked && <Check size={12} strokeWidth={3} />}
                  </span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.25 }}>{t.label}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>
                      <ChemFormula text={t.pattern} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 7 }}>
            難度
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
            {[
              { id: 'easy', label: '簡單' },
              { id: 'medium', label: '中等' },
              { id: 'hard', label: '困難' },
            ].map((d) => (
              <SageBtn key={d.id} active={difficulty === d.id} onClick={() => setDifficulty(d.id)}>
                {d.label}
              </SageBtn>
            ))}
          </div>
        </div>

        {/* Generate CTA */}
        <button
          onClick={handleGenerate}
          style={{
            marginTop: 4,
            width: '100%',
            padding: '12px 14px',
            borderRadius: 12,
            border: 'none',
            background: '#4a8b4c',
            color: '#fff',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 7,
            boxShadow: '0 4px 12px rgba(74, 139, 76, 0.28)',
            transition: 'filter 0.15s ease',
          }}
        >
          <Sparkles size={15} /> 產生學習單
        </button>

        <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>
          題目均由真實且常見的化學反應產生。
        </div>
      </aside>

      {/* Right Full-Width Paper Canvas */}
      <section
        style={{
          background: 'var(--bg-surface-subtle)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 22,
          padding: '16px 24px 28px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Action Bar */}
        <div
          className="no-print"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
          }}
        >
          <div className="zp-nav-tabs" style={{ background: 'var(--bg-pill-track)' }}>
            {[
              { id: 'print', label: '列印' },
              { id: 'practice', label: '線上練習' },
              { id: 'answer', label: '解答' },
            ].map((m) => (
              <button
                key={m.id}
                className={`zp-nav-tab ${viewMode === m.id ? 'active' : ''}`}
                style={{ padding: '6px 18px' }}
                onClick={() => setViewMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            {viewMode === 'practice' && (
              <button
                onClick={() => setGraded(true)}
                style={{
                  border: 'none',
                  background: '#4a8b4c',
                  color: '#fff',
                  padding: '7px 15px',
                  borderRadius: 10,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                批改作答
              </button>
            )}
            <button
              onClick={() => window.print()}
              style={{
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                padding: '7px 14px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Printer size={14} /> 列印
            </button>
            <button
              onClick={() => setShowDate((d) => !d)}
              style={{
                border: showDate ? '1.5px solid #4a8b4c' : '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                padding: '7px 14px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <Calendar size={14} /> 今天
            </button>
          </div>
        </div>

        {/* Centered Printable Sheet */}
        <div
          style={{
            width: '100%',
            maxWidth: 820,
            margin: '0 auto',
            flex: 1,
          }}
        >
          {/* Meta Pill Banner */}
          <div
            className="no-print"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 12,
              padding: '9px 14px',
              fontSize: 12.5,
              color: 'var(--text-secondary)',
              fontWeight: 600,
              marginBottom: 18,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span>
              <strong>{items.length}</strong> 問題 · {diffZh} · {activeTypeNames.join('、')}
            </span>
            {graded && viewMode === 'practice' && (
              <span style={{ color: '#4a8b4c', fontWeight: 800 }}>
                本次得分：{correctCount} / {items.length}
              </span>
            )}
          </div>

          {/* Sheet Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 14,
            }}
          >
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>
              學習單產生器{viewMode === 'answer' ? '（教師解答卷）' : ''}
            </h2>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                fontFamily: 'monospace',
                padding: '4px 9px',
                borderRadius: 8,
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              {sheetCode}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 24,
              fontSize: 13,
              color: 'var(--text-secondary)',
              paddingBottom: 14,
              borderBottom: '2px solid var(--text-primary)',
              marginBottom: 16,
            }}
          >
            <span>姓名：___________________</span>
            <span>日期：{showDate ? new Date().toLocaleDateString('zh-TW') : '_______________'}</span>
            <span>分數：_______ / {items.length}</span>
          </div>

          <div style={{ fontSize: 12.5, fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: 12 }}>
            {practiceType === 'balance'
              ? '填入最簡整數係數以平衡下列化學方程式（係數為 1 時可填 1 或留空）。'
              : practiceType === 'classify'
              ? '請判斷下列各化學反應的反應類型。'
              : '請平衡下列化學方程式，並於右側填寫其反應類型。'}
          </div>

          {/* Question Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.map((item, idx) => {
              const allSpecies = [...item.parts, ...item.prod];
              const isRowCorrect = graded ? checkItemCorrect(item) : null;
              return (
                <div
                  key={item.id}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 11,
                    background: 'var(--bg-surface)',
                    border:
                      isRowCorrect === true
                        ? '1.5px solid #22c55e'
                        : isRowCorrect === false
                        ? '1.5px solid #ef4444'
                        : '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6, fontSize: 15.5, fontWeight: 600 }}>
                    <span style={{ color: '#c27849', fontWeight: 800, minWidth: 26, fontSize: 13.5 }}>
                      {idx + 1}.
                    </span>

                    {allSpecies.map((sp, spIdx) => {
                      const isFirstProd = spIdx === item.parts.length;
                      const isPlus = spIdx > 0 && !isFirstProd;
                      const coef = item.coefs[spIdx];
                      return (
                        <React.Fragment key={spIdx}>
                          {isPlus && <span style={{ margin: '0 2px', color: 'var(--text-muted)' }}>+</span>}
                          {isFirstProd && <span style={{ margin: '0 6px', color: 'var(--text-muted)' }}>→</span>}

                          {viewMode === 'print' && (
                            <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 3 }}>
                              <span
                                style={{
                                  display: 'inline-block',
                                  width: 22,
                                  borderBottom: '1.5px solid var(--text-primary)',
                                  marginRight: 2,
                                }}
                              />
                              <ChemFormula text={sp} />
                            </span>
                          )}

                          {viewMode === 'practice' && (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                              <input
                                type="text"
                                inputMode="numeric"
                                maxLength={2}
                                value={userInputs[`${item.id}-${spIdx}`] || ''}
                                onChange={(e) => {
                                  setUserInputs((prev) => ({
                                    ...prev,
                                    [`${item.id}-${spIdx}`]: e.target.value.replace(/[^\d]/g, ''),
                                  }));
                                  if (graded) setGraded(false);
                                }}
                                style={{
                                  width: 32,
                                  height: 28,
                                  textAlign: 'center',
                                  borderRadius: 7,
                                  border: '1.5px solid var(--border-strong)',
                                  background: 'var(--bg-input)',
                                  fontWeight: 800,
                                  fontSize: 14,
                                }}
                              />
                              <ChemFormula text={sp} />
                            </span>
                          )}

                          {viewMode === 'answer' && (
                            <span>
                              <strong style={{ color: '#4a8b4c', marginRight: 3 }}>{coef}</strong>
                              <ChemFormula text={sp} />
                            </span>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {(practiceType === 'classify' || practiceType === 'mixed') && (
                    <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                      {viewMode === 'answer' ? `[${item.typeZh}]` : '類型：________'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--text-muted)', marginTop: 18 }}>
            由 子閎小教室 工作紙工作室生成
          </div>
        </div>
      </section>
    </div>
  );
}

function buildWorksheet(count, selectedTypes, difficulty) {
  let pool = REACTION_BANK.filter((r) => selectedTypes.includes(r.type));
  if (difficulty === 'easy') {
    const easy = pool.filter((r) => r.diff === 'easy');
    if (easy.length >= 2) pool = easy;
  } else if (difficulty === 'hard') {
    const hard = pool.filter((r) => r.diff !== 'easy');
    if (hard.length >= 2) pool = hard;
  }
  const out = [];
  while (out.length < count) {
    const batch = shuffleArray(pool);
    for (const item of batch) {
      if (out.length >= count) break;
      out.push({ ...item, id: `${out.length}-${Math.random().toString(36).slice(2, 7)}` });
    }
  }
  return out;
}

function SageBtn({ active, onClick, children, compact }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border: active ? '1.5px solid #4a8b4c' : '1px solid var(--border-subtle)',
        background: active ? '#4a8b4c' : 'var(--bg-surface)',
        color: active ? '#ffffff' : 'var(--text-primary)',
        padding: compact ? '7px 4px' : '8px 10px',
        borderRadius: 10,
        fontSize: 12.5,
        fontWeight: 700,
        cursor: 'pointer',
        transition: 'all 0.14s ease',
      }}
    >
      {children}
    </button>
  );
}

/* ============================================================================
 * ELEMENT QUIZ — 3 Core Modes from 煉金術之書 in clean Zperiod aesthetic:
 *   1. H → 氫（看符號尋找中文）
 *   2. 氫 → H（看中文尋找符號）
 *   3. 自訂模式（自選 1A–8A / B族第一週期 / 汞銀鉑金鎢 與題型，含「開始測驗」與「小考測驗 10題」）
 * No timer · Always 4 options · Pseudo-random Fisher-Yates shuffle bag · No English full names
 * ============================================================================ */
const isMainGroup = (e) => e.category !== 'lanthanide' && e.category !== 'actinide';

const CUSTOM_RANGES = [
  { id: '1A', label: '1A', match: (e) => isMainGroup(e) && e.group === 1 },
  { id: '2A', label: '2A', match: (e) => isMainGroup(e) && e.group === 2 },
  { id: '3A', label: '3A', match: (e) => isMainGroup(e) && e.group === 13 && e.period <= 6 },
  { id: '4A', label: '4A', match: (e) => isMainGroup(e) && e.group === 14 && e.period <= 6 },
  { id: '5A', label: '5A', match: (e) => isMainGroup(e) && e.group === 15 && e.period <= 6 },
  { id: '6A', label: '6A', match: (e) => isMainGroup(e) && e.group === 16 && e.period <= 6 },
  { id: '7A', label: '7A', match: (e) => isMainGroup(e) && e.group === 17 && e.period <= 6 },
  { id: '8A', label: '8A', match: (e) => isMainGroup(e) && e.group === 18 && e.period <= 6 },
  { id: 'B1', label: 'B族第一週期', match: (e) => isMainGroup(e) && e.period === 4 && e.group >= 3 && e.group <= 12 },
  { id: 'HgAgPtAuW', label: '汞銀鉑金鎢', match: (e) => ['Hg', 'Ag', 'Pt', 'Au', 'W'].includes(e.symbol) },
];

// Core 57 curriculum elements matching 1A–8A + B1 + Hg/Ag/Pt/Au/W
const CURRICULUM_ELEMENTS = ELEMENTS.filter((e) => CUSTOM_RANGES.some((r) => r.match(e)));

function ElementQuiz() {
  // screen: 'lobby' | 'custom-setup' | 'formula-setup' | 'pk' | 'playing' | 'result' | 'mini-quiz'
  const [screen, setScreen] = useState('lobby');
  const [modeType, setModeType] = useState('S2N'); // 'S2N' | 'N2S' | 'CUSTOM_N2S' | 'CUSTOM_S2N' | 'CUSTOM_RANDOM' | 'FORMULA_F2N' | 'FORMULA_N2F' | 'FORMULA_MIX'
  const [customRanges, setCustomRanges] = useState(['1A', '2A', '7A', '8A']);
  const [customMode, setCustomMode] = useState('CUSTOM_RANDOM');
  const [formulaDir, setFormulaDir] = useState('FORMULA_F2N');
  const [customError, setCustomError] = useState('');

  // Playing state (pseudo-random pre-shuffled non-repeating round)
  // Unified question schema: { id, badge, prompt, promptIsFormula, categoryColor?, subLabel?, options: [{ id, label, isFormula, isCorrect }], correctLabel, correctIsFormula, titleText }
  const [roundQuestions, setRoundQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [mistakes, setMistakes] = useState([]);

  // Mini-Quiz (10 questions classroom paper/projector mode)
  const [miniQuizItems, setMiniQuizItems] = useState([]);
  const [miniQuizRevealed, setMiniQuizRevealed] = useState(false);

  const getCustomPool = (ranges) => {
    const activeRules = CUSTOM_RANGES.filter((r) => ranges.includes(r.id));
    return ELEMENTS.filter((e) => activeRules.some((r) => r.match(e)));
  };

  const buildElementRound = (pool, activeMode) => {
    const shuffled = shuffleArray(pool);
    const maxQ = Math.min(20, shuffled.length);
    const selected = shuffled.slice(0, maxQ);
    const distractorSource = pool.length >= 4 ? pool : CURRICULUM_ELEMENTS;

    return selected.map((target) => {
      let askSym = false;
      if (activeMode === 'N2S' || activeMode === 'CUSTOM_N2S') askSym = true;
      else if (activeMode === 'CUSTOM_RANDOM') askSym = Math.random() < 0.5;

      const distractors = shuffleArray(distractorSource.filter((e) => e.z !== target.z)).slice(0, 3);
      const options = shuffleArray([target, ...distractors]).map((o) => ({
        id: `el-${o.z}`,
        label: askSym ? o.symbol : o.nameZh,
        isFormula: false,
        isCorrect: o.z === target.z,
      }));
      return {
        id: `el-${target.z}`,
        subLabel: `原子序 ${target.z}`,
        categoryColor: target.category,
        prompt: askSym ? target.nameZh : target.symbol,
        promptIsFormula: false,
        questionTitle: askSym ? '請選出對應的英文元素符號' : '請選出對應的中文元素名稱',
        correctLabel: askSym ? target.symbol : target.nameZh,
        correctIsFormula: false,
        reviewLeft: `${target.z}. ${target.nameZh} (${target.symbol})`,
        options,
      };
    });
  };

  const buildFormulaRound = (dir) => {
    const shuffled = shuffleArray(COMMON_FORMULAS);
    const selected = shuffled.slice(0, Math.min(20, shuffled.length));

    return selected.map((target) => {
      let askFormula = false;
      if (dir === 'FORMULA_N2F') askFormula = true;
      else if (dir === 'FORMULA_MIX') askFormula = Math.random() < 0.5;

      const distractors = shuffleArray(COMMON_FORMULAS.filter((f) => f.formula !== target.formula)).slice(0, 3);
      const options = shuffleArray([target, ...distractors]).map((o) => ({
        id: `fm-${o.formula}`,
        label: askFormula ? o.formula : o.nameZh,
        isFormula: askFormula,
        isCorrect: o.formula === target.formula,
      }));
      return {
        id: `fm-${target.formula}`,
        subLabel: target.category,
        categoryColor: null,
        prompt: askFormula ? target.nameZh : target.formula,
        promptIsFormula: !askFormula,
        questionTitle: askFormula ? '請選出對應的化學式' : '請選出此化學式的中文名稱',
        correctLabel: askFormula ? target.formula : target.nameZh,
        correctIsFormula: askFormula,
        reviewLeft: `${target.nameZh} (${target.formula})`,
        options,
      };
    });
  };

  const launchRound = (qs, mode) => {
    setModeType(mode);
    setRoundQuestions(qs);
    setQIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setWrongCount(0);
    setMistakes([]);
    setScreen('playing');
  };

  const startStandardQuiz = (mode) => launchRound(buildElementRound(CURRICULUM_ELEMENTS, mode), mode);

  const startCustomQuiz = () => {
    if (customRanges.length === 0) {
      setCustomError('請至少選擇一個測驗範圍');
      return;
    }
    setCustomError('');
    launchRound(buildElementRound(getCustomPool(customRanges), customMode), customMode);
  };

  const startFormulaQuiz = (dir = formulaDir) => {
    setFormulaDir(dir);
    launchRound(buildFormulaRound(dir), dir);
  };

  const startMiniQuiz = () => {
    if (customRanges.length === 0) {
      setCustomError('請至少選擇一個測驗範圍');
      return;
    }
    setCustomError('');
    const pool = shuffleArray(getCustomPool(customRanges));
    const slice = pool.slice(0, Math.min(10, pool.length)).map((el) => {
      let isN2S = false;
      if (customMode === 'CUSTOM_N2S') isN2S = true;
      else if (customMode === 'CUSTOM_RANDOM') isN2S = Math.random() < 0.5;
      return {
        z: el.z,
        prompt: isN2S ? el.nameZh : el.symbol,
        answer: isN2S ? el.symbol : el.nameZh,
        isN2S,
      };
    });
    setMiniQuizItems(slice);
    setMiniQuizRevealed(false);
    setScreen('mini-quiz');
  };

  const toggleRange = (id) => {
    setCustomError('');
    setCustomRanges((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleChoose = (opt) => {
    if (picked !== null) return;
    const current = roundQuestions[qIndex];
    setPicked(opt.id);
    if (opt.isCorrect) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongCount((w) => w + 1);
      setMistakes((m) => [
        ...m,
        {
          reviewLeft: current.reviewLeft,
          pickedLabel: opt.label,
          pickedIsFormula: opt.isFormula,
        },
      ]);
    }
  };

  const handleNext = () => {
    if (qIndex + 1 < roundQuestions.length) {
      setQIndex((i) => i + 1);
      setPicked(null);
    } else {
      setScreen('result');
    }
  };

  /* --- 0. PK BATTLE MODE (2P / 3P Knowledge-King Style) --- */
  if (screen === 'pk') {
    return (
      <PkBattleQuiz
        curriculumElements={CURRICULUM_ELEMENTS}
        onBack={() => setScreen('lobby')}
      />
    );
  }

  /* --- 1. LOBBY SCREEN (5 Modes: H→氫, 氫→H, 自訂模式, 化學式測驗, 知識王 PK 模式) --- */
  if (screen === 'lobby') {
    return (
      <div style={{ maxWidth: 1080, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 26 }}>
          <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: '-0.02em' }}>元素與化學式複習測驗</h2>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 6 }}>
            單人練習無計時 · 固定四個選項 · 偽隨機不重複出題 · 支援 2 人／3 人知識王 PK 競賽
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 18 }}>
          {/* Mode 1: H -> 氫 */}
          <button
            type="button"
            className="zp-card zp-card-hover"
            onClick={() => startStandardQuiz('S2N')}
            style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14, padding: 24 }}
          >
            <div style={{ display: 'inline-flex', padding: '9px 15px', borderRadius: 14, background: '#e8f5e9', color: '#2e7d32', fontWeight: 900, fontSize: 21, width: 'fit-content' }}>
              H → 氫
            </div>
            <div>
              <h3 style={{ fontSize: 18.5, fontWeight: 800, marginBottom: 5 }}>看符號尋找中文</h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                題目顯示英文元素符號，從 4 個中文名稱中選出正確答案（每輪 20 題不重複）。
              </p>
            </div>
          </button>

          {/* Mode 2: 氫 -> H */}
          <button
            type="button"
            className="zp-card zp-card-hover"
            onClick={() => startStandardQuiz('N2S')}
            style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14, padding: 24 }}
          >
            <div style={{ display: 'inline-flex', padding: '9px 15px', borderRadius: 14, background: '#e0e7ff', color: '#4338ca', fontWeight: 900, fontSize: 21, width: 'fit-content' }}>
              氫 → H
            </div>
            <div>
              <h3 style={{ fontSize: 18.5, fontWeight: 800, marginBottom: 5 }}>看中文尋找符號</h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                題目顯示中文元素名稱，從 4 個英文元素符號中選出正確答案（每輪 20 題不重複）。
              </p>
            </div>
          </button>

          {/* Mode 3: 自訂模式 */}
          <button
            type="button"
            className="zp-card zp-card-hover"
            onClick={() => {
              setCustomError('');
              setScreen('custom-setup');
            }}
            style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14, padding: 24 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 15px', borderRadius: 14, background: '#fef3c7', color: '#b45309', fontWeight: 800, fontSize: 18, width: 'fit-content' }}>
              <SlidersHorizontal size={19} /> 自訂模式
            </div>
            <div>
              <h3 style={{ fontSize: 18.5, fontWeight: 800, marginBottom: 5 }}>自選範圍與題型</h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                自由複選 1A–8A、B族第一週期、汞銀鉑金鎢與出題方向，支援互動測驗與「小考測驗 (10題)」。
              </p>
            </div>
          </button>

          {/* Mode 4: 化學式測驗 */}
          <button
            type="button"
            className="zp-card zp-card-hover"
            onClick={() => setScreen('formula-setup')}
            style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 14, padding: 24 }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 15px', borderRadius: 14, background: '#e0f2fe', color: '#0369a1', fontWeight: 800, fontSize: 18, width: 'fit-content' }}>
              <FlaskConical size={19} /> 化學式測驗
            </div>
            <div>
              <h3 style={{ fontSize: 18.5, fontWeight: 800, marginBottom: 5 }}>常見元素／化合物 ↔ 中文</h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                精選 64 種國中高中必考化學式（<ChemFormula text="H2SO4" />、<ChemFormula text="CaCO3" />、<ChemFormula text="C6H12O6" /> 等），可選「化學式→中文」或「中文→化學式」。
              </p>
            </div>
          </button>

          {/* Mode 5: 知識王 PK 模式 */}
          <button
            type="button"
            className="zp-card zp-card-hover"
            onClick={() => setScreen('pk')}
            style={{
              textAlign: 'left',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              padding: 24,
              border: '1.5px solid #fdba74',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 15px', borderRadius: 14, background: '#ffedd5', color: '#c2410c', fontWeight: 900, fontSize: 18, width: 'fit-content' }}>
              <Swords size={19} /> 知識王 PK 模式
            </div>
            <div>
              <h3 style={{ fontSize: 18.5, fontWeight: 800, marginBottom: 5 }}>2 人 / 3 人同場極速競賽</h3>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                參考知識王計分規則：答對＋速度加成（越快分數越高）＋連擊獎勵＋最後一題雙倍分數逆轉！
              </p>
            </div>
          </button>
        </div>
      </div>
    );
  }

  /* --- 1.5. FORMULA QUIZ SETUP SCREEN --- */
  if (screen === 'formula-setup') {
    return (
      <div className="zp-card" style={{ maxWidth: 680, margin: '0 auto', padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>化學式測驗設定</h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
              涵蓋 {COMMON_FORMULAS.length} 種常見單質、氧化物、酸、鹼、鹽與有機化合物（每輪 20 題不重複）
            </p>
          </div>
          <button className="zp-pill-btn" onClick={() => setScreen('lobby')}>
            <ArrowLeft size={14} /> 返回大廳
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
          {[
            { id: 'FORMULA_F2N', title: '化學式 → 中文名稱', example: '例如：看 CaCO3 選出「碳酸鈣（大理石）」' },
            { id: 'FORMULA_N2F', title: '中文名稱 → 化學式', example: '例如：看「硫酸」選出 H2SO4' },
            { id: 'FORMULA_MIX', title: '雙向隨機混合', example: '兩種方向隨機交替出題，強化記憶！' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => startFormulaQuiz(opt.id)}
              className="zp-card zp-card-hover"
              style={{
                padding: '16px 20px',
                textAlign: 'left',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: 16.5, fontWeight: 800 }}>{opt.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
                  <ChemFormula text={opt.example} />
                </div>
              </div>
              <span style={{ padding: '7px 14px', borderRadius: 10, background: '#4a8b4c', color: '#fff', fontWeight: 700, fontSize: 13 }}>
                開始測驗
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  /* --- 2. CUSTOM SETUP SCREEN --- */
  if (screen === 'custom-setup') {
    const selectedPoolCount = getCustomPool(customRanges).length;
    return (
      <div className="zp-card" style={{ maxWidth: 820, margin: '0 auto', padding: 28, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>自訂測驗設定</h2>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
              目前已選範圍包含 <strong style={{ color: '#4a8b4c' }}>{selectedPoolCount}</strong> 種元素
            </p>
          </div>
          <button className="zp-pill-btn" onClick={() => setScreen('lobby')}>
            <ArrowLeft size={14} /> 返回大廳
          </button>
        </div>

        {/* 10 Range Buttons */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)' }}>選擇測驗範圍（可複選）</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="zp-pill-btn"
                style={{ padding: '4px 10px', fontSize: 12 }}
                onClick={() => setCustomRanges(CUSTOM_RANGES.map((r) => r.id))}
              >
                全選
              </button>
              <button
                type="button"
                className="zp-pill-btn"
                style={{ padding: '4px 10px', fontSize: 12 }}
                onClick={() => setCustomRanges([])}
              >
                清除
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
            {CUSTOM_RANGES.map((r) => (
              <SageBtn
                key={r.id}
                active={customRanges.includes(r.id)}
                onClick={() => toggleRange(r.id)}
              >
                {r.label}
              </SageBtn>
            ))}
          </div>
        </div>

        {/* 3 Mode Buttons */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10 }}>
            選擇測驗題型
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {[
              { id: 'CUSTOM_N2S', label: '中翻元素符號（氫 → H）' },
              { id: 'CUSTOM_S2N', label: '元素符號翻中（H → 氫）' },
              { id: 'CUSTOM_RANDOM', label: '兩種隨機出現' },
            ].map((m) => (
              <SageBtn
                key={m.id}
                active={customMode === m.id}
                onClick={() => setCustomMode(m.id)}
              >
                {m.label}
              </SageBtn>
            ))}
          </div>
        </div>

        {customError && (
          <div style={{ padding: '10px 14px', borderRadius: 10, background: '#fee2e2', color: '#991b1b', fontSize: 13, fontWeight: 700 }}>
            {customError}
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
          <button
            onClick={startCustomQuiz}
            style={{
              flex: 1,
              minWidth: 180,
              padding: '12px 20px',
              borderRadius: 12,
              border: 'none',
              background: '#4a8b4c',
              color: '#fff',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              boxShadow: '0 4px 12px rgba(74, 139, 76, 0.25)',
            }}
          >
            <Sparkles size={16} /> 開始測驗（4 選 1）
          </button>
          <button
            onClick={startMiniQuiz}
            style={{
              flex: 1,
              minWidth: 180,
              padding: '12px 20px',
              borderRadius: 12,
              border: '1.5px solid #4a8b4c',
              background: 'var(--bg-surface)',
              color: '#4a8b4c',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
            }}
          >
            <ClipboardList size={16} /> 小考測驗（10 題）
          </button>
        </div>
      </div>
    );
  }

  /* --- 3. MINI-QUIZ SCREEN (10 Questions Classroom Mode) --- */
  if (screen === 'mini-quiz') {
    return (
      <div className="zp-card" style={{ maxWidth: 860, margin: '0 auto', padding: 28 }}>
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>小考測驗（{miniQuizItems.length} 題）</h2>
            <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
              適合課堂投影抽考或列印紙本小考
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={() => setMiniQuizRevealed((v) => !v)}
              style={{
                border: 'none',
                background: '#4a8b4c',
                color: '#fff',
                padding: '8px 15px',
                borderRadius: 10,
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {miniQuizRevealed ? <EyeOff size={15} /> : <Eye size={15} />}
              {miniQuizRevealed ? '隱藏解答' : '顯示解答'}
            </button>
            <button className="zp-pill-btn" onClick={startMiniQuiz}>
              <RefreshCw size={14} /> 換一組
            </button>
            <button className="zp-pill-btn" onClick={() => window.print()}>
              <Printer size={14} /> 列印
            </button>
            <button className="zp-pill-btn" onClick={() => setScreen('custom-setup')}>
              <ArrowLeft size={14} /> 返回設定
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px' }}>
          {miniQuizItems.map((item, idx) => (
            <div
              key={`${item.z}-${idx}`}
              style={{
                padding: '14px 18px',
                borderRadius: 14,
                background: 'var(--bg-surface-subtle)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 22,
                fontWeight: 800,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontSize: 14, color: 'var(--text-muted)', minWidth: 24 }}>{idx + 1}.</span>
                <span>{item.prompt}</span>
              </div>
              <span
                style={{
                  color: '#4a8b4c',
                  opacity: miniQuizRevealed ? 1 : 0,
                  transition: 'opacity 0.2s ease',
                }}
              >
                {item.answer}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* --- 4. RESULT SCREEN --- */
  if (screen === 'result') {
    const total = roundQuestions.length;
    const maxScore = total * 5;
    const score = correctCount * 5;
    const acc = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    return (
      <div className="zp-card" style={{ maxWidth: 680, margin: '0 auto', padding: 32, textAlign: 'center' }}>
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: '50%',
            background: '#e8f5e9',
            color: '#2e7d32',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 14px',
          }}
        >
          <Trophy size={28} />
        </div>
        <h2 style={{ fontSize: 26, fontWeight: 900 }}>測驗完成！</h2>
        <div style={{ fontSize: 15, color: 'var(--text-secondary)', marginTop: 6 }}>
          總分 <strong style={{ fontSize: 24, color: '#4a8b4c' }}>{score}</strong> / {maxScore}（正確率 {acc}%）
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '20px 0' }}>
          <div style={{ padding: 14, borderRadius: 14, background: '#dcfce7', color: '#166534', fontWeight: 800 }}>
            ✔ 答對：{correctCount} 題
          </div>
          <div style={{ padding: 14, borderRadius: 14, background: '#fee2e2', color: '#991b1b', fontWeight: 800 }}>
            ✖ 答錯：{wrongCount} 題
          </div>
        </div>

        {mistakes.length > 0 && (
          <div style={{ textAlign: 'left', marginTop: 18, marginBottom: 22 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>
              錯題複習（共 {mistakes.length} 題）
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {mistakes.map((m, i) => (
                <div
                  key={i}
                  style={{
                    padding: '9px 14px',
                    borderRadius: 10,
                    background: 'var(--bg-surface-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 14,
                    fontWeight: 700,
                  }}
                >
                  <span>
                    <ChemFormula text={m.reviewLeft} />
                  </span>
                  <span style={{ color: '#dc2626', fontSize: 13 }}>
                    你選了：{m.pickedIsFormula ? <ChemFormula text={m.pickedLabel} /> : m.pickedLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button
            onClick={() => {
              if (modeType.startsWith('CUSTOM')) startCustomQuiz();
              else if (modeType.startsWith('FORMULA')) startFormulaQuiz(modeType);
              else startStandardQuiz(modeType);
            }}
            style={{
              padding: '10px 22px',
              borderRadius: 12,
              border: 'none',
              background: '#4a8b4c',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <RotateCcw size={15} /> 再測一次
          </button>
          {modeType.startsWith('CUSTOM') && (
            <button className="zp-pill-btn" onClick={() => setScreen('custom-setup')}>
              重新選擇範圍
            </button>
          )}
          <button className="zp-pill-btn" onClick={() => setScreen('lobby')}>
            返回大廳
          </button>
        </div>
      </div>
    );
  }

  /* --- 5. PLAYING SCREEN (4 Options, No Timer, Pseudo-Random) --- */
  const q = roundQuestions[qIndex];
  if (!q) return null;
  const pct = ((qIndex + (picked !== null ? 1 : 0)) / roundQuestions.length) * 100;

  return (
    <div style={{ maxWidth: 680, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <button className="zp-pill-btn" onClick={() => setScreen('lobby')}>
          <ArrowLeft size={14} /> 返回大廳
        </button>
        <div style={{ display: 'flex', gap: 14, fontSize: 13.5, fontWeight: 700 }}>
          <span style={{ color: '#16a34a' }}>✔ {correctCount}</span>
          <span style={{ color: '#dc2626' }}>✖ {wrongCount}</span>
          <span style={{ color: 'var(--text-secondary)' }}>
            得分：{correctCount * 5} / {roundQuestions.length * 5}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ height: 7, borderRadius: 999, background: 'var(--bg-pill-track)', overflow: 'hidden', marginBottom: 18 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: '#4a8b4c', transition: 'width 0.25s ease' }} />
      </div>

      <div className="zp-card" style={{ textAlign: 'center', padding: '28px 32px 32px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 18, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Shuffle size={14} /> 偽隨機不重複 · 第 {qIndex + 1} / {roundQuestions.length} 題
        </div>

        {/* Prompt Tile */}
        <div
          style={{
            minWidth: q.categoryColor ? 142 : 240,
            padding: q.categoryColor ? '14px 18px' : '20px 28px',
            minHeight: 142,
            width: 'fit-content',
            margin: '0 auto 22px',
            borderRadius: 26,
            background: q.categoryColor ? `var(--cat-${q.categoryColor}-bg)` : '#e0f2fe',
            border: `2px solid ${q.categoryColor ? `var(--cat-${q.categoryColor}-border)` : '#7dd3fc'}`,
            color: q.categoryColor ? `var(--cat-${q.categoryColor}-text)` : '#0c4a6e',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.75 }}>{q.subLabel}</span>
          <span style={{ fontSize: q.categoryColor ? 52 : 38, fontWeight: 900, lineHeight: 1.15, marginTop: 4 }}>
            {q.promptIsFormula ? <ChemFormula text={q.prompt} /> : q.prompt}
          </span>
        </div>

        <h3 style={{ fontSize: 18.5, fontWeight: 800, marginBottom: 22 }}>{q.questionTitle}</h3>

        {/* 4 Refined Answer Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {q.options.map((opt) => {
            const isCorrect = opt.isCorrect;
            const isChosen = picked === opt.id;
            let bg = 'var(--bg-surface-subtle)';
            let border = 'var(--border-subtle)';
            let textCol = 'var(--text-primary)';
            if (picked !== null) {
              if (isCorrect) {
                bg = '#dcfce7';
                border = '#22c55e';
                textCol = '#14532d';
              } else if (isChosen) {
                bg = '#fee2e2';
                border = '#ef4444';
                textCol = '#7f1d1d';
              }
            }
            return (
              <button
                key={opt.id}
                onClick={() => handleChoose(opt)}
                style={{
                  padding: '16px 14px',
                  borderRadius: 14,
                  border: `1.5px solid ${border}`,
                  background: bg,
                  color: textCol,
                  fontSize: q.categoryColor ? 22 : 18.5,
                  fontWeight: 800,
                  cursor: picked !== null ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                  transition: 'all 0.14s ease',
                }}
              >
                <span>{opt.isFormula ? <ChemFormula text={opt.label} /> : opt.label}</span>
                {picked !== null && isCorrect && <CheckCircle2 size={20} color="#16a34a" />}
                {picked !== null && isChosen && !isCorrect && <XCircle size={20} color="#dc2626" />}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <button
            onClick={handleNext}
            style={{
              marginTop: 24,
              padding: '11px 30px',
              borderRadius: 12,
              border: 'none',
              background: '#4a8b4c',
              color: '#fff',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              boxShadow: '0 4px 12px rgba(74, 139, 76, 0.25)',
            }}
          >
            <RefreshCw size={15} /> {qIndex + 1 < roundQuestions.length ? '下一題' : '查看成績'}
          </button>
        )}
      </div>
    </div>
  );
}
