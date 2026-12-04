import { ELEMENT_BY_SYMBOL } from '../data/elements.js';

/**
 * Parse a chemical formula (supports parentheses, brackets, and dot hydrates like CuSO4·5H2O)
 * Returns { counts: { Symbol: number }, error?: string }
 */
export function parseFormula(raw) {
  const cleaned = raw.trim().replace(/\s+/g, '');
  if (!cleaned) return { counts: {}, error: '請輸入化學式' };

  const parts = cleaned.split(/[·.*]/);
  const totalCounts = {};

  for (const part of parts) {
    if (!part) continue;
    let multiplier = 1;
    let subFormula = part;
    const leadMatch = part.match(/^(\d+)(.+)$/);
    if (leadMatch) {
      multiplier = parseInt(leadMatch[1], 10);
      subFormula = leadMatch[2];
    }
    const res = parseSingleFormula(subFormula);
    if (res.error) return res;
    for (const [el, cnt] of Object.entries(res.counts)) {
      totalCounts[el] = (totalCounts[el] || 0) + cnt * multiplier;
    }
  }

  if (Object.keys(totalCounts).length === 0) {
    return { counts: {}, error: '無法識別有效的元素符號' };
  }
  return { counts: totalCounts };
}

function parseSingleFormula(str) {
  const stack = [{}];
  let i = 0;

  while (i < str.length) {
    const ch = str[i];
    if (ch === '(' || ch === '[') {
      stack.push({});
      i++;
    } else if (ch === ')' || ch === ']') {
      if (stack.length <= 1) return { counts: {}, error: '括號未正確配對' };
      i++;
      let numStr = '';
      while (i < str.length && /\d/.test(str[i])) {
        numStr += str[i++];
      }
      const mult = numStr ? parseInt(numStr, 10) : 1;
      const top = stack.pop();
      const target = stack[stack.length - 1];
      for (const [el, cnt] of Object.entries(top)) {
        target[el] = (target[el] || 0) + cnt * mult;
      }
    } else if (/[A-Z]/.test(ch)) {
      let sym = ch;
      i++;
      while (i < str.length && /[a-z]/.test(str[i])) {
        sym += str[i++];
      }
      if (!ELEMENT_BY_SYMBOL[sym]) {
        return { counts: {}, error: `未知的元素符號：${sym}` };
      }
      let numStr = '';
      while (i < str.length && /\d/.test(str[i])) {
        numStr += str[i++];
      }
      const cnt = numStr ? parseInt(numStr, 10) : 1;
      const target = stack[stack.length - 1];
      target[sym] = (target[sym] || 0) + cnt;
    } else {
      return { counts: {}, error: `不合法字元：「${ch}」` };
    }
  }

  if (stack.length !== 1) return { counts: {}, error: '括號未閉合' };
  return { counts: stack[0] };
}

export function calculateMolarMass(formula) {
  const { counts, error } = parseFormula(formula);
  if (error) return { error };

  let totalMass = 0;
  const breakdown = [];

  for (const [sym, count] of Object.entries(counts)) {
    const el = ELEMENT_BY_SYMBOL[sym];
    const subtotal = el.mass * count;
    totalMass += subtotal;
    breakdown.push({
      symbol: sym,
      nameZh: el.nameZh,
      atomicMass: el.mass,
      count,
      subtotal,
      category: el.category,
    });
  }

  breakdown.forEach((b) => {
    b.percent = totalMass > 0 ? (b.subtotal / totalMass) * 100 : 0;
  });

  return { totalMass, breakdown };
}

// Exact rational arithmetic helpers for chemical equation balancing
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a || 1;
}

function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

class Frac {
  constructor(n, d = 1) {
    if (d === 0) throw new Error('Division by zero');
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    this.n = n / g;
    this.d = d / g;
  }
  add(o) { return new Frac(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { return new Frac(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { return new Frac(this.n * o.n, this.d * o.d); }
  div(o) { return new Frac(this.n * o.d, this.d * o.n); }
  neg() { return new Frac(-this.n, this.d); }
  isZero() { return this.n === 0; }
}

/**
 * Balance a chemical equation like "Fe + O2 -> Fe2O3" or "C3H8 + O2 = CO2 + H2O"
 */
export function balanceEquation(rawInput) {
  const normalized = rawInput.replace(/->|=>|→|=/g, '=');
  const sides = normalized.split('=');
  if (sides.length !== 2) {
    return { error: '請使用「->」或「=」分隔反應物與生成物，例如：Fe + O2 -> Fe2O3' };
  }

  const parseSide = (sideStr) =>
    sideStr
      .split('+')
      .map((s) => s.trim().replace(/^\d+/, '').trim())
      .filter(Boolean);

  const reactants = parseSide(sides[0]);
  const products = parseSide(sides[1]);

  if (reactants.length === 0 || products.length === 0) {
    return { error: '反應物與生成物皆不可為空' };
  }

  const allSpecies = [...reactants, ...products];
  const parsedSpecies = [];
  const elementSet = new Set();

  for (const sp of allSpecies) {
    const res = parseFormula(sp);
    if (res.error) return { error: `化學式「${sp}」錯誤：${res.error}` };
    parsedSpecies.push(res.counts);
    Object.keys(res.counts).forEach((el) => elementSet.add(el));
  }

  const elements = Array.from(elementSet);
  const numRows = elements.length;
  const numCols = allSpecies.length;

  // Build matrix A where reactants are +, products are -
  const mat = elements.map((el) =>
    parsedSpecies.map((counts, colIdx) => {
      const val = counts[el] || 0;
      return new Frac(colIdx < reactants.length ? val : -val, 1);
    })
  );

  // Reduced Row Echelon Form (RREF)
  let pivotRow = 0;
  const pivotCols = [];
  for (let col = 0; col < numCols && pivotRow < numRows; col++) {
    let sel = pivotRow;
    while (sel < numRows && mat[sel][col].isZero()) sel++;
    if (sel === numRows) continue;

    [mat[pivotRow], mat[sel]] = [mat[sel], mat[pivotRow]];
    const pivVal = mat[pivotRow][col];
    for (let j = col; j < numCols; j++) {
      mat[pivotRow][j] = mat[pivotRow][j].div(pivVal);
    }
    for (let r = 0; r < numRows; r++) {
      if (r !== pivotRow && !mat[r][col].isZero()) {
        const factor = mat[r][col];
        for (let j = col; j < numCols; j++) {
          mat[r][j] = mat[r][j].sub(factor.mul(mat[pivotRow][j]));
        }
      }
    }
    pivotCols.push(col);
    pivotRow++;
  }

  const freeCols = [];
  for (let c = 0; c < numCols; c++) {
    if (!pivotCols.includes(c)) freeCols.push(c);
  }

  if (freeCols.length === 0) {
    return { error: '此方程式無非零整數平衡解，請檢查左右兩側的元素是否一致' };
  }

  // Set first free variable to 1 (and any others to 1)
  const sol = Array.from({ length: numCols }, () => new Frac(0, 1));
  freeCols.forEach((fc) => { sol[fc] = new Frac(1, 1); });

  for (let i = pivotCols.length - 1; i >= 0; i--) {
    const pCol = pivotCols[i];
    let sum = new Frac(0, 1);
    for (const fc of freeCols) {
      sum = sum.add(mat[i][fc].mul(sol[fc]));
    }
    sol[pCol] = sum.neg();
  }

  // Convert rational vector to smallest positive integers
  let commonDen = 1;
  sol.forEach((f) => { commonDen = lcm(commonDen, f.d); });
  let ints = sol.map((f) => (f.n * commonDen) / f.d);

  if (ints.some((x) => x <= 0)) {
    // Try negating
    if (ints.every((x) => x < 0)) ints = ints.map((x) => -x);
    else return { error: '無法求得全正係數，請確認方程式的反應物與生成物是否合理' };
  }

  let g = ints[0];
  for (let i = 1; i < ints.length; i++) g = gcd(g, ints[i]);
  ints = ints.map((x) => x / g);

  const rCoefs = ints.slice(0, reactants.length);
  const pCoefs = ints.slice(reactants.length);

  // Atom count check
  const atomCheck = elements.map((el) => {
    const left = reactants.reduce((acc, _, i) => acc + (parsedSpecies[i][el] || 0) * rCoefs[i], 0);
    const right = products.reduce(
      (acc, _, i) => acc + (parsedSpecies[reactants.length + i][el] || 0) * pCoefs[i],
      0
    );
    return { el, left, right, balanced: left === right };
  });

  return {
    reactants: reactants.map((f, i) => ({ formula: f, coef: rCoefs[i] })),
    products: products.map((f, i) => ({ formula: f, coef: pCoefs[i] })),
    atomCheck,
  };
}

export function formatFormulaHtml(formula) {
  return formula.replace(/(\d+)/g, '<sub>$1</sub>');
}
