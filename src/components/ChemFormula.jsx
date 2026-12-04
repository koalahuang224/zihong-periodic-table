import React from 'react';

/**
 * Renders chemical formulas, ions, and full chemical equations with accurate
 * HTML <sub> subscripts and <sup> superscripts.
 *
 * Examples:
 * - "Al2(SO4)3" -> Al₂(SO₄)₃
 * - "CuSO4·5H2O" -> CuSO₄·5H₂O (keeps hydrate coefficient 5 normal, 2 subscript)
 * - "C3H8 + 5 O2 -> 3 CO2 + 4 H2O" -> C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O
 * - "SO4^2-" -> SO₄²⁻
 * - "Fe^3+" -> Fe³⁺
 */
export function ChemFormula({ text, className, style }) {
  if (!text) return null;
  const normalized = String(text).replace(/->|=>/g, '→');

  // Split into tokens preserving spaces, +, →, =, __
  const tokens = normalized.split(/(\s+|\+|→|=|__)/);

  return (
    <span className={className} style={style}>
      {tokens.map((tok, idx) => {
        if (!tok) return null;
        if (/^(\s+|\+|→|=|__)$/.test(tok)) {
          return <React.Fragment key={idx}>{tok}</React.Fragment>;
        }
        return <React.Fragment key={idx}>{renderSpecies(tok)}</React.Fragment>;
      })}
    </span>
  );
}

function renderSpecies(species) {
  // Handle dot hydrates like CuSO4·5H2O
  if (species.includes('·')) {
    const parts = species.split('·');
    return parts.map((p, i) => (
      <React.Fragment key={i}>
        {i > 0 && '·'}
        {renderSingleSpecies(p)}
      </React.Fragment>
    ));
  }
  return renderSingleSpecies(species);
}

function renderSingleSpecies(str) {
  // Pure number (e.g. standalone stoichiometric coefficient)
  if (/^\d+$/.test(str)) return str;

  // Separate explicit superscript charge via ^ (e.g. SO4^2-, NH4^+, Fe^3+)
  const [body, charge] = str.split('^');

  // Leading stoichiometric coefficient attached to formula (e.g. 5H2O)
  const leadMatch = body.match(/^(\d+)(.+)$/);
  const leadCoef = leadMatch ? leadMatch[1] : '';
  const core = leadMatch ? leadMatch[2] : body;

  // Format digits immediately following an element symbol or closing paren/bracket as <sub>
  const nodes = [];
  if (leadCoef) nodes.push(<React.Fragment key="coef">{leadCoef}</React.Fragment>);

  const regex = /([A-Za-z\)\]])(\d+)/g;
  let lastIdx = 0;
  let match;
  let k = 0;

  while ((match = regex.exec(core)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(<React.Fragment key={`t-${k++}`}>{core.slice(lastIdx, match.index)}</React.Fragment>);
    }
    nodes.push(<React.Fragment key={`c-${k++}`}>{match[1]}</React.Fragment>);
    nodes.push(
      <sub key={`s-${k++}`} style={{ fontSize: '0.72em', lineHeight: 0, verticalAlign: '-0.22em' }}>
        {match[2]}
      </sub>
    );
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < core.length) {
    nodes.push(<React.Fragment key={`end-${k++}`}>{core.slice(lastIdx)}</React.Fragment>);
  }

  if (charge) {
    nodes.push(
      <sup key="sup" style={{ fontSize: '0.72em', lineHeight: 0, verticalAlign: '0.45em', marginLeft: 1 }}>
        {charge}
      </sup>
    );
  }

  return nodes;
}

export default ChemFormula;
