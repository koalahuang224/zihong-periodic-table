import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  Trophy,
  Zap,
  Users,
  Timer,
  Crown,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Flame,
  FastForward,
  Lock,
} from 'lucide-react';
import ChemFormula from './ChemFormula';
import { COMMON_FORMULAS } from '../data/compounds';

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const PLAYER_THEMES = [
  { name: '紅隊 P1', accent: '#dc2626', soft: '#fef2f2', border: '#fca5a5', keys: ['Q', 'W', 'A', 'S'] },
  { name: '藍隊 P2', accent: '#2563eb', soft: '#eff6ff', border: '#93c5fd', keys: ['U', 'I', 'J', 'K'] },
  { name: '綠隊 P3', accent: '#16a34a', soft: '#f0fdf4', border: '#86efac', keys: ['1', '2', '4', '5'] },
];

const TOPIC_OPTIONS = [
  { id: 'S2N', label: 'H → 氫（符號翻中文）' },
  { id: 'N2S', label: '氫 → H（中文翻符號）' },
  { id: 'F2N', label: '化學式 → 中文' },
  { id: 'N2F', label: '中文 → 化學式' },
  { id: 'ALL', label: '綜合大亂鬥（元素＋化學式）' },
];

const QUESTION_TIME_LIMIT = 10.0; // seconds per question (Knowledge-King classic 10s)

export default function PkBattleQuiz({ curriculumElements, onBack }) {
  const [phase, setPhase] = useState('setup'); // 'setup' | 'countdown' | 'playing' | 'result'
  const [playerCount, setPlayerCount] = useState(2); // 2 or 3
  const [playerNames, setPlayerNames] = useState(['紅隊 P1', '藍隊 P2', '綠隊 P3']);
  const [topic, setTopic] = useState('ALL');
  const [totalQuestions, setTotalQuestions] = useState(7);

  // Match state
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [countdownNum, setCountdownNum] = useState(3);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT);
  const [roundRevealed, setRoundRevealed] = useState(false);

  // Per-player stats: [{ score, correct, streak, totalTime, answers: { [qIdx]: { optIdx, correct, delta, elapsed } } }]
  const [players, setPlayers] = useState([]);
  const [currentAnswers, setCurrentAnswers] = useState({}); // { playerIdx: { optIdx, correct, delta, elapsed } }

  const qStartRef = useRef(0);
  const timerRef = useRef(null);
  const autoNextRef = useRef(null);

  const buildQuestions = useCallback(
    (selectedTopic, count) => {
      const makePerPlayerBoards = (baseOpts) => {
        // Independently shuffle each player's 4 options so no two players share identical button positions
        const boards = [];
        const usedCorrectPos = [];
        for (let p = 0; p < 3; p++) {
          let candidate = shuffleArray(baseOpts);
          for (let tries = 0; tries < 10; tries++) {
            const cIdx = candidate.findIndex((o) => o.isCorrect);
            const sameOrder = boards.some((b) => b.every((o, i) => o.id === candidate[i].id));
            if (!sameOrder && !usedCorrectPos.includes(cIdx)) break;
            candidate = shuffleArray(baseOpts);
          }
          usedCorrectPos.push(candidate.findIndex((o) => o.isCorrect));
          boards.push(candidate);
        }
        return boards;
      };

      const makeElemQ = (el, isN2S) => {
        const distractors = shuffleArray(curriculumElements.filter((e) => e.z !== el.z)).slice(0, 3);
        const opts = shuffleArray([el, ...distractors]).map((o) => ({
          id: `el-${o.z}`,
          label: isN2S ? o.symbol : o.nameZh,
          isFormula: false,
          isCorrect: o.z === el.z,
        }));
        return {
          badge: isN2S ? '元素 · 中文→符號' : '元素 · 符號→中文',
          prompt: isN2S ? el.nameZh : el.symbol,
          promptIsFormula: false,
          correctText: isN2S ? el.symbol : el.nameZh,
          options: opts,
          playerOptions: makePerPlayerBoards(opts),
        };
      };

      const makeFormulaQ = (item, isN2F) => {
        const distractors = shuffleArray(COMMON_FORMULAS.filter((f) => f.formula !== item.formula)).slice(0, 3);
        const opts = shuffleArray([item, ...distractors]).map((o) => ({
          id: `fm-${o.formula}`,
          label: isN2F ? o.formula : o.nameZh,
          isFormula: isN2F,
          isCorrect: o.formula === item.formula,
        }));
        return {
          badge: isN2F ? '化學式 · 中文→化學式' : '化學式 · 化學式→中文',
          prompt: isN2F ? item.nameZh : item.formula,
          promptIsFormula: !isN2F,
          correctText: isN2F ? item.formula : item.nameZh,
          options: opts,
          playerOptions: makePerPlayerBoards(opts),
        };
      };

      const qs = [];
      const shuffledEl = shuffleArray(curriculumElements);
      const shuffledFm = shuffleArray(COMMON_FORMULAS);
      let elIdx = 0;
      let fmIdx = 0;

      for (let i = 0; i < count; i++) {
        let t = selectedTopic;
        if (t === 'ALL') {
          const modes = ['S2N', 'N2S', 'F2N', 'N2F'];
          t = modes[i % modes.length];
        }
        if (t === 'S2N') qs.push(makeElemQ(shuffledEl[elIdx++ % shuffledEl.length], false));
        else if (t === 'N2S') qs.push(makeElemQ(shuffledEl[elIdx++ % shuffledEl.length], true));
        else if (t === 'F2N') qs.push(makeFormulaQ(shuffledFm[fmIdx++ % shuffledFm.length], false));
        else qs.push(makeFormulaQ(shuffledFm[fmIdx++ % shuffledFm.length], true));
      }
      return shuffleArray(qs);
    },
    [curriculumElements]
  );

  const startMatch = () => {
    const qs = buildQuestions(topic, totalQuestions);
    setQuestions(qs);
    setQIndex(0);
    setCurrentAnswers({});
    setRoundRevealed(false);
    setPlayers(
      Array.from({ length: playerCount }, (_, idx) => ({
        id: idx,
        name: playerNames[idx]?.trim() || PLAYER_THEMES[idx].name,
        theme: PLAYER_THEMES[idx],
        score: 0,
        correct: 0,
        streak: 0,
        totalTime: 0,
      }))
    );
    setCountdownNum(3);
    setPhase('countdown');
  };

  // Pre-match 3-2-1 countdown
  useEffect(() => {
    if (phase !== 'countdown') return;
    if (countdownNum <= 0) {
      setPhase('playing');
      setTimeLeft(QUESTION_TIME_LIMIT);
      qStartRef.current = performance.now();
      return;
    }
    const id = setTimeout(() => setCountdownNum((n) => n - 1), 650);
    return () => clearTimeout(id);
  }, [phase, countdownNum]);

  const revealAndScheduleNext = useCallback(() => {
    clearInterval(timerRef.current);
    setRoundRevealed(true);
  }, []);

  const goNextQuestion = useCallback(() => {
    clearTimeout(autoNextRef.current);
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setCurrentAnswers({});
      setRoundRevealed(false);
      setTimeLeft(QUESTION_TIME_LIMIT);
      qStartRef.current = performance.now();
    } else {
      setPhase('result');
    }
  }, [qIndex, questions.length]);

  // Question countdown timer (10s)
  useEffect(() => {
    if (phase !== 'playing' || roundRevealed) return;
    qStartRef.current = performance.now();
    timerRef.current = setInterval(() => {
      const elapsed = (performance.now() - qStartRef.current) / 1000;
      const rem = Math.max(0, QUESTION_TIME_LIMIT - elapsed);
      setTimeLeft(rem);
      if (rem <= 0) {
        revealAndScheduleNext();
      }
    }, 50);
    return () => clearInterval(timerRef.current);
  }, [phase, qIndex, roundRevealed, revealAndScheduleNext]);

  // Auto-advance 2.0s after round is revealed
  useEffect(() => {
    if (phase !== 'playing' || !roundRevealed) return;
    autoNextRef.current = setTimeout(() => {
      goNextQuestion();
    }, 2100);
    return () => clearTimeout(autoNextRef.current);
  }, [phase, roundRevealed, goNextQuestion]);

  // Player submits an answer (Knowledge-King scoring: base 100 + speed bonus up to 100 + streak bonus, final question x2!)
  const submitAnswer = useCallback(
    (pIdx, optIdx) => {
      if (phase !== 'playing' || roundRevealed) return;
      if (currentAnswers[pIdx] !== undefined) return;

      const q = questions[qIndex];
      const pOpts = q?.playerOptions?.[pIdx] || q?.options;
      const opt = pOpts?.[optIdx];
      if (!opt) return;

      const elapsed = Math.min(QUESTION_TIME_LIMIT, Math.max(0.1, (performance.now() - qStartRef.current) / 1000));
      const remaining = Math.max(0, QUESTION_TIME_LIMIT - elapsed);
      const isFinalDouble = qIndex === questions.length - 1;

      let delta = 0;
      setPlayers((prev) =>
        prev.map((p, idx) => {
          if (idx !== pIdx) return p;
          if (opt.isCorrect) {
            const newStreak = p.streak + 1;
            const speedBonus = Math.round((remaining / QUESTION_TIME_LIMIT) * 100);
            const streakBonus = newStreak >= 3 ? 20 : 0;
            const basePoints = 100 + speedBonus + streakBonus;
            delta = isFinalDouble ? basePoints * 2 : basePoints;
            return {
              ...p,
              score: p.score + delta,
              correct: p.correct + 1,
              streak: newStreak,
              totalTime: p.totalTime + elapsed,
            };
          } else {
            delta = 0;
            return { ...p, streak: 0, totalTime: p.totalTime + elapsed };
          }
        })
      );

      // Compute exact delta synchronously for display badge
      const pCur = players[pIdx];
      if (opt.isCorrect && pCur) {
        const speedBonus = Math.round((remaining / QUESTION_TIME_LIMIT) * 100);
        const streakBonus = pCur.streak + 1 >= 3 ? 20 : 0;
        const basePoints = 100 + speedBonus + streakBonus;
        delta = isFinalDouble ? basePoints * 2 : basePoints;
      }

      const nextAnswers = {
        ...currentAnswers,
        [pIdx]: { optIdx, correct: opt.isCorrect, delta, elapsed },
      };
      setCurrentAnswers(nextAnswers);

      // If all players have answered, reveal immediately!
      if (Object.keys(nextAnswers).length >= playerCount) {
        revealAndScheduleNext();
      }
    },
    [phase, roundRevealed, currentAnswers, questions, qIndex, players, playerCount, revealAndScheduleNext]
  );

  // Keyboard shortcuts for multiplayer on 1 keyboard (P1: Q/W/A/S, P2: U/I/J/K, P3: 1/2/4/5)
  useEffect(() => {
    if (phase !== 'playing' || roundRevealed) return;
    const onKey = (e) => {
      const k = e.key.toUpperCase();
      for (let p = 0; p < playerCount; p++) {
        const optIdx = PLAYER_THEMES[p].keys.indexOf(k);
        if (optIdx !== -1) {
          submitAnswer(p, optIdx);
          break;
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, roundRevealed, playerCount, submitAnswer]);

  /* --- 1. PK SETUP --- */
  if (phase === 'setup') {
    return (
      <div className="zp-card" style={{ maxWidth: 820, margin: '0 auto', padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: '#ea580c', marginBottom: 4 }}>
              <Zap size={14} /> 知識王計分規則 · 越快答對分數越高 · 最後一題雙倍逆轉 ×2
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 900 }}>多人 PK 對戰設定</h2>
          </div>
          <button className="zp-pill-btn" onClick={onBack}>
            <ArrowLeft size={14} /> 返回大廳
          </button>
        </div>

        {/* Player Count */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>對戰人數</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {[2, 3].map((cnt) => (
              <button
                key={cnt}
                type="button"
                onClick={() => setPlayerCount(cnt)}
                style={{
                  padding: '12px 16px',
                  borderRadius: 12,
                  border: playerCount === cnt ? '2px solid #4a8b4c' : '1px solid var(--border-subtle)',
                  background: playerCount === cnt ? '#4a8b4c' : 'var(--bg-surface)',
                  color: playerCount === cnt ? '#fff' : 'var(--text-primary)',
                  fontSize: 15,
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                }}
              >
                <Users size={17} /> {cnt} 人同場 PK
              </button>
            ))}
          </div>
        </div>

        {/* Player Names */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>參賽隊伍／玩家名稱</div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${playerCount}, 1fr)`, gap: 10 }}>
            {Array.from({ length: playerCount }, (_, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <input
                  value={playerNames[idx]}
                  maxLength={10}
                  onChange={(e) => {
                    const copy = [...playerNames];
                    copy[idx] = e.target.value;
                    setPlayerNames(copy);
                  }}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: `2px solid ${PLAYER_THEMES[idx].border}`,
                    background: 'var(--bg-input)',
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                />
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  觸控螢幕或鍵盤快捷鍵：{PLAYER_THEMES[idx].keys.join(' / ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Topic */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>比賽題庫</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TOPIC_OPTIONS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopic(t.id)}
                style={{
                  padding: '9px 14px',
                  borderRadius: 10,
                  border: topic === t.id ? '1.5px solid #4a8b4c' : '1px solid var(--border-subtle)',
                  background: topic === t.id ? '#4a8b4c' : 'var(--bg-surface)',
                  color: topic === t.id ? '#fff' : 'var(--text-primary)',
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Total Questions */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8 }}>比賽題數（最後一題雙倍分數 ×2）</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[7, 10, 15].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setTotalQuestions(n)}
                style={{
                  padding: '8px 20px',
                  borderRadius: 10,
                  border: totalQuestions === n ? '1.5px solid #4a8b4c' : '1px solid var(--border-subtle)',
                  background: totalQuestions === n ? '#4a8b4c' : 'var(--bg-surface)',
                  color: totalQuestions === n ? '#fff' : 'var(--text-primary)',
                  fontSize: 13.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {n} 題
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={startMatch}
          style={{
            marginTop: 4,
            padding: '14px 20px',
            borderRadius: 14,
            border: 'none',
            background: 'linear-gradient(135deg, #ea580c, #f59e0b)',
            color: '#fff',
            fontSize: 17,
            fontWeight: 900,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            boxShadow: '0 6px 20px rgba(234, 88, 12, 0.3)',
          }}
        >
          <Zap size={18} /> 開始知識王 PK 對決！
        </button>
      </div>
    );
  }

  /* --- 2. COUNTDOWN 3-2-1 --- */
  if (phase === 'countdown') {
    return (
      <div className="zp-card" style={{ maxWidth: 520, margin: '40px auto', padding: '64px 32px', textAlign: 'center' }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10 }}>
          準備搶答！答對越快分數越高
        </div>
        <div style={{ fontSize: 96, fontWeight: 900, color: '#ea580c', lineHeight: 1 }}>
          {countdownNum > 0 ? countdownNum : 'GO!'}
        </div>
      </div>
    );
  }

  /* --- 3. RESULT PODIUM --- */
  if (phase === 'result') {
    const ranked = [...players].sort((a, b) => b.score - a.score || a.totalTime - b.totalTime);
    return (
      <div className="zp-card" style={{ maxWidth: 760, margin: '0 auto', padding: 32, textAlign: 'center' }}>
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: '50%',
            background: '#fef3c7',
            color: '#d97706',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
          }}
        >
          <Crown size={34} />
        </div>
        <h2 style={{ fontSize: 28, fontWeight: 900 }}>
          🏆 冠軍：{ranked[0]?.name}！
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4, marginBottom: 24 }}>
          共 {questions.length} 題 · 依「答對＋速度加成＋決勝雙倍」總分排名
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
          {ranked.map((p, rankIdx) => (
            <div
              key={p.id}
              style={{
                padding: '16px 20px',
                borderRadius: 16,
                background: rankIdx === 0 ? '#fef9c3' : 'var(--bg-surface-subtle)',
                border: rankIdx === 0 ? '2px solid #eab308' : '1px solid var(--border-subtle)',
                color: rankIdx === 0 ? '#1f2937' : 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 22, fontWeight: 900, minWidth: 34 }}>
                  {rankIdx === 0 ? '🥇' : rankIdx === 1 ? '🥈' : '🥉'}
                </span>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: 18, fontWeight: 800, color: p.theme.accent }}>{p.name}</div>
                  <div style={{ fontSize: 12.5, opacity: 0.78 }}>
                    答對 {p.correct} / {questions.length} 題 · 平均耗時{' '}
                    {questions.length > 0 ? (p.totalTime / questions.length).toFixed(1) : '0.0'} 秒
                  </div>
                </div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>{p.score} 分</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          <button
            onClick={startMatch}
            style={{
              padding: '11px 24px',
              borderRadius: 12,
              border: 'none',
              background: '#4a8b4c',
              color: '#fff',
              fontSize: 15,
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <RotateCcw size={15} /> 再來一局
          </button>
          <button className="zp-pill-btn" onClick={() => setPhase('setup')}>
            重新設定對戰
          </button>
          <button className="zp-pill-btn" onClick={onBack}>
            返回大廳
          </button>
        </div>
      </div>
    );
  }

  /* --- 4. LIVE PK ARENA (Shared Question + 2P/3P Simultaneous Split Panels) --- */
  const q = questions[qIndex];
  if (!q) return null;
  const isFinalDouble = qIndex === questions.length - 1;
  const timePct = (timeLeft / QUESTION_TIME_LIMIT) * 100;

  return (
    <div style={{ maxWidth: 1380, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Top Scoreboard & Timer */}
      <div
        className="zp-card"
        style={{
          padding: '14px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <button className="zp-pill-btn" onClick={() => setPhase('setup')}>
            <ArrowLeft size={14} /> 結束對戰
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 800 }}>
              第 {qIndex + 1} / {questions.length} 題
            </span>
            {isFinalDouble && (
              <span
                style={{
                  padding: '4px 10px',
                  borderRadius: 999,
                  background: '#fef3c7',
                  color: '#b45309',
                  fontSize: 12,
                  fontWeight: 900,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                <Flame size={13} /> 決勝雙倍分數 ×2
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                fontSize: 18,
                fontWeight: 900,
                color: timeLeft <= 3 ? '#dc2626' : 'var(--text-primary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                minWidth: 74,
              }}
            >
              <Timer size={17} /> {timeLeft.toFixed(1)}s
            </span>
            {roundRevealed && (
              <button
                onClick={goNextQuestion}
                style={{
                  border: 'none',
                  background: '#4a8b4c',
                  color: '#fff',
                  padding: '6px 14px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                下一題 <FastForward size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Countdown Progress Bar */}
        <div style={{ height: 8, borderRadius: 999, background: 'var(--bg-pill-track)', overflow: 'hidden' }}>
          <div
            style={{
              width: `${timePct}%`,
              height: '100%',
              background: timeLeft <= 3 ? '#ef4444' : timeLeft <= 6 ? '#f59e0b' : '#22c55e',
              transition: 'width 0.05s linear',
            }}
          />
        </div>
      </div>

      {/* Shared Central Question Banner */}
      <div
        className="zp-card"
        style={{
          padding: '20px 28px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-muted)' }}>{q.badge}</span>
        <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: '0.02em', lineHeight: 1.15 }}>
          {q.promptIsFormula ? <ChemFormula text={q.prompt} /> : q.prompt}
        </div>
        {roundRevealed && (
          <div style={{ fontSize: 15, fontWeight: 800, color: '#16a34a', marginTop: 4 }}>
            正確答案：{q.options.find((o) => o.isCorrect)?.isFormula ? <ChemFormula text={q.correctText} /> : q.correctText}
          </div>
        )}
      </div>

      {/* 2-Column or 3-Column Simultaneous Player Zones */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${playerCount}, minmax(0, 1fr))`,
          gap: 14,
        }}
      >
        {players.map((p, pIdx) => {
          const ans = currentAnswers[pIdx];
          const locked = ans !== undefined || roundRevealed;
          return (
            <div
              key={p.id}
              className="zp-card"
              style={{
                padding: 16,
                borderTop: `4px solid ${p.theme.accent}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {/* Player Header & Live Score */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 900, color: p.theme.accent }}>{p.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                    {p.streak >= 2 ? `🔥 ${p.streak} 連擊` : `快捷鍵：${p.theme.keys.join('/')}`}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 24, fontWeight: 900 }}>{p.score}</div>
                  {roundRevealed && ans && (
                    <div style={{ fontSize: 12, fontWeight: 800, color: ans.correct ? '#16a34a' : '#dc2626' }}>
                      {ans.correct ? `+${ans.delta} 分 (${ans.elapsed.toFixed(1)}s)` : `答錯 (${ans.elapsed.toFixed(1)}s)`}
                    </div>
                  )}
                  {!roundRevealed && ans && (
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-primary)' }}>
                      已作答 ({ans.elapsed.toFixed(1)}s)
                    </div>
                  )}
                </div>
              </div>

              {/* 4 Answer Buttons per Player (Independently shuffled board + frosted anti-peek lock curtain) */}
              <div style={{ position: 'relative' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
                  {(q.playerOptions?.[pIdx] || q.options).map((opt, optIdx) => {
                    const isPicked = ans?.optIdx === optIdx;
                    let bg = 'var(--bg-surface-subtle)';
                    let border = 'var(--border-subtle)';
                    let textCol = 'var(--text-primary)';

                    if (roundRevealed) {
                      if (opt.isCorrect) {
                        bg = '#dcfce7';
                        border = '#22c55e';
                        textCol = '#14532d';
                      } else if (isPicked) {
                        bg = '#fee2e2';
                        border = '#ef4444';
                        textCol = '#7f1d1d';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        disabled={locked}
                        onClick={() => submitAnswer(pIdx, optIdx)}
                        style={{
                          position: 'relative',
                          padding: '15px 10px',
                          borderRadius: 13,
                          border: `2px solid ${border}`,
                          background: bg,
                          color: textCol,
                          fontSize: playerCount === 3 ? 17 : 20,
                          fontWeight: 800,
                          cursor: locked ? 'default' : 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 6,
                          minHeight: 62,
                          transition: 'all 0.12s ease',
                        }}
                      >
                        <span
                          style={{
                            position: 'absolute',
                            top: 4,
                            left: 7,
                            fontSize: 10,
                            fontWeight: 700,
                            opacity: 0.45,
                          }}
                        >
                          {p.theme.keys[optIdx]}
                        </span>
                        <span>{opt.isFormula ? <ChemFormula text={opt.label} /> : opt.label}</span>
                        {roundRevealed && opt.isCorrect && <CheckCircle2 size={16} color="#16a34a" />}
                        {roundRevealed && isPicked && !opt.isCorrect && <XCircle size={16} color="#dc2626" />}
                      </button>
                    );
                  })}
                </div>

                {/* Frosted Privacy Lock Overlay until all players finish */}
                {!roundRevealed && ans && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 14,
                      background: 'color-mix(in srgb, var(--bg-surface) 88%, transparent)',
                      backdropFilter: 'blur(8px)',
                      border: `2px dashed ${p.theme.border}`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 5,
                      zIndex: 5,
                    }}
                  >
                    <Lock size={22} color={p.theme.accent} />
                    <div style={{ fontSize: 15, fontWeight: 900, color: p.theme.accent }}>
                      已鎖定作答（{ans.elapsed.toFixed(1)}s）
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>
                      等待其他隊伍作答後同步揭曉...
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
