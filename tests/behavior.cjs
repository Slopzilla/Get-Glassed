'use strict';
// Executable behavioral checks for Get Glassed! v2.2.10 queued-prompt glass and retained v2.2.9 controls/finish.
// Dependency-free (Node built-ins only). Complements tests/run.cjs:
//   * production CSS is parsed and cascaded against simulated DOM / OS media,
//   * runtime code is captured from the built client and executed with fake
//     DOM, timers, storage and IO where the browser is unavailable.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { expandCss } = require('../src/host-selectors.cjs');

const root = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const schema = require('../src/schema.cjs');
const tests = [];
function test(group, name, fn) { tests.push({ group, name, fn }); }

// ===========================================================================
// 1. Minimal deterministic CSS parser + cascade evaluator
// ===========================================================================
// This is NOT a browser layout engine. It parses the real expanded production
// stylesheet into rules, matches the selectors needed for the accessibility
// surfaces, evaluates @media against a simulated OS preference, applies CSS
// importance / specificity / source order and resolves var() chains from
// inherited custom properties (including runtime inline styles on :root).

function stripCssComments(source) { return source.replace(/\/\*[\s\S]*?\*\//g, ''); }

function splitTopLevel(text, separator) {
  const parts = [];
  let start = 0; let parens = 0; let brackets = 0; let quote = null;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      if (ch === '\\') { i += 1; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '\\') { i += 1; continue; }
    if (ch === '(') parens += 1;
    else if (ch === ')') parens = Math.max(0, parens - 1);
    else if (ch === '[') brackets += 1;
    else if (ch === ']') brackets = Math.max(0, brackets - 1);
    else if (ch === separator && parens === 0 && brackets === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(text.slice(start));
  return parts;
}

function findBlockEnd(text, openIndex) {
  let depth = 0; let quote = null;
  for (let i = openIndex; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) {
      if (ch === '\\') { i += 1; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; continue; }
    if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  throw new Error('Unbalanced CSS block');
}

function parseDeclarations(body) {
  const declarations = [];
  for (const rawPart of splitTopLevel(body, ';')) {
    const part = rawPart.trim();
    if (!part || part.startsWith('@')) continue;
    let colon = -1; let parens = 0; let quote = null;
    for (let i = 0; i < part.length; i += 1) {
      const ch = part[i];
      if (quote) { if (ch === quote) quote = null; continue; }
      if (ch === '"' || ch === "'") { quote = ch; continue; }
      if (ch === '(') parens += 1;
      else if (ch === ')') parens -= 1;
      else if (ch === ':' && parens === 0) { colon = i; break; }
    }
    if (colon <= 0) continue;
    const rawProp = part.slice(0, colon).trim();
    if (!/^[-A-Za-z_][\w-]*$/.test(rawProp)) continue;
    const prop = rawProp.startsWith('--') ? rawProp : rawProp.toLowerCase();
    let value = part.slice(colon + 1).trim();
    let important = false;
    const bang = value.match(/!\s*important\s*$/i);
    if (bang) { important = true; value = value.slice(0, bang.index).trim(); }
    if (value !== '') declarations.push({ prop, value, important });
  }
  return declarations;
}

function parseCompound(text, inheritedPseudo) {
  const tokens = [];
  let pseudo = inheritedPseudo || null;
  let i = 0;
  const n = text.length;
  const readIdent = () => {
    let out = '';
    while (i < n) {
      const ch = text[i];
      if (ch === '\\' && i + 1 < n) { out += text[i + 1]; i += 2; continue; }
      if (/[A-Za-z0-9_-]/.test(ch) || ch.charCodeAt(0) > 127) { out += ch; i += 1; continue; }
      break;
    }
    return out;
  };
  while (i < n) {
    const ch = text[i];
    if (/\s/.test(ch)) { i += 1; continue; }
    if (ch === '*') { tokens.push({ type: 'universal' }); i += 1; continue; }
    if (ch === '#') { i += 1; tokens.push({ type: 'id', name: readIdent() }); continue; }
    if (ch === '.') { i += 1; tokens.push({ type: 'class', name: readIdent() }); continue; }
    if (ch === '[') {
      let depth = 0; let quote = null; let j = i;
      for (; j < n; j += 1) {
        const c = text[j];
        if (quote) { if (c === '\\') j += 1; else if (c === quote) quote = null; continue; }
        if (c === '"' || c === "'") { quote = c; continue; }
        if (c === '[') depth += 1;
        else if (c === ']') { depth -= 1; if (depth === 0) break; }
      }
      const raw = text.slice(i + 1, j);
      let m = raw.match(/^\s*([^\s~|^$*=]+)\s*(?:([~|^$*]?=)\s*(?:"([^"]*)"|'([^']*)'|([^\s\]]+))(?:\s+([iIsS]))?)?\s*$/);
      if (m) {
        tokens.push({
          type: 'attr', name: m[1], operator: m[2] || null,
          value: m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : m[5] !== undefined ? m[5] : null,
        });
      } else {
        tokens.push({ type: 'never' });
      }
      i = j + 1;
      continue;
    }
    if (ch === ':') {
      let double = text[i + 1] === ':';
      i += double ? 2 : 1;
      const name = readIdent().toLowerCase();
      let args = null;
      if (text[i] === '(') {
        let depth = 0; let quote = null; let j = i;
        for (; j < n; j += 1) {
          const c = text[j];
          if (quote) { if (c === '\\') j += 1; else if (c === quote) quote = null; continue; }
          if (c === '"' || c === "'") { quote = c; continue; }
          if (c === '(') depth += 1;
          else if (c === ')') { depth -= 1; if (depth === 0) break; }
        }
        args = text.slice(i + 1, j);
        i = j + 1;
      }
      if (double || ['before', 'after', 'first-line', 'first-letter'].includes(name)) {
        pseudo = `::${name}`;
      } else {
        tokens.push({ type: 'pseudo', name, args });
      }
      continue;
    }
    if (/[A-Za-z_\\]/.test(ch) || ch.charCodeAt(0) > 127) {
      const name = readIdent();
      if (name) tokens.push({ type: 'type', name: name.toLowerCase() });
      continue;
    }
    // Unknown punctuation: make the compound unmatchable instead of guessing.
    tokens.push({ type: 'never' });
    i += 1;
  }
  return { tokens, pseudo };
}

function addSpec(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
function maxSpec(list) {
  let best = [0, 0, 0];
  for (const spec of list) {
    for (let k = 0; k < 3; k += 1) {
      if (spec[k] > best[k]) { best = spec.slice(); break; }
      if (spec[k] < best[k]) break;
    }
  }
  return best;
}

function parseSelector(selectorText) {
  let text = selectorText.trim();
  // Relative :has() arguments may begin with a combinator. The descendant
  // form is the only one used by the checked surfaces.
  const leadingChild = text.startsWith('>');
  text = text.replace(/^[>+~]\s*/, '');
  const parts = [];
  let buf = ''; let hadSpace = false; let quote = null; let parens = 0; let brackets = 0;
  const endBuf = () => { if (buf) { parts.push({ type: 'compound', text: buf }); buf = ''; hadSpace = false; } };
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (quote) { buf += ch; if (ch === '\\') { buf += text[i + 1] || ''; i += 1; } else if (ch === quote) quote = null; continue; }
    if (ch === '"' || ch === "'") { buf += ch; quote = ch; continue; }
    if (ch === '\\') { buf += ch + (text[i + 1] || ''); i += 1; continue; }
    if (ch === '(') parens += 1;
    else if (ch === ')') parens -= 1;
    else if (ch === '[') brackets += 1;
    else if (ch === ']') brackets -= 1;
    if (parens === 0 && brackets === 0 && /\s/.test(ch)) {
      endBuf();
      if (parts.length && parts[parts.length - 1].type === 'compound') hadSpace = true;
      continue;
    }
    if (parens === 0 && brackets === 0 && (ch === '>' || ch === '+' || ch === '~')) {
      endBuf(); hadSpace = false;
      parts.push({ type: 'comb', text: ch });
      continue;
    }
    if (!buf && hadSpace && parts.length && parts[parts.length - 1].type === 'compound') {
      parts.push({ type: 'comb', text: ' ' });
      hadSpace = false;
    }
    buf += ch;
  }
  endBuf();
  const compounds = []; const combinators = [];
  for (const part of parts) {
    if (part.type === 'compound') {
      if (combinators.length === compounds.length && compounds.length > 0) combinators.push(' ');
      compounds.push(parseCompound(part.text, null));
    } else if (part.type === 'comb') {
      if (combinators.length < compounds.length) combinators.push(part.text);
      else combinators[combinators.length - 1] = part.text;
    }
  }
  // :has() is parsed as a descendant-scoped relative selector.
  function specificity() {
    let total = [0, 0, 0];
    for (let c = 0; c < compounds.length; c += 1) {
      const compound = compounds[c];
      let spec = [0, 0, 0];
      for (const token of compound.tokens) {
        if (token.type === 'id') spec[0] += 1;
        else if (token.type === 'class' || token.type === 'attr') spec[1] += 1;
        else if (token.type === 'type') spec[2] += 1;
        else if (token.type === 'pseudo') {
          if (token.name === 'where') continue;
          if (token.name === 'is' || token.name === 'not' || token.name === 'has') {
            const nested = splitTopLevel(token.args || '', ',').map((s) => parseSelector(s).specificity);
            spec = addSpec(spec, maxSpec(nested));
          } else spec[1] += 1;
        }
      }
      if (compound.pseudo) spec[2] += 1;
      total = addSpec(total, spec);
    }
    return total;
  }
  const ast = { compounds, combinators, specificity: specificity(), leadingChild };
  // Cache child selector ASTs for functional pseudo classes.
  for (const compound of compounds) {
    for (const token of compound.tokens) {
      if (token.type === 'pseudo' && token.args !== null && ['is', 'where', 'not', 'has'].includes(token.name)) {
        token.parsed = splitTopLevel(token.args, ',').map((s) => parseSelector(s)).filter((a) => a.compounds.length > 0);
      }
    }
  }
  return ast;
}

function parseStylesheet(source) {
  const css = stripCssComments(source);
  const rules = [];
  let order = 0;
  function parseList(text, media) {
    let i = 0;
    const n = text.length;
    while (i < n) {
      while (i < n && /[\s;]/.test(text[i])) i += 1;
      if (i >= n) break;
      if (text[i] === '@') {
        let j = i;
        while (j < n && text[j] !== '{' && text[j] !== ';') j += 1;
        if (j >= n) break;
        if (text[j] === ';') { i = j + 1; continue; }
        const prelude = text.slice(i, j).trim();
        const end = findBlockEnd(text, j);
        const body = text.slice(j + 1, end);
        if (/^@media\b/i.test(prelude)) {
          parseList(body, media.concat(prelude.replace(/^@media\b/i, '').trim()));
        }
        // @keyframes and other at-rules do not contribute declaration candidates.
        i = end + 1;
        continue;
      }
      const brace = text.indexOf('{', i);
      if (brace < 0) break;
      const selectorText = text.slice(i, brace).trim();
      const end = findBlockEnd(text, brace);
      const declarations = parseDeclarations(text.slice(brace + 1, end));
      for (const one of splitTopLevel(selectorText, ',')) {
        const trimmed = one.trim();
        if (!trimmed || !declarations.length) continue;
        const ast = parseSelector(trimmed);
        if (!ast.compounds.length) continue;
        for (let d = 0; d < declarations.length; d += 1) {
          declarations[d].order = order + d / (declarations.length + 1);
        }
        rules.push({ selector: trimmed, ast, declarations: declarations.map((d) => ({ ...d })), media });
        order += 1;
      }
      i = end + 1;
    }
  }
  parseList(css, []);
  return { rules, css };
}

function mediaMatches(condition, media) {
  return splitTopLevel(condition, ',').some((query) => {
    const features = query.split(/\s+and\s+/i);
    return features.every((rawFeature) => {
      const feature = rawFeature.trim();
      const m = feature.match(/^\(\s*([\w-]+)\s*(?::\s*([^)]+?))?\s*\)$/);
      if (!m) return feature === 'all' || feature === 'screen';
      const name = m[1].toLowerCase();
      const expected = (m[2] || '').trim().toLowerCase();
      switch (name) {
        case 'prefers-reduced-transparency': return media.transparency === (expected === 'reduce' ? 'reduce' : 'no-preference');
        case 'prefers-reduced-motion': return media.motion === (expected === 'reduce' ? 'reduce' : 'no-preference');
        case 'hover': return media.hover === expected;
        case 'pointer': return media.pointer === expected;
        case 'max-width': return media.width <= Number.parseFloat(expected);
        case 'min-width': return media.width >= Number.parseFloat(expected);
        default: return false;
      }
    });
  });
}

function attrString(element, name) {
  if (name === 'class') return element.classes.join(' ');
  return Object.prototype.hasOwnProperty.call(element.attrs, name) ? String(element.attrs[name]) : null;
}

function elementChildren(element) { return element.children || []; }
function descendants(element, out = []) {
  for (const child of elementChildren(element)) { out.push(child); descendants(child, out); }
  return out;
}

function matchAttr(token, element) {
  const actual = attrString(element, token.name);
  if (actual === null) return false;
  if (!token.operator) return true;
  // Plugin selectors target data-* / ARIA / class values, which are matched
  // case-sensitively (e.g. data-gg-workbench-maximized="true" must not match
  // "TRUE"). Attribute names themselves are already lowercase.
  const expected = token.value == null ? '' : String(token.value);
  switch (token.operator) {
    case '=': return actual === expected;
    case '~=': return actual.split(/\s+/).includes(expected);
    case '|=': return actual === expected || actual.startsWith(`${expected}-`);
    case '^=': return actual.startsWith(expected);
    case '$=': return actual.endsWith(expected);
    case '*=': return actual.includes(expected);
    default: return false;
  }
}

function matchCompound(compound, element, pseudo, env) {
  if (!element) return false;
  if (compound.pseudo !== (pseudo || null)) return false;
  for (const token of compound.tokens) {
    switch (token.type) {
      case 'universal': break;
      case 'never': return false;
      case 'type': if ((element.tag || '').toLowerCase() !== token.name) return false; break;
      case 'id': if (element.id !== token.name) return false; break;
      case 'class': if (!element.classes.includes(token.name)) return false; break;
      case 'attr': if (!matchAttr(token, element)) return false; break;
      case 'pseudo': {
        const name = token.name;
        const nestedEnv = env.pseudo ? { ...env, pseudo: null } : env;
        if (name === 'root') { if (element.tag !== 'html') return false; }
        else if (name === 'not') { if (token.parsed.some((ast) => matchComplex(ast, element, nestedEnv))) return false; }
        else if (name === 'is' || name === 'where') { if (!token.parsed.some((ast) => matchComplex(ast, element, nestedEnv))) return false; }
        else if (name === 'has') {
          let ok = false;
          for (const ast of token.parsed) {
            const pool = ast.leadingChild ? (element.children || []) : descendants(element);
            for (const candidate of pool) {
              if (matchComplex(ast, candidate, nestedEnv)) { ok = true; break; }
            }
            if (ok) break;
          }
          if (!ok) return false;
        } else if (name === 'first-child') { if (!element.parent || element.parent.children[0] !== element) return false; }
        else if (name === 'last-child') { if (!element.parent || element.parent.children[element.parent.children.length - 1] !== element) return false; }
        else if (name === 'only-child') { if (!element.parent || element.parent.children.length !== 1) return false; }
        else if (name === 'empty') { if (element.children && element.children.length) return false; }
        else if (name === 'scope') { if (element !== env.scope) return false; }
        else if (env.states && env.states.has(name)) { /* simulated dynamic state matches */ }
        else return false;
        break;
      }
      default: return false;
    }
  }
  return true;
}

function matchComplex(ast, element, env) {
  const { compounds, combinators } = ast;
  const last = compounds.length - 1;
  const rec = (index, node) => {
    const pseudo = index === last ? (env.pseudo || null) : null;
    if (index !== last && compounds[index].pseudo) return false;
    if (!matchCompound(compounds[index], node, pseudo, env)) return false;
    if (index === 0) return true;
    const comb = combinators[index - 1] || ' ';
    if (comb === '>') return node.parent ? rec(index - 1, node.parent) : false;
    if (comb === ' ') {
      let parent = node.parent;
      while (parent) { if (rec(index - 1, parent)) return true; parent = parent.parent; }
      return false;
    }
    if (!node.parent) return false;
    const siblings = node.parent.children || [];
    const at = siblings.indexOf(node);
    if (comb === '+') return at > 0 ? rec(index - 1, siblings[at - 1]) : false;
    if (comb === '~') { for (let s = at - 1; s >= 0; s -= 1) if (rec(index - 1, siblings[s])) return true; return false; }
    return false;
  };
  return rec(last, element);
}

function beats(candidate, incumbent) {
  if (!incumbent) return true;
  if (candidate.important !== incumbent.important) return candidate.important;
  for (let k = 0; k < 3; k += 1) {
    if (candidate.spec[k] !== incumbent.spec[k]) return candidate.spec[k] > incumbent.spec[k];
  }
  return candidate.order > incumbent.order;
}

function makeEvaluator(model) {
  function winnersFor(element, pseudo, env) {
    const key = pseudo || '';
    const cache = element.__ggWinners || (element.__ggWinners = new Map());
    const mediaKey = JSON.stringify(env.media) + (env.states ? [...env.states].join(',') : '');
    const cacheKey = `${key}|${mediaKey}`;
    if (cache.has(cacheKey)) return cache.get(cacheKey);
    const winners = new Map();
    const matchEnv = { media: env.media, states: env.states, pseudo: pseudo || null, scope: env.scope || null };
    for (const rule of model.rules) {
      if (rule.media.length && !rule.media.every((condition) => mediaMatches(condition, env.media))) continue;
      if (!matchComplex(rule.ast, element, matchEnv)) continue;
      for (const decl of rule.declarations) {
        const candidate = { value: decl.value, important: decl.important, spec: rule.ast.specificity, order: decl.order, selector: rule.selector };
        if (beats(candidate, winners.get(decl.prop))) winners.set(decl.prop, candidate);
      }
    }
    if (!pseudo && element.inline) {
      for (const [prop, raw] of Object.entries(element.inline)) {
        const value = typeof raw === 'string' ? raw : raw.value;
        const important = typeof raw === 'object' && raw ? raw.important === true : false;
        const candidate = { value, important, spec: [1, 0, 0], order: Number.MAX_SAFE_INTEGER, selector: '[inline]' };
        if (beats(candidate, winners.get(prop))) winners.set(prop, candidate);
      }
    }
    cache.set(cacheKey, winners);
    return winners;
  }

  function lookupCustom(element, name, env) {
    let node = element;
    while (node) {
      const winner = winnersFor(node, null, env).get(name);
      if (winner) return { raw: winner.value, owner: node };
      node = node.parent;
    }
    return null;
  }

  function substitute(value, element, env, depth) {
    if (depth > 24 || typeof value !== 'string' || !value.includes('var(')) return value;
    let out = ''; let i = 0;
    while (i < value.length) {
      const start = value.indexOf('var(', i);
      if (start < 0) { out += value.slice(i); break; }
      out += value.slice(i, start);
      let level = 0; let end = -1; let quote = null;
      for (let j = start + 3; j < value.length; j += 1) {
        const ch = value[j];
        if (quote) { if (ch === quote) quote = null; continue; }
        if (ch === '"' || ch === "'") { quote = ch; continue; }
        if (ch === '(') level += 1;
        else if (ch === ')') { level -= 1; if (level === 0) { end = j; break; } }
      }
      if (end < 0) { out += value.slice(start); break; }
      const inner = value.slice(start + 4, end);
      const parts = splitTopLevel(inner, ',');
      const name = parts[0].trim();
      const fallback = parts.length > 1 ? parts.slice(1).join(',').trim() : null;
      const found = name.startsWith('--') ? lookupCustom(element, name, env) : null;
      let replacement = '';
      if (found && found.raw.trim() !== '') replacement = substitute(found.raw, found.owner, env, depth + 1);
      else if (fallback !== null) replacement = substitute(fallback, element, env, depth + 1);
      out += replacement;
      i = end + 1;
    }
    return out;
  }

  function splitValueTokens(value) {
    const tokens = []; let buf = ''; let level = 0; let quote = null;
    for (const ch of value) {
      if (quote) { buf += ch; if (ch === quote) quote = null; continue; }
      if (ch === '"' || ch === "'") { quote = ch; buf += ch; continue; }
      if (ch === '(') level += 1;
      else if (ch === ')') level -= 1;
      if (/\s/.test(ch) && level === 0) { if (buf) { tokens.push(buf); buf = ''; } continue; }
      buf += ch;
    }
    if (buf) tokens.push(buf);
    return tokens;
  }

  const ANIMATION_KEYWORDS = new Set(['none', 'linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out', 'step-start', 'step-end',
    'infinite', 'normal', 'reverse', 'alternate', 'alternate-reverse', 'forwards', 'backwards', 'both', 'running', 'paused']);
  function fromShorthand(shorthand, longhand, raw) {
    if (shorthand === longhand) return raw;
    if (shorthand === 'background' && (longhand === 'background-color' || longhand === 'background-image')) return raw;
    if (shorthand === 'animation') {
      const tokens = splitValueTokens(raw);
      if (!tokens.length) return null;
      if (longhand === 'animation-name') {
        if (tokens.includes('none') && tokens.length === 1) return 'none';
        for (const token of tokens) {
          if (ANIMATION_KEYWORDS.has(token.toLowerCase())) continue;
          if (/^[-+]?(\d*\.)?\d+(m?s)?$/i.test(token)) continue;
          if (/^[\w-]+\(/i.test(token)) continue;
          return token;
        }
        return null;
      }
      if (longhand === 'animation-duration') {
        if (tokens.length === 1 && tokens[0].toLowerCase() === 'none') return '0s';
        return tokens.find((token) => /^-?(\d*\.)?\d+m?s$/i.test(token)) || null;
      }
      if (longhand === 'animation-play-state') {
        return tokens.find((token) => token === 'running' || token === 'paused') || 'running';
      }
    }
    if (shorthand === 'border' && ['border-width', 'border-style', 'border-color'].includes(longhand)) {
      const tokens = splitValueTokens(raw);
      if (!tokens.length) return null;
      const styles = new Set(['none', 'hidden', 'dotted', 'dashed', 'solid', 'double', 'groove', 'ridge', 'inset', 'outset']);
      let width = null; let style = null; let color = null;
      const colorTokens = [];
      for (const token of tokens) {
        const lower = token.toLowerCase();
        if (width === null && (/^(?:thin|medium|thick)$/.test(lower) || /^(?:0|[\d.]+(?:px|em|rem|ex|ch|vw|vh|vmin|vmax|cm|mm|in|pt|pc|q))$/i.test(token))) { width = token; continue; }
        if (style === null && styles.has(lower)) { style = lower; continue; }
        colorTokens.push(token);
      }
      if (color === null && colorTokens.length) color = colorTokens.join(' ');
      // `border: 0` omits style (initial none) and colour (currentColor).
      if (longhand === 'border-width') return width;
      if (longhand === 'border-style') return style || (width === '0' ? 'none' : null);
      if (longhand === 'border-color') return color;
    }
    return null;
  }
  const LONGHAND_SOURCES = {
    'background-color': ['background-color', 'background'],
    'background-image': ['background-image', 'background'],
    'animation-name': ['animation-name', 'animation'],
    'animation-duration': ['animation-duration', 'animation'],
    'animation-play-state': ['animation-play-state', 'animation'],
    'border-width': ['border-width', 'border'],
    'border-style': ['border-style', 'border'],
    'border-color': ['border-color', 'border'],
  };

  function longhand(element, property, env, pseudo = null) {
    const winners = winnersFor(element, pseudo, env);
    const sources = LONGHAND_SOURCES[property] || [property];
    let best = null;
    for (const source of sources) {
      const winner = winners.get(source);
      if (!winner) continue;
      const value = fromShorthand(source, property, winner.value);
      if (value === null) continue;
      const candidate = { ...winner, value, sourceProp: source };
      if (beats(candidate, best)) best = candidate;
    }
    if (!best) return { value: null, raw: null, resolved: null, important: false, selector: null };
    return { ...best, raw: best.value, resolved: substitute(best.value, element, env, 0) };
  }
  return { winnersFor, lookupCustom, substitute, longhand };
}

// ---- Tiny DOM model used by the CSS checks -------------------------------
function h(tag, options = {}, children = []) {
  const el = {
    tag: tag.toLowerCase(), attrs: {}, classes: [], children: [], parent: null, style: {},
  };
  for (const [key, value] of Object.entries(options.attrs || {})) el.attrs[key] = String(value);
  for (const cls of options.classes || []) if (!el.classes.includes(cls)) el.classes.push(cls);
  if (options.id) el.id = options.id;
  for (const child of children) { child.parent = el; el.children.push(child); }
  return el;
}
function append(parent, child) { child.parent = parent; parent.children.push(child); return child; }

const rawCss = fs.readFileSync(path.join(root, 'src/get-glassed.css'), 'utf8');
const expandedCss = expandCss(rawCss);
const sheet = parseStylesheet(expandedCss);
const css = makeEvaluator(sheet);

function makeDocument({ scheme = 'dark', readingProtection = 'off', surfaceOpacity = '0.82' } = {}) {
  const inline = { '--gg-surface-opacity': surfaceOpacity, '--gg-background-opacity': '1', '--gg-background-dim': '0.4', '--gg-vignette': '0.22' };
  const html = h('html', {
    attrs: {
      'data-gg-enabled': 'on', 'data-gg-bar-style': 'cut-prism', 'data-gg-palette': scheme,
      'data-gg-reading-protection': readingProtection, 'data-gg-tint': 'neutral',
      'data-gg-accent': 'sapphire', 'data-gg-command-island': 'on', 'data-gg-hero-glow': 'on',
      'data-gg-motion-speed': '50',
    },
  });
  html.inline = inline;
  const bodyAttrs = scheme === 'dark' ? { 'data-ds-dark-theme': '' } : {};
  const body = append(html, h('body', { classes: ['dsh-gg-active'], attrs: bodyAttrs }));
  append(body, h('style', { attrs: { 'data-get-glass-active': '' } }));
  return { html, body, inline };
}
function addSurface(doc, cls, { tag = 'div', extraClasses = [], attrs = {}, parent = doc.body } = {}) {
  return append(parent, h(tag, { classes: [cls, ...extraClasses], attrs }));
}
const MEDIA_NORMAL = { transparency: 'no-preference', motion: 'no-preference', hover: 'none', pointer: 'coarse', width: 1280 };
const MEDIA_REDUCE = { transparency: 'reduce', motion: 'reduce', hover: 'none', pointer: 'coarse', width: 1280 };
function themed(scheme, state) { return { scheme, media: state === 'normal' ? MEDIA_NORMAL : MEDIA_REDUCE }; }

// ===========================================================================
// 2. CSS behavior checks
// ===========================================================================
// Opaque colours: #rrggbb, rgb(r, g, b), or rgba(..., 1). Triplets without a
// colour function are intentionally rejected: they are invalid at computed-
// value time when substituted into `background`.
const OPAQUE_LITERAL = /^(?:#[0-9a-f]{6}|rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)|rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*1(?:\.0+)?\s*\))$/i;
const OPAQUE_SURFACES = [
  // [description, host class, expected token, setup]
  ['composer card', 'GRgSLq_card', '--gg-composer-solid'],
  ['assistant messages', 'xMeOpW_root', '--gg-assistant-solid'],
  ['reading pane', 'an3WzG_root_2', '--gg-canvas'],
  ['right dock panel', 'AnXs9G_panel', '--gg-panel-solid'],
  ['floating dialog', 'HOHHba_card_2', '--gg-dialog-solid'],
  ['chat header', 'an3WzG_header', '--gg-header-solid'],
  ['user bubble', '_0b_jRq_bubble', '--gg-bubble-solid'],
];

// Resolve which host class each alias maps to, straight from the production map.
const { HOST_SELECTORS } = require('../src/host-selectors.cjs');
const hostClass = (group, name) => HOST_SELECTORS[group][name];

test('CSS accessibility', 'reduced transparency forces opaque fixed solids on every text surface in dark and light', () => {
  const surfaces = [
    ['composer card', hostClass('chat', 'card'), '--gg-composer-solid'],
    ['assistant message', hostClass('chat', 'root_4'), '--gg-assistant-solid'],
    // The reading pane uses an opaque RGB function of the neutral ramp; a raw
    // var(--gg-canvas) here would resolve to an invalid bare triplet in Light.
    ['reading pane', hostClass('chat', 'root_2'), 'rgb(var(--gg-neu-lo))'],
    ['right dock panel', hostClass('timeline_tools', 'panel'), '--gg-panel-solid'],
    ['tools dialog', hostClass('timeline_tools', 'dialog'), (scheme) => scheme === 'dark' ? 'var(--gg-neu-solid-raised)' : 'var(--gg-neu-solid)'],
    ['chat header', hostClass('chat', 'header'), '--gg-header-solid'],
    ['user bubble', '_0b_jRq_bubble', '--gg-bubble-solid'],
  ];
  for (const scheme of ['dark', 'light']) {
    for (const [label, cls, tokenSpec] of surfaces) {
      const token = typeof tokenSpec === 'function' ? tokenSpec(scheme) : tokenSpec;
      const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.10' });
      const el = addSurface(doc, cls);
      const bg = css.longhand(el, 'background-color', { media: MEDIA_REDUCE });
      assert.equal(bg.important, true, `${scheme}/${label}: OS fallback must win with !important (winner ${bg.selector})`);
      const expectedRaw = token.startsWith('rgb(') || token.startsWith('var(') ? token : `var(${token})`;
      assert.equal(bg.raw, expectedRaw, `${scheme}/${label}: OS reduce must select fixed opaque token, got ${bg.raw} via ${bg.selector}`);
      assert.match(bg.resolved, OPAQUE_LITERAL, `${scheme}/${label}: token ${token} must resolve to an opaque literal, got ${bg.resolved}`);
    }
  }
});

test('CSS accessibility', 'OS reduced transparency beats Reading Protection off, every density and Surface Opacity slider extreme', () => {
  // Density presets and surface-opacity slider values are emitted by runtime
  // as inline --gg-surface-opacity on :root. Exercise every preset plus slider
  // extremes and custom mixes, with both RP settings.
  const opacities = ['0', '0.01', '0.3', '0.70', '0.82', '0.94', '1'];
  const targets = [
    ['composer card', hostClass('chat', 'card')],
    ['assistant message', hostClass('chat', 'root_4')],
    ['chat header', hostClass('chat', 'header')],
    ['user bubble', '_0b_jRq_bubble'],
    ['reading pane', hostClass('chat', 'root_2')],
  ];
  const seen = new Map();
  for (const rp of ['off', 'on']) {
    for (const opacity of opacities) {
      for (const scheme of ['dark', 'light']) {
        for (const [label, cls] of targets) {
          const doc = makeDocument({ scheme, readingProtection: rp, surfaceOpacity: opacity });
          const el = addSurface(doc, cls);
          const bg = css.longhand(el, 'background-color', { media: MEDIA_REDUCE });
          const key = `${scheme}/${label}`;
          assert.equal(bg.important, true, `${key} rp=${rp} opacity=${opacity}: reduce winner must be important (${bg.selector})`);
          assert.match(bg.raw, /^(?:var\(--gg-[a-z-]+-solid\)|rgb\(var\(--gg-neu-lo\)\))$/, `${key} rp=${rp} opacity=${opacity}: must use fixed opaque token, got ${bg.raw}`);
          assert.match(bg.resolved, OPAQUE_LITERAL, `${key}: solid resolves opaque, got ${bg.resolved}`);
          assert.ok(!/color-mix|transparent|rgba\(|hsla\(/i.test(bg.resolved), `${key}: no alpha mixing under OS reduce (${bg.resolved})`);
          if (seen.has(key)) assert.equal(bg.resolved, seen.get(key), `${key}: OS fallback must not move with Reading Protection/density/slider`);
          else seen.set(key, bg.resolved);
        }
      }
    }
  }
  // Control: with OS preference normal the same attrs/vars do produce non-fixed
  // translucent compositions, so the assertions above are not vacuous.
  const normalDoc = makeDocument({ scheme: 'dark', readingProtection: 'off', surfaceOpacity: '0.70' });
  const normalCard = addSurface(normalDoc, hostClass('chat', 'card'));
  const normal = css.longhand(normalCard, 'background-color', { media: MEDIA_NORMAL });
  assert.notEqual(normal.resolved, seen.get('dark/composer card'), 'normal transparency should not be pinned to the OS opaque solid');
});

test('CSS accessibility', 'reduced transparency also neutralises backdrop blur/masks and the composer rim layer', () => {
  for (const [label, cls] of [['composer card', hostClass('chat', 'card')], ['assistant message', hostClass('chat', 'root_4')], ['chat header', hostClass('chat', 'header')], ['user bubble', '_0b_jRq_bubble']]) {
    const doc = makeDocument({ scheme: 'dark', readingProtection: 'off', surfaceOpacity: '0.70' });
    const el = addSurface(doc, cls);
    const filter = css.longhand(el, 'backdrop-filter', { media: MEDIA_REDUCE });
    assert.equal(filter.raw, 'none', `${label}: backdrop-filter none under OS reduce, got ${filter.raw} via ${filter.selector}`);
  }
  const doc = makeDocument({ scheme: 'dark', readingProtection: 'off', surfaceOpacity: '0.70' });
  const shell = css.longhand(doc.body, '--dsw-menu-backdrop-filter', { media: MEDIA_REDUCE });
  assert.equal(shell.raw, 'none');
  assert.equal(shell.important, true);
});

test('CSS motion & cue states', 'normal motion runs gg-orbital-spin with a compositor hint on the running-session ring', () => {
  const doc = makeDocument({ scheme: 'dark' });
  const row = addSurface(doc, hostClass('sidebar', 'sessionrow'));
  const ongoing = append(row, h('span', { attrs: { 'data-state': 'ongoing' } }));
  const env = { media: MEDIA_NORMAL };
  const name = css.longhand(ongoing, 'animation-name', env, '::after');
  const state = css.longhand(ongoing, 'animation-play-state', env, '::after');
  const will = css.longhand(ongoing, 'will-change', env, '::after');
  assert.equal(name.raw, 'gg-orbital-spin');
  assert.equal(state.raw, 'running');
  assert.match(will.raw, /^transform(?:,\s*opacity)?$/);
  assert.equal(will.important, true);
});

test('CSS motion & cue states', 'prefers-reduced-motion halts gg-orbital-spin and releases will-change in running, paused and page-hidden states', () => {
  for (const variant of ['running', 'paused', 'page-hidden', 'paused-and-hidden']) {
    const doc = makeDocument({ scheme: 'dark' });
    if (variant.includes('paused')) doc.body.classes.push('dsh-gg-paused');
    if (variant.includes('hidden')) doc.html.attrs['data-gg-page-hidden'] = 'true';
    const row = addSurface(doc, hostClass('sidebar', 'sessionrow'));
    const ongoing = append(row, h('span', { attrs: { 'data-state': 'ongoing' } }));
    const env = { media: MEDIA_REDUCE };
    const name = css.longhand(ongoing, 'animation-name', env, '::after');
    const will = css.longhand(ongoing, 'will-change', env, '::after');
    const state = css.longhand(ongoing, 'animation-play-state', env, '::after');
    assert.equal(name.raw, 'none', `${variant}: orbital animation-name must be none, got ${name.raw} via ${name.selector}`);
    assert.equal(name.important, true, `${variant}: reduced-motion stop must be important`);
    assert.equal(will.raw, 'auto', `${variant}: will-change must be auto under reduce, got ${will.raw} via ${will.selector} (${will.spec.join(',')})`);
    assert.equal(will.important, true, `${variant}: will-change auto must win as important`);
    if (state.raw === 'running') {
      assert.fail(`${variant}: ring is not halted in every sense: animation-play-state computed 'running' via ${state.selector}`);
    }
  }
  // A running-session ring under normal motion is not accidentally paused.
  const normalDoc = makeDocument({ scheme: 'dark' });
  const normalRow = addSurface(normalDoc, hostClass('sidebar', 'sessionrow'));
  const normalOngoing = append(normalRow, h('span', { attrs: { 'data-state': 'ongoing' } }));
  assert.equal(css.longhand(normalOngoing, 'animation-play-state', { media: MEDIA_NORMAL }, '::after').raw, 'running');
});

function cueOverlayDoc(media, { paused = false, hidden = false } = {}) {
  const doc = makeDocument({ scheme: 'dark' });
  if (paused) doc.body.classes.push('dsh-gg-paused');
  if (hidden) doc.html.attrs['data-gg-page-hidden'] = 'true';
  const overlay = append(doc.body, h('div', {
    id: 'dsh-gg-run-cue', classes: ['dsh-gg-run-cue'],
    attrs: { 'data-cue': 'completion', 'data-gg-animating': 'false', 'aria-hidden': 'true' },
  }));
  append(overlay, h('span', { classes: ['dsh-gg-run-cue-line'] }));
  return { doc, overlay, env: { media } };
}

test('CSS motion & cue states', 'Light Pulse overlay idle state is fully hidden with no animation and will-change auto', () => {
  for (const media of [MEDIA_NORMAL, MEDIA_REDUCE]) {
    const { overlay, env } = cueOverlayDoc(media);
    const display = css.longhand(overlay, 'display', env);
    const visibility = css.longhand(overlay, 'visibility', env);
    const name = css.longhand(overlay, 'animation-name', env);
    const will = css.longhand(overlay, 'will-change', env);
    assert.equal(display.raw, 'none');
    assert.equal(display.important, true);
    assert.equal(visibility.raw, 'hidden');
    assert.equal(name.raw, 'none');
    assert.equal(name.important, true);
    assert.equal(will.raw, 'auto');
    assert.equal(will.important, true);
  }
});

test('CSS motion & cue states', 'running overlay chooses travel pulse normally and opacity-only fade under reduced motion, with compositor hints only while active', () => {
  {
    const { overlay, env } = cueOverlayDoc(MEDIA_NORMAL);
    overlay.attrs['data-gg-animating'] = 'true';
    const display = css.longhand(overlay, 'display', env);
    const visibility = css.longhand(overlay, 'visibility', env);
    const name = css.longhand(overlay, 'animation-name', env);
    const state = css.longhand(overlay, 'animation-play-state', env);
    const will = css.longhand(overlay, 'will-change', env);
    assert.equal(display.raw, 'block');
    assert.equal(visibility.raw, 'visible');
    assert.equal(name.raw, 'dsh-gg-light-pulse');
    assert.equal(state.raw, 'running');
    assert.match(will.raw, /^transform,\s*opacity$/);
  }
  {
    const { overlay, env } = cueOverlayDoc(MEDIA_REDUCE);
    overlay.attrs['data-gg-animating'] = 'true';
    const name = css.longhand(overlay, 'animation-name', env);
    const state = css.longhand(overlay, 'animation-play-state', env);
    const will = css.longhand(overlay, 'will-change', env);
    assert.equal(name.raw, 'dsh-gg-light-pulse-fade', `reduced motion must use opacity-only fade, got ${name.raw} via ${name.selector}`);
    assert.equal(state.raw, 'running');
    assert.match(will.raw, /^opacity$/);
  }
});

test('CSS motion & cue states', 'v2.2.8 unfocused or background-hidden windows keep an active pulse running (travel normally, opacity fade under reduced motion) instead of freezing', () => {
  for (const variant of [{ paused: true }, { hidden: true }, { paused: true, hidden: true }]) {
    const label = JSON.stringify(variant);
    {
      const { overlay, env } = cueOverlayDoc(MEDIA_NORMAL, variant);
      overlay.attrs['data-gg-animating'] = 'true';
      const name = css.longhand(overlay, 'animation-name', env);
      const state = css.longhand(overlay, 'animation-play-state', env);
      const will = css.longhand(overlay, 'will-change', env);
      assert.equal(name.raw, 'dsh-gg-light-pulse', `${label}: normal active pulse keeps travel keyframes regardless focus/hidden`);
      assert.equal(state.raw, 'running', `${label}: active pulse must keep running, got ${state.raw} via ${state.selector}`);
      assert.equal(state.important, true);
      assert.match(will.raw, /^transform,\s*opacity$/);
      assert.equal(will.important, true);
      assert.equal(css.longhand(overlay, 'display', env).raw, 'block');
      assert.equal(css.longhand(overlay, 'visibility', env).raw, 'visible');
    }
    {
      const { overlay, env } = cueOverlayDoc(MEDIA_REDUCE, variant);
      overlay.attrs['data-gg-animating'] = 'true';
      const name = css.longhand(overlay, 'animation-name', env);
      const state = css.longhand(overlay, 'animation-play-state', env);
      const will = css.longhand(overlay, 'will-change', env);
      assert.equal(name.raw, 'dsh-gg-light-pulse-fade', `${label}: reduced-motion fade still owns the cue`);
      assert.equal(state.raw, 'running', `${label}: reduced-motion fade runs regardless of focus/hidden`);
      assert.equal(will.raw, 'opacity');
      assert.equal(will.important, true);
      assert.equal(css.longhand(overlay, 'display', env).raw, 'block');
      assert.equal(css.longhand(overlay, 'visibility', env).raw, 'visible');
    }
  }
});

test('CSS motion & cue states', 'Command Island rim echo animates only while root pulse is running regardless of focus/hidden; reduced motion and approval/teardown leave it inert', () => {
  function rimDoc(media, pulseAttr, variant = {}) {
    const doc = makeDocument({ scheme: 'dark' });
    if (variant.paused) doc.body.classes.push('dsh-gg-paused');
    if (variant.hidden) doc.html.attrs['data-gg-page-hidden'] = 'true';
    if (pulseAttr !== undefined) doc.html.attrs['data-gg-cue-pulse'] = pulseAttr;
    const stack = addSurface(doc, hostClass('chat', 'composerstack'));
    append(stack, h('div', { classes: ['timeline-dock'] }));
    return { stack, env: { media } };
  }
  {
    const { stack, env } = rimDoc(MEDIA_NORMAL, 'running');
    assert.equal(css.longhand(stack, 'animation-name', env, '::after').raw, 'dsh-gg-cue-rim');
    assert.equal(css.longhand(stack, 'animation-play-state', env, '::after').raw, 'running');
    assert.match(css.longhand(stack, 'will-change', env, '::after').raw, /^opacity$/);
  }
  for (const variant of [{ paused: true }, { hidden: true }, { paused: true, hidden: true }]) {
    const { stack, env } = rimDoc(MEDIA_NORMAL, 'running', variant);
    assert.equal(css.longhand(stack, 'animation-name', env, '::after').raw, 'dsh-gg-cue-rim', `${JSON.stringify(variant)}: rim still animates in background/unfocused window`);
    assert.equal(css.longhand(stack, 'animation-play-state', env, '::after').raw, 'running');
    assert.match(css.longhand(stack, 'will-change', env, '::after').raw, /^opacity$/);
    const reduced = rimDoc(MEDIA_REDUCE, 'running', variant);
    assert.equal(css.longhand(reduced.stack, 'animation-name', reduced.env, '::after').raw, 'none');
    assert.equal(css.longhand(reduced.stack, 'opacity', reduced.env, '::after').raw, '0');
    assert.equal(css.longhand(reduced.stack, 'will-change', reduced.env, '::after').raw, 'auto');
  }
  for (const [label, pulse] of [['approval removed attr', undefined], ['finished false', 'false']]) {
    for (const media of [MEDIA_NORMAL, MEDIA_REDUCE]) {
      const { stack, env } = rimDoc(media, pulse);
      const animation = css.longhand(stack, 'animation-name', env, '::after');
      const content = css.longhand(stack, 'content', env, '::after');
      const display = css.longhand(stack, 'display', env, '::after');
      const will = css.longhand(stack, 'will-change', env, '::after');
      assert.equal(animation.raw, 'none', `${label}: rim echo animation must be none`);
      assert.equal(content.raw, 'none', `${label}: rim pseudo-element content must be none`);
      assert.equal(display.raw, 'none');
      assert.equal(will.raw, 'auto');
      assert.equal(will.important, true);
    }
  }
  {
    const { stack, env } = rimDoc(MEDIA_REDUCE, 'running');
    const animation = css.longhand(stack, 'animation-name', env, '::after');
    const opacity = css.longhand(stack, 'opacity', env, '::after');
    const will = css.longhand(stack, 'will-change', env, '::after');
    assert.equal(animation.raw, 'none', 'reduced motion must disable rim echo travel');
    assert.equal(opacity.raw, '0');
    assert.equal(will.raw, 'auto');
    assert.equal(will.important, true);
  }
});

// ===========================================================================
// 3. Capture the built browser module and execute runtime seams
// ===========================================================================
const clientSource = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
const runtimeSource = fs.readFileSync(path.join(root, 'src/runtime.js'), 'utf8');
function captureRuntime() {
  let captured;
  const sandbox = {
    window: { __ModuleLoader__: { load(m) { captured = m; } } },
    atob: (s) => Buffer.from(s, 'base64').toString('binary'),
    Buffer, URL, Blob, setTimeout, clearTimeout, setImmediate, console, Date,
  };
  sandbox.window.localStorage = null;
  vm.runInNewContext(clientSource, sandbox, { filename: 'client.js' });
  const api = captured.factory(() => ({}));
  return { api, sandbox };
}
const { api, sandbox } = captureRuntime();
const t = api.__test;
const microtasks = () => new Promise((resolve) => setImmediate(resolve));

// ---- Fake browser surface for the real backdrop controller ---------------
function makeFakeStorage(initial = new Map(), sharedLog = null) {
  const map = new Map(initial);
  const storage = {
    map, log: sharedLog || [], failWrites: false, failReads: false,
    getItem(key) { if (storage.failReads) throw new Error('storage read denied'); return map.has(key) ? map.get(key) : null; },
    setItem(key, value) {
      storage.log.push('settings.write');
      if (storage.failWrites) throw new Error('QuotaExceededError (simulated)');
      map.set(key, String(value));
    },
    removeItem(key) { storage.log.push('settings.remove'); map.delete(key); },
  };
  return storage;
}
function makeFakeStyle() {
  const map = new Map();
  const style = {
    map, setProperty(name, value) { map.set(name, String(value)); },
    removeProperty(name) { const old = map.get(name) || ''; map.delete(name); return old; },
    getPropertyValue(name) { return map.get(name) || ''; },
  };
  return style;
}
function makeFakeClassList() {
  const set = new Set();
  return {
    set,
    toggle(name, force) { if (force === undefined) { if (set.has(name)) { set.delete(name); return false; } set.add(name); return true; } if (force) { set.add(name); return true; } set.delete(name); return false; },
    add(...names) { names.forEach((n) => set.add(n)); },
    remove(...names) { names.forEach((n) => set.delete(n)); },
    contains(name) { return set.has(name); },
  };
}
function makeControllerHarness({ saved, chimeStore = null, colorScheme = 'dark', sharedLog = null, chimeStoreAccess = 'plain', withMutationObserver = true, workbenchPanels = [] } = {}) {
  const log = sharedLog || [];
  const initialSettings = saved || t.makeDefaultBackdropSettings();
  const storage = makeFakeStorage(new Map([[schema.settings.key, JSON.stringify(initialSettings)]]), log);
  sandbox.window.localStorage = storage;
  const observerState = { instances: [], observeCalls: [], rafCalls: 0, hostDomWrites: [] };
  class FakeMutationObserver {
    constructor(callback) { this.callback = callback; this.connected = false; this.observeCalls = []; this.disconnectCalls = 0; observerState.instances.push(this); }
    observe(target, options) { this.connected = true; this.observeCalls.push({ target, options }); observerState.observeCalls.push({ observer: this, target, options }); }
    disconnect() { this.connected = false; this.disconnectCalls += 1; }
    takeRecords() { return []; }
  }
  const rootAttrs = new Map();
  const root = {
    tagName: 'HTML', style: makeFakeStyle(), dataset: {}, attrs: rootAttrs, clientWidth: 1280, clientHeight: 800,
    setAttribute(k, v) { rootAttrs.set(k, String(v)); }, getAttribute(k) { return rootAttrs.has(k) ? rootAttrs.get(k) : null; },
    removeAttribute(k) { rootAttrs.delete(k); }, hasAttribute(k) { return rootAttrs.has(k); },
    addEventListener() {}, removeEventListener() {}, appendChild() {}, getBoundingClientRect() { return { width: 1280, height: 800, top: 0, left: 0, right: 1280, bottom: 800 }; },
  };
  const body = {
    tagName: 'BODY', style: makeFakeStyle(), classList: makeFakeClassList(), attrs: new Map(), children: [],
    setAttribute(k, v) { this.attrs.set(k, String(v)); }, getAttribute(k) { return this.attrs.has(k) ? this.attrs.get(k) : null; },
    removeAttribute(k) { this.attrs.delete(k); },
    appendChild(child) { observerState.hostDomWrites.push('body.appendChild'); this.children.push(child); child.parentNode = this; return child; },
    removeChild(child) { observerState.hostDomWrites.push('body.removeChild'); const i = this.children.indexOf(child); if (i >= 0) this.children.splice(i, 1); child.parentNode = null; return child; },
    prepend(child) { observerState.hostDomWrites.push('body.prepend'); this.children.unshift(child); child.parentNode = this; return child; },
    insertBefore(child, reference) { observerState.hostDomWrites.push('body.insertBefore'); const i = this.children.indexOf(reference); if (i >= 0) this.children.splice(i, 0, child); else this.children.push(child); child.parentNode = this; return child; },
    addEventListener() {}, removeEventListener() {},
  };
  const fakeDocument = {
    documentElement: root, body, hidden: false, visibilityState: 'visible',
    createElement(tag) {
      const attrs = new Map();
      return {
        tagName: String(tag).toUpperCase(), style: makeFakeStyle(), attrs, children: [], parentNode: null, isConnected: false,
        setAttribute(k, v) { attrs.set(k, String(v)); }, getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
        removeAttribute(k) { attrs.delete(k); }, addEventListener() {}, removeEventListener() {}, appendChild(c) { this.children.push(c); c.parentNode = this; return c; },
        getContext() { return null; },
      };
    },
    getElementById() { return null; }, querySelector() { return null; },
    querySelectorAll(selector) {
      if (selector === '[data-sidebar-right-panel="fullscreen"]') {
        return workbenchPanels.filter((panel) => panel && typeof panel.getAttribute === 'function' && panel.getAttribute('data-sidebar-right-panel') === 'fullscreen');
      }
      return [];
    },
    addEventListener() {}, removeEventListener() {},
  };
  sandbox.document = fakeDocument;
  if (withMutationObserver) sandbox.window.MutationObserver = FakeMutationObserver;
  else delete sandbox.window.MutationObserver;
  sandbox.window.requestAnimationFrame = () => { observerState.rafCalls += 1; return observerState.rafCalls; };
  sandbox.window.cancelAnimationFrame = () => {};
  const overrideLog = [];
  const overrideEvents = [];
  let overrideSequence = 0;
  const theme = {
    getTheme: () => ({ active: { colorScheme } }),
    overrideTokens: (source, tokens) => {
      overrideLog.push(source);
      const id = (overrideSequence += 1);
      overrideEvents.push({ type: 'override', id, source, tokens });
      return () => { overrideEvents.push({ type: 'release', id, source }); };
    },
  };
  let ctx;
  if (chimeStoreAccess === 'throwing-getter') {
    // Models a production Cordis context proxy that throws when an unknown
    // plugin-specific property such as `chimeStore` is read.
    ctx = {
      theme,
      get chimeStore() { throw new Error('Cordis context: unknown property chimeStore'); },
    };
  } else if (chimeStoreAccess === 'throwing-proxy') {
    const backing = { theme };
    ctx = new Proxy(backing, {
      get(target, property, receiver) {
        if (property === 'theme') return target.theme;
        throw new Error(`Cordis context proxy: unknown property ${String(property)}`);
      },
    });
  } else if (chimeStoreAccess === 'malformed') {
    // Only one of the three required IO methods is present: shape validation
    // must reject the object and leave the real built-in wrappers in place.
    ctx = { theme, chimeStore: chimeStore };
  } else {
    ctx = { theme };
    if (chimeStore) ctx.chimeStore = chimeStore;
  }
  sandbox.window.addEventListener = () => {};
  sandbox.window.removeEventListener = () => {};
  const controller = t.createBackdropController(ctx);
  controller.start();
  return {
    controller, storage, root, body, fakeDocument, chimeStore, ctx, log, overrideLog, overrideEvents, observerState, workbenchPanels,
    persisted() { return JSON.parse(storage.map.get(schema.settings.key)); },
    snapshot() { return controller.getSnapshot(); },
  };
}

function makeLoggingChimeStore(initial, sharedLog) {
  const state = { record: initial, readFail: false, writeFail: false, removeFail: false, corruptRead: false };
  const store = {
    state, log: sharedLog,
    peek() { return state.record; },
    async read() {
      store.log.push('chime.read');
      if (state.corruptRead) return { blob: new Blob(['not audio'], { type: 'text/plain' }), name: 'broken.txt', type: 'text/plain', updatedAt: 1 };
      if (state.readFail) throw new Error('IndexedDB read failed (simulated)');
      return state.record;
    },
    async write(record) {
      store.log.push('chime.write');
      if (state.writeFail) throw new Error('IndexedDB write failed (simulated)');
      state.record = record;
    },
    async remove() {
      store.log.push('chime.remove');
      if (state.removeFail) throw new Error('IndexedDB delete failed (simulated)');
      state.record = undefined;
    },
  };
  return store;
}
function validAudioBlob(name = 'old.wav') {
  const blob = new Blob([Buffer.from('RIFF-fake-audio-payload')], { type: 'audio/wav' });
  Object.defineProperty(blob, 'name', { value: name, configurable: true });
  return blob;
}

// ===========================================================================
// 4. Custom accent picker state + controller persistence
// ===========================================================================
test('Accent picker', 'pure hex editor state validates typed input, reports invalid hex and resets to the valid persisted colour', () => {
  assert.equal(typeof t.customHexInputState, 'function');
  assert.equal(typeof t.customHexEditorReset, 'function');
  for (const raw of ['#a1b2c3', ' #A1B2C3 ', '#000000', '#ffffff', '#12AbEf']) {
    const state = t.customHexInputState(raw);
    assert.equal(state.error, false, `${JSON.stringify(raw)} should be valid`);
    assert.match(state.normalized, /^#[0-9A-F]{6}$/);
    assert.equal(state.normalized, raw.trim().toUpperCase());
  }
  for (const raw of ['', '   ', '#', '#123', '#12345', '#1234567', '#GGGGGG', 'a1b2c3', 'rgb(1,2,3)', '#12345z', null, undefined, 123]) {
    const state = t.customHexInputState(raw);
    assert.equal(state.error, true, `${JSON.stringify(raw)} must report an error`);
    assert.equal(state.normalized, null, `${JSON.stringify(raw)} must not commit`);
  }
  // Consecutive typing: valid -> invalid -> edited valid.
  assert.deepEqual({ ...t.customHexInputState('#112233') }, { normalized: '#112233', error: false });
  assert.deepEqual({ ...t.customHexInputState('#11223') }, { normalized: null, error: true });
  assert.deepEqual({ ...t.customHexInputState('#445566') }, { normalized: '#445566', error: false });
  // Entering/leaving Custom, busy changes or remount: always restore the
  // persisted colour and clear the stale error flag.
  assert.deepEqual({ ...t.customHexEditorReset('#aabbcc') }, { value: '#AABBCC', error: false });
  assert.deepEqual({ ...t.customHexEditorReset('#38BDF8') }, { value: '#38BDF8', error: false });
  assert.deepEqual({ ...t.customHexEditorReset('corrupt persisted') }, { value: '#38BDF8', error: false });
  assert.deepEqual({ ...t.customHexEditorReset(undefined) }, { value: '#38BDF8', error: false });
  // Wiring invariant: the component must actually call those helpers from the
  // reset effect keyed on selectedAccent/busy/persisted colour and from both
  // typed-hex handlers. (The React DOM itself is not available dependency-free.)
  assert.ok(clientSource.includes('const resetState = customHexEditorReset(bg.customAccentHex);'));
  assert.ok(clientSource.includes('setHexError(resetState.error);'));
  assert.ok(clientSource.includes('if (hexInputRef.current) hexInputRef.current.value = resetState.value;'));
  assert.ok(clientSource.includes('}, [selectedAccent, busy, bg.customAccentHex]);'));
  assert.ok(clientSource.includes('const { normalized, error: invalidHex } = customHexInputState(raw);'));
  assert.ok(clientSource.includes('setHexError(invalidHex);'));
  assert.ok(clientSource.includes('backdrop.setCustomAccentHex(normalized)'));
});

test('Accent picker', 'controller consecutive Custom commits apply cleanly; invalid hex does not stick; switching away and returning preserves saved hex', async () => {
  const saved = { ...t.makeDefaultBackdropSettings(), enabled: false };
  const harness = makeControllerHarness({ saved });
  const { controller, storage } = harness;
  // Two native `change` commits in a row, as the picker emits after each drag.
  assert.equal(controller.setAccentPreset('custom'), true);
  assert.equal(harness.snapshot().accentPreset, 'custom');
  assert.equal(controller.setCustomAccentHex('#112233'), true, 'first native change applies');
  assert.equal(harness.snapshot().customAccentHex, '#112233');
  assert.equal(harness.persisted().customAccentHex, '#112233');
  assert.equal(controller.setCustomAccentHex('#aabbcc'), true, 'second consecutive native change applies');
  assert.equal(harness.snapshot().customAccentHex, '#AABBCC');
  assert.equal(harness.persisted().customAccentHex, '#AABBCC');
  const revision = controller.getRevision();
  // Invalid typed text reaches the controller only if a handler misbehaves; it
  // must be rejected without changing the saved colour or publishing.
  for (const invalid of ['#AABBC', '#GGGGGG', '', 'red']) assert.equal(controller.setCustomAccentHex(invalid), false);
  assert.equal(harness.snapshot().customAccentHex, '#AABBCC');
  assert.equal(harness.persisted().customAccentHex, '#AABBCC');
  assert.equal(controller.getRevision(), revision, 'invalid hex does not publish');
  // The component clears its local error through the reset helper on the
  // selectedAccent dependency when the user switches away and back.
  assert.equal(t.customHexEditorReset(harness.snapshot().customAccentHex).error, false);
  // Switch away to a curated preset.
  assert.equal(controller.setAccentPreset('ruby'), true);
  assert.equal(harness.snapshot().accentPreset, 'ruby');
  assert.equal(harness.snapshot().customAccentHex, '#AABBCC', 'saved custom hex survives switching away');
  assert.equal(harness.persisted().customAccentHex, '#AABBCC');
  assert.equal(harness.snapshot().accentPreset, 'ruby');
  // Return to Custom: valid saved colour is still there and reset state is clean.
  assert.equal(controller.setAccentPreset('custom'), true);
  assert.equal(harness.snapshot().accentPreset, 'custom');
  assert.equal(harness.snapshot().customAccentHex, '#AABBCC');
  const resetState = t.customHexEditorReset(harness.snapshot().customAccentHex);
  assert.deepEqual({ ...resetState }, { value: '#AABBCC', error: false });
  assert.equal(harness.snapshot().appearanceError, null);
  // A further valid native change still applies after the round trip.
  assert.equal(controller.setCustomAccentHex('#0F0F0F'), true);
  assert.equal(harness.snapshot().customAccentHex, '#0F0F0F');
  assert.equal(storage.map.get(schema.settings.key).includes('"customAccentHex":"#0F0F0F"'), true);
  controller.dispose();
});

// ===========================================================================
// 5. Transactional custom chime persistence
// ===========================================================================
function makeTransactionIO(initial, options = {}) {
  const io = { record: initial, log: [], writeCount: 0, state: { failRead: options.failRead || false, failNewWrite: options.failNewWrite || false, failRollbackWrite: options.failRollbackWrite || false, failRemove: options.failRemove || false } };
  io.store = {
    async read() { io.log.push('read'); if (io.state.failRead) throw new Error('read failed'); return io.record; },
    async write(record) {
      io.writeCount += 1;
      io.log.push(`write:${record && record.name}`);
      if (io.writeCount === 1 && io.state.failNewWrite) throw new Error('new write failed');
      if (io.writeCount > 1 && io.state.failRollbackWrite) throw new Error('rollback write failed');
      io.record = record;
    },
    async remove() { io.log.push('remove'); if (io.state.failRemove) throw new Error('remove failed'); io.record = undefined; },
  };
  return io;
}

test('Custom chime transactions', 'replacement success and every settings-write failure restore the exact previous IndexedDB record', async () => {
  const previous = { name: 'previous.wav', type: 'audio/wav', blob: { bytes: Buffer.from('previous-PCM-bytes') }, updatedAt: 111 };
  const fresh = { name: 'fresh.wav', type: 'audio/wav', blob: { bytes: Buffer.from('fresh-PCM-bytes') }, updatedAt: 222 };
  // Success: read -> write(new) -> settings commit; new record retained.
  {
    const io = makeTransactionIO(previous);
    const result = await t.persistChimeReplacement(io.store, fresh, () => { io.log.push('settings'); return true; });
    assert.deepEqual({ ...result }, { ok: true, stage: 'committed', rollback: 'none', hadPrevious: true });
    assert.deepEqual(io.log, ['read', 'write:fresh.wav', 'settings']);
    assert.equal(io.record, fresh);
    assert.equal(io.writeCount, 1);
  }
  // Settings write reports failure -> previous record and its Blob bytes are
  // written back, byte-for-byte the same object.
  for (const [label, commit] of [['returns false', () => false], ['throws', () => { throw new Error('localStorage quota'); }]]) {
    const io = makeTransactionIO(previous);
    const result = await t.persistChimeReplacement(io.store, fresh, () => { io.log.push('settings'); return commit(); });
    assert.deepEqual({ ...result }, { ok: false, stage: 'settings', rollback: 'restored', hadPrevious: true }, label);
    assert.deepEqual(io.log, ['read', 'write:fresh.wav', 'settings', 'write:previous.wav'], label);
    assert.equal(io.record, previous, `${label}: exact previous record restored`);
    assert.equal(io.record.blob.bytes.toString(), 'previous-PCM-bytes');
  }
  // If the compensating write itself fails, the failure is reported, not hidden.
  {
    const io = makeTransactionIO(previous, { failRollbackWrite: true });
    const result = await t.persistChimeReplacement(io.store, fresh, () => false);
    assert.deepEqual({ ...result }, { ok: false, stage: 'settings', rollback: 'failed', hadPrevious: true });
    assert.deepEqual(io.log, ['read', 'write:fresh.wav', 'write:previous.wav']);
  }
});

test('Custom chime transactions', 'first upload has no previous record: settings failure removes the newly written audio', async () => {
  const fresh = { name: 'first.wav', type: 'audio/wav', blob: { bytes: Buffer.from('first-PCM-bytes') }, updatedAt: 333 };
  for (const [label, initial, commit] of [
    ['missing (undefined)', undefined, () => false],
    ['missing (null)', null, () => { throw new Error('settings threw'); }],
  ]) {
    const io = makeTransactionIO(initial);
    const result = await t.persistChimeReplacement(io.store, fresh, () => { io.log.push('settings'); return commit(); });
    assert.deepEqual({ ...result }, { ok: false, stage: 'settings', rollback: 'removed', hadPrevious: false }, label);
    assert.deepEqual(io.log, ['read', 'write:first.wav', 'settings', 'remove'], label);
    assert.equal(io.record, undefined, `${label}: no orphan new audio remains`);
  }
  // With no previous record a successful commit keeps the new record.
  const io = makeTransactionIO(undefined);
  const result = await t.persistChimeReplacement(io.store, fresh, () => { io.log.push('settings'); return true; });
  assert.deepEqual({ ...result }, { ok: true, stage: 'committed', rollback: 'none', hadPrevious: false });
  assert.equal(io.record, fresh);
  // If cleanup of the new record fails the rollback status is `failed`.
  const ioFail = makeTransactionIO(undefined);
  ioFail.store.remove = async () => { ioFail.log.push('remove'); throw new Error('cleanup failed'); };
  const failed = await t.persistChimeReplacement(ioFail.store, fresh, () => false);
  assert.deepEqual({ ...failed }, { ok: false, stage: 'settings', rollback: 'failed', hadPrevious: false });
});

test('Custom chime transactions', 'read failure and new-record write failure never touch settings or previous audio', async () => {
  const previous = { name: 'previous.wav', blob: { bytes: 'safe' } };
  const fresh = { name: 'fresh.wav', blob: { bytes: 'new' } };
  {
    const io = makeTransactionIO(previous, { failRead: true });
    let settingsCalls = 0;
    const result = await t.persistChimeReplacement(io.store, fresh, () => { settingsCalls += 1; io.log.push('settings'); return true; });
    assert.deepEqual({ ...result }, { ok: false, stage: 'read', rollback: 'none', hadPrevious: false });
    assert.deepEqual(io.log, ['read']);
    assert.equal(settingsCalls, 0);
    assert.equal(io.record, previous);
  }
  {
    const io = makeTransactionIO(previous, { failNewWrite: true });
    let settingsCalls = 0;
    const result = await t.persistChimeReplacement(io.store, fresh, () => { settingsCalls += 1; io.log.push('settings'); return true; });
    assert.deepEqual({ ...result }, { ok: false, stage: 'write', rollback: 'none', hadPrevious: true });
    assert.deepEqual(io.log, ['read', 'write:fresh.wav']);
    assert.equal(settingsCalls, 0, 'settings are never changed if the new audio did not persist');
    assert.equal(io.record, previous, 'previous audio remains intact');
  }
});

test('Custom chime transactions', 'removal commits settings first, deletes audio afterwards, and never deletes when settings fail', async () => {
  const previous = { name: 'keep.wav', blob: { bytes: 'keep' } };
  for (const [label, commit] of [['returns false', () => false], ['throws', () => { throw new Error('settings failure'); }]]) {
    const io = makeTransactionIO(previous);
    const result = await t.persistChimeRemoval(io.store, () => { io.log.push('settings'); return commit(); });
    assert.deepEqual({ ...result }, { ok: false, stage: 'settings', deleted: false }, label);
    assert.deepEqual(io.log, ['settings'], `${label}: remove must not even be attempted`);
    assert.equal(io.record, previous, `${label}: existing audio still intact`);
  }
  {
    const io = makeTransactionIO(previous);
    const result = await t.persistChimeRemoval(io.store, () => { io.log.push('settings'); return true; });
    assert.deepEqual({ ...result }, { ok: true, stage: 'committed', deleted: true });
    assert.deepEqual(io.log, ['settings', 'remove'], 'successful removal ordering: settings persisted before storage deletion');
    assert.ok(io.log.indexOf('settings') < io.log.indexOf('remove'));
    assert.equal(io.record, undefined);
  }
  {
    const io = makeTransactionIO(previous, { failRemove: true });
    const result = await t.persistChimeRemoval(io.store, () => { io.log.push('settings'); return true; });
    assert.deepEqual({ ...result }, { ok: true, stage: 'committed', deleted: false }, 'settings commit stands even when best-effort audio cleanup fails');
    assert.deepEqual(io.log, ['settings', 'remove']);
  }
});

function savedWithCustom(overrides = {}) {
  const profile = { ...t.makeDefaultBackdropSettings().profiles.dark, completionCue: 'both', chimeVolume: 73, minRunDuration: 17 };
  return {
    ...t.makeDefaultBackdropSettings(), enabled: false, hasCustom: true, customChimeName: 'old.wav', chimeSound: 'custom',
    profiles: { dark: { ...profile }, light: { ...profile } }, ...overrides,
  };
}

test('Custom chime transactions', 'controller replacement failure leaves settings, snapshot and IndexedDB audio intact; retry then succeeds', async () => {
  const oldRecord = { blob: validAudioBlob('old.wav'), name: 'old.wav', type: 'audio/wav', updatedAt: 10 };
  const log = [];
  const store = makeLoggingChimeStore(oldRecord, log);
  const harness = makeControllerHarness({ saved: savedWithCustom(), chimeStore: store, sharedLog: log });
  await microtasks();
  assert.equal(harness.snapshot().hasCustom, true, 'existing valid custom chime hydrated');
  assert.equal(harness.snapshot().chimeSound, 'custom');
  assert.equal(harness.snapshot().customChimeUnavailable, false);
  const beforePersisted = harness.storage.map.get(schema.settings.key);
  const freshFile = validAudioBlob('fresh.wav');
  harness.storage.failWrites = true;
  log.length = 0;
  const failed = await harness.controller.chooseChimeFile(freshFile);
  assert.equal(failed, false);
  assert.deepEqual(log, ['chime.read', 'chime.write', 'settings.write', 'chime.write'], 'read old -> stage new -> failed settings -> restore old');
  assert.equal(store.peek(), oldRecord, 'previous IndexedDB record/blob restored object-intact');
  assert.equal(store.peek().blob, oldRecord.blob);
  assert.equal(Buffer.from(await store.peek().blob.arrayBuffer()).toString(), 'RIFF-fake-audio-payload');
  assert.equal(harness.storage.map.get(schema.settings.key), beforePersisted, 'failed settings write left stored settings untouched');
  const snap = harness.snapshot();
  assert.equal(snap.customChimeName, 'old.wav');
  assert.equal(snap.hasCustom, true);
  assert.equal(snap.chimeSound, 'custom');
  assert.equal(snap.chimeError, 'cues.chimeSaveFailed');
  assert.equal(snap.chimeBusy, false);
  // Retry with storage healthy: replacement commits in order.
  harness.storage.failWrites = false;
  log.length = 0;
  const applied = await harness.controller.chooseChimeFile(freshFile);
  assert.equal(applied, true);
  assert.deepEqual(log, ['chime.read', 'chime.write', 'settings.write']);
  assert.equal(store.peek().blob, freshFile);
  assert.equal(store.peek().name, 'fresh.wav');
  const after = harness.snapshot();
  assert.equal(after.hasCustom, true);
  assert.equal(after.customChimeName, 'fresh.wav');
  assert.equal(after.chimeSound, 'custom');
  assert.equal(after.chimeError, null);
  assert.equal(after.chimeBusy, false);
  const persisted = harness.persisted();
  assert.equal(persisted.hasCustom, true);
  assert.equal(persisted.customChimeName, 'fresh.wav');
  assert.equal(persisted.chimeSound, 'custom');
  assert.equal(persisted.profiles.dark.chimeVolume, 73, 'unrelated audio prefs preserved');
  harness.controller.dispose();
});

test('Custom chime transactions', 'controller removal with failing settings keeps existing record; successful retry persists settings before deleting audio', async () => {
  const oldRecord = { blob: validAudioBlob('old.wav'), name: 'old.wav', type: 'audio/wav', updatedAt: 10 };
  const log = [];
  const store = makeLoggingChimeStore(oldRecord, log);
  const harness = makeControllerHarness({ saved: savedWithCustom(), chimeStore: store, sharedLog: log });
  await microtasks();
  assert.equal(harness.snapshot().hasCustom, true);
  const beforePersisted = harness.storage.map.get(schema.settings.key);
  harness.storage.failWrites = true;
  log.length = 0;
  const failed = await harness.controller.resetChime();
  assert.equal(failed, false);
  assert.deepEqual(log, ['settings.write'], 'no chime.remove is issued when the settings write fails');
  assert.equal(store.peek(), oldRecord, 'existing audio survives failed removal');
  assert.equal(harness.storage.map.get(schema.settings.key), beforePersisted);
  const snap = harness.snapshot();
  assert.equal(snap.hasCustom, true);
  assert.equal(snap.customChimeName, 'old.wav');
  assert.equal(snap.chimeSound, 'custom');
  assert.equal(snap.chimeError, 'cues.chimeSaveFailed');
  assert.equal(snap.chimeBusy, false);
  // Successful retry.
  harness.storage.failWrites = false;
  log.length = 0;
  const removed = await harness.controller.resetChime();
  assert.equal(removed, true);
  assert.deepEqual(log, ['settings.write', 'chime.remove'], 'settings persisted first, then IndexedDB record deleted');
  assert.ok(log.indexOf('settings.write') < log.indexOf('chime.remove'));
  assert.equal(store.peek(), undefined, 'audio removed after committed settings');
  const after = harness.snapshot();
  assert.equal(after.hasCustom, false);
  assert.equal(after.customChimeName, '');
  assert.equal(after.chimeSound, 'pulse-courier');
  assert.equal(after.chimeError, null);
  assert.equal(after.chimeBusy, false);
  const persisted = harness.persisted();
  assert.equal(persisted.hasCustom, false);
  assert.equal(persisted.customChimeName, '');
  assert.equal(persisted.chimeSound, 'pulse-courier');
  assert.equal(persisted.profiles.dark.completionCue, 'both', 'removal of audio does not reset completion preferences');
  assert.equal(persisted.profiles.dark.chimeVolume, 73);
  assert.equal(persisted.profiles.dark.minRunDuration, 17);
  harness.controller.dispose();
});

test('Custom chime transactions', 'missing or unusable stored audio reconciles stale metadata safely at startup', async () => {
  for (const [label, setup] of [
    ['missing record', (store) => { store.state.record = undefined; }],
    ['unusable record', (store) => { store.state.corruptRead = true; }],
  ]) {
    const log = [];
    const store = makeLoggingChimeStore({ blob: validAudioBlob('old.wav'), name: 'old.wav', type: 'audio/wav', updatedAt: 10 }, log);
    setup(store);
    const saved = savedWithCustom({ chimeSound: 'custom' });
    const harness = makeControllerHarness({ saved, chimeStore: store });
    await microtasks();
    const snap = harness.snapshot();
    assert.equal(snap.hasCustom, false, `${label}: stale hasCustom cleared`);
    assert.equal(snap.customChimeName, '', `${label}: stale name cleared`);
    assert.equal(snap.chimeSound, 'pulse-courier', `${label}: preferred custom falls back to Pulse`);
    assert.equal(snap.customChimeUnavailable, true, `${label}: unavailable flag exposed to hide custom option`);
    assert.equal(snap.chimeError, 'cues.chimeLoadFailed');
    assert.equal(snap.chimeBusy, false);
    assert.deepEqual(log.slice(0, 1), ['chime.read'], `${label}: only a read is issued, no destructive IDB call`);
    assert.ok(!log.includes('chime.remove') && !log.includes('chime.write'));
    const persisted = harness.persisted();
    assert.equal(persisted.hasCustom, false);
    assert.equal(persisted.customChimeName, '');
    assert.equal(persisted.chimeSound, 'pulse-courier');
    assert.equal(persisted.profiles.dark.chimeVolume, 73, `${label}: unrelated cue prefs untouched`);
    harness.controller.dispose();
  }
});

test('Custom chime transactions', 'Cordis-style ctx.chimeStore reads that throw and malformed injected stores do not break controller creation or chime IO', async () => {
  let malformedReads = 0;
  const malformed = { read() { malformedReads += 1; return undefined; } };
  for (const access of ['throwing-getter', 'throwing-proxy', 'malformed']) {
    const harness = makeControllerHarness({
      saved: { ...t.makeDefaultBackdropSettings(), enabled: false },
      chimeStore: malformed,
      chimeStoreAccess: access,
    });
    assert.equal(typeof harness.controller.chooseChimeFile, 'function', `${access}: createBackdropController returned a usable controller`);
    assert.equal(harness.snapshot().enabled, false, `${access}: controller started and published snapshot`);
    assert.equal(harness.snapshot().hasCustom, false);
    // Exercising chime IO must reach the guarded fallback rather than throwing
    // out of the controller. With no IndexedDB in this VM the built-in store
    // reports a recoverable save failure; the malformed object is never used.
    const applied = await harness.controller.chooseChimeFile(validAudioBlob('fallback.wav'));
    assert.equal(applied, false, `${access}: unavailable built-in IndexedDB is reported, not thrown`);
    assert.equal(harness.snapshot().chimeError, 'cues.chimeSaveFailed', `${access}: recoverable chime error exposed`);
    assert.equal(harness.snapshot().chimeBusy, false, `${access}: busy flag released`);
    assert.equal(harness.snapshot().hasCustom, false, `${access}: metadata not changed on failed fallback save`);
    assert.equal(malformedReads, 0, `${access}: malformed injected store must never be called`);
    harness.controller.dispose();
  }
});

// ===========================================================================
// 6. Schema, presets, reset scope and legacy migration
// ===========================================================================
test('Schema, presets & reset', 'v2.2.9 manifest agrees everywhere and the Standard density preset (dim 40) equals a fresh default profile', async () => {
assert.equal(pkg.version, '2.2.10');
  assert.equal(schema.version, pkg.version);
  assert.equal(t.SCHEMA.version, pkg.version);
  assert.equal(api.GET_GLASSED_VERSION, pkg.version);
assert.ok(clientSource.includes('"version":"2.2.10"'));
  const preset = schema.glassDensityPresets.standard;
  const runtimePreset = t.GLASS_DENSITY_PRESETS.standard;
  assert.deepEqual({ ...preset }, { glassDensity: 'standard', surfaceOpacity: 82, rimLight: 78, blur: 18, dim: 40 });
  assert.deepEqual({ ...runtimePreset }, { ...preset });
  assert.equal(preset.dim, 40);
  const fresh = t.makeDefaultBackdropSettings();
  assert.equal(fresh.profiles.dark.dim, 40);
  assert.equal(fresh.profiles.light.dim, 40);
  assert.equal(t.PROFILE_DEFAULTS.dim, 40);
  for (const key of ['glassDensity', 'surfaceOpacity', 'rimLight', 'blur', 'dim']) {
    assert.equal(fresh.profiles.dark[key], preset[key], `fresh dark default ${key} equals Standard preset`);
    assert.equal(fresh.profiles.light[key], preset[key], `fresh light default ${key} equals Standard preset`);
  }
  // Executed controller path: a Standard selection must reproduce the fresh
  // default tuning and persist dim 40 (not the retired dim 24 / 36 defaults).
  const harness = makeControllerHarness({ saved: { ...fresh, enabled: false } });
  const { controller } = harness;
  assert.equal(harness.snapshot().dim, 40);
  assert.equal(controller.setGlassDensity('clear'), true);
  assert.equal(harness.snapshot().dim, 16);
  assert.equal(harness.persisted().profiles.dark.dim, 16);
  assert.equal(controller.setGlassDensity('standard'), true);
  const restored = harness.snapshot();
  for (const key of Object.keys(t.serializeProfile(fresh.profiles.dark))) {
    assert.equal(restored.profile[key], fresh.profiles.dark[key], `Standard selection restores ${key}`);
    assert.equal(restored.profiles.light[key], fresh.profiles.light[key], `Standard selection mirrors ${key}`);
  }
  assert.equal(restored.dim, 40);
  assert.equal(restored.blur, 18);
  assert.deepEqual(harness.persisted().profiles.dark, { ...t.serializeProfile(fresh.profiles.dark) });
  assert.deepEqual(harness.persisted().profiles.light, { ...t.serializeProfile(fresh.profiles.light) });
  controller.dispose();
});

const AUDIO_PROFILE_KEYS = ['completionCue', 'chimeVolume', 'minRunDuration'];
function visualOnly(profile) {
  const out = {};
  for (const field of schema.profileFields) {
    if (!AUDIO_PROFILE_KEYS.includes(field.key)) out[field.key] = profile[field.key];
  }
  return out;
}

function dirtyCustomSettings() {
  const defaults = t.makeDefaultBackdropSettings();
  const dirtyProfile = {
    ...defaults.profiles.dark,
    glassDensity: 'frosted', surfaceOpacity: 95, wallpaperOpacity: 77, blur: 30, dim: 12, vignette: 55,
    rimLight: 90, readingProtection: true, barStyle: 'off', flowSpeed: 88, heroGlow: false,
    completionCue: 'chime', chimeVolume: 85, minRunDuration: 42, tintCast: 'cool', unifiedCommandIsland: false,
  };
  return {
    ...defaults,
    enabled: false, accentPreset: 'custom', customAccentHex: '#AABBCC', separateProfiles: false,
    chimeSound: 'custom', hasCustom: true, customChimeName: 'rain.wav',
    profiles: { dark: { ...dirtyProfile }, light: { ...dirtyProfile } },
  };
}

test('Schema, presets & reset', 'Reset Appearance with a custom chime resets every visual field but preserves chimeSound, custom metadata and per-profile audio/completion prefs', () => {
  assert.equal(typeof t.resetAppearanceSettings, 'function');
  const defaults = t.makeDefaultBackdropSettings();
  const input = dirtyCustomSettings();
  const before = JSON.parse(JSON.stringify(input));
  const result = t.resetAppearanceSettings(input);
  assert.deepEqual(input, before, 'reset helper must not mutate its input');
  // Visual/top-level appearance restored to fresh defaults.
  assert.equal(result.accentPreset, defaults.accentPreset);
  assert.equal(result.accentPreset, 'sapphire');
  assert.equal(result.customAccentHex, defaults.customAccentHex);
  assert.equal(result.customAccentHex, '#38BDF8');
  assert.equal(result.separateProfiles, defaults.separateProfiles);
  assert.equal(result.separateProfiles, true);
  for (const id of ['dark', 'light']) {
    assert.notEqual(result.profiles[id], input.profiles[id], 'profile object replaced');
    assert.deepEqual({ ...visualOnly(result.profiles[id]) }, { ...visualOnly(defaults.profiles[id]) }, `${id}: full visual profile equals fresh default`);
    // Explicit per-field visual expectations.
    assert.equal(result.profiles[id].glassDensity, 'standard');
    assert.equal(result.profiles[id].surfaceOpacity, 82);
    assert.equal(result.profiles[id].wallpaperOpacity, 100);
    assert.equal(result.profiles[id].blur, 18);
    assert.equal(result.profiles[id].dim, 40);
    assert.equal(result.profiles[id].vignette, 22);
    assert.equal(result.profiles[id].rimLight, 78);
    assert.equal(result.profiles[id].readingProtection, false);
    assert.equal(result.profiles[id].barStyle, 'cut-prism');
    assert.equal(result.profiles[id].flowSpeed, 50);
    assert.equal(result.profiles[id].heroGlow, true);
    assert.equal(result.profiles[id].tintCast, 'neutral');
    assert.equal(result.profiles[id].unifiedCommandIsland, true);
    // Completion/audio tuning inside each profile is untouched.
    assert.equal(result.profiles[id].completionCue, 'chime');
    assert.equal(result.profiles[id].chimeVolume, 85);
    assert.equal(result.profiles[id].minRunDuration, 42);
  }
  // Top-level audio preferences and custom audio metadata are untouched.
  assert.equal(result.chimeSound, 'custom');
  assert.equal(result.hasCustom, true);
  assert.equal(result.customChimeName, 'rain.wav');
  // Non-appearance master/background state is not silently rewritten either.
  assert.equal(result.enabled, false);
  assert.equal(result.kind, input.kind);
  assert.equal(result.url, input.url);
});

test('Schema, presets & reset', 'Reset Appearance with a built-in chime preserves built-in preference and completion settings, and reset scope is wired into the controller', async () => {
  const defaults = t.makeDefaultBackdropSettings();
  const dirtyProfile = {
    ...defaults.profiles.dark,
    glassDensity: 'clear', surfaceOpacity: 71, rimLight: 60, blur: 10, dim: 16, vignette: 60,
    readingProtection: true, barStyle: 'off', flowSpeed: 9, heroGlow: false, tintCast: 'cool',
    unifiedCommandIsland: false, completionCue: 'off', chimeVolume: 10, minRunDuration: 0,
  };
  const builtIn = {
    ...defaults, accentPreset: 'custom', customAccentHex: '#112233', separateProfiles: false,
    chimeSound: 'nova-blip', hasCustom: false, customChimeName: '',
    profiles: { dark: { ...dirtyProfile }, light: { ...dirtyProfile } },
  };
  const result = t.resetAppearanceSettings(builtIn);
  assert.equal(result.chimeSound, 'nova-blip', 'preferred built-in sound survives Reset Appearance');
  assert.equal(result.hasCustom, false);
  assert.equal(result.customChimeName, '');
  for (const id of ['dark', 'light']) {
    assert.deepEqual({ ...visualOnly(result.profiles[id]) }, { ...visualOnly(defaults.profiles[id]) }, `${id}: visual fields reset`);
    assert.equal(result.profiles[id].completionCue, 'off', 'Completion Alert off preserved');
    assert.equal(result.profiles[id].chimeVolume, 10, 'Chime Volume 10 preserved');
    assert.equal(result.profiles[id].minRunDuration, 0, 'Minimum Duration 0 preserved');
  }
  // Execute the real controller resetAppearance against the dirty custom-chime
  // state: visuals persist defaults, audio metadata/prefs survive, no IDB call.
  const log = [];
  const oldRecord = { blob: validAudioBlob('rain.wav'), name: 'rain.wav', type: 'audio/wav', updatedAt: 5 };
  const chimeStore = makeLoggingChimeStore(oldRecord, log);
  const harness = makeControllerHarness({ saved: dirtyCustomSettings(), chimeStore, sharedLog: log });
  await microtasks();
  assert.equal(harness.snapshot().hasCustom, true, 'custom audio hydrated before reset');
  log.length = 0;
  const ok = harness.controller.resetAppearance();
  assert.equal(ok, true);
  assert.deepEqual(log, ['settings.write'], 'only settings are written; custom audio storage is untouched');
  assert.equal(chimeStore.peek(), oldRecord, 'stored custom chime blob not deleted by appearance reset');
  const snap = harness.snapshot();
  assert.equal(snap.accentPreset, 'sapphire');
  assert.equal(snap.customAccentHex, '#38BDF8');
  assert.equal(snap.separateProfiles, true);
  assert.equal(snap.chimeSound, 'custom');
  assert.equal(snap.hasCustom, true);
  assert.equal(snap.customChimeName, 'rain.wav');
  assert.equal(snap.chimeError, null);
  assert.equal(snap.appearanceError, null);
  for (const id of ['dark', 'light']) {
    assert.deepEqual({ ...visualOnly(snap.profiles[id]) }, { ...visualOnly(defaults.profiles[id]) }, `${id}: controller snapshot visual reset`);
  }
  for (const key of ['completionCue', 'chimeVolume', 'minRunDuration']) {
    assert.equal(snap.profile[key], dirtyCustomSettings().profiles.dark[key], `controller profile preserves ${key}`);
  }
  assert.equal(snap.completionCue, 'chime');
  assert.equal(snap.chimeVolume, 85);
  assert.equal(snap.minRunDuration, 42);
  const persisted = harness.persisted();
  assert.equal(persisted.accentPreset, 'sapphire');
  assert.equal(persisted.customAccentHex, '#38BDF8');
  assert.equal(persisted.separateProfiles, true);
  assert.equal(persisted.chimeSound, 'custom');
  assert.equal(persisted.hasCustom, true);
  assert.equal(persisted.customChimeName, 'rain.wav');
  for (const id of ['dark', 'light']) {
    assert.deepEqual({ ...visualOnly(persisted.profiles[id]) }, { ...visualOnly(t.serializeProfile(defaults.profiles[id])) });
    assert.equal(persisted.profiles[id].completionCue, 'chime');
    assert.equal(persisted.profiles[id].chimeVolume, 85);
    assert.equal(persisted.profiles[id].minRunDuration, 42);
  }
  harness.controller.dispose();
});

test('Schema, presets & reset', 'legacy settings migration: barMode off, completionSweep, silverTone and retired bar styles never throw and preserve other prefs', () => {
  const retained = {
    glassDensity: 'frosted', surfaceOpacity: 96, wallpaperOpacity: 77, blur: 29, dim: 17, vignette: 44,
    rimLight: 89, readingProtection: true, flowSpeed: 73, heroGlow: false,
    completionCue: 'chime', chimeVolume: 77, minRunDuration: 29, tintCast: 'cool', unifiedCommandIsland: false,
  };
  const DROPPED = ['barMode', 'completionSweep', 'silverTone'];
  function migrateProfile(extra) {
    const raw = {
      version: 6, kind: 'none', enabled: true, separateProfiles: true,
      accentPreset: 'custom', customAccentHex: '#aabbcc', chimeSound: 'nova-blip', hasCustom: true, customChimeName: 'rain.wav',
      profiles: {
        dark: { ...retained, ...extra },
        light: { ...retained, ...extra },
      },
    };
    const migrated = t.sanitizeBackdropSettings(raw);
    return migrated;
  }
  function assertRetained(profile, label) {
    for (const [key, value] of Object.entries(retained)) {
      assert.equal(profile[key], value, `${label}: ${key} preserved`);
    }
    for (const key of DROPPED) {
      assert.ok(!Object.hasOwn(profile, key), `${label}: retired ${key} dropped from in-memory profile`);
    }
    const serialized = t.serializeProfile(profile);
    assert.deepEqual(Object.keys(serialized), schema.profileFields.map((field) => field.key));
    for (const key of DROPPED) assert.ok(!Object.hasOwn(serialized, key), `${label}: retired ${key} not serialized`);
    assert.equal(serialized.flowSpeed, 73);
    assert.equal(serialized.heroGlow, false);
    assert.equal(serialized.completionCue, 'chime');
    assert.equal(serialized.chimeVolume, 77);
    assert.equal(serialized.minRunDuration, 29);
    assert.equal(serialized.unifiedCommandIsland, false);
  }
  // 1. Old "Bar Animation Mode: Off" + retired sweep + silver tone.
  {
    const migrated = migrateProfile({ barStyle: 'optical-scanner', barMode: 'off', completionSweep: true, silverTone: 65 });
    assert.equal(migrated.version, 6);
    for (const id of ['dark', 'light']) {
      assert.equal(migrated.profiles[id].barStyle, 'off', `${id}: legacy barMode off becomes static Off`);
      assertRetained(migrated.profiles[id], `barMode off/${id}`);
    }
    // Top-level unrelated prefs survive settings migration.
    assert.equal(migrated.accentPreset, 'custom');
    assert.equal(migrated.customAccentHex, '#AABBCC');
    assert.equal(migrated.chimeSound, 'nova-blip');
    assert.equal(migrated.hasCustom, true);
    assert.equal(migrated.customChimeName, 'rain.wav');
    assert.equal(migrated.enabled, true);
    assert.equal(migrated.separateProfiles, true);
    assert.equal(migrated.kind, 'none');
  }
  // 2. barMode off also wins over an otherwise valid Facet style.
  assert.equal(migrateProfile({ barStyle: 'cut-prism', barMode: 'off', completionSweep: false, silverTone: 0 }).profiles.dark.barStyle, 'off');
  // 3. Every retired optical style (and known legacy unknown ids) without
  // barMode off folds to Facet; active/all modes and legacy sweep flags do not
  // resurrect or disturb any other preference.
  const retiredStyles = [...Object.keys(schema.legacyBarStyles), 'dual-plasma', 'spectral-caustic', 'tracer', 'bevel'];
  for (const style of retiredStyles) {
    for (const barMode of ['active', 'all', undefined]) {
      for (const sweep of [true, false]) {
        const label = `${style}/mode=${String(barMode)}/sweep=${String(sweep)}`;
        const extra = { barStyle: style, completionSweep: sweep, silverTone: 50 };
        if (barMode !== undefined) extra.barMode = barMode;
        const migrated = migrateProfile(extra);
        for (const id of ['dark', 'light']) {
          assert.equal(migrated.profiles[id].barStyle, 'cut-prism', `${label}/${id}: retired style folds to Facet`);
          assertRetained(migrated.profiles[id], `${label}/${id}`);
        }
      }
    }
  }
  // 4. Current styles persist; legacy silverTone alone is dropped, not a throw.
  for (const silver of [0, 50, 100]) {
    const migrated = migrateProfile({ barStyle: 'off', silverTone: silver, completionSweep: false });
    assert.equal(migrated.profiles.dark.barStyle, 'off');
    assertRetained(migrated.profiles.dark, `silver=${silver}`);
  }
  // 5. Malformed legacy documents degrade to defaults rather than throwing.
  for (const malformed of [null, undefined, 42, 'legacy', [], { version: 999 }]) {
    const safe = t.sanitizeBackdropSettings(malformed);
    assert.deepEqual({ ...safe }, { ...t.makeDefaultBackdropSettings() });
    assert.equal(safe.profiles.dark.dim, 40);
  }
});

// ===========================================================================
// 7. Cue engine lifecycle on a fake DOM with deterministic timers
// ===========================================================================
function makeFakeNode(doc, tag) {
  return {
    ownerDocument: doc, tagName: String(tag).toUpperCase(), attrs: new Map(), children: [], parentNode: null,
    id: '', className: '', _listeners: new Map(),
    setAttribute(name, value) {
      const stringValue = String(value);
      this.attrs.set(name, stringValue);
      if (this.ownerDocument.onAttribute) this.ownerDocument.onAttribute(this, name, stringValue);
    },
    getAttribute(name) { return this.attrs.has(name) ? this.attrs.get(name) : null; },
    removeAttribute(name) {
      this.attrs.delete(name);
      if (this.ownerDocument.onAttribute) this.ownerDocument.onAttribute(this, name, null);
    },
    hasAttribute(name) { return this.attrs.has(name); },
    appendChild(child) {
      if (child.parentNode) child.parentNode.removeChild(child);
      child.parentNode = this;
      this.children.push(child);
      return child;
    },
    removeChild(child) {
      const index = this.children.indexOf(child);
      if (index >= 0) this.children.splice(index, 1);
      child.parentNode = null;
      return child;
    },
    addEventListener(type, listener) {
      if (typeof listener !== 'function') return;
      if (!this._listeners.has(type)) this._listeners.set(type, new Set());
      this._listeners.get(type).add(listener);
    },
    removeEventListener(type, listener) {
      const set = this._listeners.get(type);
      if (set) set.delete(listener);
    },
    listenerCount(type) { return this._listeners.has(type) ? this._listeners.get(type).size : 0; },
    dispatchEvent(event) {
      if (!event || typeof event !== 'object') return true;
      if (!event.target) event.target = this;
      const set = this._listeners.get(event.type);
      if (set) for (const listener of [...set]) listener.call(this, event);
      return true;
    },
    get firstElementChild() { return this.children[0] || null; },
    get isConnected() {
      let node = this;
      while (node.parentNode) node = node.parentNode;
      return node === this.ownerDocument.documentElement;
    },
    get offsetWidth() {
      if (this.ownerDocument.onReflow) this.ownerDocument.onReflow(this);
      return 0;
    },
    getContext() { return null; },
    getBoundingClientRect() { return { width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }; },
  };
}

function makeCueFakeDocument() {
  const doc = {
    hero: null, approvals: [], created: [], onAttribute: null, onReflow: null, hidden: false, visibilityState: 'visible',
    createElement(tag) { const node = makeFakeNode(doc, tag); doc.created.push(node); return node; },
    querySelectorAll(selector) {
      if (selector === '[data-approval-key]') return doc.approvals.slice();
      if (doc.hero && selector.includes('.timeline-progress')) return [doc.hero];
      return [];
    },
    querySelector(selector) { return doc.querySelectorAll(selector)[0] || null; },
    getElementById(id) {
      const stack = [...doc.body.children];
      while (stack.length) {
        const node = stack.shift();
        if (node.id === id) return node;
        stack.push(...node.children);
      }
      return null;
    },
    addEventListener() {}, removeEventListener() {},
  };
  doc.documentElement = makeFakeNode(doc, 'html');
  doc.body = makeFakeNode(doc, 'body');
  doc.documentElement.appendChild(doc.body);
  return doc;
}

function createCueHarness({ withHero = false, profile = null, getSessions = null, clockNow = null, getChimeSound = () => 'pulse-courier', getCustomChime = () => null } = {}) {
  const realSetTimeout = sandbox.setTimeout;
  const realClearTimeout = sandbox.clearTimeout;
  const doc = makeCueFakeDocument();
  const log = [];
  const timers = new Map();
  let now = 0; let nextTimer = 1;
  const schedule = (fn, delay = 0) => {
    const id = nextTimer += 1;
    timers.set(id, { fn, at: now + (Number(delay) || 0) });
    return id;
  };
  const cancel = (id) => { timers.delete(id); };
  const tick = (ms) => {
    now += ms;
    let guard = 0;
    while (guard += 1) {
      const due = [...timers.entries()].filter(([, timer]) => timer.at <= now).sort((a, b) => a[1].at - b[1].at || a[0] - b[0]);
      if (!due.length) break;
      const [id, timer] = due[0];
      timers.delete(id);
      timer.fn();
      if (guard > 10000) throw new Error('timer runaway');
    }
  };
  sandbox.setTimeout = schedule;
  sandbox.clearTimeout = cancel;
  const root = doc.documentElement;
  doc.onAttribute = (node, name, value) => {
    const shown = value === null ? '<removed>' : String(value);
    if (node === root) log.push(`root:${name}=${shown}`);
    else if (node.id === 'dsh-gg-run-cue') log.push(`overlay:${name}=${shown}`);
  };
  doc.onReflow = (node) => { if (node.id === 'dsh-gg-run-cue') log.push('overlay:reflow'); };
  if (withHero) {
    doc.hero = makeFakeNode(doc, 'div');
    doc.hero.setAttribute('data-status', 'pending');
    doc.hero.setAttribute('aria-valuenow', '0');
  }
  const focusListeners = new Set();
  const gestureListeners = { pointerdown: new Set(), keydown: new Set() };
  const observers = [];
  const raf = new Map();
  let nextRaf = 1;
  class FakeMutationObserver {
    constructor(callback) { this.callback = callback; this.connected = false; this.target = null; this.options = null; observers.push(this); }
    observe(target, options) { this.target = target; this.options = options; this.connected = true; }
    disconnect() { this.connected = false; }
    takeRecords() { return []; }
  }
  const win = {
    MutationObserver: FakeMutationObserver,
    requestAnimationFrame(callback) { const id = nextRaf++; raf.set(id, callback); return id; },
    cancelAnimationFrame(id) { raf.delete(id); },
    addEventListener(type, listener) {
      if (typeof listener !== 'function') return;
      if (type === 'focus') focusListeners.add(listener);
      if (gestureListeners[type]) gestureListeners[type].add(listener);
    },
    removeEventListener(type, listener) {
      if (type === 'focus') focusListeners.delete(listener);
      if (gestureListeners[type]) gestureListeners[type].delete(listener);
    },
    navigator: { userActivation: { hasBeenActive: false } },
  };
  const activeProfile = profile || { ...t.PROFILE_DEFAULTS, completionCue: 'pulse', chimeVolume: 60, minRunDuration: 0 };
  let enabled = true;
  const engine = api.__test.createCueEngine({
    window: win, document: doc,
    getProfile: () => activeProfile,
    isEnabled: () => enabled,
    getCustomChime,
    getChimeSound,
    ...(typeof getSessions === 'function' ? { getSessions } : {}),
    ...(typeof clockNow === 'function' ? { now: clockNow } : {}),
  });
  return {
    doc, root, win, engine, log, timers, observers, focusListeners, gestureListeners, raf,
    dispatchGesture(type) { for (const listener of [...(gestureListeners[type] || [])]) listener({ type }); },
    setEnabled(value) { enabled = value; },
    pending() { return [...timers.entries()].map(([id, timer]) => ({ id, at: timer.at })); },
    tick,
    flushRaf() {
      let guard = 0;
      while (raf.size) {
        const callbacks = [...raf.values()];
        raf.clear();
        for (const callback of callbacks) callback(now);
        if (guard += 1 > 1000) throw new Error('rAF runaway');
      }
    },
    fireMutations() { for (const observer of observers) if (observer.connected) observer.callback([{ type: 'attributes' }], observer); },
    mutate() { this.fireMutations(); this.flushRaf(); },
    connectedObservers() { return observers.filter((observer) => observer.connected).length; },
    restore() { sandbox.setTimeout = realSetTimeout; sandbox.clearTimeout = realClearTimeout; },
  };
}

function assertCueRestart(log, kind, label) {
  const need = [
    ['overlay cue kind', `overlay:data-cue=${kind}`],
    ['overlay false', 'overlay:data-gg-animating=false'],
    ['root false', 'root:data-gg-cue-pulse=false'],
    ['forced style flush', 'overlay:reflow'],
    ['overlay true', 'overlay:data-gg-animating=true'],
    ['root running', 'root:data-gg-cue-pulse=running'],
  ];
  const at = {};
  for (const [name, token] of need) {
    const index = log.indexOf(token);
    assert.ok(index >= 0, `${label}: missing ${name} (${token}) in [${log.join(', ')}]`);
    at[name] = index;
  }
  assert.ok(at['overlay false'] < at['forced style flush'], `${label}: overlay must leave animating state before reflow`);
  assert.ok(at['root false'] < at['forced style flush'], `${label}: root rim must be reset before reflow`);
  assert.ok(at['forced style flush'] < at['overlay true'], `${label}: overlay animating=true must be applied after the flushed restart frame`);
  assert.ok(at['forced style flush'] < at['root running'], `${label}: root rim running must be applied after the flushed restart frame`);
}

test('Completion cue runtime', 'repeated real completion/test triggers restart the pulse cleanly, reset the fallback, and fallback leaves idle state', () => {
  const h = createCueHarness({ withHero: true });
  try {
    const { engine, doc, root } = h;
    engine.start();
    assert.equal(h.connectedObservers(), 1, 'start installs scoped fallback observer');
    h.log.length = 0;
    // Run 1: pending -> active -> done fires a real completion cue.
    doc.hero.setAttribute('data-status', 'active');
    doc.hero.setAttribute('aria-valuenow', '40');
    h.mutate();
    assert.equal(h.pending().length, 0, 'starting a run does not cue');
    h.log.length = 0;
    doc.hero.setAttribute('data-status', 'done');
    doc.hero.setAttribute('aria-valuenow', '100');
    h.mutate();
    let overlay = doc.getElementById('dsh-gg-run-cue');
    assert.ok(overlay, 'completion creates the overlay');
    assert.equal(doc.created.filter((node) => node.id === 'dsh-gg-run-cue').length, 1);
    assert.equal(overlay.getAttribute('data-cue'), 'completion');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assertCueRestart(h.log, 'completion', 'completion #1');
    assert.equal(h.pending().length, 1);
    assert.equal(h.pending()[0].at, 1600, '1600ms fallback armed');
    // While completion is still active, Test (preview) retriggers the same
    // overlay through a flushed false -> true restart and replaces the timer.
    h.log.length = 0;
    assert.equal(engine.preview(), true);
    assert.equal(doc.getElementById('dsh-gg-run-cue'), overlay, 'same overlay reused');
    assert.equal(overlay.getAttribute('data-cue'), 'test');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assertCueRestart(h.log, 'test', 'test retrigger during completion');
    assert.equal(h.pending().length, 1, 'old completion fallback cleared before arming the new one');
    h.tick(1000);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running', 'still running 1000ms into the restarted cue');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(h.pending().length, 1);
    // Run 2 completes while the test pulse is mid-flight: completion must
    // restart again and its fallback is measured from this new trigger time.
    doc.hero.setAttribute('data-status', 'active');
    doc.hero.setAttribute('aria-valuenow', '20');
    h.mutate();
    h.log.length = 0;
    doc.hero.setAttribute('data-status', 'done');
    doc.hero.setAttribute('aria-valuenow', '100');
    h.mutate();
    assert.equal(doc.getElementById('dsh-gg-run-cue'), overlay);
    assert.equal(overlay.getAttribute('data-cue'), 'completion');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assertCueRestart(h.log, 'completion', 'completion #2 during active cue');
    assert.equal(h.pending().length, 1, 'only the newest fallback may remain');
    assert.equal(h.pending()[0].at, 2600, 'new fallback is 1600ms from retrigger at t=1000');
    h.tick(1500);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running', 'stale t=1600 fallback did not clear the restarted cue');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(h.pending().length, 1);
    h.tick(100);
    assert.equal(h.pending().length, 0, 'fallback timer consumed');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null, 'fallback clears root rim attribute');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'fallback returns overlay to idle animating=false');
    assert.equal(overlay.parentNode, doc.body, 'idle overlay remains reusable until teardown');
    // A later trigger works again after the fallback reset (not stuck).
    h.log.length = 0;
    assert.equal(engine.preview(), true);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assertCueRestart(h.log, 'test', 'test after fallback reset');
    assert.equal(h.pending().length, 1);
    h.tick(1600);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
  } finally { h.engine.stop(); h.restore(); }
});

test('Completion cue runtime', 'animationend on the overlay or root clears attrs and timer; unrelated events are ignored; cues retrigger afterwards', () => {
  const h = createCueHarness();
  try {
    const { engine, doc, root } = h;
    engine.start();
    assert.equal(engine.preview(), true);
    const overlay = doc.getElementById('dsh-gg-run-cue');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    // unrelated animationend target (the inner line) must not finish the cue.
    overlay.firstElementChild.dispatchEvent({ type: 'animationend' });
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(h.pending().length, 1);
    // Native animationend on the animated overlay finishes and cancels fallback.
    overlay.dispatchEvent({ type: 'animationend', target: overlay });
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null, 'overlay animationend clears root rim');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
    assert.equal(h.pending().length, 0, 'animationend cancels pending fallback timer');
    // Retrigger, then native animationend on the root (bubbled animation) also finishes.
    h.log.length = 0;
    assert.equal(engine.preview(), true);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assertCueRestart(h.log, 'test', 'retrigger after animationend');
    assert.equal(h.pending().length, 1);
    root.dispatchEvent({ type: 'animationend', target: root });
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null, 'root animationend clears root rim');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
    assert.equal(h.pending().length, 0);
    // Still healthy for a subsequent trigger.
    assert.equal(engine.preview(), true);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(h.pending().length, 1);
    h.tick(1600);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
  } finally { h.engine.stop(); h.restore(); }
});

test('Completion cue runtime', 'approval replaces an active pulse with the approval overlay and removes the root rim echo immediately', () => {
  const h = createCueHarness();
  try {
    const { engine, doc, root } = h;
    engine.start();
    assert.equal(engine.preview(), true);
    const overlay = doc.getElementById('dsh-gg-run-cue');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(overlay.getAttribute('data-cue'), 'test');
    h.log.length = 0;
    const approval = doc.createElement('div');
    approval.setAttribute('data-approval-key', 'approval-42');
    doc.approvals.push(approval);
    h.fireMutations();
    assert.equal(h.raf.size, 1, 'mutation schedules one rAF batch');
    h.flushRaf();
    assert.equal(overlay.getAttribute('data-cue'), 'approval', 'approval uses amber approval overlay kind');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null, 'approval removes the accent rim echo from root');
    assert.ok(h.log.includes('root:data-gg-cue-pulse=<removed>'), 'root rim attribute explicitly removed');
    assert.ok(!h.log.includes('root:data-gg-cue-pulse=running'), 'approval never re-arms the accent echo');
    assert.equal(h.pending().length, 1, 'old pulse fallback replaced by one approval fallback');
    // Reobserving the same approval key does not retrigger or throw.
    h.log.length = 0;
    h.mutate();
    assert.equal(h.log.length, 0, 'known approval key is idempotent');
    h.tick(1600);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0);
  } finally { h.engine.stop(); h.restore(); }
});

test('Completion cue runtime', 'teardown clears root attrs, timers, listeners, observers and overlay; stopped engine ignores triggers and can restart cleanly', () => {
  const h = createCueHarness();
  try {
    const { engine, doc, root } = h;
    engine.start();
    assert.equal(h.focusListeners.size, 1);
    assert.equal(h.connectedObservers(), 1);
    assert.equal(engine.preview(), true);
    const overlay = doc.getElementById('dsh-gg-run-cue');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(root.listenerCount('animationend'), 1);
    assert.equal(overlay.listenerCount('animationend'), 1);
    assert.equal(h.pending().length, 1);
    engine.stop();
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null, 'teardown removes root rim attr');
    assert.equal(h.pending().length, 0, 'teardown cancels fallback timer');
    assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'overlay removed from document');
    assert.equal(overlay.parentNode, null);
    assert.equal(overlay.isConnected, false);
    assert.equal(overlay.listenerCount('animationend'), 0, 'overlay animationend listener removed');
    assert.equal(root.listenerCount('animationend'), 0, 'root animationend listener removed');
    assert.equal(h.focusListeners.size, 0, 'window focus listener removed');
    assert.equal(h.connectedObservers(), 0, 'mutation observers disconnected');
    // While stopped, triggers are ignored and do not leak DOM/timers.
    h.log.length = 0;
    assert.equal(engine.preview(), false);
    h.fireMutations();
    h.flushRaf();
    assert.equal(doc.getElementById('dsh-gg-run-cue'), null);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true', 'detached stale overlay untouched by stopped engine');
    // Restart: fresh overlay, listeners/observers/timer restored and cue works.
    engine.start();
    assert.equal(h.focusListeners.size, 1);
    assert.equal(h.connectedObservers(), 1);
    h.log.length = 0;
    assert.equal(engine.preview(), true);
    const restarted = doc.getElementById('dsh-gg-run-cue');
    assert.ok(restarted && restarted !== overlay, 'restart creates a fresh overlay');
    assert.equal(restarted.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assertCueRestart(h.log, 'test', 'preview after restart');
    assert.equal(root.listenerCount('animationend'), 1);
    assert.equal(restarted.listenerCount('animationend'), 1);
    assert.equal(h.pending().length, 1);
    h.tick(1600);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(restarted.getAttribute('data-gg-animating'), 'false');
    engine.stop();
    assert.equal(doc.getElementById('dsh-gg-run-cue'), null);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0);
  } finally { h.engine.stop(); h.restore(); }
});

// ===========================================================================
// 8. Runtime wallpaper token bridge
// ===========================================================================
test('Runtime token bridge', 'exposed WALLPAPER_TOKENS use final neutral equal-channel fallbacks for the eight shared surfaces with original modes and alphas', () => {
  assert.equal(typeof t.WALLPAPER_TOKENS, 'object');
  const tokens = t.WALLPAPER_TOKENS;
  const expected = {
    '--dsw-alias-bg-layer-1': { light: 'rgba(163, 163, 163, 0.94)', dark: 'rgba(31, 31, 31, 0.94)' },
    '--dsw-alias-bg-layer-2': { light: 'rgba(190, 190, 190, 0.97)', dark: 'rgba(19, 19, 19, 0.975)' },
    '--dsw-alias-bg-layer-3': { light: 'rgba(190, 190, 190, 0.94)', dark: 'rgba(46, 46, 46, 0.90)' },
    '--dsw-alias-bg-layer-4': { light: 'rgba(145, 145, 145, 0.88)', dark: 'rgba(46, 46, 46, 0.96)' },
    '--dsw-alias-bg-overlay': { light: 'rgba(190, 190, 190, 0.97)', dark: 'rgba(19, 19, 19, 0.975)' },
    '--dsw-alias-bg-module-platform': { light: 'rgba(163, 163, 163, 0.94)', dark: 'rgba(31, 31, 31, 0.94)' },
    '--dsw-alias-card-fill': { light: 'rgba(190, 190, 190, 0.94)', dark: 'rgba(46, 46, 46, 0.92)' },
    '--dsw-alias-card-fill-hover': { light: 'rgba(200, 200, 200, 0.94)', dark: 'rgba(67, 67, 67, 0.96)' },
  };
  for (const [token, modes] of Object.entries(expected)) {
    const entry = tokens[token];
    assert.ok(entry && typeof entry === 'object', `${token} exposed`);
    for (const mode of ['light', 'dark']) {
      assert.equal(entry[mode], modes[mode], `${token} ${mode} final neutral fallback`);
      const rgba = entry[mode].match(/^rgba\((\d+), (\d+), (\d+), ([0-9.]+)\)$/);
      assert.ok(rgba, `${token} ${mode} is a plain rgba fallback`);
      assert.equal(rgba[1], rgba[2], `${token} ${mode} equal red/green channels`);
      assert.equal(rgba[2], rgba[3], `${token} ${mode} equal green/blue channels`);
    }
    assert.notEqual(entry.light, entry.dark, `${token} keeps explicit light/dark modes`);
  }
  // Retired navy graphite/slate raw fallbacks must not survive in the exported
  // token map (the map is the value handed to the host token override layer).
  for (const retired of ['rgba(24, 33, 47, 0.94)', 'rgba(18, 27, 40, 0.975)', 'rgba(20, 30, 44, 0.94)']) {
    for (const [token, entry] of Object.entries(tokens)) {
      assert.notEqual(entry.light, retired, `${token} light not retired navy ${retired}`);
      assert.notEqual(entry.dark, retired, `${token} dark not retired navy ${retired}`);
    }
  }
});

const COOL_WALLPAPER_EXPECTED = {
  '--dsw-alias-bg-layer-1': { light: 'rgba(162, 173, 186, 0.94)', dark: 'rgba(25, 33, 45, 0.94)' },
  '--dsw-alias-bg-layer-2': { light: 'rgba(186, 196, 206, 0.97)', dark: 'rgba(15, 21, 31, 0.975)' },
  '--dsw-alias-bg-layer-3': { light: 'rgba(186, 196, 206, 0.94)', dark: 'rgba(40, 48, 60, 0.90)' },
  '--dsw-alias-bg-layer-4': { light: 'rgba(146, 158, 172, 0.88)', dark: 'rgba(40, 48, 60, 0.96)' },
  '--dsw-alias-bg-overlay': { light: 'rgba(186, 196, 206, 0.97)', dark: 'rgba(15, 21, 31, 0.975)' },
  '--dsw-alias-bg-module-platform': { light: 'rgba(162, 173, 186, 0.94)', dark: 'rgba(25, 33, 45, 0.94)' },
  '--dsw-alias-card-fill': { light: 'rgba(186, 196, 206, 0.94)', dark: 'rgba(40, 48, 60, 0.92)' },
  '--dsw-alias-card-fill-hover': { light: 'rgba(196, 205, 213, 0.94)', dark: 'rgba(62, 69, 80, 0.96)' },
  // v2.2.6 seven dense popup surfaces share the Cool high ramp at .985.
  '--dsw-menu-surface-fill': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
  '--dsw-specific-menu': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
  '--dsw-alias-hovercard-bg': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
  '--dsw-alias-toast-bg': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
  '--dsw-alias-tooltip-bg': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
  '--dsw-specific-tip': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
  '--dsw-alias-menu-group-header-fill': { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' },
};

test('Runtime token bridge', 'wallpaperTokensForTint returns the identical neutral base for every non-exact-cool input and a frozen full Cool map preserving all non-shared tokens', () => {
  assert.equal(typeof t.wallpaperTokensForTint, 'function');
  const base = t.WALLPAPER_TOKENS;
  const baseSnapshot = JSON.parse(JSON.stringify(base));
  for (const tint of ['neutral', 'warm', 'Cool', 'COOL', ' cool', 'cool ', 'cool\n', 'cooler', '', undefined, null, 0, false, true, {}, ['cool']]) {
    assert.strictEqual(t.wallpaperTokensForTint(tint), base, `tint ${JSON.stringify(tint)} must return the neutral base object by identity`);
  }
  const cool = t.wallpaperTokensForTint('cool');
  assert.notStrictEqual(cool, base, 'Cool is a distinct map');
  assert.ok(Object.isFrozen(cool), 'Cool map is frozen');
  assert.deepEqual(Object.keys(cool), Object.keys(base), 'Cool preserves every base key in order');
  for (const name of Object.keys(base)) {
    assert.ok(Object.hasOwn(cool, name), `${name} present in Cool map`);
    assert.ok(Object.isFrozen(cool[name]), `${name} mode pair frozen`);
    assert.equal(typeof cool[name].light, 'string', `${name} keeps light mode`);
    assert.equal(typeof cool[name].dark, 'string', `${name} keeps dark mode`);
    if (COOL_WALLPAPER_EXPECTED[name]) {
      assert.deepEqual({ light: cool[name].light, dark: cool[name].dark }, COOL_WALLPAPER_EXPECTED[name], `${name} Cool ramp values`);
      for (const value of Object.values(COOL_WALLPAPER_EXPECTED[name])) {
        const rgba = value.match(/^rgba\((\d+), (\d+), (\d+), ([0-9.]+)\)$/);
        assert.ok(rgba, `${name} Cool uses plain rgba: ${value}`);
        // Cool is blue-grey slate, never equal-channel neutral.
        assert.ok(!(rgba[1] === rgba[2] && rgba[2] === rgba[3]), `${name} Cool channels must differ from neutral grey: ${value}`);
      }
    } else {
      assert.strictEqual(cool[name], base[name], `${name} non-shared token preserved by identity in Cool map`);
    }
  }
  assert.equal(Object.keys(COOL_WALLPAPER_EXPECTED).length, 15, 'eight shared Cool surfaces + seven v2.2.6 popup surfaces');
  // Building Cool must not mutate or re-freeze the neutral base.
  assert.deepEqual(JSON.parse(JSON.stringify(base)), baseSnapshot, 'neutral base unchanged after Cool builder');
  assert.deepEqual(JSON.parse(JSON.stringify(t.WALLPAPER_TOKENS)), baseSnapshot);
  assert.strictEqual(t.wallpaperTokensForTint('neutral'), base);
  const coolAgain = t.wallpaperTokensForTint('cool');
  assert.deepEqual(JSON.parse(JSON.stringify(coolAgain)), JSON.parse(JSON.stringify(cool)));
});

test('Runtime token bridge', 'controller registers neutral wallpaper tokens, re-registers on Cool tint switch after releasing the old layer, skips same-tint publishes, and restores neutral', async () => {
  const realImage = sandbox.Image;
  class FakeWallpaperImage {
    constructor() { this.naturalWidth = 1024; this.naturalHeight = 768; this._src = ''; this.onload = null; this.onerror = null; }
    set src(value) { this._src = String(value); if (typeof this.onload === 'function') this.onload(); }
    get src() { return this._src; }
    setAttribute() {} removeAttribute() {} addEventListener() {} removeEventListener() {}
  }
  sandbox.Image = FakeWallpaperImage;
  const source = t.SCHEMA.backdropTokenSource;
  const neutral = t.WALLPAPER_TOKENS;
  const saved = {
    ...t.makeDefaultBackdropSettings(), enabled: true, kind: 'url', url: 'https://example.com/wall.webp',
  };
  const harness = makeControllerHarness({ saved });
  try {
    await microtasks();
    const events = () => harness.overrideEvents.filter((event) => event.source === source);
    const overrides = () => events().filter((event) => event.type === 'override');
    const releases = () => events().filter((event) => event.type === 'release');
    assert.equal(harness.snapshot().active, true, 'URL wallpaper became active');
    assert.equal(harness.snapshot().kind, 'url');
    assert.equal(harness.snapshot().tintCast, 'neutral');
    assert.equal(harness.root.getAttribute('data-gg-tint'), 'neutral');
    let calls = overrides();
    assert.equal(calls.length, 1, 'active wallpaper registered one conditional token layer');
    assert.strictEqual(calls[0].tokens, neutral, 'neutral wallpaper registers the neutral base map by identity');
    assert.equal(releases().length, 0);
    const neutralId = calls[0].id;
    // Same-tint publishes must reuse the layer (no release, no override call).
    assert.equal(harness.controller.setProfileSetting('flowSpeed', 62), true);
    await microtasks();
    assert.equal(overrides().length, 1, 'unrelated same-tint publish did not re-register wallpaper tokens');
    assert.equal(releases().length, 0);
    assert.equal(harness.root.getAttribute('data-gg-tint'), 'neutral');
    // Switch Neutral -> Cool: old layer released first, then Cool map registered.
    const beforeCool = harness.overrideEvents.length;
    assert.equal(harness.controller.setProfileSetting('tintCast', 'cool'), true);
    await microtasks();
    assert.equal(harness.snapshot().tintCast, 'cool');
    assert.equal(harness.snapshot().profile.tintCast, 'cool');
    assert.equal(harness.persisted().profiles.dark.tintCast, 'cool');
    assert.equal(harness.persisted().profiles.light.tintCast, 'cool');
    assert.equal(harness.root.getAttribute('data-gg-tint'), 'cool', 'root tint attribute updated');
    const coolEvents = harness.overrideEvents.slice(beforeCool).filter((event) => event.source === source);
    assert.deepEqual(coolEvents.map((event) => event.type), ['release', 'override'], 'tint switch releases the old layer before registering Cool');
    assert.equal(coolEvents[0].id, neutralId, 'released layer is exactly the old neutral registration');
    assert.deepEqual(JSON.parse(JSON.stringify(coolEvents[1].tokens)), JSON.parse(JSON.stringify(t.wallpaperTokensForTint('cool'))), 'controller registers the builder Cool map');
    assert.notStrictEqual(coolEvents[1].tokens, neutral, 'Cool registration is a distinct map');
    const coolTokens = coolEvents[1].tokens;
    for (const [name, expected] of Object.entries(COOL_WALLPAPER_EXPECTED)) {
      assert.deepEqual({ light: coolTokens[name].light, dark: coolTokens[name].dark }, expected, `controller Cool registration ${name}`);
    }
    assert.strictEqual(coolTokens['--dsw-alias-bg-base'], neutral['--dsw-alias-bg-base'], 'non-shared token passed through unchanged');
    assert.deepEqual({ light: coolTokens['--dsw-alias-tooltip-bg'].light, dark: coolTokens['--dsw-alias-tooltip-bg'].dark }, COOL_WALLPAPER_EXPECTED['--dsw-alias-tooltip-bg'], 'tooltip is now one of the seven Cool popup overrides');
    assert.strictEqual(coolTokens['--dsw-alias-button-floating-fill'], neutral['--dsw-alias-button-floating-fill'], 'other non-shared token passed through unchanged');
    assert.deepEqual(JSON.parse(JSON.stringify(t.WALLPAPER_TOKENS)), JSON.parse(JSON.stringify(neutral)), 'controller Cool switch did not mutate neutral base');
    const coolId = coolEvents[1].id;
    assert.equal(overrides().length, 2);
    assert.equal(releases().length, 1);
    // Another same-tint publish in Cool stays registered exactly once.
    assert.equal(harness.controller.setAccentPreset('ruby'), true);
    await microtasks();
    assert.equal(overrides().length, 2, 'same-tint Cool publish did not re-register');
    assert.equal(releases().length, 1);
    assert.strictEqual(overrides()[1].tokens, coolTokens);
    // Switch Cool -> Neutral: release the Cool layer first, then register neutral base again.
    const beforeNeutral = harness.overrideEvents.length;
    assert.equal(harness.controller.setProfileSetting('tintCast', 'neutral'), true);
    await microtasks();
    assert.equal(harness.root.getAttribute('data-gg-tint'), 'neutral');
    const backEvents = harness.overrideEvents.slice(beforeNeutral).filter((event) => event.source === source);
    assert.deepEqual(backEvents.map((event) => event.type), ['release', 'override'], 'switching back releases Cool before re-registering Neutral');
    assert.equal(backEvents[0].id, coolId, 'released layer is exactly the Cool registration');
    assert.strictEqual(backEvents[1].tokens, neutral, 'Neutral switch registers the neutral base map again');
    assert.equal(overrides().length, 3);
    assert.equal(releases().length, 2);
    const restoredId = backEvents[1].id;
    harness.controller.dispose();
    const finalRelease = harness.overrideEvents.filter((event) => event.source === source && event.type === 'release').pop();
    assert.equal(finalRelease.id, restoredId, 'dispose releases the active wallpaper token layer');
  } finally {
    try { harness.controller.dispose(); } catch (_) {}
    if (realImage === undefined) delete sandbox.Image; else sandbox.Image = realImage;
  }
});

test('Runtime token bridge', 'native shared-surface CSS bridge resolves neutral ramp tokens with original alphas normally and opaque solids under reduced transparency', () => {
  const squash = (value) => String(value).replace(/\s+/g, ' ').trim();
  // Normal transparency: low-specificity bridge on the active themed body.
  // Neutral fallbacks: dark hi/mid/lo = 46/31/19, light hi/mid/lo = 190/163/145.
  const normalExpected = {
    dark: {
      '--dsw-alias-bg-layer-1': 'rgba(31, 31, 31, .94)',
      '--dsw-alias-bg-layer-2': 'rgba(19, 19, 19, .975)',
      '--dsw-alias-bg-layer-3': 'rgba(46, 46, 46, .90)',
      '--dsw-alias-bg-layer-4': 'rgba(46, 46, 46, .96)',
      '--dsw-alias-bg-overlay': 'rgba(19, 19, 19, .975)',
      '--dsw-alias-bg-module-platform': 'rgba(31, 31, 31, .94)',
      '--dsw-alias-card-fill': 'rgba(46, 46, 46, .92)',
      '--dsw-alias-card-fill-hover': 'color-mix(in srgb, rgb(46, 46, 46) 90%, #ffffff)',
    },
    light: {
      '--dsw-alias-bg-layer-1': 'rgba(163, 163, 163, .94)',
      '--dsw-alias-bg-layer-2': 'rgba(190, 190, 190, .97)',
      '--dsw-alias-bg-layer-3': 'rgba(190, 190, 190, .94)',
      '--dsw-alias-bg-layer-4': 'rgba(145, 145, 145, .88)',
      '--dsw-alias-bg-overlay': 'rgba(190, 190, 190, .97)',
      '--dsw-alias-bg-module-platform': 'rgba(163, 163, 163, .94)',
      '--dsw-alias-card-fill': 'rgba(190, 190, 190, .94)',
      '--dsw-alias-card-fill-hover': 'color-mix(in srgb, rgb(190, 190, 190) 85%, #ffffff)',
    },
  };
  // OS reduced transparency: later, higher-specificity important bridge yields
  // fixed opaque RGB (and opaque color-mix) for the same neutral ramp.
  const reduceExpected = {
    dark: {
      '--dsw-alias-bg-layer-1': 'rgb(31, 31, 31)',
      '--dsw-alias-bg-layer-2': 'rgb(19, 19, 19)',
      '--dsw-alias-bg-layer-3': 'rgb(46, 46, 46)',
      '--dsw-alias-bg-layer-4': 'rgb(46, 46, 46)',
      '--dsw-alias-bg-overlay': 'rgb(19, 19, 19)',
      '--dsw-alias-bg-module-platform': 'rgb(31, 31, 31)',
      '--dsw-alias-card-fill': 'rgb(46, 46, 46)',
      '--dsw-alias-card-fill-hover': 'color-mix(in srgb, rgb(46, 46, 46) 90%, #ffffff)',
    },
    light: {
      '--dsw-alias-bg-layer-1': 'rgb(163, 163, 163)',
      '--dsw-alias-bg-layer-2': 'rgb(190, 190, 190)',
      '--dsw-alias-bg-layer-3': 'rgb(190, 190, 190)',
      '--dsw-alias-bg-layer-4': 'rgb(145, 145, 145)',
      '--dsw-alias-bg-overlay': 'rgb(190, 190, 190)',
      '--dsw-alias-bg-module-platform': 'rgb(163, 163, 163)',
      '--dsw-alias-card-fill': 'rgb(190, 190, 190)',
      '--dsw-alias-card-fill-hover': 'color-mix(in srgb, rgb(190, 190, 190) 85%, #ffffff)',
    },
  };
  const retiredNavy = /(?:24, 33, 47|18, 27, 40|20, 30, 44|8, 12, 19|16, 24, 36)/;
  for (const scheme of ['dark', 'light']) {
    const normalDoc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
    const reduceDoc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
    for (const [token, expected] of Object.entries(normalExpected[scheme])) {
      const normal = css.longhand(normalDoc.body, token, { media: MEDIA_NORMAL });
      assert.equal(normal.important, false, `${scheme}/${token}: normal bridge stays low-specificity/non-important (winner ${normal.selector})`);
      assert.equal(squash(normal.resolved), expected, `${scheme}/${token}: normal resolved neutral token via ${normal.selector}`);
      assert.ok(!retiredNavy.test(normal.resolved), `${scheme}/${token}: normal bridge must not reintroduce navy raw fallback (${normal.resolved})`);
      const reduced = css.longhand(reduceDoc.body, token, { media: MEDIA_REDUCE });
      assert.equal(reduced.important, true, `${scheme}/${token}: reduced-transparency bridge must be !important (winner ${reduced.selector})`);
      assert.equal(squash(reduced.resolved), reduceExpected[scheme][token], `${scheme}/${token}: OS reduce resolves opaque neutral value via ${reduced.selector}`);
      assert.ok(!/\brgba\(|transparent/i.test(reduced.resolved), `${scheme}/${token}: OS reduce bridge must not use alpha/transparent colors (${reduced.resolved})`);
    }
  }
});

// ===========================================================================
// 9. v2.2.5 maximized/fullscreen workbench state
// ===========================================================================
function makeFakeWorkbenchPanel(initialAttrs = {}) {
  const attrs = new Map(Object.entries(initialAttrs).map(([name, value]) => [name, String(value)]));
  return {
    tagName: 'DIV', className: 'acoR2W_panel', attrs, writes: [],
    getAttribute(name) { return attrs.has(name) ? attrs.get(name) : null; },
    hasAttribute(name) { return attrs.has(name); },
    setAttribute(name, value) { attrs.set(name, String(value)); this.writes.push({ op: 'set', name, value: String(value) }); },
    removeAttribute(name) { attrs.delete(name); this.writes.push({ op: 'remove', name }); },
  };
}

function isWorkbenchObserver(observer, expectedBody) {
  return observer.observeCalls.some(({ target, options }) => target === expectedBody && options
    && options.subtree === true && options.attributes === true
    && !('childList' in options) && !('characterData' in options)
    && Array.isArray(options.attributeFilter) && options.attributeFilter.length === 2
    && options.attributeFilter[0] === 'data-sidebar-right-panel'
    && options.attributeFilter[1] === 'data-sidebar-right-open');
}

test('Workbench maximized layout', 'workbenchMaximizedIn is true only when the same host panel is fullscreen and open, and safely false for every other shape', () => {
  assert.equal(typeof t.workbenchMaximizedIn, 'function');
  const fullOpen = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'fullscreen', 'data-sidebar-right-open': 'true' });
  const fullClosedFalse = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'fullscreen', 'data-sidebar-right-open': 'false' });
  const fullClosedMissing = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'fullscreen' });
  const pushOpen = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'push', 'data-sidebar-right-open': 'true' });
  const openOnly = makeFakeWorkbenchPanel({ 'data-sidebar-right-open': 'true' });
  const selector = '[data-sidebar-right-panel="fullscreen"]';
  // Mirrors a real DOM query: only elements whose own panel attr is fullscreen
  // are returned, and only their own open attr is inspected by the helper.
  function docWith(panels) {
    return {
      queries: [],
      querySelectorAll(requested) {
        this.queries.push(requested);
        return panels.filter((panel) => panel && typeof panel.getAttribute === 'function' && panel.getAttribute('data-sidebar-right-panel') === 'fullscreen');
      },
    };
  }
  for (const [label, panels] of [
    ['fullscreen + open=true on same panel', [fullOpen]],
    ['closed fullscreen panel plus a later open fullscreen panel', [fullClosedFalse, fullOpen]],
    ['open push panel before a fullscreen open panel', [pushOpen, fullOpen]],
  ]) {
    const doc = docWith(panels);
    assert.equal(t.workbenchMaximizedIn(doc), true, label);
    assert.deepEqual(doc.queries, [selector], label + ': only the fullscreen selector is queried');
  }
  for (const [label, panels] of [
    ['no panels', []],
    ['dock push while open', [pushOpen]],
    ['fullscreen but open=false', [fullClosedFalse]],
    ['fullscreen but open attr absent', [fullClosedMissing]],
    ['open attr but no fullscreen panel', [openOnly]],
    ['fullscreen closed plus a different push/open panel (never combine attrs across elements)', [fullClosedFalse, pushOpen]],
    ['missing fullscreen plus different push/open panel', [fullClosedMissing, pushOpen]],
  ]) {
    assert.equal(t.workbenchMaximizedIn(docWith(panels)), false, label);
  }
  // Exact string semantics: only lowercase "true" on the same element counts.
  for (const open of ['TRUE', 'True', '1', 'yes', 'on', 'true ', ' true', '', 'undefined']) {
    const panel = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'fullscreen', 'data-sidebar-right-open': open });
    assert.equal(t.workbenchMaximizedIn(docWith([panel])), false, `open=${JSON.stringify(open)} is not open=true`);
  }
  for (const panelValue of ['push', 'FULLSCREEN', 'fullscreen ', '', 'maximized']) {
    const panel = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': panelValue, 'data-sidebar-right-open': 'true' });
    assert.equal(t.workbenchMaximizedIn(docWith([panel])), false, `panel=${JSON.stringify(panelValue)} is not fullscreen`);
  }
  // Array-like NodeList works; malformed/missing/throwing DOM reads return false.
  assert.equal(t.workbenchMaximizedIn({ querySelectorAll: () => ({ length: 1, 0: fullOpen }) }), true, 'array-like NodeList');
  assert.equal(t.workbenchMaximizedIn({ querySelectorAll: () => ({ length: 3, 0: null, 1: {}, 2: fullOpen }) }), true, 'skips malformed entries before a valid panel');
  // Defensive same-panel recheck: even if a query result is stale or a test
  // double returns a non-fullscreen element, open=true alone cannot pass.
  const rogueOpenOnly = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'push', 'data-sidebar-right-open': 'true' });
  const rogueMissingPanel = makeFakeWorkbenchPanel({ 'data-sidebar-right-open': 'true' });
  assert.equal(t.workbenchMaximizedIn({ querySelectorAll: () => [rogueOpenOnly] }), false, 'returned push/open element is rechecked and rejected');
  assert.equal(t.workbenchMaximizedIn({ querySelectorAll: () => [rogueMissingPanel] }), false, 'returned element missing panel attr is rejected');
  assert.equal(t.workbenchMaximizedIn({ querySelectorAll: () => [rogueOpenOnly, fullOpen] }), true, 'a later genuinely fullscreen+open element still counts');
  assert.equal(rogueOpenOnly.writes.length + rogueMissingPanel.writes.length, 0);
  for (const malformedDoc of [
    undefined, null, {}, { querySelectorAll: null }, { querySelectorAll: 42 },
    { querySelectorAll: () => { throw new Error('query failed'); } },
    { querySelectorAll: () => null }, { querySelectorAll: () => undefined },
    { querySelectorAll: () => ({}) }, { querySelectorAll: () => ({ length: '1', 0: fullOpen }) },
    { querySelectorAll: () => [] }, { querySelectorAll: () => [null, {}, { getAttribute: null }] },
    { querySelectorAll: () => [{ getAttribute() { throw new Error('attribute read failed'); } }] },
  ]) {
    let result;
    assert.doesNotThrow(() => { result = t.workbenchMaximizedIn(malformedDoc); });
    assert.equal(result, false);
  }
  // Pure read-only probe: no host attribute writes, even on the successful path.
  assert.equal(fullOpen.writes.length, 0);
  assert.equal(fullClosedFalse.writes.length, 0);
  assert.equal(pushOpen.writes.length, 0);
  assert.equal(fullOpen.getAttribute('data-sidebar-right-panel'), 'fullscreen');
  assert.equal(fullOpen.getAttribute('data-sidebar-right-open'), 'true');
});

test('Workbench maximized layout', 'real controller toggles root data-gg-workbench-maximized on observer maximize/exit/close with synchronous read-only sync and no rAF or host writes', () => {
  const panel = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'push', 'data-sidebar-right-open': 'true' });
  const saved = { ...t.makeDefaultBackdropSettings(), enabled: true, kind: 'none' };
  const h = makeControllerHarness({ saved, workbenchPanels: [panel] });
  try {
    const { controller, root, observerState } = h;
    const attr = () => root.getAttribute('data-gg-workbench-maximized');
    assert.equal(h.snapshot().enabled, true);
    assert.equal(attr(), null, 'normal docked push panel is not marked');
    const workbenchObservers = () => observerState.instances.filter((instance) => isWorkbenchObserver(instance, h.fakeDocument.body));
    assert.equal(workbenchObservers().length, 1, 'enabled controller constructs one owned workbench observer');
    const observer = workbenchObservers()[0];
    assert.equal(observer.connected, true);
    assert.equal(observer.observeCalls.length, 1);
    const observation = observer.observeCalls[0];
    assert.strictEqual(observation.target, h.fakeDocument.body, 'observes document.body');
    assert.deepEqual({ ...observation.options, attributeFilter: [...observation.options.attributeFilter] }, {
      subtree: true, attributes: true, attributeFilter: ['data-sidebar-right-panel', 'data-sidebar-right-open'],
    }, 'attributes-only subtree observation on exactly the two host attributes');
    assert.ok(!('childList' in observation.options) && !('characterData' in observation.options), 'never observes childList/characterData');
    assert.equal(root.getAttribute('data-gg-workbench-maximized'), null);
    // Reset instrumentation after initial startup.
    panel.writes.length = 0; observerState.hostDomWrites.length = 0; observerState.rafCalls = 0;
    const otherRootAttrs = JSON.stringify([...root.attrs].filter(([name]) => name !== 'data-gg-workbench-maximized'));
    const fire = () => observer.callback([{ type: 'attributes', attributeName: 'data-sidebar-right-panel', target: panel }]);
    // Host maximizes: fullscreen while still open=true. The callback alone syncs.
    panel.setAttribute('data-sidebar-right-panel', 'fullscreen'); panel.writes.length = 0;
    assert.equal(attr(), null, 'no polling: root attr changes only when observer callback runs');
    fire();
    assert.equal(attr(), 'true', 'maximize callback marks root');
    assert.equal(observerState.rafCalls, 0, 'sync uses no requestAnimationFrame');
    assert.equal(workbenchObservers().length, 1, 'callback reuses owned observer');
    assert.equal(JSON.stringify([...root.attrs].filter(([name]) => name !== 'data-gg-workbench-maximized')), otherRootAttrs, 'only the owned workbench marker changes on root');
    // Exit fullscreen back to push while open stays true.
    panel.setAttribute('data-sidebar-right-panel', 'push'); panel.writes.length = 0;
    fire();
    assert.equal(attr(), null, 'exit-fullscreen callback removes root marker');
    // Still fullscreen but the panel closes (open false) => no maximized state.
    panel.setAttribute('data-sidebar-right-panel', 'fullscreen');
    panel.setAttribute('data-sidebar-right-open', 'false'); panel.writes.length = 0;
    fire();
    assert.equal(attr(), null, 'closed fullscreen panel is not marked');
    // Reopen while fullscreen => marked again.
    panel.setAttribute('data-sidebar-right-open', 'true'); panel.writes.length = 0;
    fire();
    assert.equal(attr(), 'true');
    // Host removes open attr entirely on collapse => marker removed.
    panel.removeAttribute('data-sidebar-right-open'); panel.writes.length = 0;
    fire();
    assert.equal(attr(), null, 'missing open attr removes marker');
    // Reopen once more so final state is marked, then check the whole callback
    // sequence made zero host-node writes/reparenting and zero rAF calls.
    panel.setAttribute('data-sidebar-right-open', 'true'); panel.writes.length = 0;
    fire();
    assert.equal(attr(), 'true');
    assert.equal(panel.writes.length, 0, 'runtime never writes the observed host panel');
    assert.equal(observerState.hostDomWrites.length, 0, 'runtime never adds/removes/reparents host body children');
    assert.equal(observerState.rafCalls, 0, 'no animation frames scheduled by workbench tracking');
    assert.deepEqual(panel.attrs.get('data-sidebar-right-panel'), 'fullscreen');
    assert.equal(panel.getAttribute('data-sidebar-right-open'), 'true');
    assert.equal(h.root.style.getPropertyValue('--gg-workbench-maximized'), '');
  } finally { h.controller.dispose(); }
});

test('Workbench maximized layout', 'controller never combines attrs across panels, syncs on enabled publishes, and works gracefully without MutationObserver', async () => {
  // Two panels: the fullscreen one is closed; a different docked panel is open.
  const closedFull = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'fullscreen', 'data-sidebar-right-open': 'false' });
  const openPush = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'push', 'data-sidebar-right-open': 'true' });
  const saved = { ...t.makeDefaultBackdropSettings(), enabled: true, kind: 'none' };
  {
    const h = makeControllerHarness({ saved, workbenchPanels: [closedFull, openPush] });
    try {
      const { controller, root, observerState } = h;
      const attr = () => root.getAttribute('data-gg-workbench-maximized');
      assert.equal(attr(), null, 'attrs on two different panels must not be combined');
      const workbenchObservers = () => observerState.instances.filter((instance) => isWorkbenchObserver(instance, h.fakeDocument.body));
      assert.equal(workbenchObservers().length, 1);
      const observer = workbenchObservers()[0];
      observer.callback([]);
      assert.equal(attr(), null, 'observer callback still refuses cross-panel combination');
      // Host changes state without the callback firing: the next enabled
      // publish must still resync synchronously through startWorkbenchWatch.
      closedFull.setAttribute('data-sidebar-right-open', 'true'); closedFull.writes.length = 0; openPush.writes.length = 0;
      assert.equal(attr(), null, 'not observed until callback or publish');
      assert.equal(controller.setProfileSetting('flowSpeed', 63), true);
      await microtasks();
      assert.equal(attr(), 'true', 'enabled publish resyncs maximized state even without callback');
      assert.equal(workbenchObservers().length, 1, 'publish reuses existing observer');
      assert.equal(observer.observeCalls.length, 1, 'existing workbench observer is not re-observed on publish');
      // Host docks closedFull again; publish removes the marker without callback.
      closedFull.setAttribute('data-sidebar-right-panel', 'push'); closedFull.writes.length = 0;
      assert.equal(controller.setAccentPreset('emerald'), true);
      await microtasks();
      assert.equal(attr(), null, 'enabled publish resyncs exit even without callback');
      // Now openPush itself becomes fullscreen while open => that same panel has both.
      openPush.setAttribute('data-sidebar-right-panel', 'fullscreen'); openPush.writes.length = 0;
      observer.callback([]);
      assert.equal(attr(), 'true', 'same open panel becoming fullscreen is marked');
      assert.equal(closedFull.writes.length + openPush.writes.length, 0, 'runtime wrote neither host panel');
      assert.equal(observerState.hostDomWrites.length, 0);
    } finally { h.controller.dispose(); }
  }
  // No MutationObserver available: initial sync and publish-driven resync still work.
  const panel = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'fullscreen', 'data-sidebar-right-open': 'true' });
  {
    const h = makeControllerHarness({ saved: { ...saved }, workbenchPanels: [panel], withMutationObserver: false });
    try {
      const { controller, root, observerState } = h;
      const attr = () => root.getAttribute('data-gg-workbench-maximized');
      assert.equal(observerState.instances.length, 0, 'no observer constructed when MutationObserver unavailable');
      assert.equal(attr(), 'true', 'initial synchronous sync still marks already-maximized panel');
      panel.setAttribute('data-sidebar-right-panel', 'push'); panel.writes.length = 0;
      assert.equal(controller.setAccentPreset('ruby'), true);
      await microtasks();
      assert.equal(attr(), null, 'publish sync removes marker without observer support');
      panel.setAttribute('data-sidebar-right-panel', 'fullscreen'); panel.writes.length = 0;
      assert.equal(controller.setAccentPreset('amethyst'), true);
      await microtasks();
      assert.equal(attr(), 'true', 'publish sync restores marker without observer support');
      assert.equal(panel.writes.length, 0);
    } finally { h.controller.dispose(); }
  }
});

test('Workbench maximized layout', 'disable removes marker and disconnects observer; stale callbacks are ignored; re-enable and dispose tear down owned observation cleanly', () => {
  const panel = makeFakeWorkbenchPanel({ 'data-sidebar-right-panel': 'fullscreen', 'data-sidebar-right-open': 'true' });
  const saved = { ...t.makeDefaultBackdropSettings(), enabled: true, kind: 'none' };
  const h = makeControllerHarness({ saved, workbenchPanels: [panel] });
  try {
    const { controller, root, observerState } = h;
    const attr = () => root.getAttribute('data-gg-workbench-maximized');
    assert.equal(attr(), 'true', 'starts marked for fullscreen open panel');
    const workbenchObservers = () => observerState.instances.filter((instance) => isWorkbenchObserver(instance, h.fakeDocument.body));
    assert.equal(workbenchObservers().length, 1);
    const first = workbenchObservers()[0];
    assert.equal(first.connected, true);
    panel.writes.length = 0; observerState.hostDomWrites.length = 0;
    // Disable theme: stopWorkbenchWatch disconnects and removes root attr.
    assert.equal(controller.setEnabled(false), true);
    assert.equal(h.snapshot().enabled, false);
    assert.equal(attr(), null, 'disable removes root marker even though host remains maximized');
    assert.equal(first.connected, false, 'disable disconnects observer');
    assert.equal(first.disconnectCalls, 1);
    assert.equal(workbenchObservers().length, 1, 'disable does not construct another observer');
    // A late callback delivered after disconnect is ignored while disabled.
    observerState.rafCalls = 0;
    first.callback([]);
    assert.equal(attr(), null, 'stale callback cannot re-mark disabled theme');
    assert.equal(observerState.rafCalls, 0);
    // Re-enable while host is still maximized: new owned observer + immediate sync.
    assert.equal(controller.setEnabled(true), true);
    assert.equal(h.snapshot().enabled, true);
    assert.equal(workbenchObservers().length, 2, 're-enable creates a fresh observer after teardown');
    const second = workbenchObservers()[1];
    assert.notStrictEqual(second, first);
    assert.equal(second.connected, true);
    assert.equal(second.disconnectCalls, 0);
    assert.equal(attr(), 'true', 're-enable immediately resyncs maximized state');
    // Old callback remains harmless; new one controls the attr.
    first.callback([]);
    assert.equal(attr(), 'true');
    panel.setAttribute('data-sidebar-right-panel', 'push'); panel.writes.length = 0;
    second.callback([]);
    assert.equal(attr(), null, 'new observer callback removes marker on dock');
    panel.setAttribute('data-sidebar-right-panel', 'fullscreen'); panel.writes.length = 0;
    second.callback([]);
    assert.equal(attr(), 'true');
    // Dispose while active/maximized: disconnect, clear attr, stale callback inert.
    controller.dispose();
    assert.equal(attr(), null, 'dispose removes root marker');
    assert.equal(second.connected, false, 'dispose disconnects active observer');
    assert.equal(second.disconnectCalls, 1);
    assert.equal(workbenchObservers().length, 2, 'dispose does not create observers');
    observerState.rafCalls = 0;
    second.callback([]);
    assert.equal(attr(), null, 'callback after dispose cannot re-mark root');
    assert.equal(observerState.rafCalls, 0, 'no rAF from stale callback');
    assert.equal(panel.writes.length, 0, 'runtime wrote no host panel attrs');
    assert.equal(observerState.hostDomWrites.length, 0, 'no host childList/reparenting writes');
  } finally { try { h.controller.dispose(); } catch (_) {} }
});

test('Workbench maximized layout', 'CSS hides only the covered center column, with visibility hidden/opacity 0/pointer-events none, only for active theme + exact root marker', () => {
  const centerClass = hostClass('shell', 'centercol');
  const sidebarClass = hostClass('shell', 'sidebarcol');
  const rightPanelClass = hostClass('timeline_tools', 'panel_2');
  const readColumn = (el, env) => ({
    visibility: css.longhand(el, 'visibility', env),
    opacity: css.longhand(el, 'opacity', env),
    pointerEvents: css.longhand(el, 'pointer-events', env),
    display: css.longhand(el, 'display', env),
    transition: css.longhand(el, 'transition', env),
  });
  const assertShown = (state, label) => {
    assert.notEqual(state.visibility.raw, 'hidden', `${label}: visibility must not be hidden`);
    assert.notEqual(state.opacity.raw, '0', `${label}: opacity must not be 0`);
    assert.notEqual(state.pointerEvents.raw, 'none', `${label}: pointer-events must not be none`);
    assert.notEqual(state.display.raw, 'none', `${label}: never display:none`);
  };
  for (const scheme of ['dark', 'light']) {
    // Maximized marker + active theme body => covered center column is hidden.
    {
      const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
      doc.html.attrs['data-gg-workbench-maximized'] = 'true';
      const center = addSurface(doc, centerClass);
      const state = readColumn(center, { media: MEDIA_NORMAL });
      assert.equal(state.visibility.raw, 'hidden', `${scheme}: center visibility hidden`);
      assert.equal(state.visibility.important, true);
      assert.equal(state.opacity.raw, '0', `${scheme}: center opacity 0`);
      assert.equal(state.opacity.important, true);
      assert.equal(state.pointerEvents.raw, 'none', `${scheme}: center pointer-events none`);
      assert.equal(state.pointerEvents.important, true);
      assert.notEqual(state.display.raw, 'none', `${scheme}: center stays laid out, never display:none`);
      assert.equal(state.transition.raw, 'none', `${scheme}: no transition on hide`);
      assert.equal(state.transition.important, true);
      // Same marker under reduced transparency/motion computes the same hide.
      const reducedDoc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
      reducedDoc.html.attrs['data-gg-workbench-maximized'] = 'true';
      const reducedCenter = addSurface(reducedDoc, centerClass);
      const reducedState = readColumn(reducedCenter, { media: MEDIA_REDUCE });
      assert.equal(reducedState.visibility.raw, 'hidden');
      assert.equal(reducedState.opacity.raw, '0');
      assert.equal(reducedState.pointerEvents.raw, 'none');
      assert.notEqual(reducedState.display.raw, 'none');
      // Left navigation column and right workbench panel keep their own visibility.
      const sidebar = addSurface(doc, sidebarClass);
      const rightPanel = addSurface(doc, rightPanelClass);
      assertShown(readColumn(sidebar, { media: MEDIA_NORMAL }), `${scheme}: left sidebar column`);
      assertShown(readColumn(rightPanel, { media: MEDIA_NORMAL }), `${scheme}: right workbench panel`);
      // Only the center column gets the hide declarations; siblings keep their own state.
      assert.notStrictEqual(sidebar, center);
      assert.notStrictEqual(rightPanel, center);
    }
    // Normal docked layout, explicit false, non-exact value, or inactive theme
    // body: the conditional hide rule must not win.
    for (const variant of ['absent', 'false', 'TRUE', 'inactive-body']) {
      const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
      if (variant === 'false') doc.html.attrs['data-gg-workbench-maximized'] = 'false';
      if (variant === 'TRUE') doc.html.attrs['data-gg-workbench-maximized'] = 'TRUE';
      if (variant === 'inactive-body') {
        doc.html.attrs['data-gg-workbench-maximized'] = 'true';
        doc.body.classes = doc.body.classes.filter((name) => name !== 'dsh-gg-active');
      }
      const center = addSurface(doc, centerClass);
      const state = readColumn(center, { media: MEDIA_NORMAL });
      assertShown(state, `${scheme}/${variant}: center column remains visible`);
      assert.notEqual(state.visibility.selector, 'html[data-gg-workbench-maximized="true"] body.dsh-gg-active .mP3x-q_centerCol', `${labelFor(scheme, variant)} should not match conditional hide`);
    }
  }
  function labelFor(scheme, variant) { return `${scheme}/${variant}`; }
});

test('Workbench maximized layout', 'normal right dock stays translucent tint-aware glass; OS reduced transparency makes right panel, tab hosts and raised workbench cards opaque', () => {
  const panelClass = hostClass('timeline_tools', 'panel_2');
  const tabHosts = ['tabhost', 'emptytabhost'].map((key) => hostClass('chrome_and_cards', key));
  const floats = [hostClass('chrome_and_cards', 'float')];
  const cards = [
    hostClass('chrome_and_cards', 'card'), hostClass('chrome_and_cards', 'filecard'),
    hostClass('timeline_tools', 'card'), hostClass('timeline_tools', 'card_2'),
    hostClass('timeline_tools', 'card_3'), hostClass('timeline_tools', 'block_5'),
  ];
  // Normal transparency: existing tint-aware translucent pane recipes remain.
  for (const scheme of ['dark', 'light']) {
    const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
    const env = { media: MEDIA_NORMAL };
    const panel = addSurface(doc, panelClass);
    for (const cls of tabHosts) {
      const tabHost = append(panel, h('div', { classes: [cls] }));
      const bg = css.longhand(tabHost, 'background-color', env);
      assert.equal(bg.raw, 'var(--gg-pane-bg)', `${scheme}/${cls}: normal right dock keeps tint-aware pane glass`);
      assert.equal(bg.important, true);
      assert.ok(!OPAQUE_LITERAL.test(bg.resolved), `${scheme}/${cls}: normal pane glass must not be pinned opaque (${bg.resolved})`);
      assert.ok(!/^var\(--gg-panel-solid\)$/.test(bg.raw));
    }
    for (const cls of floats) {
      const float = append(panel, h('div', { classes: [cls] }));
      const bg = css.longhand(float, 'background-color', env);
      assert.equal(bg.raw, 'var(--gg-panel-bg)', `${scheme}/${cls}: floating workbench keeps tint-aware raised glass`);
      assert.equal(bg.important, true);
      assert.ok(!OPAQUE_LITERAL.test(bg.resolved), `${scheme}/${cls}: floating normal glass not dense fallback (${bg.resolved})`);
    }
    const panelBg = css.longhand(panel, 'background-color', env);
    assert.notEqual(panelBg.raw, 'var(--gg-panel-solid)', `${scheme}: normal right panel itself is not forced to panel-solid`);
  }
  // OS reduced transparency: regardless of maximized marker or Reading
  // Protection, panel + every tab host/float + raised cards are opaque.
  for (const scheme of ['dark', 'light']) {
    for (const readingProtection of ['off', 'on']) {
      for (const marker of [undefined, 'false', 'true']) {
        const doc = makeDocument({ scheme, readingProtection, surfaceOpacity: '0.10' });
        if (marker !== undefined) doc.html.attrs['data-gg-workbench-maximized'] = marker;
        const env = { media: MEDIA_REDUCE };
        const label = `${scheme}/rp=${readingProtection}/maximized=${String(marker)}`;
        const panel = addSurface(doc, panelClass);
        const panelBg = css.longhand(panel, 'background-color', env);
        assert.equal(panelBg.raw, 'var(--gg-panel-solid)', `${label}: right workbench panel opaque fallback`);
        assert.equal(panelBg.important, true);
        assert.match(panelBg.resolved, OPAQUE_LITERAL, `${label}: panel solid opaque (${panelBg.resolved})`);
        for (const cls of [...tabHosts, ...floats]) {
          const child = append(panel, h('div', { classes: [cls] }));
          const bg = css.longhand(child, 'background-color', env);
          assert.equal(bg.raw, 'var(--gg-panel-solid)', `${label}/${cls}: tab host opaque fallback`);
          assert.equal(bg.important, true);
          assert.match(bg.resolved, OPAQUE_LITERAL, `${label}/${cls}: tab host resolves opaque (${bg.resolved})`);
          assert.ok(!/rgba\(|transparent|--gg-pane-bg|--gg-panel-bg/.test(bg.resolved), `${label}/${cls}: no translucent alpha recipe under OS reduce`);
        }
        for (const cls of cards) {
          const child = append(panel, h('div', { classes: [cls] }));
          const bg = css.longhand(child, 'background-color', env);
          assert.equal(bg.raw, 'var(--gg-dialog-solid)', `${label}/${cls}: raised workbench card opaque fallback`);
          assert.equal(bg.important, true);
          assert.match(bg.resolved, OPAQUE_LITERAL, `${label}/${cls}: card resolves opaque (${bg.resolved})`);
          assert.ok(!/rgba\(|transparent|--gg-pane-bg|--gg-panel-bg/.test(bg.resolved), `${label}/${cls}: no translucent recipe under OS reduce`);
        }
      }
    }
  }
});

test('Workbench maximized layout', 'v2.2.10 stylesheet metrics: 61 :has(), zero CSS filters/positive backdrop effects, seven keyframes, final importance and all 282 host aliases resolved', () => {
  const code = stripCssComments(expandedCss);
  assert.equal((code.match(/:has\(/g) || []).length, 61, ':has() count drops from 80 to 61 after deleting reach heuristics and broadening');
  assert.equal((code.match(/(?<![-\w])filter\s*:/g) || []).length, 0, 'zero theme CSS filter properties');
  for (const match of code.matchAll(/(?:-webkit-)?backdrop-filter\s*:\s*([^;}]+)/g)) {
    assert.match(match[1].trim(), /^none(?:\s*!important)?$/i, `only backdrop-filter:none is allowed, got ${match[1].trim()}`);
  }
  const frames = [...code.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)].map((match) => match[1]);
  assert.deepEqual(frames, ['dsh-gg-facet-start', 'dsh-gg-facet-beam', 'dsh-gg-facet-glint', 'dsh-gg-light-pulse', 'dsh-gg-cue-rim', 'dsh-gg-light-pulse-fade', 'gg-orbital-spin']);
  assert.equal((code.match(/!important/g) || []).length, 2202, 'final v2.2.10 importance count after flow-anchored stack paint');
  assert.equal((code.match(/__GG_HOST_/g) || []).length, 0, 'every host alias in production CSS expanded');
  assert.equal(Object.values(HOST_SELECTORS).reduce((count, group) => count + Object.keys(group).length, 0), 282, 'registry exposes 282 host aliases including 19 queued-prompt bindings');
});

// ===========================================================================
// 10. v2.2.5 polish: accent presentation, wallpaper drop/paste, CSS refinement
// ===========================================================================
test('Polish accent options', 'production accent presentations show only gemstone labels while title/aria-label retain each hue; generic dropdown notes remain untouched', () => {
  assert.equal(typeof t.accentOptionPresentation, 'function');
  assert.equal(typeof t.selectOptionPresentation, 'function');
  const expected = {
    ruby: ['Ruby', 'Red'], carnelian: ['Carnelian', 'Orange'], amber: ['Amber', 'Gold'],
    citrine: ['Citrine', 'Yellow'], peridot: ['Peridot', 'Lime'], emerald: ['Emerald', 'Green'],
    turquoise: ['Turquoise', 'Teal'], aquamarine: ['Aquamarine', 'Sky'], sapphire: ['Sapphire', 'Blue'],
    tanzanite: ['Tanzanite', 'Indigo'], amethyst: ['Amethyst', 'Purple'], tourmaline: ['Tourmaline', 'Pink'],
    quartz: ['Quartz', 'Neutral'], custom: ['Custom', 'Hex'],
  };
  assert.deepEqual([...t.SCHEMA.accents.presets], Object.keys(expected), 'all accent presets covered');
  for (const [id, [gemstone, hue]] of Object.entries(expected)) {
    const presentation = t.accentOptionPresentation(id);
    assert.deepEqual({ ...presentation }, { id, label: gemstone, title: `${gemstone} (${hue})`, ariaLabel: `${gemstone} (${hue})`, note: null }, id);
    assert.equal(presentation.ariaLabel, presentation.title);
    assert.equal(presentation.note, null, `${id}: no visible note payload`);
    assert.ok(!Object.hasOwn(presentation, 'noteClass'), `${id}: no accent note class emitted`);
    // This is exactly how the production entries are created in PaletteCard.
    const entry = Object.freeze({ kind: 'option', key: id, value: id, ...presentation, selected: id === 'sapphire' });
    const view = t.selectOptionPresentation(entry);
    assert.deepEqual({ ...view }, { label: gemstone, note: null, noteClass: null, title: `${gemstone} (${hue})`, ariaLabel: `${gemstone} (${hue})` }, `${id}: GlassSelect view hides note, keeps tooltip + accessible name`);
    assert.equal(view.note, null, `${id}: renderer would not emit a visible note span`);
  }
  // Generic/shared GlassSelect option views still expose notes and their
  // modifier classes for non-accent dropdowns (the note renderer is untouched).
  const cueNote = Object.freeze({ label: 'Light Pulse', note: 'Visual only', noteClass: 'dsh-gg-cue-option-note' });
  assert.deepEqual({ ...t.selectOptionPresentation(cueNote) }, {
    label: 'Light Pulse', note: 'Visual only', noteClass: 'dsh-gg-cue-option-note', title: null, ariaLabel: null,
  });
  assert.deepEqual({ ...t.selectOptionPresentation({ label: 'Muted Chime', note: 'Legacy', noteClass: '' }) }, {
    label: 'Muted Chime', note: 'Legacy', noteClass: null, title: null, ariaLabel: null,
  });
  assert.deepEqual({ ...t.selectOptionPresentation({ label: 'Bar', note: '   ', title: 'Tip', ariaLabel: 'Name' }) }, {
    label: 'Bar', note: '   ', noteClass: null, title: 'Tip', ariaLabel: 'Name',
  });
  for (const entry of [{ label: 'No note' }, { label: 'Empty', note: '' }, { label: 'Non-string', note: 42 }, { label: 'Null', note: null }]) {
    const view = t.selectOptionPresentation(entry);
    assert.equal(view.note, null, `${entry.label}: note must be non-empty string`);
    assert.equal(view.noteClass, null, `${entry.label}: noteClass only with visible note`);
    assert.equal(view.label, entry.label);
  }
  assert.deepEqual({ ...t.selectOptionPresentation(null) }, { label: undefined, note: null, noteClass: null, title: null, ariaLabel: null });
  // Supplemental wiring evidence: built component spreads the pure accent model
  // and routes every option through the shared presentation view.
  for (const token of ['...accentOptionPresentation(id)', 'const view = selectOptionPresentation(entry);', 'if (view.note)', 'title: view.title || undefined', "'aria-label': view.ariaLabel || undefined"]) {
    assert.ok(clientSource.includes(token), `polish renderer wiring: ${token}`);
  }
  assert.ok(!clientSource.includes('note: t(`accent.note.${id}`)'), 'accent entries no longer assign visible hue notes');
});

test('Polish wallpaper input', 'clipboard and data-transfer extractors select real supported PNG/JPEG/WebP files, tolerate malformed transfers, and report file-drag hints', () => {
  const file = (name, type, size = 2048) => ({ name, type, size });
  const png = file('wall.png', 'image/png'); const jpeg = file('photo.jpg', 'image/jpeg', 4096); const webp = file('scene.webp', 'image/webp', 8192);
  const gif = file('anim.gif', 'image/gif'); const svg = file('vector.svg', 'image/svg+xml'); const txt = file('note.txt', 'text/plain');
  const item = (f, type = f && f.type) => ({ kind: 'file', type, getAsFile: () => f });
  const clip = (items = [], files = [], text = '') => ({ items, files, getData: (kind) => (kind === 'text/plain' ? text : '') });
  const transfer = (files = [], items = [], types = []) => ({ files, items, types });
  assert.equal(typeof t.wallpaperFileFromClipboardData, 'function');
  assert.equal(typeof t.wallpaperFileFromDataTransfer, 'function');
  assert.equal(typeof t.wallpaperDataTransferHasFiles, 'function');
  // Clipboard items: first supported image wins over earlier unsupported ones.
  for (const supported of [png, jpeg, webp]) {
    assert.strictEqual(t.wallpaperFileFromClipboardData(clip([item(supported)])), supported, `${supported.type} item`);
  }
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([item(gif), item(png), item(jpeg)])), png, 'supported PNG after unsupported GIF');
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([{ kind: 'string', type: 'text/plain', getAsFile: () => txt }, item(jpeg)])), jpeg, 'string item ignored');
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([{ kind: 'file', type: 'image/png', getAsFile: () => null }, { kind: 'file', type: 'image/png', getAsFile: () => { throw new Error('clipboard item failed'); } }, item(webp)])), webp, 'null/throwing getAsFile tolerated');
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([item(null, 'image/png'), item(png)])), png, 'null file skipped');
  const declaredOnly = { name: 'pasted.png', type: '', size: 123 };
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([item(declaredOnly, 'image/png')])), declaredOnly, 'item declared MIME supplies missing file type');
  const upper = file('UPPER.PNG', 'IMAGE/PNG');
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([item(upper)])), upper, 'MIME matching is case-insensitive');
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([item(gif), item(svg)])), null, 'unsupported images only => null extraction');
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([], [txt, webp, png])), webp, 'files fallback skips non-image and prefers first supported');
  assert.strictEqual(t.wallpaperFileFromClipboardData(clip([item(gif)], [png])), png, 'supported files fallback beats unsupported image item');
  for (const bad of [null, undefined, {}, clip(), clip([], []), { get items() { throw new Error('items'); }, get files() { throw new Error('files'); } }]) {
    let result;
    assert.doesNotThrow(() => { result = t.wallpaperFileFromClipboardData(bad); });
    assert.equal(result, null);
  }
  // Drag/drop dataTransfer: supported files first, then file-kind items.
  for (const supported of [png, jpeg, webp]) {
    assert.strictEqual(t.wallpaperFileFromDataTransfer(transfer([supported])), supported, `${supported.type} dropped file`);
  }
  assert.strictEqual(t.wallpaperFileFromDataTransfer(transfer([gif, jpeg, png])), jpeg, 'first supported dropped file wins');
  assert.strictEqual(t.wallpaperFileFromDataTransfer(transfer([txt], [item(webp)])), webp, 'items fallback when files unsupported');
  assert.strictEqual(t.wallpaperFileFromDataTransfer(transfer([], [item(gif), { kind: 'file', type: 'image/png', getAsFile: () => null }, item(png)])), png, 'drop item null tolerated');
  assert.strictEqual(t.wallpaperFileFromDataTransfer(transfer([gif, txt])), null, 'unsupported dropped files only => null');
  assert.equal(t.wallpaperFileFromDataTransfer(null), null);
  assert.equal(t.wallpaperFileFromDataTransfer({ get files() { throw new Error('files'); }, get items() { throw new Error('items'); } }), null, 'throwing transfer getters tolerated');
  assert.strictEqual(t.wallpaperFileFromDataTransfer({ get files() { throw new Error('files'); }, items: [item(jpeg)] }), jpeg, 'items still considered when files getter throws');
  // Drag hint classifier used by dragenter/dragover/drop.
  for (const [label, dt, expected] of [
    ['files present', transfer([gif]), true], ['empty files', transfer([], [], []), false],
    ['types string includes Files', { types: 'text/plain Files' }, true], ['types string no Files', { types: 'text/plain' }, false],
    ['types array includes Files', { files: [], types: ['text/plain', 'Files'] }, true], ['types array no Files', { files: [], types: ['text/plain'] }, false],
    ['types empty', { types: [] }, false], ['null', null, false], ['empty object', {}, false],
  ]) {
    assert.equal(t.wallpaperDataTransferHasFiles(dt), expected, label);
  }
  assert.equal(t.wallpaperDataTransferHasFiles({ get files() { throw new Error('files'); }, types: ['Files'] }), true, 'types fallback when files getter throws');
});

test('Polish wallpaper input', 'paste/drop planners route supported files and banner URL text only inside wallpaper scope; composer and unrelated inputs are never intercepted', () => {
  const file = (name, type, size = 2048) => ({ name, type, size });
  const png = file('drop.png', 'image/png'); const jpeg = file('paste.jpg', 'image/jpeg'); const webp = file('wall.webp', 'image/webp');
  const gif = file('anim.gif', 'image/gif'); const oversize = file('huge.png', 'image/png', 12 * 1024 * 1024 + 1); const zero = file('empty.webp', 'image/webp', 0);
  const item = (f, type = f && f.type) => ({ kind: 'file', type, getAsFile: () => f });
  const clip = (items = [], files = [], text = '') => ({ items, files, getData: (kind) => (kind === 'text/plain' ? text : '') });
  const wallpaperKinds = ['wallpaper-banner', 'wallpaper-url-input', 'wallpaper'];
  for (const targetKind of wallpaperKinds) {
    for (const supported of [png, jpeg, webp]) {
      const pasted = t.backgroundPasteAction({ clipboardData: clip([item(supported)]), targetKind });
      assert.equal(pasted.type, 'file', `${targetKind}/${supported.type}: paste routes to existing chooseFile`);
      assert.strictEqual(pasted.file, supported, 'exact File handed to chooseFile');
      assert.deepEqual(Object.keys(pasted).sort(), ['file', 'type']);
      const dropped = t.backgroundDropAction({ dataTransfer: { files: [supported] }, targetKind });
      assert.equal(dropped.type, 'file', `${targetKind}/${supported.type}: drop routes to existing chooseFile`);
      assert.strictEqual(dropped.file, supported);
      assert.deepEqual(Object.keys(dropped).sort(), ['file', 'type']);
    }
    // The planners are MIME/size-agnostic: unsupported and oversize files are
    // still handed to chooseFile, which owns BAD_TYPE / BAD_SIZE validation.
    for (const invalid of [gif, oversize, zero]) {
      const pasted = t.backgroundPasteAction({ clipboardData: clip([item(invalid)]), targetKind });
      assert.equal(pasted.type, 'file'); assert.strictEqual(pasted.file, invalid);
      const dropped = t.backgroundDropAction({ dataTransfer: { files: [invalid] }, targetKind });
      assert.equal(dropped.type, 'file'); assert.strictEqual(dropped.file, invalid);
    }
    const firstOnly = t.backgroundDropAction({ dataTransfer: { files: [gif, png] }, targetKind });
    assert.strictEqual(firstOnly.file, gif, 'drop planner passes first files[0] untouched for chooseFile to judge');
  }
  // Scoped paste: only banner plain text plans an automatic URL apply.
  const textClip = (text) => clip([], [], text);
  for (const text of ['https://example.com/photo.webp', 'http://insecure.example/x.png', 'not a url', 'https://user:pw@example.com/a.png']) {
    const action = t.backgroundPasteAction({ clipboardData: textClip(`  \n${text}\t `), targetKind: 'wallpaper-banner' });
    assert.deepEqual({ ...action }, { type: 'url', text }, 'banner trims text and leaves URL validation to applyUrl');
  }
  for (const targetKind of ['wallpaper-url-input', 'wallpaper']) {
    assert.deepEqual({ ...t.backgroundPasteAction({ clipboardData: textClip('https://example.com/photo.webp'), targetKind }) }, { type: 'default' }, `${targetKind}: plain text stays native insertion`);
  }
  for (const text of ['', '   ', '\n\t']) assert.deepEqual({ ...t.backgroundPasteAction({ clipboardData: textClip(text), targetKind: 'wallpaper-banner' }) }, { type: 'none' }, 'empty text ignored');
  assert.deepEqual({ ...t.backgroundPasteAction({ clipboardData: { getData() { throw new Error('denied'); } }, targetKind: 'wallpaper-banner' }) }, { type: 'none' }, 'throwing clipboard read ignored');
  // An actual image wins over plain text in the clipboard; unsupported images
  // are still routed as files so chooseFile produces the existing BAD_TYPE.
  assert.strictEqual(t.backgroundPasteAction({ clipboardData: clip([item(jpeg)], [], 'https://example.com/x.png'), targetKind: 'wallpaper-banner' }).file, jpeg);
  assert.strictEqual(t.backgroundPasteAction({ clipboardData: clip([item(gif)], [], 'https://example.com/x.png'), targetKind: 'wallpaper-banner' }).file, gif);
  assert.equal(t.backgroundPasteAction({ clipboardData: clip([item(gif)], [], 'https://example.com/x.png'), targetKind: 'wallpaper-banner' }).type, 'file');
  // Drop uses only files[0]; items-only drags do not reach chooseFile.
  assert.deepEqual({ ...t.backgroundDropAction({ dataTransfer: { files: [], items: [item(png)] }, targetKind: 'wallpaper' }) }, { type: 'none' });
  assert.deepEqual({ ...t.backgroundDropAction({ dataTransfer: null, targetKind: 'wallpaper' }) }, { type: 'none' });
  // Outside wallpaper scope every target is untouched, even for valid images/URLs.
  for (const targetKind of ['composer', 'other-input', 'other', 'settings', '', undefined, null]) {
    for (const clipboardData of [clip([item(png)]), clip([item(gif)]), textClip('https://example.com/photo.webp')]) {
      assert.deepEqual({ ...t.backgroundPasteAction({ clipboardData, targetKind }) }, { type: 'none' }, `paste outside scope ${String(targetKind)}`);
    }
    assert.deepEqual({ ...t.backgroundDropAction({ dataTransfer: { files: [png] }, targetKind }) }, { type: 'none' }, `drop outside scope ${String(targetKind)}`);
  }
  assert.deepEqual({ ...t.backgroundPasteAction(null) }, { type: 'none' });
  assert.deepEqual({ ...t.backgroundDropAction(undefined) }, { type: 'none' });
  // DOM target classifier that the React paste handler uses.
  assert.equal(typeof t.backgroundPasteTargetKind, 'function');
  const target = (classes, parent = null) => ({ classes, parent, classList: { contains: (name) => classes.includes(name) }, closest(selector) { const wanted = selector.slice(1); let node = this; while (node) { if (node.classes.includes(wanted)) return node; node = node.parent; } return null; } });
  const accordion = target(['dsh-gg-backdrop', 'dsh-gg-backdrop-accordion']);
  const banner = target(['dsh-gg-backdrop-banner'], accordion);
  const urlInput = target(['dsh-gg-url-input'], banner);
  const label = target(['dsh-gg-control-label'], banner);
  const plainChild = target(['dsh-gg-disclosure-body'], accordion);
  const composer = target(['an3WzG_composerStack', 'dsh-gg-composer']);
  assert.equal(t.backgroundPasteTargetKind(urlInput), 'wallpaper-url-input');
  assert.equal(t.backgroundPasteTargetKind(banner), 'wallpaper-banner');
  assert.equal(t.backgroundPasteTargetKind(label), 'wallpaper-banner', 'child inside banner resolves to banner');
  assert.equal(t.backgroundPasteTargetKind(plainChild), 'wallpaper', 'other content inside Background accordion');
  assert.equal(t.backgroundPasteTargetKind(composer), 'other');
  assert.equal(t.backgroundPasteTargetKind(null), 'other');
  assert.equal(t.backgroundPasteTargetKind({ classList: { contains: (name) => name === 'dsh-gg-url-input' } }), 'wallpaper-url-input', 'classList fallback without closest');
  assert.equal(t.backgroundPasteTargetKind({ closest() { throw new Error('detached'); }, classList: { contains: () => true } }), 'other', 'throwing closest degrades safely to other');
  // End-to-end planner target derived from DOM-like targets.
  assert.equal(t.backgroundPasteAction({ clipboardData: clip([item(png)]), targetKind: t.backgroundPasteTargetKind(composer) }).type, 'none');
  assert.equal(t.backgroundPasteAction({ clipboardData: clip([item(png)]), targetKind: t.backgroundPasteTargetKind(label) }).type, 'file');
  assert.equal(t.backgroundPasteAction({ clipboardData: textClip('https://example.com/a.webp'), targetKind: t.backgroundPasteTargetKind(urlInput) }).type, 'default');
  assert.equal(t.backgroundPasteAction({ clipboardData: textClip('https://example.com/a.webp'), targetKind: t.backgroundPasteTargetKind(label) }).type, 'url');
  // Supplemental built wiring: drop/paste handlers live only on the Background
  // section and delegate to the existing chooseFile/applyUrl controller methods.
  for (const token of ['const handleBackgroundDrop = (event) =>', 'const handleBackgroundPaste = (event) =>', 'void backdrop.chooseFile(action.file)', 'void backdrop.applyUrl(action.text)', 'onDrop: handleBackgroundDrop', 'onPaste: handleBackgroundPaste', 'onDragEnter: handleBackgroundDragEnter', 'data-gg-drop-active']) {
    assert.ok(clientSource.includes(token), `polish wallpaper wiring: ${token}`);
  }
});

test('Polish wallpaper input', 'real controller rejects oversize/invalid dropped or pasted files with existing errors and leaves the saved wallpaper and active layer unchanged', async () => {
  const realImage = sandbox.Image;
  class FakeWallpaperImage {
    constructor() { this.naturalWidth = 1024; this.naturalHeight = 768; this._src = ''; this.onload = null; this.onerror = null; }
    set src(value) { this._src = String(value); if (typeof this.onload === 'function') this.onload(); }
    get src() { return this._src; }
    setAttribute() {} removeAttribute() {} addEventListener() {} removeEventListener() {}
  }
  sandbox.Image = FakeWallpaperImage;
  const existingUrl = 'https://example.com/existing-wallpaper.webp';
  const saved = { ...t.makeDefaultBackdropSettings(), enabled: false, kind: 'url', url: existingUrl };
  const harness = makeControllerHarness({ saved });
  try {
    await microtasks();
    const { controller } = harness;
    const persistedBefore = harness.storage.map.get(schema.settings.key);
    const initial = harness.snapshot();
    assert.equal(initial.active, true, 'existing wallpaper active before attempts');
    assert.equal(initial.kind, 'url');
    assert.equal(initial.displayUrl, existingUrl);
    assert.equal(initial.error, null);
    assert.equal(initial.busy, null);
    const file = (name, type, size = 2048) => ({ name, type, size });
    const invalid = [
      ['oversized PNG', file('huge.png', 'image/png', 12 * 1024 * 1024 + 1), 'background.badSize'],
      ['zero-byte WebP', file('empty.webp', 'image/webp', 0), 'background.badSize'],
      ['unsupported GIF image', file('anim.gif', 'image/gif'), 'background.badType'],
      ['SVG image', file('vector.svg', 'image/svg+xml'), 'background.badType'],
      ['plain text file', file('note.txt', 'text/plain'), 'background.badType'],
    ];
    const assertUnchanged = (label, expectedError) => {
      const snap = harness.snapshot();
      assert.equal(snap.error, expectedError, `${label}: existing error token`);
      assert.equal(snap.active, true, `${label}: active layer retained`);
      assert.equal(snap.kind, 'url');
      assert.equal(snap.displayUrl, existingUrl, `${label}: previous wallpaper still displayed`);
      assert.equal(snap.busy, null, `${label}: not stuck busy`);
      assert.equal(harness.storage.map.get(schema.settings.key), persistedBefore, `${label}: saved settings untouched`);
      assert.equal(harness.storage.log.filter((entry) => entry === 'settings.write').length, 0, `${label}: no settings write attempted`);
    };
    for (const [label, badFile, expectedError] of invalid) {
      // Drag/drop: planner routes first file untouched, controller rejects it.
      const dropAction = t.backgroundDropAction({ dataTransfer: { files: [badFile] }, targetKind: 'wallpaper' });
      assert.equal(dropAction.type, 'file'); assert.strictEqual(dropAction.file, badFile);
      const dropped = await controller.chooseFile(dropAction.file);
      assert.equal(dropped, false, `${label}: dropped file rejected`);
      assertUnchanged(`drop ${label}`, expectedError);
    }
    // Pasted image candidates (unsupported image MIME, zero-byte, oversize) are
    // planned as files and rejected by the same existing chooseFile validation.
    for (const [label, badFile, expectedError] of invalid.filter(([name]) => name !== 'plain text file')) {
      const item = { kind: 'file', type: badFile.type, getAsFile: () => badFile };
      const pasteAction = t.backgroundPasteAction({ clipboardData: { items: [item], files: [], getData: () => '' }, targetKind: 'wallpaper-banner' });
      assert.equal(pasteAction.type, 'file'); assert.strictEqual(pasteAction.file, badFile);
      const pasted = await controller.chooseFile(pasteAction.file);
      assert.equal(pasted, false, `${label}: pasted file rejected`);
      assertUnchanged(`paste ${label}`, expectedError);
    }
    const finalSnap = harness.snapshot();
    assert.equal(finalSnap.hasCustom, false, 'unrelated settings untouched');
    assert.equal(harness.persisted().profiles.dark.blur, saved.profiles.dark.blur);
  } finally {
    try { harness.controller.dispose(); } catch (_) {}
    if (realImage === undefined) delete sandbox.Image; else sandbox.Image = realImage;
  }
});

test('Polish wallpaper input', 'pasted banner text drives real applyUrl: valid HTTPS wallpaper activates and persists; insecure/invalid links keep existing state and return the existing error', async () => {
  const realImage = sandbox.Image;
  class FakeWallpaperImage {
    constructor() { this.naturalWidth = 1280; this.naturalHeight = 720; this._src = ''; this.onload = null; this.onerror = null; }
    set src(value) { this._src = String(value); if (typeof this.onload === 'function') this.onload(); }
    get src() { return this._src; }
    setAttribute() {} removeAttribute() {} addEventListener() {} removeEventListener() {}
  }
  sandbox.Image = FakeWallpaperImage;
  const existingUrl = 'https://example.com/existing-wallpaper.webp';
  const saved = { ...t.makeDefaultBackdropSettings(), enabled: false, kind: 'url', url: existingUrl };
  const harness = makeControllerHarness({ saved });
  try {
    await microtasks();
    const { controller } = harness;
    assert.equal(harness.snapshot().active, true);
    assert.equal(harness.snapshot().displayUrl, existingUrl);
    const clipboard = (text) => ({ items: [], files: [], getData: (type) => (type === 'text/plain' ? text : '') });
    // A DOM-like banner target selects the automatic URL route.
    const bannerTarget = { closest: (selector) => (selector === '.dsh-gg-backdrop-banner' ? bannerTarget : null), classList: { contains: (name) => name === 'dsh-gg-backdrop-banner' } };
    const validUrl = 'https://cdn.example.com/new%20wallpaper.webp?size=large';
    const validAction = t.backgroundPasteAction({ clipboardData: clipboard(`  \n${validUrl}\t`), targetKind: t.backgroundPasteTargetKind(bannerTarget) });
    assert.deepEqual({ ...validAction }, { type: 'url', text: validUrl });
    assert.equal(await controller.applyUrl(validAction.text), true, 'valid pasted HTTPS URL passes existing applyUrl');
    let snap = harness.snapshot();
    assert.equal(snap.active, true);
    assert.equal(snap.kind, 'url');
    assert.equal(snap.displayUrl, validUrl);
    assert.equal(snap.error, null);
    assert.equal(snap.busy, null);
    assert.equal(harness.persisted().kind, 'url');
    assert.equal(harness.persisted().url, validUrl);
    const persistedAfterValid = harness.storage.map.get(schema.settings.key);
    const writesAfterValid = harness.storage.log.filter((entry) => entry === 'settings.write').length;
    // HTTP and malformed credential-free/URL text: planner defers validation to
    // applyUrl, which reports the existing badUrl error and never commits.
    for (const raw of ['http://insecure.example.com/wall.png', 'not a url', 'javascript:alert(1)', 'ftp://example.com/wall.webp', 'https://user:password@example.com/private.png', 'https://', 'https://:443/wall.png']) {
      const action = t.backgroundPasteAction({ clipboardData: clipboard(raw), targetKind: 'wallpaper-banner' });
      assert.equal(action.type, 'url', `${raw}: banner text still reaches validation`);
      assert.equal(action.text, raw.trim());
      assert.equal(await controller.applyUrl(action.text), false, `${raw}: rejected`);
      snap = harness.snapshot();
      assert.equal(snap.error, 'background.badUrl', `${raw}: existing error token`);
      assert.equal(snap.active, true, `${raw}: previous active wallpaper remains`);
      assert.equal(snap.kind, 'url');
      assert.equal(snap.displayUrl, validUrl, `${raw}: displayed wallpaper unchanged`);
      assert.equal(snap.busy, null);
      assert.equal(harness.storage.map.get(schema.settings.key), persistedAfterValid, `${raw}: saved settings untouched`);
      assert.equal(harness.storage.log.filter((entry) => entry === 'settings.write').length, writesAfterValid, `${raw}: no settings write attempted`);
    }
    // Non-banner wallpaper text stays native input insertion and never calls applyUrl.
    for (const targetKind of ['wallpaper-url-input', 'wallpaper']) {
      const action = t.backgroundPasteAction({ clipboardData: clipboard(validUrl), targetKind });
      assert.equal(action.type, 'default');
      assert.ok(!Object.hasOwn(action, 'text'));
    }
  } finally {
    try { harness.controller.dispose(); } catch (_) {}
    if (realImage === undefined) delete sandbox.Image; else sandbox.Image = realImage;
  }
});

test('Polish CSS', 'Accent option rows use the swatch/name/check grid and hide transitional notes only for the accent modifier; shared dropdown notes keep their style', () => {
  const doc = makeDocument({ scheme: 'dark' });
  const env = { media: MEDIA_NORMAL };
  const option = append(doc.body, h('div', { classes: ['dsh-gg-select-option', 'dsh-gg-select-option--accent'] }));
  const swatch = append(option, h('span', { classes: ['dsh-gg-accent-swatch'] }));
  const name = append(option, h('span', { classes: ['dsh-gg-select-option-name'] }));
  const check = append(option, h('span', { classes: ['dsh-gg-select-check'] }));
  const legacyAccentNote = append(option, h('span', { classes: ['dsh-gg-accent-option-note'] }));
  const genericNoteInAccent = append(option, h('span', { classes: ['dsh-gg-select-option-note'] }));
  const read = (el, property) => css.longhand(el, property, env);
  assert.equal(read(option, 'display').raw, 'grid');
  assert.equal(read(option, 'display').important, true);
  assert.equal(read(option, 'grid-template-columns').raw.replace(/\s+/g, ' '), '13px minmax(0, 1fr) 16px');
  assert.equal(read(option, 'column-gap').raw, '10px');
  assert.equal(read(option, 'align-items').raw, 'center');
  assert.equal(read(swatch, 'grid-column').raw, '1');
  assert.equal(read(swatch, 'justify-self').raw, 'center');
  assert.equal(read(name, 'grid-column').raw, '2');
  assert.equal(read(name, 'width').raw, '100%');
  assert.equal(read(name, 'min-width').raw, '0');
  assert.equal(read(check, 'grid-column').raw, '3');
  assert.equal(read(check, 'justify-self').raw, 'end');
  assert.equal(read(check, 'margin-left').raw, '0');
  for (const note of [legacyAccentNote, genericNoteInAccent]) {
    const display = read(note, 'display');
    assert.equal(display.raw, 'none', 'accent rows never paint a note node, even transitional markup');
    assert.equal(display.important, true);
  }
  // Shared non-accent option notes are untouched.
  const otherOption = append(doc.body, h('div', { classes: ['dsh-gg-select-option', 'dsh-gg-select-option--completion-cue'] }));
  const otherNote = append(otherOption, h('span', { classes: ['dsh-gg-select-option-note', 'dsh-gg-other-option-note'] }));
  assert.notEqual(read(otherNote, 'display').raw, 'none', 'non-accent dropdown notes remain visible');
  assert.equal(read(otherNote, 'color').raw, 'var(--dsw-alias-label-secondary)');
  assert.equal(read(otherNote, 'font-size').raw, '10.5px');
  assert.equal(read(otherNote, 'flex').raw, 'none');
  assert.equal(read(otherNote, 'margin-left').raw, 'auto');
  const otherName = append(otherOption, h('span', { classes: ['dsh-gg-select-option-name'] }));
  assert.equal(read(otherName, 'flex').raw, '1 1 auto', 'shared option name row untouched outside accent modifier');
});

test('Polish CSS', 'Command Island telemetry strip is borderless/transparent under normal and reduced motion, with primary-ink labels and mode-appropriate crisp text halos', () => {
  const chatRootClass = hostClass('chat', 'root');
  const chatDockClass = hostClass('chat', 'dock');
  const innerClasses = [hostClass('timeline_tools', 'pill'), hostClass('chrome_and_cards', 'trigger_2'), hostClass('chrome_and_cards', 'trigger')];
  for (const scheme of ['dark', 'light']) {
    const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
    const crisp = scheme === 'dark' ? '#e6e9ef' : '#172033';
    doc.inline['--dsw-alias-label-primary'] = crisp;
    const env = { media: MEDIA_NORMAL };
    const root = addSurface(doc, chatRootClass);
    const dock = append(root, h('div', { classes: [chatDockClass] }, [h('span', { classes: ['dsh-gg-telemetry-reading'] })]));
    const read = (property) => css.longhand(dock, property, env);
    assert.equal(read('background-color').raw, 'transparent', `${scheme}: no capsule fill`);
    assert.equal(read('background-color').important, true);
    assert.equal(read('background-image').raw, 'none', `${scheme}: no gradient/capsule texture`);
    assert.equal(read('background-image').important, true);
    assert.equal(read('border').raw, '0', `${scheme}: no border`);
    assert.equal(read('border').important, true);
    assert.equal(read('border-radius').raw, '0', `${scheme}: no capsule radius`);
    assert.equal(read('border-radius').important, true);
    assert.equal(read('box-shadow').raw, 'none', `${scheme}: no shadow/capsule glow`);
    assert.equal(read('box-shadow').important, true);
    // Compact metrics retained (no geometry regression).
    assert.equal(read('min-height').raw, '22px');
    assert.equal(read('padding').raw, '1px 8px');
    assert.equal(read('line-height').raw, '18px');
    assert.equal(read('color').raw, 'var(--dsw-alias-label-primary)', `${scheme}: primary ink token`);
    assert.equal(read('color').resolved, crisp, `${scheme}: resolves to crisp primary ink`);
    assert.equal(read('color').important, false);
    const shadow = read('text-shadow');
    if (scheme === 'dark') {
      assert.match(shadow.raw, /rgba\(0, 0, 0, 0\.95\)/, 'dark keeps dark halo');
      assert.ok(!shadow.raw.includes('rgba(255, 255, 255'), 'dark does not get light halo');
    } else {
      assert.match(shadow.raw, /rgba\(255, 255, 255, 0\.94\)/, 'light gets white halo');
      assert.ok(!shadow.raw.includes('rgba(0, 0, 0'), 'light does not get dark halo');
    }
    for (const cls of innerClasses) {
      const inner = append(dock, h('span', { classes: [cls] }));
      const color = css.longhand(inner, 'color', env);
      assert.equal(color.raw, 'var(--dsw-alias-label-primary)', `${scheme}/${cls}: explicit inner primary ink beats old secondary`);
      assert.equal(color.resolved, crisp);
      assert.equal(color.important, false);
    }
  }
});

test('Polish CSS', 'wallpaper banner drop highlight paints a 1px accent rim + static inset tint only for data-gg-drop-active="true"; inactive banners keep neutral border/shadow and keyboard focus keeps accent outline', () => {
  const bannerClass = 'dsh-gg-backdrop-banner';
  const normalize = (value) => String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  const readBanner = (doc, banner, env) => ({
    border: css.longhand(banner, 'border', env),
    width: css.longhand(banner, 'border-width', env),
    style: css.longhand(banner, 'border-style', env),
    color: css.longhand(banner, 'border-color', env),
    radius: css.longhand(banner, 'border-radius', env),
    shadow: css.longhand(banner, 'box-shadow', env),
    background: css.longhand(banner, 'background-color', env),
    image: css.longhand(banner, 'background-image', env),
    outline: css.longhand(banner, 'outline', env),
    outlineOffset: css.longhand(banner, 'outline-offset', env),
  });
  for (const scheme of ['dark', 'light']) {
    // Active drag-over.
    const activeDoc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
    activeDoc.inline['--gg-accent-focus'] = '#12AB34';
    const active = readBanner(activeDoc, addSurface(activeDoc, bannerClass, { attrs: { 'data-gg-drop-active': 'true' } }), { media: MEDIA_NORMAL });
    assert.equal(active.width.raw, '1px', `${scheme}: highlight keeps the existing 1px rim width`);
    assert.equal(active.style.raw, 'solid');
    assert.equal(active.color.raw, 'var(--gg-accent-focus, var(--gg-accent-mid))', `${scheme}: active rim uses accent token`);
    assert.equal(active.color.important, true);
    assert.equal(active.color.resolved, '#12AB34', `${scheme}: rim tracks selected accent`);
    assert.ok(active.color.selector.includes('data-gg-drop-active="true"'), 'winning border-color comes from drop-active rule');
    assert.equal(active.radius.raw, '14px', 'radius unchanged');
    assert.equal(normalize(active.shadow.raw), 'inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 0 0 1px rgba(var(--gg-a-rgb), 0.22), inset 0 0 18px rgba(var(--gg-a-rgb), 0.10)', `${scheme}: static inset accent tint only`);
    assert.equal(active.shadow.important, true);
    assert.ok(active.shadow.selector.includes('data-gg-drop-active="true"'));
    assert.ok(!/drop-shadow|0 0 \d+px rgba\(var\(--gg-a-rgb\)/.test(active.shadow.raw) || active.shadow.raw.trim().startsWith('inset'), 'no outer bloom; all shadow layers inset');
    assert.equal(active.background.raw, 'rgba(var(--gg-neu-lo),.28)', 'banner fill not switched to a pill');
    assert.equal(active.image.raw, 'var(--gg-s2-fill)', 'banner existing material image retained');
    // Inactive variants: absent, false and non-exact case never highlight.
    for (const variant of ['absent', 'false', 'TRUE']) {
      const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
      doc.inline['--gg-accent-focus'] = '#12AB34';
      const attrs = variant === 'absent' ? {} : { 'data-gg-drop-active': variant };
      const banner = addSurface(doc, bannerClass, { attrs });
      const off = readBanner(doc, banner, { media: MEDIA_NORMAL });
      assert.equal(off.color.raw, 'rgba(var(--gg-neu-hi),.24)', `${scheme}/${variant}: neutral border colour, no accent highlight`);
      assert.ok(!off.color.raw.includes('--gg-accent'), `${scheme}/${variant}: accent token not applied`);
      assert.equal(off.shadow.raw, 'inset 0 1px 0 rgba(var(--gg-neu-hi),.14)', `${scheme}/${variant}: neutral resting shadow only`);
      assert.ok(!off.shadow.raw.includes('--gg-a-rgb'), `${scheme}/${variant}: no accent inset tint`);
      assert.equal(off.width.raw, '1px');
      assert.equal(off.radius.raw, '14px', `${scheme}/${variant}: layout/radius unchanged`);
      assert.equal(off.background.raw, 'rgba(var(--gg-neu-lo),.28)');
      assert.equal(off.image.raw, 'var(--gg-s2-fill)');
      assert.equal(off.outline.raw, null, `${scheme}/${variant}: no focus outline while unfocused`);
    }
    // Keyboard focus affordance on the banner (focus-visible simulated state).
    const focusDoc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
    focusDoc.inline['--gg-accent-focus'] = '#12AB34';
    const focusBanner = addSurface(focusDoc, bannerClass);
    const focused = readBanner(focusDoc, focusBanner, { media: MEDIA_NORMAL, states: new Set(['focus-visible']) });
    assert.equal(focused.outline.raw, '2px solid var(--gg-accent-focus, var(--gg-accent-mid))');
    assert.equal(focused.outline.important, true);
    assert.equal(focused.outlineOffset.raw, '2px');
    assert.equal(focused.outlineOffset.important, true);
    assert.equal(focused.color.raw, 'rgba(var(--gg-neu-hi),.24)', 'focus ring does not fake a drop highlight');
  }
});

test('Polish Start guide', 'active-theme hero watermark is display:none in Dark/Light x Neutral/Cool while the top Start compass title icon is never matched or hidden', () => {
  const { ALIASES, unresolvedAliases } = require('../src/host-selectors.cjs');
  const heroClass = hostClass('start_guide', 'hero');
  assert.equal(heroClass, 'p2k40q_hero', 'Start guide hero host alias added');
  assert.equal(ALIASES.start_guide_hero, 'p2k40q_hero');
  assert.equal(Object.keys(ALIASES).length, 282, 'v2.2.10 queue registry adds nineteen verified native queued-prompt classes');
  assert.deepEqual(unresolvedAliases(rawCss), [], 'all production aliases resolve');
  const heroRule = sheet.rules.find((rule) => rule.selector === 'body.dsh-gg-active .p2k40q_hero');
  assert.ok(heroRule, 'production active-theme hero rule exists');
  assert.equal((expandedCss.match(/\.p2k40q_hero\b/g) || []).length, 1, 'exactly one production CSS selector targets the hero watermark');
  let hiddenCombinations = 0;
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
      doc.html.attrs['data-gg-tint'] = tint;
      if (tint === 'cool') {
        // Runtime Cool ramp on :root; hero hiding must hold for both tints.
        const ramp = scheme === 'dark' ? ['40, 48, 60', '25, 33, 45', '15, 21, 31'] : ['186, 196, 206', '162, 173, 186', '146, 158, 172'];
        doc.inline['--gg-neu-hi'] = ramp[0]; doc.inline['--gg-neu-mid'] = ramp[1]; doc.inline['--gg-neu-lo'] = ramp[2];
      }
      // Real shipped-guide shape: guide > span.hero[aria-hidden] > CompassGlyph svg.
      const guide = append(doc.body, h('div', { classes: ['p2k40q_guide'], attrs: { 'data-sidebar-right-guide': 'true' } }));
      const hero = append(guide, h('span', { classes: [heroClass], attrs: { 'aria-hidden': 'true' } }));
      const watermark = append(hero, h('svg', { attrs: { width: '56', height: '56', viewBox: '0 0 16 16', fill: 'none' } }));
      const env = { media: MEDIA_NORMAL };
      const display = css.longhand(hero, 'display', env);
      assert.equal(display.raw, 'none', `${scheme}/${tint}: decorative hero span hidden`);
      assert.equal(display.important, true);
      assert.equal(display.selector, 'body.dsh-gg-active .p2k40q_hero');
      // The hide selector targets the span only: neither the watermark SVG nor
      // any generic svg/span is matched by that rule.
      assert.equal(matchComplex(heroRule.ast, watermark, { media: MEDIA_NORMAL }), false, `${scheme}/${tint}: hero rule does not target the svg directly`);
      // Top Start tab/title compass (host GuideTitle: svg.p2k40q_titleIcon).
      const tab = append(doc.body, h('button', { classes: [hostClass('chrome_and_cards', 'tab'), hostClass('chrome_and_cards', 'tabactive')], attrs: { type: 'button', role: 'tab', 'aria-selected': 'true' } }));
      const titleIcon = append(tab, h('svg', { classes: ['p2k40q_titleIcon'], attrs: { width: '16', height: '16', viewBox: '0 0 16 16', fill: 'none' } }));
      assert.equal(matchComplex(heroRule.ast, titleIcon, { media: MEDIA_NORMAL }), false, `${scheme}/${tint}: hero selector does not match top Start compass`);
      assert.equal(matchComplex(heroRule.ast, tab, { media: MEDIA_NORMAL }), false, 'hero selector does not match the tab button');
      const titleDisplay = css.longhand(titleIcon, 'display', env);
      assert.notEqual(titleDisplay.raw, 'none', `${scheme}/${tint}: top Start/title compass stays rendered with its pill`);
      const titleWinners = css.winnersFor(titleIcon, null, env);
      if (titleWinners.has('display')) {
        assert.notEqual(titleWinners.get('display').value, 'none');
        assert.notEqual(titleWinners.get('display').selector, 'body.dsh-gg-active .p2k40q_hero');
      }
      // Sanity: the same CompassGlyph markup inside the hero is hidden by its
      // parent span; the title instance outside the hero is not.
      assert.notStrictEqual(titleIcon, watermark);
      hiddenCombinations += 1;
    }
    // Rule is active-theme scoped: without body.dsh-gg-active the hero is not hidden by it.
    const inactiveDoc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
    inactiveDoc.body.classes = inactiveDoc.body.classes.filter((name) => name !== 'dsh-gg-active');
    const inactiveGuide = append(inactiveDoc.body, h('div', { classes: ['p2k40q_guide'] }));
    const inactiveHero = append(inactiveGuide, h('span', { classes: [heroClass], attrs: { 'aria-hidden': 'true' } }));
    const inactiveDisplay = css.longhand(inactiveHero, 'display', { media: MEDIA_NORMAL });
    assert.notEqual(inactiveDisplay.raw, 'none', `${scheme}: hero rule requires active theme body`);
    assert.equal(matchComplex(heroRule.ast, inactiveHero, { media: MEDIA_NORMAL }), false);
  }
  assert.equal(hiddenCombinations, 4, 'Dark/Light x Neutral/Cool all hide the redundant hero');
});

test('Polish Start guide', 'More tools SVG stroke is currentColor matching Timeline, and all five guide icons inherit crisp primary ink with opacity 1 in Dark/Light Neutral/Cool', () => {
  const { DARK_TOKENS, LIGHT_TOKENS } = require('../src/palettes.cjs');
  const primary = {
    dark: { hex: DARK_TOKENS['--dsw-alias-label-primary'], rgb: 'rgb(247, 248, 250)' },
    light: { hex: LIGHT_TOKENS['--dsw-alias-label-primary'], rgb: 'rgb(11, 17, 26)' },
  };
  assert.equal(primary.dark.hex, '#f7f8fa');
  assert.equal(primary.light.hex, '#0b111a');
  const hexToRgb = (hex) => {
    const value = hex.replace('#', '');
    return `rgb(${parseInt(value.slice(0, 2), 16)}, ${parseInt(value.slice(2, 4), 16)}, ${parseInt(value.slice(4, 6), 16)})`;
  };
  assert.equal(hexToRgb(primary.dark.hex), primary.dark.rgb, 'native Dark label-primary is rgb(247, 248, 250)');
  assert.equal(hexToRgb(primary.light.hex), primary.light.rgb, 'native Light label-primary is deep dark rgb(11, 17, 26)');
  const entryClass = hostClass('start_guide', 'entry');
  const iconClass = hostClass('start_guide', 'entry_icon');
  const moreClass = hostClass('start_guide', 'more_anchor');
  let checked = 0;
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
      doc.html.attrs['data-gg-tint'] = tint;
      // Host theme tokens resolved on the root, as in the live app.
      doc.inline['--dsw-alias-label-primary'] = primary[scheme].hex;
      if (tint === 'cool') {
        const ramp = scheme === 'dark' ? ['40, 48, 60', '25, 33, 45', '15, 21, 31'] : ['186, 196, 206', '162, 173, 186', '146, 158, 172'];
        doc.inline['--gg-neu-hi'] = ramp[0]; doc.inline['--gg-neu-mid'] = ramp[1]; doc.inline['--gg-neu-lo'] = ramp[2];
      }
      const env = { media: MEDIA_NORMAL };
      const guide = append(doc.body, h('div', { classes: ['p2k40q_guide'], attrs: { 'data-sidebar-right-guide': 'true' } }));
      // Four ordinary shipped guide cards, each button.entry > span.entryIcon > svg.
      const iconParents = [];
      const ordinarySvgs = [];
      for (let index = 0; index < 4; index += 1) {
        const entry = append(guide, h('button', { classes: [entryClass], attrs: { type: 'button' } }));
        const icon = append(entry, h('span', { classes: [iconClass] }));
        const svg = append(icon, h('svg', { attrs: { width: '22', height: '22', viewBox: '0 0 22 22', fill: 'none' } }));
        // Host-built glyphs such as CompassGlyph/Timeline author stroke:currentColor.
        if (index === 0) svg.inline = { stroke: 'currentColor' };
        iconParents.push(icon);
        ordinarySvgs.push(svg);
      }
      // Fifth card: More tools Menu anchor > button.entry > span.entryIcon > svg
      // (GuideMoreIcon hard-codes presentation stroke #A6B2C7 in its markup).
      const moreAnchor = append(guide, h('div', { classes: [moreClass] }));
      const moreEntry = append(moreAnchor, h('button', { classes: [entryClass], attrs: { type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false' } }));
      const moreIcon = append(moreEntry, h('span', { classes: [iconClass] }));
      const moreSvg = append(moreIcon, h('svg', { attrs: { width: '22', height: '22', viewBox: '0 0 22 22', fill: 'none', stroke: '#A6B2C7', strokeWidth: '1.38181' } }));
      iconParents.push(moreIcon);
      assert.equal(iconParents.length, 5, 'all five Start guide cards represented');
      // Every one of the five icon wrappers computes primary ink at full opacity.
      for (let index = 0; index < iconParents.length; index += 1) {
        const icon = iconParents[index];
        const color = css.longhand(icon, 'color', env);
        assert.equal(color.raw, 'var(--dsw-alias-label-primary)', `${scheme}/${tint} icon ${index + 1}: parent ink token`);
        assert.equal(color.important, true);
        assert.equal(color.resolved, primary[scheme].hex, `${scheme}/${tint} icon ${index + 1}: resolves native primary`);
        const opacity = css.longhand(icon, 'opacity', env);
        assert.equal(opacity.raw, '1', `${scheme}/${tint} icon ${index + 1}: full opacity override`);
        assert.equal(opacity.important, true);
      }
      // More tools CSS rule overrides the hard-coded pale slate with currentColor.
      const moreStroke = css.longhand(moreSvg, 'stroke', env);
      assert.equal(moreStroke.raw, 'currentColor', `${scheme}/${tint}: More tools uses currentColor`);
      assert.equal(moreStroke.important, true);
      assert.ok(moreStroke.selector.includes('.p2k40q_moreAnchor .p2k40q_entryIcon svg'), `winning rule is the More tools anchor rule: ${moreStroke.selector}`);
      assert.ok(!moreStroke.selector.includes('stroke: #A6B2C7') && moreStroke.raw !== '#A6B2C7');
      // Timeline glyph (ordinary entry #1) is authored stroke:currentColor and
      // resolves through the same parent primary ink as More tools.
      const timelineSvg = ordinarySvgs[0];
      const timelineStroke = css.longhand(timelineSvg, 'stroke', env);
      assert.equal(timelineStroke.raw, 'currentColor', 'Timeline svg uses currentColor too');
      assert.equal(timelineStroke.raw, moreStroke.raw);
      const moreOwnColor = css.longhand(moreSvg, 'color', env);
      const timelineOwnColor = css.longhand(timelineSvg, 'color', env);
      assert.equal(moreOwnColor.raw, null, 'More tools SVG does not override its inherited color');
      assert.equal(timelineOwnColor.raw, null, 'Timeline SVG does not override its inherited color');
      const effectiveMoreStroke = css.longhand(iconParents[4], 'color', env).resolved;
      const effectiveTimelineStroke = css.longhand(iconParents[0], 'color', env).resolved;
      assert.equal(effectiveMoreStroke, effectiveTimelineStroke, `${scheme}/${tint}: both currentColor strokes resolve to the same parent ink`);
      assert.equal(effectiveMoreStroke, primary[scheme].hex);
      assert.equal(hexToRgb(effectiveMoreStroke), primary[scheme].rgb);
      // The More tools selector is scoped to its anchor: ordinary guide SVGs
      // do not pick up that rule (their authored currentColor is unchanged).
      for (const svg of ordinarySvgs) {
        const winner = css.longhand(svg, 'stroke', env);
        assert.ok(!String(winner.selector).includes('.p2k40q_moreAnchor'), 'ordinary guide glyph is not targeted by More tools rule');
        if (winner.raw !== null) assert.equal(winner.raw, 'currentColor');
      }
      checked += 1;
    }
  }
  assert.equal(checked, 4, 'Dark/Light x Neutral/Cool all checked');
});

// ===========================================================================
// Runner
// ===========================================================================
// ===========================================================================
// 11. v2.2.6 telemetry popovers, dense popup tokens and accent meter ramp
// ===========================================================================
function evaluateCssColor(expression) {
  const text = String(expression).trim();
  const lower = text.toLowerCase();
  if (lower === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
  if (lower.startsWith('#')) {
    const hex = lower.slice(1);
    if (hex.length === 3) {
      return { r: parseInt(hex[0] + hex[0], 16), g: parseInt(hex[1] + hex[1], 16), b: parseInt(hex[2] + hex[2], 16), a: 1 };
    }
    if (hex.length === 6) {
      return { r: parseInt(hex.slice(0, 2), 16), g: parseInt(hex.slice(2, 4), 16), b: parseInt(hex.slice(4, 6), 16), a: 1 };
    }
    throw new Error(`Unsupported hex colour: ${text}`);
  }
  const numeric = lower.match(/^rgba?\(\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*(?:,\s*([0-9.]+)\s*)?\)$/);
  if (numeric) return { r: Number(numeric[1]), g: Number(numeric[2]), b: Number(numeric[3]), a: numeric[4] === undefined ? 1 : Number(numeric[4]) };
  if (lower.startsWith('color-mix(') && lower.endsWith(')')) {
    const inner = text.slice('color-mix('.length, -1);
    const parts = splitTopLevel(inner, ',').map((part) => part.trim());
    if (parts.length !== 3 || parts[0].toLowerCase().replace(/\s+/g, ' ') !== 'in srgb') throw new Error(`Unsupported color-mix syntax: ${text}`);
    const component = (raw) => {
      let body = raw.trim(); let percent = null;
      const suffix = body.match(/\s+([0-9.]+)%\s*$/);
      if (suffix) { percent = Number(suffix[1]); body = body.slice(0, suffix.index).trim(); }
      return { color: evaluateCssColor(body), percent };
    };
    const first = component(parts[1]); const second = component(parts[2]);
    let p1 = first.percent; let p2 = second.percent;
    if (p1 === null && p2 === null) { p1 = 50; p2 = 50; }
    else if (p1 === null) p1 = 100 - p2;
    else if (p2 === null) p2 = 100 - p1;
    const sum = p1 + p2;
    if (sum <= 0) throw new Error(`Invalid color-mix percentages: ${text}`);
    const w1 = p1 / sum; const w2 = p2 / sum;
    const a = first.color.a * w1 + second.color.a * w2;
    if (a <= 0) return { r: 0, g: 0, b: 0, a: 0 };
    // CSS color-mix interpolates premultiplied sRGB channels.
    const channel = (key) => (first.color[key] * first.color.a * w1 + second.color[key] * second.color.a * w2) / a;
    return { r: channel('r'), g: channel('g'), b: channel('b'), a };
  }
  throw new Error(`Unsupported resolved CSS colour: ${text}`);
}
function roundedColor(color) { return { r: Math.round(color.r), g: Math.round(color.g), b: Math.round(color.b), a: Math.round(color.a * 10000) / 10000 }; }
function normalizedWhitespace(value) { return String(value == null ? '' : value).replace(/\s+/g, ' ').trim(); }

const POPUP_TOKEN_EXPECTED = {
  '--dsw-menu-surface-fill': { neutral: { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' }, cool: { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' } },
  '--dsw-specific-menu': { neutral: { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' }, cool: { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' } },
  '--dsw-alias-hovercard-bg': { neutral: { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' }, cool: { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' } },
  '--dsw-alias-toast-bg': { neutral: { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' }, cool: { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' } },
  '--dsw-alias-tooltip-bg': { neutral: { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' }, cool: { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' } },
  '--dsw-specific-tip': { neutral: { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' }, cool: { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' } },
  '--dsw-alias-menu-group-header-fill': { neutral: { light: 'rgba(190, 190, 190, 0.985)', dark: 'rgba(46, 46, 46, 0.985)' }, cool: { light: 'rgba(186, 196, 206, 0.985)', dark: 'rgba(40, 48, 60, 0.985)' } },
};
const NEUTRAL_RAMP = { dark: { hi: [46, 46, 46], mid: [31, 31, 31], lo: [19, 19, 19] }, light: { hi: [190, 190, 190], mid: [163, 163, 163], lo: [145, 145, 145] } };
const COOL_RAMP = { dark: { hi: [40, 48, 60], mid: [25, 33, 45], lo: [15, 21, 31] }, light: { hi: [186, 196, 206], mid: [162, 173, 186], lo: [146, 158, 172] } };
function applyRamp(doc, scheme, tint) {
  doc.html.attrs['data-gg-tint'] = tint;
  if (tint === 'cool') {
    const ramp = COOL_RAMP[scheme];
    doc.inline['--gg-neu-hi'] = ramp.hi.join(', ');
    doc.inline['--gg-neu-mid'] = ramp.mid.join(', ');
    doc.inline['--gg-neu-lo'] = ramp.lo.join(', ');
  }
}

test('v2.2.6 popup tokens', 'WALLPAPER_TOKENS seven dense popup surfaces use exact neutral and Cool .985 values while the original eight shared surfaces and other tokens stay preserved', () => {
  const base = t.WALLPAPER_TOKENS;
  const cool = t.wallpaperTokensForTint('cool');
  assert.equal(Object.keys(base).length, 32);
  assert.equal(Object.keys(POPUP_TOKEN_EXPECTED).length, 7);
  for (const [token, expected] of Object.entries(POPUP_TOKEN_EXPECTED)) {
    assert.ok(base[token] && cool[token], `${token} present in neutral base and Cool map`);
    assert.deepEqual({ light: base[token].light, dark: base[token].dark }, expected.neutral, `${token}: neutral base raw fallback`);
    assert.deepEqual({ light: cool[token].light, dark: cool[token].dark }, expected.cool, `${token}: Cool override raw fallback`);
    assert.notStrictEqual(cool[token], base[token], `${token}: Cool uses a distinct frozen mode pair`);
    assert.ok(Object.isFrozen(cool[token]) && Object.isFrozen(base[token]));
    for (const value of [base[token].light, base[token].dark, cool[token].light, cool[token].dark]) {
      const match = value.match(/^rgba\((\d+), (\d+), (\d+), ([0-9.]+)\)$/);
      assert.ok(match, `${token}: plain rgba raw fallback (${value})`);
      assert.equal(Number(match[4]), 0.985, `${token}: dense popup alpha retained`);
    }
    const neutralDark = base[token].dark.match(/^rgba\((\d+), (\d+), (\d+)/).slice(1).map(Number);
    const neutralLight = base[token].light.match(/^rgba\((\d+), (\d+), (\d+)/).slice(1).map(Number);
    assert.equal(neutralDark[0], neutralDark[1]); assert.equal(neutralDark[1], neutralDark[2]); assert.equal(neutralDark[0], 46);
    assert.equal(neutralLight[0], neutralLight[1]); assert.equal(neutralLight[1], neutralLight[2]); assert.equal(neutralLight[0], 190);
    const coolDark = cool[token].dark.match(/^rgba\((\d+), (\d+), (\d+)/).slice(1).map(Number);
    const coolLight = cool[token].light.match(/^rgba\((\d+), (\d+), (\d+)/).slice(1).map(Number);
    assert.deepEqual(coolDark, [40, 48, 60]);
    assert.deepEqual(coolLight, [186, 196, 206]);
  }
  // The original eight neutral shared surfaces are unchanged by v2.2.6.
  const originalEightNeutral = {
    '--dsw-alias-bg-layer-1': ['rgba(163, 163, 163, 0.94)', 'rgba(31, 31, 31, 0.94)'],
    '--dsw-alias-bg-layer-2': ['rgba(190, 190, 190, 0.97)', 'rgba(19, 19, 19, 0.975)'],
    '--dsw-alias-bg-layer-3': ['rgba(190, 190, 190, 0.94)', 'rgba(46, 46, 46, 0.90)'],
    '--dsw-alias-bg-layer-4': ['rgba(145, 145, 145, 0.88)', 'rgba(46, 46, 46, 0.96)'],
    '--dsw-alias-bg-overlay': ['rgba(190, 190, 190, 0.97)', 'rgba(19, 19, 19, 0.975)'],
    '--dsw-alias-bg-module-platform': ['rgba(163, 163, 163, 0.94)', 'rgba(31, 31, 31, 0.94)'],
    '--dsw-alias-card-fill': ['rgba(190, 190, 190, 0.94)', 'rgba(46, 46, 46, 0.92)'],
    '--dsw-alias-card-fill-hover': ['rgba(200, 200, 200, 0.94)', 'rgba(67, 67, 67, 0.96)'],
  };
  for (const [token, [light, dark]] of Object.entries(originalEightNeutral)) {
    assert.equal(base[token].light, light, `${token} light unchanged`);
    assert.equal(base[token].dark, dark, `${token} dark unchanged`);
  }
  // Non-shared examples keep their original raw fallbacks and identity.
  assert.equal(base['--dsw-alias-button-floating-fill'].light, 'rgba(247, 250, 253, 0.82)');
  assert.equal(base['--dsw-alias-button-floating-fill'].dark, 'rgba(17, 26, 40, 0.80)');
  assert.strictEqual(cool['--dsw-alias-button-floating-fill'], base['--dsw-alias-button-floating-fill']);
  assert.strictEqual(cool['--dsw-alias-bg-base'], base['--dsw-alias-bg-base']);
  assert.deepEqual(Object.keys(cool), Object.keys(base));
  // Neutral accessor identity unchanged; other tint strings never get Cool map.
  for (const tint of ['neutral', 'Cool', 'COOL', '', undefined, null]) assert.strictEqual(t.wallpaperTokensForTint(tint), base);
  assert.notStrictEqual(cool, base);
  assert.ok(Object.isFrozen(cool));
  // Real neutral registration already verified in Runtime token bridge; explicit raw map here is what overrideTokens receives.
  assert.equal(JSON.parse(JSON.stringify(t.wallpaperTokensForTint('cool')))[ '--dsw-alias-toast-bg'].light, 'rgba(186, 196, 206, 0.985)');
});

test('v2.2.6 popup tokens', 'CSS popup bridge resolves seven dense surfaces to neutral equal-channel or subtle Cool glass normally, and opaque solids under reduced transparency regardless of Reading Protection', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const normalDoc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
      applyRamp(normalDoc, scheme, tint);
      const normalEnv = { media: MEDIA_NORMAL };
      const expectedNormal = tint === 'neutral'
        ? `rgba(${NEUTRAL_RAMP[scheme].hi.join(', ')}, .985)`
        : `rgba(${COOL_RAMP[scheme].hi.join(', ')}, .985)`;
      for (const token of Object.keys(POPUP_TOKEN_EXPECTED)) {
        const normal = css.longhand(normalDoc.body, token, normalEnv);
        assert.equal(normal.raw, 'rgba(var(--gg-neu-hi), .985)', `${scheme}/${tint}/${token}: normal bridge formula`);
        assert.equal(normal.important, false, `${scheme}/${tint}/${token}: normal bridge stays non-important shared token`);
        assert.equal(normalizedWhitespace(normal.resolved), expectedNormal, `${scheme}/${tint}/${token}: normal resolved dense popup glass`);
        assert.equal(normal.selector.includes(':not([data-ds-dark-theme])'), scheme === 'light', 'mode-specific normal bridge rule');
        const parsed = roundedColor(evaluateCssColor(normal.resolved));
        assert.equal(parsed.a, 0.985);
        if (tint === 'neutral') {
          assert.ok(parsed.r === parsed.g && parsed.g === parsed.b, `${scheme}/${token}: Neutral popup has equal channels (${JSON.stringify(parsed)})`);
        } else {
          assert.ok(parsed.r < parsed.g && parsed.g < parsed.b, `${scheme}/${token}: Cool popup is subtle blue-grey (${JSON.stringify(parsed)})`);
          assert.ok(parsed.b - parsed.r <= 24, `${scheme}/${token}: Cool popup stays subtle, not saturated navy`);
        }
        for (const retiredNavy of [[10, 17, 27], [14, 22, 34], [10, 16, 25], [20, 30, 44]]) {
          assert.ok(!(parsed.r === retiredNavy[0] && parsed.g === retiredNavy[1] && parsed.b === retiredNavy[2]), `${token}: retired navy popup raw ${retiredNavy.join(',')} absent`);
        }
      }
      // Reduced transparency: same seven tokens turn into fixed opaque ramp
      // colors with !important in both Reading Protection states.
      for (const readingProtection of ['off', 'on']) {
        const reduceDoc = makeDocument({ scheme, readingProtection, surfaceOpacity: '0.10' });
        applyRamp(reduceDoc, scheme, tint);
        const reduceEnv = { media: MEDIA_REDUCE };
        const expectedReduce = `rgb(${(tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme].hi.join(', ')})`;
        for (const token of Object.keys(POPUP_TOKEN_EXPECTED)) {
          const reduced = css.longhand(reduceDoc.body, token, reduceEnv);
          assert.equal(reduced.raw, 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}/rp=${readingProtection}/${token}: reduced bridge formula`);
          assert.equal(reduced.important, true, `${scheme}/${tint}/${token}: OS reduce !important`);
          assert.equal(normalizedWhitespace(reduced.resolved), expectedReduce, `${scheme}/${tint}/rp=${readingProtection}/${token}: opaque solid`);
          const parsed = roundedColor(evaluateCssColor(reduced.resolved));
          assert.equal(parsed.a, 1, `${scheme}/${token}: reduced popup alpha exactly opaque`);
          assert.ok(!/rgba\(|transparent|\.985/i.test(reduced.resolved), `${scheme}/${token}: no alpha recipe survives OS reduce`);
          if (tint === 'neutral') assert.ok(parsed.r === parsed.g && parsed.g === parsed.b);
          else assert.ok(parsed.r < parsed.g && parsed.g < parsed.b);
        }
      }
    }
  }
});

test('v2.2.6 telemetry materials', 'popup panels derive neutral non-navy rims, borders and dividers from the tint ramp; context track is recessed, inset and free of filters/backdrop effects', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
      applyRamp(doc, scheme, tint);
      const env = { media: MEDIA_NORMAL };
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      // Both native popup panel aliases share the material variables.
      for (const aliasKey of ['panel', 'context_panel']) {
        const panelClass = hostClass('telemetry_popovers', aliasKey);
        const panel = addSurface(doc, panelClass);
        const rim = css.longhand(panel, '--gg-popup-rim', env);
        const highlight = css.longhand(panel, '--gg-popup-highlight', env);
        const borderL1 = css.longhand(panel, '--dsw-alias-border-l1', env);
        const borderL2 = css.longhand(panel, '--dsw-alias-border-l2', env);
        if (scheme === 'dark') {
          assert.equal(rim.raw, 'color-mix(in srgb, rgb(var(--gg-neu-hi)) 78%, #ffffff)', `${scheme}/${tint}/${aliasKey}: dark rim from neutral high ramp + white`);
        } else {
          assert.equal(rim.raw, 'color-mix(in srgb, rgb(var(--gg-neu-lo)) 78%, #000000)', `${scheme}/${tint}/${aliasKey}: light rim from neutral low ramp + black`);
        }
        assert.equal(rim.important, false);
        // Resolve nested color-mix expressions numerically.
        const rimRgb = roundedColor(evaluateCssColor(rim.resolved));
        const expectedRimBase = scheme === 'dark' ? ramp.hi : ramp.lo;
        const expectedRim = scheme === 'dark'
          ? expectedRimBase.map((c) => c * 0.78 + 255 * 0.22)
          : expectedRimBase.map((c) => c * 0.78);
        assert.equal(rimRgb.a, 1);
        for (const channel of ['r', 'g', 'b']) assert.ok(Math.abs(rimRgb[channel] - expectedRim[['r', 'g', 'b'].indexOf(channel)]) <= 1, `${scheme}/${tint}/${aliasKey}: rim ${channel} follows ramp`);
        if (tint === 'neutral') {
          assert.ok(rimRgb.r === rimRgb.g && rimRgb.g === rimRgb.b, `${scheme}/${aliasKey}: neutral popup rim is equal-channel, not navy (${JSON.stringify(rimRgb)})`);
        } else {
          assert.ok(rimRgb.r < rimRgb.g && rimRgb.g < rimRgb.b && rimRgb.b - rimRgb.r <= 24, `${scheme}/${aliasKey}: Cool rim subtle blue-grey (${JSON.stringify(rimRgb)})`);
        }
        const highlightRgb = roundedColor(evaluateCssColor(highlight.resolved));
        if (scheme === 'dark') {
          assert.deepEqual(highlightRgb, { ...rimRgb, a: 0.32 }, `${scheme}/${tint}/${aliasKey}: dark highlight is 32% rim`);
        } else {
          assert.ok(Math.abs(highlightRgb.r - ramp.hi[0]) <= 1 && Math.abs(highlightRgb.g - ramp.hi[1]) <= 1 && Math.abs(highlightRgb.b - ramp.hi[2]) <= 1, `${scheme}/${tint}/${aliasKey}: light highlight hue uses high ramp`);
          assert.ok(Math.abs(highlightRgb.a - 0.56) < 0.002, `${scheme}/${tint}/${aliasKey}: light highlight 56% alpha`);
          if (tint === 'neutral') assert.ok(highlightRgb.r === highlightRgb.g && highlightRgb.g === highlightRgb.b, 'light neutral highlight equal-channel');
          else assert.ok(highlightRgb.r < highlightRgb.g && highlightRgb.g < highlightRgb.b, 'light Cool highlight keeps subtle tint');
        }
        // Border/divider tokens are rim-color alpha steps, never native navy.
        for (const [token, border, percent] of [['--dsw-alias-border-l1', borderL1, scheme === 'dark' ? 0.22 : 0.28], ['--dsw-alias-border-l2', borderL2, scheme === 'dark' ? 0.36 : 0.46]]) {
          assert.ok(border.raw.startsWith('color-mix(in srgb, var(--gg-popup-rim) '), `${scheme}/${tint}/${aliasKey}/${token}: derived from neutral popup rim`);
          const borderRgb = roundedColor(evaluateCssColor(border.resolved));
          assert.ok(Math.abs(borderRgb.a - percent) < 0.002, `${token}: expected alpha step ${percent}`);
          assert.ok(Math.abs(borderRgb.r - rimRgb.r) <= 1 && Math.abs(borderRgb.g - rimRgb.g) <= 1 && Math.abs(borderRgb.b - rimRgb.b) <= 1, `${token}: RGB matches neutral rim`);
          if (tint === 'neutral') assert.ok(borderRgb.r === borderRgb.g && borderRgb.g === borderRgb.b, `${token}: neutral border/divider equal-channel (${JSON.stringify(borderRgb)})`);
          else assert.ok(borderRgb.r < borderRgb.g && borderRgb.g < borderRgb.b, `${token}: Cool border subtle blue-grey`);
        }
        const shadow = css.longhand(panel, 'box-shadow', env);
        assert.equal(shadow.important, true);
        assert.equal(normalizedWhitespace(shadow.raw), scheme === 'dark'
          ? '0 24px 56px -22px rgba(0, 0, 0, 0.72), 0 0 0 1px var(--gg-popup-rim), inset 0 1px 0 var(--gg-popup-highlight)'
          : '0 22px 48px -24px rgba(0, 0, 0, 0.42), 0 0 0 1px var(--gg-popup-rim), inset 0 1px 0 var(--gg-popup-highlight)', `${scheme}/${tint}/${aliasKey}: popup shadow recipe`);
        assert.ok(!/navy|#0[0-9a-f]{5}|rgba\(10, 17, 27/.test(normalizedWhitespace(shadow.raw)));
      }
      // Context meter track: a recessed neutral trough over the dense panel.
      const bar = addSurface(doc, hostClass('telemetry_popovers', 'context_bar'));
      const barBackground = css.longhand(bar, 'background-color', env);
      assert.equal(barBackground.raw, 'rgba(var(--gg-neu-lo), 0.48)', `${scheme}/${tint}: context track uses low ramp at .48`);
      assert.equal(barBackground.important, true);
      const barRgb = roundedColor(evaluateCssColor(barBackground.resolved));
      assert.equal(barRgb.a, 0.48);
      assert.deepEqual([barRgb.r, barRgb.g, barRgb.b], ramp.lo, `${scheme}/${tint}: recessed trough resolves low neutral/cool ramp`);
      if (tint === 'neutral') assert.ok(barRgb.r === barRgb.g && barRgb.g === barRgb.b && barRgb.r < ramp.hi[0], `${scheme}: neutral track is darker recessed equal-channel`);
      else assert.ok(barRgb.r < ramp.hi[0] && barRgb.g < ramp.hi[1] && barRgb.b < ramp.hi[2], `${scheme}: Cool track darker than panel rim ramp`);
      const barImage = css.longhand(bar, 'background-image', env);
      assert.equal(barImage.raw, 'none', `${scheme}/${tint}: context track has no gradient/texture image`);
      assert.equal(barImage.important, true);
      const barShadow = css.longhand(bar, 'box-shadow', env);
      assert.equal(barShadow.important, true);
      assert.equal(normalizedWhitespace(barShadow.raw), scheme === 'dark'
        ? 'inset 0 1px 2px rgba(0, 0, 0, 0.28), inset 0 0 0 0.5px rgba(var(--gg-neu-hi), 0.18)'
        : 'inset 0 1px 2px rgba(0, 0, 0, 0.12), inset 0 0 0 0.5px rgba(var(--gg-neu-hi), 0.24)', `${scheme}/${tint}: inset recessed shadow recipe`);
      assert.ok(!barShadow.raw.includes('0 0 0 1px') && normalizedWhitespace(barShadow.raw).startsWith('inset'), 'recessed shadow is inset only');
      // No CSS filters or backdrop-filter effects on the trough.
      assert.equal(css.longhand(bar, 'filter', env).raw, null, 'no filter property');
      const backdrop = css.longhand(bar, 'backdrop-filter', env);
      assert.ok(backdrop.raw === null || backdrop.raw === 'none', `no backdrop blur/filter on context track (${backdrop.raw})`);
      const webkitBackdrop = css.longhand(bar, '-webkit-backdrop-filter', env);
      assert.ok(webkitBackdrop.raw === null || webkitBackdrop.raw === 'none');
    }
  }
});

const METER_EXPECTED = {
  dark: {
    ruby: { system: [176, 83, 83], tools: [204, 115, 115], messages: [222, 166, 166] },
    amber: { system: [188, 144, 71], tools: [216, 174, 103], messages: [230, 203, 158] },
    sapphire: { system: [71, 116, 188], tools: [104, 146, 215], messages: [158, 185, 230] },
    quartz: { system: [130, 130, 130], tools: [160, 160, 160], messages: [194, 194, 194] },
  },
  light: {
    ruby: { system: [130, 62, 62], tools: [90, 43, 43], messages: [56, 27, 27] },
    amber: { system: [140, 99, 51], tools: [97, 69, 36], messages: [60, 43, 22] },
    sapphire: { system: [57, 81, 135], tools: [39, 56, 94], messages: [24, 35, 58] },
    quartz: { system: [96, 96, 96], tools: [67, 67, 67], messages: [41, 41, 41] },
  },
};

test('v2.2.6 accent meter ramp', 'real controller accent changes emit stepped --meter-tint tones for Ruby/Amber/Sapphire/Quartz in Dark and Light; system/tools/messages are three distinct accent-derived colors inherited by segments and swatches', async () => {
  const providers = [
    // [native provider alias, tone key, Dark source runtime variable, Light source runtime variable]
    ['context_system', 'system', '--gg-accent-2', '--gg-accent-2'],
    ['context_tools', 'tools', '--gg-accent-3', '--gg-accent-2'],
    ['context_messages', 'messages', '--gg-accent-3', '--gg-accent-2'],
  ];
  const expectedFormula = {
    dark: {
      system: 'color-mix(in srgb, var(--gg-accent-mid) 82%, #ffffff)',
      tools: 'color-mix(in srgb, var(--gg-accent-light) 78%, #ffffff)',
      messages: 'color-mix(in srgb, var(--gg-accent-light) 50%, #ffffff)',
    },
    light: {
      system: 'color-mix(in srgb, var(--gg-accent-mid) 65%, #000000)',
      tools: 'color-mix(in srgb, var(--gg-accent-mid) 45%, #000000)',
      messages: 'color-mix(in srgb, var(--gg-accent-mid) 28%, #000000)',
    },
  };
  const emittedSamples = {};
  let checks = 0;
  for (const scheme of ['dark', 'light']) {
    const harness = makeControllerHarness({ saved: { ...t.makeDefaultBackdropSettings(), enabled: true, kind: 'none' }, colorScheme: scheme });
    try {
      const { controller, root } = harness;
      emittedSamples[scheme] = {};
      const previous = {};
      for (const accent of ['ruby', 'amber', 'sapphire', 'quartz']) {
        assert.equal(controller.setAccentPreset(accent), true, `${scheme}: controller accepts ${accent}`);
        assert.equal(harness.snapshot().accentPreset, accent);
        assert.equal(harness.persisted().accentPreset, accent);
        // Read the actual root variables emitted by the production controller.
        const accentVars = {
          '--gg-accent-1': root.style.getPropertyValue('--gg-accent-1'),
          '--gg-accent-2': root.style.getPropertyValue('--gg-accent-2'),
          '--gg-accent-3': root.style.getPropertyValue('--gg-accent-3'),
          '--gg-accent-raw': root.style.getPropertyValue('--gg-accent-raw'),
          '--gg-accent-focus': root.style.getPropertyValue('--gg-accent-focus'),
          '--gg-accent-ink': root.style.getPropertyValue('--gg-accent-ink'),
        };
        for (const [name, value] of Object.entries(accentVars)) assert.match(value, /^#[0-9A-Fa-f]{6}$/, `${scheme}/${accent}: root emits ${name}`);
        emittedSamples[scheme][accent] = { ...accentVars };
        // Fresh evaluator doc per accent, with the real inline root tokens.
        const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.70' });
        Object.assign(doc.inline, accentVars);
        const env = { media: MEDIA_NORMAL };
        const tones = {};
        for (const [aliasKey, toneKey, darkSourceVar, lightSourceVar] of providers) {
          const expectedVar = scheme === 'dark' ? darkSourceVar : lightSourceVar;
          const providerClass = hostClass('telemetry_popovers', aliasKey);
          const provider = addSurface(doc, providerClass);
          const tint = css.longhand(provider, '--meter-tint', env);
          assert.equal(tint.raw, expectedFormula[scheme][toneKey], `${scheme}/${accent}/${aliasKey}: meter formula`);
          assert.equal(tint.important, true, `${scheme}/${accent}/${aliasKey}: meter tint overrides native chart color with !important`);
          assert.ok(tint.selector.includes(providerClass), `winner scoped to native alias ${providerClass}`);
          assert.ok(tint.resolved.includes(accentVars[expectedVar]), `${scheme}/${accent}/${aliasKey}: substituted actual controller ${expectedVar}=${accentVars[expectedVar]}; resolved=${tint.resolved}`);
          const color = roundedColor(evaluateCssColor(tint.resolved));
          assert.equal(color.a, 1, `${scheme}/${accent}/${aliasKey}: opaque accent-derived tone`);
          tones[toneKey] = [color.r, color.g, color.b];
          const expected = METER_EXPECTED[scheme][accent][toneKey];
          for (let channel = 0; channel < 3; channel += 1) {
            assert.ok(Math.abs(tones[toneKey][channel] - expected[channel]) <= 1, `${scheme}/${accent}/${aliasKey}: expected rgb(${expected.join(', ')}), got rgb(${tones[toneKey].join(', ')})`);
          }
          // Segments and swatches inherit the provider's --meter-tint custom
          // property; the native host backgrounds read exactly this value.
          for (const consumerKey of ['context_segment', 'context_swatch']) {
            const consumer = append(provider, h('span', { classes: [hostClass('telemetry_popovers', consumerKey)] }));
            const inherited = css.lookupCustom(consumer, '--meter-tint', env);
            assert.ok(inherited, `${scheme}/${accent}/${consumerKey}: inherits --meter-tint from ${aliasKey}`);
            assert.strictEqual(inherited.owner, provider, `${scheme}/${accent}/${consumerKey}: provider is inheritance source`);
            assert.equal(inherited.raw, tint.raw);
            assert.equal(css.substitute(inherited.raw, inherited.owner, env, 0), tint.resolved, `${scheme}/${accent}/${consumerKey}: background resolves same computed tone`);
          }
        }
        // Three distinct tones for each accent in each mode.
        assert.equal(new Set(Object.values(tones).map((rgb) => rgb.join(','))).size, 3, `${scheme}/${accent}: system/tools/messages three distinct tones ${JSON.stringify(tones)}`);
        if (accent === 'quartz') {
          for (const tone of Object.values(tones)) assert.ok(tone[0] === tone[1] && tone[1] === tone[2], `${scheme}/quartz: neutral grey accent yields equal-channel ramp`);
        } else {
          assert.ok(tones.system.some((channel, index) => channel !== tones.tools[index]), `${scheme}/${accent}: system and tools differ`);
        }
        // Automatic accent change: all three tones move when the controller
        // commits a different preset (no reload or manual CSS change).
        if (Object.keys(previous).length) {
          for (const key of ['system', 'tools', 'messages']) assert.notDeepEqual(tones[key], previous[key], `${scheme}/${accent}: ${key} changed automatically from previous accent`);
        }
        Object.assign(previous, { system: tones.system.slice(), tools: tones.tools.slice(), messages: tones.messages.slice() });
        checks += 1;
      }
      // Controller actually emitted different accent-mid values per preset.
      const uniqueMids = new Set(Object.values(emittedSamples[scheme]).map((vars) => vars['--gg-accent-2']));
      assert.equal(uniqueMids.size, 4, `${scheme}: four presets emit four different --gg-accent-2 values`);
    } finally { harness.controller.dispose(); }
  }
  assert.equal(checks, 8, 'four accents x two modes executed');
  // Concrete anchor samples from the runtime palette: Dark Ruby mid #9F2D2D,
  // light step #BD4C4C; Light Ruby mid #C85F5F.
  assert.equal(emittedSamples.dark.ruby['--gg-accent-2'], '#9F2D2D');
  assert.equal(emittedSamples.dark.ruby['--gg-accent-3'], '#BD4C4C');
  assert.equal(emittedSamples.light.ruby['--gg-accent-2'], '#C85F5F');
  assert.deepEqual(METER_EXPECTED.dark.ruby, { system: [176, 83, 83], tools: [204, 115, 115], messages: [222, 166, 166] });
});

test('Accent picker regression', 'accentSelectOption returns complete selectable option entries for all 14 presets, and committing entry.value through the real controller updates snapshot, persistence and root data-gg-accent for click/Enter choices plus custom', () => {
  assert.equal(typeof t.accentSelectOption, 'function');
  // The presentation helper stays metadata-only; selectable entries are built
  // by the distinct accentSelectOption helper used by PaletteCard.
  const presentationOnly = t.accentOptionPresentation('ruby');
  assert.equal(Object.hasOwn(presentationOnly, 'value'), false, 'presentation metadata has no selectable value');
  assert.equal(Object.hasOwn(presentationOnly, 'kind'), false, 'presentation metadata has no picker kind');
  const presets = [...t.SCHEMA.accents.presets];
  assert.equal(presets.length, 14);
  const expectedHues = {
    ruby: ['Ruby', 'Red'], carnelian: ['Carnelian', 'Orange'], amber: ['Amber', 'Gold'], citrine: ['Citrine', 'Yellow'],
    peridot: ['Peridot', 'Lime'], emerald: ['Emerald', 'Green'], turquoise: ['Turquoise', 'Teal'], aquamarine: ['Aquamarine', 'Sky'],
    sapphire: ['Sapphire', 'Blue'], tanzanite: ['Tanzanite', 'Indigo'], amethyst: ['Amethyst', 'Purple'], tourmaline: ['Tourmaline', 'Pink'],
    quartz: ['Quartz', 'Neutral'], custom: ['Custom', 'Hex'],
  };
  assert.deepEqual(presets, Object.keys(expectedHues));
  for (const id of presets) {
    const [gemstone, hue] = expectedHues[id];
    const entry = t.accentSelectOption(id);
    assert.deepEqual({ ...entry }, {
      kind: 'option', key: id, value: id, id, label: gemstone,
      title: `${gemstone} (${hue})`, ariaLabel: `${gemstone} (${hue})`, note: null,
    }, `${id}: complete shared-picker option model`);
    assert.equal(entry.kind, 'option', `${id}: GlassSelect treats entry as option`);
    assert.strictEqual(entry.key, id, `${id}: stable React key`);
    assert.strictEqual(entry.value, id, `${id}: onChoose receives preset id, never undefined`);
    assert.equal(typeof entry.value, 'string');
    assert.ok(presets.includes(entry.value), `${id}: value is an accepted accent preset`);
    assert.equal(entry.label, gemstone, `${id}: visible label remains just gemstone`);
    assert.equal(entry.title, `${gemstone} (${hue})`);
    assert.equal(entry.ariaLabel, entry.title);
    assert.equal(entry.note, null, `${id}: no visible hue note`);
    // The shared renderer view also resolves this complete entry correctly.
    assert.deepEqual({ ...t.selectOptionPresentation(entry) }, {
      label: gemstone, note: null, noteClass: null, title: `${gemstone} (${hue})`, ariaLabel: `${gemstone} (${hue})`,
    });
  }
  // Built wiring evidence for both pointer activation and keyboard Enter:
  // option onClick calls chooseEntry(entry); Enter calls chooseEntry(activeEntry);
  // chooseEntry invokes onChoose(entry) -> backdrop.setAccentPreset(entry.value).
  for (const token of [
    '...accentSelectOption(id),',
    'onClick: () => { chooseEntry(entry); }',
    'chooseEntry(activeEntry);',
    'onChoose(entry);',
    'onChoose: (entry) => { backdrop.setAccentPreset(entry.value); }',
  ]) {
    assert.ok(clientSource.includes(token), `accent picker production wiring: ${token}`);
  }
  assert.ok(!clientSource.includes('...accentOptionPresentation(id),'), 'selectable entries no longer spread metadata-only presentation helper');
  const harness = makeControllerHarness({ saved: { ...t.makeDefaultBackdropSettings(), enabled: true, kind: 'none' }, colorScheme: 'dark' });
  try {
    const { controller, root } = harness;
    // Entries exactly as the production menu stores them after spread.
    const entries = presets.map((id) => ({ ...t.accentSelectOption(id), selected: id === 'sapphire', style: {}, prefix: null }));
    const accentOf = () => harness.snapshot().accentPreset;
    const rootAccent = () => root.getAttribute('data-gg-accent');
    const rootMid = () => root.style.getPropertyValue('--gg-accent-2');
    assert.equal(accentOf(), 'sapphire', 'controller starts on fresh Sapphire default');
    assert.equal(rootAccent(), 'sapphire');
    const chosen = (id) => {
      const entry = entries.find((candidate) => candidate.value === id);
      assert.ok(entry, `${id}: menu entry present`);
      // This is exactly the production onChoose callback body for both a
      // pointer click and keyboard Enter/Space on the active option.
      const applied = controller.setAccentPreset(entry.value);
      assert.equal(applied, true, `${id}: controller accepts complete entry.value`);
      return entry;
    };
    let previousMid = rootMid();
    assert.match(previousMid, /^#[0-9A-F]{6}$/i, 'root starts with emitted Sapphire mid tone');
    const seenMids = new Set([previousMid.toUpperCase()]);
    // Pointer-style choices through the real controller.
    for (const id of ['ruby', 'sapphire', 'quartz', 'amber']) {
      const entry = chosen(id);
      assert.equal(entry.kind, 'option');
      assert.equal(accentOf(), id, `${id}: snapshot follows selection`);
      assert.equal(harness.snapshot().profile.tintCast, 'neutral');
      assert.equal(rootAccent(), id, `${id}: root data-gg-accent updates immediately`);
      assert.equal(harness.persisted().accentPreset, id, `${id}: selection persisted in settings`);
      const mid = rootMid();
      assert.match(mid, /^#[0-9A-F]{6}$/i, `${id}: root accent tone emitted`);
      assert.notEqual(mid.toUpperCase(), previousMid.toUpperCase(), `${id}: accent render variables actually change from previous preset`);
      seenMids.add(mid.toUpperCase());
      previousMid = mid;
    }
    assert.equal(seenMids.size, 4, 'Ruby/Sapphire/Quartz/Amber each emitted a distinct mid tone (initial Sapphire matches its later selection)');
    // Keyboard Enter/Space also commits the active complete entry through the
    // same onChoose(entry) callback; simulate activeEntry from typed prefix.
    const typed = 'q';
    const activeEntry = entries.find((entry) => String(entry.label || '').toLowerCase().startsWith(typed));
    assert.equal(activeEntry.value, 'quartz');
    assert.equal(activeEntry.kind, 'option');
    assert.equal(controller.setAccentPreset(activeEntry.value), true, 'Enter on active Quartz option commits');
    assert.equal(accentOf(), 'quartz');
    assert.equal(rootAccent(), 'quartz');
    assert.equal(harness.persisted().accentPreset, 'quartz');
    assert.notEqual(rootMid().toUpperCase(), previousMid.toUpperCase(), 'keyboard commit changes emitted accent tone');
    // Custom entry is complete and the independent custom-hex path still works.
    const custom = chosen('custom');
    assert.strictEqual(custom.value, 'custom');
    assert.equal(custom.title, 'Custom (Hex)');
    assert.equal(accentOf(), 'custom');
    assert.equal(rootAccent(), 'custom');
    assert.equal(harness.persisted().accentPreset, 'custom');
    assert.equal(controller.setCustomAccentHex('#a1b2c3'), true, 'custom hex commit still applies');
    assert.equal(harness.snapshot().accentPreset, 'custom');
    assert.equal(harness.snapshot().customAccentHex, '#A1B2C3');
    assert.equal(rootAccent(), 'custom');
    assert.equal(harness.persisted().customAccentHex, '#A1B2C3');
    assert.equal(root.style.getPropertyValue('--gg-accent-raw'), '#A1B2C3');
    assert.equal(harness.snapshot().appearanceError, null);
  } finally { harness.controller.dispose(); }
});

// ===========================================================================
// 12. v2.2.6 WebAudio unlock lifecycle and chime fallback
// ===========================================================================
function createFakeAudioEnv(options = {}) {
  const env = {
    contexts: [], decodeCalls: [], decodedBuffers: [], pendingResumes: [],
    decodeOutcome: options.decodeOutcome || 'success',
    decodeDuration: options.decodeDuration === undefined ? 0.62 : options.decodeDuration,
    resumeQueue: options.resumeQueue ? options.resumeQueue.slice() : [],
    initialState: options.initialState || 'suspended',
    currentTime: options.currentTime === undefined ? 0 : options.currentTime,
  };
  class FakeAudioParam {
    constructor(owner, name) { this.owner = owner; this.name = name; this.events = []; }
    setValueAtTime(value, time) { this.events.push({ method: 'setValueAtTime', value, time }); }
    exponentialRampToValueAtTime(value, time) { this.events.push({ method: 'exponentialRampToValueAtTime', value, time }); }
  }
  class FakeNode {
    constructor(context, kind) { this.context = context; this.kind = kind; this.connections = []; this.disconnected = false; }
    connect(destination) { this.connections.push(destination); return destination; }
    disconnect() { this.disconnected = true; }
  }
  class FakeBufferSource extends FakeNode {
    constructor(context) { super(context, 'buffer-source'); this.buffer = null; this.startCalls = []; this.stopCalls = []; this.onended = null; }
    start(...args) { this.startCalls.push(args); }
    stop(...args) { this.stopCalls.push(args); }
  }
  class FakeGain extends FakeNode {
    constructor(context) { super(context, 'gain'); this.gain = new FakeAudioParam(this, 'gain'); }
  }
  class FakeOscillator extends FakeNode {
    constructor(context) {
      super(context, 'oscillator'); this.type = 'sine'; this.frequency = new FakeAudioParam(this, 'frequency');
      this.startCalls = []; this.stopCalls = []; this.onended = null;
    }
    start(...args) { this.startCalls.push(args); }
    stop(...args) { this.stopCalls.push(args); }
  }
  class FakeAudioContext {
    constructor() {
      this.state = env.initialState; this.currentTime = env.currentTime; this.destination = { kind: 'destination' };
      this.sources = []; this.gains = []; this.oscillators = [];
      this.resumeCalls = 0; this.decodeCalls = []; this.closed = false;
      env.contexts.push(this);
    }
    createBufferSource() { const node = new FakeBufferSource(this); this.sources.push(node); return node; }
    createGain() { const node = new FakeGain(this); this.gains.push(node); return node; }
    createOscillator() { const node = new FakeOscillator(this); this.oscillators.push(node); return node; }
    resume() {
      this.resumeCalls += 1;
      const plan = env.resumeQueue.length ? env.resumeQueue.shift() : 'run';
      if (plan === 'run') { this.state = 'running'; return Promise.resolve(); }
      if (plan === 'reject') return Promise.reject(new Error('NotAllowedError (simulated resume rejection)'));
      if (plan === 'throw') throw new Error('NotAllowedError (simulated synchronous resume throw)');
      if (plan === 'pending') {
        return new Promise((resolve, reject) => {
          env.pendingResumes.push({ context: this, resolve: () => { this.state = 'running'; resolve(); }, reject });
        });
      }
      return Promise.resolve();
    }
    close() { this.closed = true; this.state = 'closed'; return Promise.resolve(); }
    decodeAudioData(bytes, success, error) {
      this.decodeCalls.push(bytes);
      env.decodeCalls.push({ context: this, bytes, byteLength: bytes && bytes.byteLength });
      const outcome = typeof env.decodeOutcome === 'function' ? env.decodeOutcome(env.decodeCalls.length, this) : env.decodeOutcome;
      if (outcome === 'reject') {
        const failure = new Error('EncodingError (simulated decode rejection)');
        if (typeof error === 'function') { error(failure); return undefined; }
        return Promise.reject(failure);
      }
      if (outcome === 'throw') throw new Error('decodeAudioData threw (simulated)');
      const duration = outcome === 'zero' ? 0 : env.decodeDuration;
      const buffer = { duration, sampleRate: 48000, numberOfChannels: 2, length: Math.round(48000 * duration) };
      env.decodedBuffers.push(buffer);
      if (typeof success === 'function') { success(buffer); return undefined; }
      return Promise.resolve(buffer);
    }
  }
  env.attach = (win) => { win.AudioContext = FakeAudioContext; };
  env.latest = () => env.contexts[env.contexts.length - 1];
  return env;
}
function closeTo(actual, expected, tolerance = 1e-9) {
  assert.equal(typeof actual, 'number');
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${actual} to be within ${tolerance} of ${expected}`);
}
function gestureListenerCounts(harness) {
  return { pointerdown: harness.gestureListeners.pointerdown.size, keydown: harness.gestureListeners.keydown.size };
}

test('v2.2.6 audio unlock', 'pending or rejected first pointerdown keeps both passive listeners armed with no audio; a later successful gesture disarms, decodes embedded Pulse 178604 bytes, and preview schedules one buffer chime with peak .144 and stop .65', async () => {
  const bothProfile = { ...t.PROFILE_DEFAULTS, completionCue: 'both', chimeVolume: 60, minRunDuration: 0 };
  for (const firstOutcome of ['pending', 'reject']) {
    const audio = createFakeAudioEnv({ resumeQueue: [firstOutcome, 'run'], decodeDuration: 0.62 });
    const h = createCueHarness({ profile: bothProfile });
    try {
      audio.attach(h.win);
      h.win.navigator.userActivation.hasBeenActive = true;
      h.engine.start();
      assert.deepEqual(gestureListenerCounts(h), { pointerdown: 1, keydown: 1 }, `${firstOutcome}: Both arms one passive pointerdown and keydown listener`);
      assert.equal(audio.contexts.length, 0, 'no AudioContext is created until a gesture or preview asks for it');
      // First real gesture: context.resume() stays pending or rejects.
      h.dispatchGesture('pointerdown');
      const context = audio.latest();
      assert.ok(context, `${firstOutcome}: first gesture creates the owned AudioContext`);
      assert.equal(context.state, 'suspended');
      assert.equal(context.resumeCalls, 1);
      await microtasks();
      if (firstOutcome === 'pending') {
        assert.equal(audio.pendingResumes.length, 1, 'pending resume captured');
        assert.equal(context.state, 'suspended');
      } else {
        assert.equal(audio.pendingResumes.length, 0);
        assert.equal(context.state, 'suspended', 'rejected resume does not mark context running');
      }
      // A rejected or still-pending resume is not an unlock.
      assert.deepEqual(gestureListenerCounts(h), { pointerdown: 1, keydown: 1 }, `${firstOutcome}: listeners remain armed for a later real gesture`);
      assert.equal(context.sources.length, 0, 'no buffer source started');
      assert.equal(context.gains.length, 0, 'no gain/ramp created');
      assert.equal(context.oscillators.length, 0, 'no synthesized fallback');
      assert.equal(context.decodeCalls.length, 0, 'no prewarm decode before running');
      assert.equal(audio.decodeCalls.length, 0);
      assert.equal(h.doc.getElementById('dsh-gg-run-cue'), null, 'gesture alone is not a visual cue');
      assert.equal(h.pending().length, 0);
      // Second real gesture: resume resolves and context actually reaches running.
      h.dispatchGesture('keydown');
      assert.equal(context.resumeCalls, 2, `${firstOutcome}: second gesture retries resume`);
      assert.equal(context.state, 'running', 'second resume transitions context to running');
      await microtasks();
      assert.deepEqual(gestureListenerCounts(h), { pointerdown: 0, keydown: 0 }, `${firstOutcome}: successful unlock removes both listeners`);
      assert.equal(context.decodeCalls.length, 1, `${firstOutcome}: successful unlock prewarms embedded chime once`);
      assert.equal(audio.decodeCalls.length, 1);
      assert.equal(audio.decodeCalls[0].byteLength, 178604, `${firstOutcome}: decoded embedded Pulse Courier WAV bytes`);
      assert.equal(audio.decodedBuffers.length, 1);
      assert.equal(audio.decodedBuffers[0].duration, 0.62);
      assert.equal(audio.decodedBuffers[0].sampleRate, 48000);
      // Prewarm/decode alone must not start playback or create gain ramps.
      assert.equal(context.sources.length, 0, `${firstOutcome}: prewarm does not schedule a buffer source`);
      assert.equal(context.gains.length, 0, `${firstOutcome}: prewarm creates no gain node`);
      assert.equal(context.oscillators.length, 0);
      // Preview now emits the Both completion cue: Pulse visualization + one buffer chime.
      assert.equal(h.engine.preview(), true);
      const overlay = h.doc.getElementById('dsh-gg-run-cue');
      assert.ok(overlay);
      assert.equal(overlay.getAttribute('data-cue'), 'test');
      assert.equal(overlay.getAttribute('data-gg-animating'), 'true', 'Both preview still animates Light Pulse');
      assert.equal(h.root.getAttribute('data-gg-cue-pulse'), 'running');
      assert.equal(h.pending().length, 1, 'visual fallback timer armed');
      assert.equal(h.pending()[0].at, 1600);
      assert.equal(context.sources.length, 1, `${firstOutcome}: exactly one buffer source`);
      assert.equal(context.gains.length, 1, `${firstOutcome}: exactly one gain envelope`);
      assert.equal(context.oscillators.length, 0, `${firstOutcome}: cached embedded buffer avoids synthesized fallback`);
      assert.equal(audio.decodeCalls.length, 1, `${firstOutcome}: cached decode reused by preview`);
      const source = context.sources[0]; const gain = context.gains[0];
      assert.strictEqual(source.buffer, audio.decodedBuffers[0], 'buffer source uses decoded embedded Pulse buffer');
      assert.equal(source.buffer.duration, 0.62);
      assert.equal(source.startCalls.length, 1);
      assert.deepEqual(source.startCalls[0], [0], 'buffer starts at AudioContext.currentTime');
      assert.equal(source.stopCalls.length, 1);
      closeTo(source.stopCalls[0][0], 0.65, 1e-9);
      assert.strictEqual(source.connections[0], gain, 'source connects to its gain envelope');
      assert.ok(gain.connections.includes(context.destination), 'gain connects to AudioContext destination');
      const events = gain.gain.events;
      assert.deepEqual(events.map((event) => event.method), ['setValueAtTime', 'exponentialRampToValueAtTime', 'setValueAtTime', 'exponentialRampToValueAtTime']);
      // Volume 60% -> volume .6 -> peak .24 * .6 = .144.
      closeTo(events[1].value, 0.144, 1e-12);
      closeTo(events[2].value, 0.144, 1e-12);
      closeTo(events[0].value, 0.0001, 1e-12);
      closeTo(events[3].value, 0.0001, 1e-12);
      closeTo(events[0].time, 0, 1e-12);
      closeTo(events[1].time, 0.02, 1e-12);
      closeTo(events[2].time, 0.434, 1e-9);
      closeTo(events[3].time, 0.62, 1e-9);
    } finally { h.engine.stop(); h.restore(); }
  }
});

test('v2.2.6 audio unlock', 'normal pointerdown unlock auto-resumes to running, removes listeners and decodes; preview Both then starts exactly one buffer chime and visualization', async () => {
  const bothProfile = { ...t.PROFILE_DEFAULTS, completionCue: 'both', chimeVolume: 60, minRunDuration: 0 };
  const audio = createFakeAudioEnv({ decodeDuration: 0.62 });
  const h = createCueHarness({ profile: bothProfile });
  try {
    audio.attach(h.win);
    h.win.navigator.userActivation.hasBeenActive = true;
    h.engine.start();
    assert.deepEqual(gestureListenerCounts(h), { pointerdown: 1, keydown: 1 });
    assert.equal(audio.contexts.length, 0);
    h.dispatchGesture('pointerdown');
    const context = audio.latest();
    assert.equal(audio.contexts.length, 1);
    assert.equal(context.resumeCalls, 1);
    assert.equal(context.state, 'running', 'successful gesture resume immediately runs context');
    await microtasks();
    assert.deepEqual(gestureListenerCounts(h), { pointerdown: 0, keydown: 0 }, 'running unlock removes both passive listeners');
    assert.equal(audio.decodeCalls.length, 1);
    assert.equal(audio.decodeCalls[0].byteLength, 178604);
    assert.equal(context.decodeCalls.length, 1, 'unlock prewarm decoded Pulse Courier');
    assert.equal(audio.decodedBuffers.length, 1);
    assert.equal(context.sources.length, 0, 'pointerdown alone produces no buffer start');
    assert.equal(context.oscillators.length, 0);
    assert.equal(h.doc.getElementById('dsh-gg-run-cue'), null);
    // Preview Both: one visual pulse and exactly one scheduled buffer chime.
    assert.equal(h.engine.preview(), true);
    const overlay = h.doc.getElementById('dsh-gg-run-cue');
    assert.ok(overlay);
    assert.equal(overlay.getAttribute('data-cue'), 'test');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(h.root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(h.pending().length, 1);
    assert.equal(context.sources.length, 1, 'exactly one buffer chime scheduled');
    assert.equal(context.gains.length, 1, 'exactly one gain envelope');
    assert.equal(context.oscillators.length, 0, 'no synthesized oscillators for a decoded embedded chime');
    assert.equal(audio.decodeCalls.length, 1, 'decode result cached; preview does not decode again');
    const source = context.sources[0]; const gain = context.gains[0];
    assert.strictEqual(source.buffer, audio.decodedBuffers[0]);
    assert.deepEqual(source.startCalls[0], [0]);
    closeTo(source.stopCalls[0][0], 0.65, 1e-9);
    closeTo(gain.gain.events[1].value, 0.144, 1e-12);
    closeTo(gain.gain.events[3].time, 0.62, 1e-9);
  } finally { h.engine.stop(); h.restore(); }
});

test('v2.2.6 audio unlock', 'programmatic preview without prior user activation renders the visual pulse only: no resume attempt, no decode, no sources, gains or oscillators, listeners stay armed', async () => {
  const bothProfile = { ...t.PROFILE_DEFAULTS, completionCue: 'both', chimeVolume: 60, minRunDuration: 0 };
  const audio = createFakeAudioEnv({ decodeDuration: 0.62 });
  const h = createCueHarness({ profile: bothProfile });
  try {
    audio.attach(h.win);
    assert.equal(h.win.navigator.userActivation.hasBeenActive, false, 'fresh page has no user activation');
    h.engine.start();
    assert.deepEqual(gestureListenerCounts(h), { pointerdown: 1, keydown: 1 });
    assert.equal(h.engine.preview(), true, 'Both preview reports visual/overall success');
    const overlay = h.doc.getElementById('dsh-gg-run-cue');
    assert.ok(overlay, 'visual overlay still appears');
    assert.equal(overlay.getAttribute('data-cue'), 'test');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(h.root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(h.pending().length, 1, 'visual fallback scheduled');
    const context = audio.latest();
    assert.ok(context, 'context exists but remains suspended');
    assert.equal(context.state, 'suspended');
    assert.equal(context.resumeCalls, 0, 'autoplay policy prevents programmatic resume attempt');
    assert.equal(audio.pendingResumes.length, 0);
    assert.equal(context.decodeCalls.length, 0, 'no decode performed without activation');
    assert.equal(audio.decodeCalls.length, 0);
    assert.equal(context.sources.length, 0, 'no buffer source');
    assert.equal(context.gains.length, 0, 'no gain');
    assert.equal(context.oscillators.length, 0, 'no synth fallback');
    assert.deepEqual(gestureListenerCounts(h), { pointerdown: 1, keydown: 1 }, 'listeners remain armed for the first real gesture');
  } finally { h.engine.stop(); h.restore(); }
});

test('v2.2.6 audio unlock', 'embedded chime decode rejection or zero-duration buffer falls back to the two-partial synthesized oscillator chime while keeping visualization', async () => {
  const bothProfile = { ...t.PROFILE_DEFAULTS, completionCue: 'both', chimeVolume: 60, minRunDuration: 0 };
  for (const outcome of ['reject', 'zero']) {
    const audio = createFakeAudioEnv({ initialState: 'running', decodeOutcome: outcome, decodeDuration: 0.62 });
    const h = createCueHarness({ profile: bothProfile });
    try {
      audio.attach(h.win);
      h.engine.start();
      assert.equal(h.engine.preview(), true, `${outcome}: preview still fires`);
      await microtasks();
      const context = audio.latest();
      assert.ok(context);
      assert.equal(context.state, 'running');
      assert.equal(context.resumeCalls, 0, 'already-running context needs no resume');
      assert.equal(context.decodeCalls.length, 1, `${outcome}: embedded Pulse decode attempted once`);
      assert.equal(audio.decodeCalls.length, 1);
      assert.equal(audio.decodeCalls[0].byteLength, 178604);
      assert.equal(context.sources.length, 0, `${outcome}: no AudioBufferSource scheduled from failed/zero buffer`);
      assert.equal(context.oscillators.length, 2, `${outcome}: synthesized fallback uses exactly two oscillator partials`);
      assert.equal(context.gains.length, 2, `${outcome}: one gain envelope per partial`);
      const [sine, triangle] = context.oscillators;
      assert.equal(sine.type, 'sine');
      assert.equal(triangle.type, 'triangle');
      const [sineGain, triangleGain] = context.gains;
      assert.deepEqual(sine.frequency.events, [{ method: 'setValueAtTime', value: 880, time: 0 }]);
      assert.deepEqual(triangle.frequency.events, [{ method: 'setValueAtTime', value: 1318.51, time: 0.008 }]);
      assert.deepEqual(sine.startCalls, [[0]]);
      assert.deepEqual(triangle.startCalls, [[0.008]]);
      closeTo(sine.stopCalls[0][0], 0.65, 1e-9); // 0 + .62 + .03
      closeTo(triangle.stopCalls[0][0], 0.498, 1e-9); // .008 + .46 + .03
      assert.strictEqual(sine.connections[0], sineGain);
      assert.strictEqual(triangle.connections[0], triangleGain);
      assert.ok(sineGain.connections.includes(context.destination));
      assert.ok(triangleGain.connections.includes(context.destination));
      // Volume 60%: sine peak .085*.6=.051, triangle peak .032*.6=.0192.
      assert.deepEqual(sineGain.gain.events.map((event) => event.method), ['setValueAtTime', 'exponentialRampToValueAtTime', 'exponentialRampToValueAtTime']);
      closeTo(sineGain.gain.events[0].value, 0.0001, 1e-12);
      closeTo(sineGain.gain.events[1].value, 0.051, 1e-12);
      closeTo(sineGain.gain.events[1].time, 0.012, 1e-12);
      closeTo(sineGain.gain.events[2].value, 0.0001, 1e-12);
      closeTo(sineGain.gain.events[2].time, 0.62, 1e-9);
      closeTo(triangleGain.gain.events[0].time, 0.008, 1e-12);
      closeTo(triangleGain.gain.events[1].value, 0.0192, 1e-12);
      closeTo(triangleGain.gain.events[1].time, 0.026, 1e-12);
      closeTo(triangleGain.gain.events[2].value, 0.0001, 1e-12);
      closeTo(triangleGain.gain.events[2].time, 0.468, 1e-9);
      // Visual half still runs for Both.
      const overlay = h.doc.getElementById('dsh-gg-run-cue');
      assert.ok(overlay);
      assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
      assert.equal(h.root.getAttribute('data-gg-cue-pulse'), 'running');
      assert.equal(h.pending().length, 1);
    } finally { h.engine.stop(); h.restore(); }
  }
});

test('v2.2.6 cue threshold', 'hero active-to-done completion obeys default Minimum Run Duration 10s: pending-to-done and immediate/sub-threshold completions stay silent, while elapsed 10000ms fires Light Pulse', () => {
  const realDate = sandbox.Date;
  let fakeNow = 5_000_000;
  sandbox.Date = { now: () => fakeNow };
  const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'pulse', chimeVolume: 60, minRunDuration: 10 };
  const h = createCueHarness({ withHero: true, profile });
  try {
    const { engine, doc, root } = h;
    engine.start();
    const hero = doc.hero;
    const setHero = (status, percent) => {
      hero.setAttribute('data-status', status);
      hero.setAttribute('aria-valuenow', String(percent));
      h.mutate();
    };
    const assertNoCue = (label) => {
      assert.equal(doc.getElementById('dsh-gg-run-cue'), null, `${label}: no visual overlay`);
      assert.equal(root.getAttribute('data-gg-cue-pulse'), null, `${label}: no root rim`);
      assert.equal(h.pending().length, 0, `${label}: no fallback timer`);
    };
    assert.equal(t.PROFILE_DEFAULTS.minRunDuration, 10, 'default threshold is 10 seconds');
    h.log.length = 0;
    // Baseline is pending; a pending -> done transition without an active run never cues.
    setHero('done', 100);
    assertNoCue('pending -> done without active run');
    // Start a real run, then finish in the same millisecond: elapsed 0 < 10000.
    setHero('active', 40);
    h.log.length = 0;
    setHero('done', 100);
    assertNoCue('active -> done at elapsed 0ms');
    // Another run finishing at 9999ms is still below the default threshold.
    setHero('active', 20);
    fakeNow += 9999;
    h.log.length = 0;
    setHero('done', 100);
    assertNoCue('active -> done at elapsed 9999ms');
    // A run reaching the 10000ms minimum fires the pulse on done.
    setHero('active', 10);
    fakeNow += 10000;
    h.log.length = 0;
    setHero('done', 100);
    const overlay = doc.getElementById('dsh-gg-run-cue');
    assert.ok(overlay, 'elapsed 10000ms fires completion overlay');
    assert.equal(overlay.getAttribute('data-cue'), 'completion');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(h.pending().length, 1);
    assert.equal(h.pending()[0].at, 1600);
    // A completed run does not re-fire on repeated done observations.
    h.log.length = 0;
    setHero('done', 100);
    assert.equal(h.pending().length, 1, 'no second cue timer from repeated done state');
  } finally { h.engine.stop(); h.restore(); sandbox.Date = realDate; }
});

// ===========================================================================
// 13. v2.2.8 authoritative completion state machine
// ===========================================================================
test('v2.2.8 completion state machine', 'idle baseline, observed run transitions, wall-clock minimum boundaries, dedupe and new-turn retrigger behave deterministically', () => {
  assert.equal(typeof t.createCompletionStateMachine, 'function');
  let now = 1000;
  const machine = t.createCompletionStateMachine({ now: () => now });
  assert.equal(typeof machine.observe, 'function');
  assert.equal(typeof machine.snapshot, 'function');
  // Invalid observations are ignored without polluting diagnostics.
  for (const [id, observation] of [['', { running: true }], [null, { running: true }], ['ok', null], ['ok', 'bad'], [undefined, undefined]]) {
    assert.equal(machine.observe(id, observation), null);
  }
  assert.equal(machine.getObserved().length, 0);
  assert.equal(machine.snapshot('ok'), null);
  // First idle observation is a baseline; repeated idle is inert.
  assert.equal(machine.observe('chat-1', { running: false, minimumMs: 10000 }), null);
  assert.deepEqual({ ...machine.snapshot('chat-1') }, { phase: 'idle', baseline: false, activeSince: null, errorBaseline: '', failed: false, outcome: null, lastAt: 1000 });
  now = 1500;
  assert.equal(machine.observe('chat-1', { running: false, minimumMs: 10000 }), null);
  // Ordinary chat starts when authoritative running flips true.
  now = 2000;
  assert.equal(machine.observe('chat-1', { running: true, minimumMs: 10000 }), null);
  let state = machine.snapshot('chat-1');
  assert.equal(state.phase, 'active'); assert.equal(state.baseline, false); assert.equal(state.activeSince, 2000); assert.equal(state.failed, false);
  // Repeated running observations do not restart the wall-clock run.
  now = 5000;
  assert.equal(machine.observe('chat-1', { running: true, minimumMs: 10000 }), null);
  assert.equal(machine.snapshot('chat-1').activeSince, 2000);
  // Completing at 9999ms is below the 10000ms minimum: consumed silently.
  now = 11999;
  assert.equal(machine.observe('chat-1', { running: false, outcome: 'completed', minimumMs: 10000 }), null);
  state = machine.snapshot('chat-1');
  assert.equal(state.phase, 'idle'); assert.equal(state.lastCompletion, undefined);
  // Duplicate idle/done notifications cannot fire the suppressed turn later.
  now = 12100;
  assert.equal(machine.observe('chat-1', { running: false, outcome: 'completed', minimumMs: 10000 }), null);
  // Next run completing exactly at the minimum boundary fires once.
  now = 12000;
  assert.equal(machine.observe('chat-1', { running: true, minimumMs: 10000 }), null);
  assert.equal(machine.snapshot('chat-1').activeSince, 12000);
  now = 22000;
  const exact = machine.observe('chat-1', { running: false, outcome: 'completed', minimumMs: 10000 });
  assert.deepEqual({ ...exact }, { type: 'completion', sessionId: 'chat-1', startedAt: 12000, endedAt: 22000, elapsedMs: 10000, outcome: 'completed' });
  assert.deepEqual({ ...machine.snapshot('chat-1').lastCompletion }, { ...exact });
  // Dedupe: repeated done notifications return null.
  now = 22500;
  assert.equal(machine.observe('chat-1', { running: false, outcome: 'completed', minimumMs: 10000 }), null);
  assert.equal(machine.snapshot('chat-1').lastCompletion.endedAt, 22000, 'diagnostic last event is not overwritten by duplicates');
  // Retrigger: a later observed turn fires a fresh event with fresh wall times.
  now = 30000;
  assert.equal(machine.observe('chat-1', { running: true, minimumMs: 10000 }), null);
  now = 45000;
  const later = machine.observe('chat-1', { running: false, outcome: null, minimumMs: 10000 });
  assert.deepEqual({ ...later }, { type: 'completion', sessionId: 'chat-1', startedAt: 30000, endedAt: 45000, elapsedMs: 15000, outcome: 'completed' });
  assert.notEqual(later.startedAt, exact.startedAt);
  // max-tokens is a clean completion outcome and is preserved on the event.
  now = 50000;
  machine.observe('chat-1', { running: true, minimumMs: 1000 });
  now = 51000;
  const maxTokens = machine.observe('chat-1', { running: false, outcome: 'max-tokens', minimumMs: 1000 });
  assert.equal(maxTokens.outcome, 'max-tokens');
  assert.equal(maxTokens.elapsedMs, 1000);
  // minimumMs 0 / omitted allows a zero-duration synchronous completion.
  now = 60000;
  machine.observe('instant', { running: false, minimumMs: 0 });
  machine.observe('instant', { running: true, minimumMs: 0 });
  const instant = machine.observe('instant', { running: false, outcome: 'completed', minimumMs: 0 });
  assert.deepEqual({ ...instant }, { type: 'completion', sessionId: 'instant', startedAt: 60000, endedAt: 60000, elapsedMs: 0, outcome: 'completed' });
  now = 61000;
  machine.observe('instant-default', { running: false });
  machine.observe('instant-default', { running: true });
  const instantDefault = machine.observe('instant-default', { running: false });
  assert.equal(instantDefault.elapsedMs, 0);
  assert.equal(instantDefault.outcome, 'completed');
});

test('v2.2.8 completion state machine', 'baseline-active boot/hydration closes silently; forget/reset re-baseline; diagnostics are bounded and defensive copies', () => {
  let now = 0;
  const machine = t.createCompletionStateMachine({ now: () => now });
  // Boot/hydration/reload already running: baseline active never fires.
  assert.equal(machine.observe('boot', { running: true, minimumMs: 0 }), null);
  let state = machine.snapshot('boot');
  assert.equal(state.phase, 'active'); assert.equal(state.baseline, true); assert.equal(state.activeSince, 0);
  now = 25000;
  assert.equal(machine.observe('boot', { running: true, minimumMs: 0 }), null);
  now = 60000;
  assert.equal(machine.observe('boot', { running: false, outcome: 'completed', minimumMs: 0 }), null, 'initial active baseline closes silently even long after minimum');
  state = machine.snapshot('boot');
  assert.equal(state.phase, 'idle'); assert.equal(state.lastCompletion, undefined);
  // Once closed, a new observed turn on that session is authoritative and fires.
  now = 61000;
  assert.equal(machine.observe('boot', { running: true, minimumMs: 0 }), null);
  now = 62000;
  const fired = machine.observe('boot', { running: false, outcome: 'completed', minimumMs: 0 });
  assert.equal(fired.sessionId, 'boot'); assert.equal(fired.startedAt, 61000); assert.equal(fired.endedAt, 62000);
  // Hot-reload/session-switch style forget while active: in-flight turn is dropped, next one re-baselines silently.
  now = 70000;
  machine.observe('swap', { running: false });
  now = 71000;
  machine.observe('swap', { running: true, minimumMs: 0 });
  machine.forget('swap');
  assert.equal(machine.snapshot('swap'), null);
  now = 72000;
  assert.equal(machine.observe('swap', { running: false, outcome: 'completed', minimumMs: 0 }), null, 'forgotten in-flight run cannot fire as completion');
  now = 73000;
  machine.observe('swap', { running: true, minimumMs: 0 });
  now = 74000;
  const afterForget = machine.observe('swap', { running: false, outcome: 'completed', minimumMs: 0 });
  assert.equal(afterForget.sessionId, 'swap'); assert.equal(afterForget.elapsedMs, 1000);
  // reset clears all state and diagnostics; next running observation is a new baseline.
  now = 80000;
  machine.observe('r', { running: true, minimumMs: 0 });
  machine.reset();
  assert.equal(machine.snapshot('r'), null);
  assert.equal(machine.getObserved().length, 0);
  now = 81000;
  assert.equal(machine.observe('r', { running: false, outcome: 'completed', minimumMs: 0 }), null, 'after reset idle is baseline');
  now = 82000;
  machine.observe('r', { running: true, minimumMs: 0 });
  now = 83000;
  assert.equal(machine.observe('r', { running: false, outcome: 'completed', minimumMs: 0 }).elapsedMs, 1000);
  // Snapshot copies are defensive.
  const copy = machine.snapshot('r');
  copy.phase = 'mutated';
  assert.equal(machine.snapshot('r').phase, 'idle');
  assert.equal(machine.snapshot('r').lastCompletion.elapsedMs, 1000);
  // Bounded observation diagnostics (max 200), returned as copies.
  machine.reset();
  for (let index = 0; index < 205; index += 1) machine.observe('diag', { running: index % 2 === 1, outcome: index % 3 === 0 ? 'completed' : null });
  const observed = machine.getObserved();
  assert.equal(observed.length, 200, 'observation log bounded to 200');
  assert.deepEqual(Object.keys(observed[0]).sort(), ['id', 'outcome', 'running']);
  assert.equal(observed[0].running, true, 'oldest five entries were shifted out (index 5 is odd)');
  assert.equal(observed[199].running, false, 'last index 204 is even');
  observed[0].running = false;
  assert.equal(machine.getObserved()[0].running, true, 'getObserved returns copies');
});

test('v2.2.8 completion state machine', 'error tokens, prompt/agent failures and non-completed outcomes suppress the turn; clean runs recover and wall-clock threshold is inclusive', () => {
  let now = 0;
  const machine = t.createCompletionStateMachine({ now: () => now });
  // Mid-run agent error marks the run failed even if later cleared before done.
  machine.observe('agent-error', { running: false });
  now = 1000; machine.observe('agent-error', { running: true, error: '' });
  now = 2000; machine.observe('agent-error', { running: true, error: 'agent:rate_limit' });
  assert.equal(machine.snapshot('agent-error').failed, true);
  now = 3000; assert.equal(machine.observe('agent-error', { running: false, error: '', outcome: 'completed' }), null, 'failed turn never fires');
  assert.equal(machine.snapshot('agent-error').phase, 'idle');
  assert.equal(machine.snapshot('agent-error').failed, false, 'failure flag resets for next turn');
  // Next clean turn recovers and fires.
  now = 4000; machine.observe('agent-error', { running: true, error: '' });
  now = 5000; const recovered = machine.observe('agent-error', { running: false, error: '', outcome: 'completed' });
  assert.equal(recovered.sessionId, 'agent-error'); assert.equal(recovered.elapsedMs, 1000);
  // Error token appearing only on the completion observation suppresses.
  machine.observe('late-error', { running: false });
  now = 6000; machine.observe('late-error', { running: true, error: '' });
  now = 7000; assert.equal(machine.observe('late-error', { running: false, error: 'agent:late', outcome: 'completed' }), null);
  // A first observation that is already running with an error token is still a baseline; it never fires.
  now = 8000; machine.observe('sticky-error', { running: true, error: 'prompt:send:E100:denied' });
  assert.equal(machine.snapshot('sticky-error').baseline, true);
  now = 9000; assert.equal(machine.observe('sticky-error', { running: false, error: 'prompt:send:E100:denied', outcome: 'completed' }), null);
  // After an idle baseline, an error token already present when a new observed run starts marks that run failed.
  machine.observe('old-error', { running: false, error: '' });
  now = 10000; machine.observe('old-error', { running: true, error: 'agent:previous' });
  assert.equal(machine.snapshot('old-error').failed, true);
  now = 11000; assert.equal(machine.observe('old-error', { running: false, error: 'agent:previous', outcome: 'completed' }), null);
  // Non-completed terminal outcomes suppress that turn.
  for (const outcome of ['aborted', 'error', 'cancelled', 'blocked', 'budget-reached', 'unknown']) {
    const id = `outcome-${outcome}`;
    now += 1000; machine.observe(id, { running: false });
    now += 1000; machine.observe(id, { running: true, error: '' });
    now += 5000;
    assert.equal(machine.observe(id, { running: false, outcome, error: '', minimumMs: 0 }), null, `${outcome} outcome suppresses completion`);
    assert.equal(machine.snapshot(id).phase, 'idle');
    // Following clean turn on same session is not poisoned by previous non-clean outcome.
    now += 1000; machine.observe(id, { running: true, error: '' });
    now += 1000; const clean = machine.observe(id, { running: false, outcome: 'completed', error: '', minimumMs: 0 });
    assert.equal(clean.outcome, 'completed', `${outcome}: next clean turn recovers`);
  }
  // Outcome observed while still running marks failed; clean update cannot un-fail it.
  now += 1000; machine.observe('running-aborted', { running: false });
  now += 1000; machine.observe('running-aborted', { running: true, error: '' });
  now += 1000; machine.observe('running-aborted', { running: true, error: '', outcome: 'aborted' });
  assert.equal(machine.snapshot('running-aborted').failed, true);
  now += 1000; assert.equal(machine.observe('running-aborted', { running: false, error: '', outcome: 'completed' }), null);
  // Wall-clock threshold boundaries on fresh session ids: 9999 suppressed, 10000 and 10001 fire.
  for (const [elapsed, shouldFire] of [[9999, false], [10000, true], [10001, true]]) {
    const id = `boundary-${elapsed}`;
    now = 100000; machine.observe(id, { running: false, minimumMs: 10000 });
    now = 101000; machine.observe(id, { running: true, minimumMs: 10000 });
    now = 101000 + elapsed;
    const event = machine.observe(id, { running: false, outcome: 'completed', minimumMs: 10000 });
    if (shouldFire) {
      assert.equal(event.type, 'completion', `${elapsed}ms fires`);
      assert.equal(event.elapsedMs, elapsed);
      assert.equal(event.startedAt, 101000); assert.equal(event.endedAt, 101000 + elapsed);
    } else {
      assert.equal(event, null, `${elapsed}ms suppressed`);
    }
  }
  // Negative minimum clamps to zero; long wall jump over hidden/pauses counts fully.
  now = 199000; machine.observe('negative-min', { running: false, minimumMs: -5000 });
  now = 200000; machine.observe('negative-min', { running: true, minimumMs: -5000 });
  assert.equal(machine.observe('negative-min', { running: false, outcome: 'completed', minimumMs: -5000 }).elapsedMs, 0);
  now = 299000; machine.observe('long-hidden', { running: false, minimumMs: 10000 });
  now = 300000; machine.observe('long-hidden', { running: true, minimumMs: 10000 });
  now = 900000; // one long unfocused/hidden gap: 600000ms wall time
  const longRun = machine.observe('long-hidden', { running: false, outcome: 'completed', minimumMs: 10000 });
  assert.equal(longRun.elapsedMs, 600000); assert.equal(longRun.startedAt, 300000); assert.equal(longRun.endedAt, 900000);
});

function createFakeSessionsService({ useScopes = true } = {}) {
  const records = new Map();
  const listListeners = new Set();
  const service = {
    list: {
      getSnapshot() {
        const ids = []; const byId = {};
        for (const [id, rec] of records) {
          if (rec.listed === false) continue;
          ids.push(id);
          byId[id] = {
            running: rec.state.running === true, origin: rec.origin, parentId: rec.parentId,
            retainedBy: rec.retained ? { workspace: 1 } : {},
          };
        }
        return { ids, byId };
      },
      subscribe(listener) {
        if (typeof listener !== 'function') return () => {};
        listListeners.add(listener);
        return () => listListeners.delete(listener);
      },
    },
    binding(id) {
      const rec = records.get(id);
      return rec && rec.live !== false ? { session: rec.session, eventSource: rec.session.eventSource } : null;
    },
  };
  if (useScopes) service.scopes = records;
  const env = {
    service, records, listListeners,
    emitList() { for (const listener of [...listListeners]) listener(); },
    add(id, { snapshot = {}, entries = [], retained = true, live = true, listed = true, origin = 'main', parentId = null } = {}) {
      const state = {
        running: false, removed: false, subagent: null, promptError: null, lastAgentError: null,
        ...snapshot,
      };
      const sessionListeners = new Set();
      const eventListeners = new Set();
      const eventEntries = entries.map((entry) => ({ ...entry }));
      const eventSource = {
        getSnapshot() { return { entries: eventEntries }; },
        subscribe(listener) {
          if (typeof listener !== 'function') return () => {};
          eventListeners.add(listener);
          return () => eventListeners.delete(listener);
        },
      };
      const session = {
        eventSource,
        getSnapshot() { return { ...state }; },
        subscribe(listener) {
          if (typeof listener !== 'function') return () => {};
          sessionListeners.add(listener);
          return () => sessionListeners.delete(listener);
        },
      };
      const rec = {
        sessionId: id, session, live, retained, listed, origin, parentId, state, eventEntries,
        sessionListeners, eventListeners,
      };
      records.set(id, rec);
      const controller = {
        rec, id, state, eventEntries, session, sessionListeners, eventListeners,
        emitSession() { for (const listener of [...sessionListeners]) listener(); },
        emitEvents() { for (const listener of [...eventListeners]) listener(); },
        emitBoth() { controller.emitSession(); controller.emitEvents(); },
        update(patch, { emitEvents = true, emitSession = true } = {}) {
          Object.assign(state, patch);
          if (emitSession) controller.emitSession();
          if (emitEvents) controller.emitEvents();
        },
        appendTurnEnd(seq, kind) {
          eventEntries.push({ type: 'event', event: { type: 'turn/end', seq, data: { reason: { kind } } } });
        },
        finish(kind, seq) {
          if (seq !== undefined) controller.appendTurnEnd(seq, kind);
          state.running = false;
          controller.emitSession();
          controller.emitEvents();
        },
      };
      return controller;
    },
  };
  return env;
}
function eventState(engine, id) {
  const snap = engine.getCompletionState(id);
  return snap ? { ...snap } : null;
}

test('v2.2.8 native sessions', 'ordinary chat with no timeline hero cues from authoritative running state across multi-step tool activity, honors wall-clock minimum/dedupe, and retriggers on the next turn', () => {
  let now = 0;
  const sessions = createFakeSessionsService({ useScopes: true });
  const chat = sessions.add('chat-main', { snapshot: { running: false } });
  const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'pulse', chimeVolume: 60, minRunDuration: 10 };
  const h = createCueHarness({ profile, getSessions: () => sessions.service, clockNow: () => now });
  try {
    const { engine, doc, root } = h;
    engine.start();
    assert.equal(engine.isTrackingSessions(), true, 'native session tracking active');
    assert.equal(doc.hero, null, 'no timeline hero exists in ordinary chat');
    assert.equal(sessions.listListeners.size, 1, 'subscribes session list');
    assert.equal(chat.sessionListeners.size, 1, 'subscribes retained session snapshot');
    assert.equal(chat.eventListeners.size, 1, 'subscribes retained session eventSource');
    assert.equal(eventState(engine, 'chat-main').phase, 'idle');
    assert.equal(eventState(engine, 'chat-main').baseline, false);
    // Ordinary chat run starts with authoritative running=true; no timeline DOM involved.
    now = 1000;
    chat.update({ running: true });
    let state = eventState(engine, 'chat-main');
    assert.equal(state.phase, 'active'); assert.equal(state.activeSince, 1000); assert.equal(state.baseline, false);
    assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'starting a run does not cue');
    // Multi-step tools: snapshots/events keep running=true over many steps. No premature cue,
    // and the start timestamp is never reset by intermediate activity.
    for (const at of [3000, 5000, 8000, 12000, 16000]) {
      now = at;
      chat.eventEntries.push({ type: 'event', event: { type: 'tool/started', seq: at, data: { tool: 'read' } } });
      chat.update({ running: true });
      state = eventState(engine, 'chat-main');
      assert.equal(state.phase, 'active', `t=${at}: still running`);
      assert.equal(state.activeSince, 1000, `t=${at}: wall start retained`);
      assert.equal(doc.getElementById('dsh-gg-run-cue'), null, `t=${at}: no premature completion during tool steps`);
      assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
      assert.equal(h.pending().length, 0);
    }
    // Final authoritative terminal event and running=false deliver one completion.
    now = 20000;
    chat.finish('completed', 101);
    let overlay = doc.getElementById('dsh-gg-run-cue');
    assert.ok(overlay, 'real ordinary-chat completion creates overlay');
    assert.equal(overlay.getAttribute('data-cue'), 'completion');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(h.pending().length, 1);
    state = eventState(engine, 'chat-main');
    assert.equal(state.phase, 'idle');
    assert.equal(state.lastCompletion.startedAt, 1000);
    assert.equal(state.lastCompletion.endedAt, 20000);
    assert.equal(state.lastCompletion.elapsedMs, 19000);
    assert.equal(state.lastCompletion.outcome, 'completed');
    // Fallback cleanup; duplicate session/event notifications never re-fire.
    h.tick(1600);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0);
    chat.emitSession(); chat.emitEvents(); chat.update({ running: false });
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'duplicate done notifications do not restart overlay');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0);
    assert.equal(eventState(engine, 'chat-main').lastCompletion.endedAt, 20000);
    // Next observed turn retriggers with fresh timestamps; elapsed exactly 10000 fires.
    now = 30000;
    chat.update({ running: true });
    assert.equal(eventState(engine, 'chat-main').activeSince, 30000);
    now = 40000;
    chat.finish('completed', 102);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true', 'new turn retriggers same overlay');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(h.pending().length, 1);
    state = eventState(engine, 'chat-main');
    assert.equal(state.lastCompletion.startedAt, 30000);
    assert.equal(state.lastCompletion.endedAt, 40000);
    assert.equal(state.lastCompletion.elapsedMs, 10000);
    h.tick(1600);
    // A later turn under the default 10s minimum is suppressed and consumes the turn.
    now = 50000;
    chat.update({ running: true });
    now = 53999;
    chat.finish('completed', 103);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', '9999ms run suppressed by default minimum');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0);
    assert.equal(eventState(engine, 'chat-main').lastCompletion.endedAt, 40000, 'suppressed turn leaves previous completion diagnostic');
    chat.emitSession(); chat.emitEvents();
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
  } finally { h.engine.stop(); h.restore(); }
});

test('v2.2.8 native sessions', 'list/binding fallback tracks only retained sessions; unfocused/hidden windows fire completion immediately and wall-timer/fallback cleanup clears everything', () => {
  let now = 1000;
  const sessions = createFakeSessionsService({ useScopes: false });
  const main = sessions.add('retained-main', { snapshot: { running: false }, retained: true });
  const ghost = sessions.add('unretained-ghost', { snapshot: { running: true }, retained: false });
  const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'pulse', chimeVolume: 60, minRunDuration: 0 };
  const h = createCueHarness({ profile, getSessions: () => sessions.service, clockNow: () => now });
  try {
    const { engine, doc, root } = h;
    engine.start();
    assert.equal(engine.isTrackingSessions(), true, 'fallback list/binding still enables native tracking');
    assert.equal(sessions.listListeners.size, 1);
    assert.equal(main.sessionListeners.size, 1, 'retained session bound via service.binding(id)');
    assert.equal(main.eventListeners.size, 1);
    assert.equal(ghost.sessionListeners.size, 0, 'row without retainedBy counts is not observed');
    assert.equal(eventState(engine, 'unretained-ghost'), null);
    assert.ok(eventState(engine, 'retained-main'));
    // Window is hidden/unfocused: no focus event, document.hidden=true, visibilityState hidden.
    doc.hidden = true; doc.visibilityState = 'hidden';
    now = 2000;
    main.update({ running: true });
    assert.equal(eventState(engine, 'retained-main').activeSince, 2000);
    now = 3000;
    main.finish('completed', 1);
    const overlay = doc.getElementById('dsh-gg-run-cue');
    assert.ok(overlay, 'completion fires immediately while document is hidden');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(h.pending().length, 1, 'wall fallback armed even when hidden');
    assert.equal(h.pending()[0].at, 1600, 'fallback is wall-clock timer, not animationend/focus dependent');
    assert.equal(eventState(engine, 'retained-main').lastCompletion.elapsedMs, 1000);
    h.tick(1600);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'wall fallback clears overlay while still hidden');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null, 'wall fallback clears root rim while hidden');
    assert.equal(h.pending().length, 0);
    // Unfocused but visible window: fires immediately and native animationend also cleans.
    doc.hidden = false; doc.visibilityState = 'visible';
    now = 4000; main.update({ running: true });
    now = 4300; main.finish('completed', 2);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true', 'fires without focus');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(h.pending().length, 1);
    overlay.dispatchEvent({ type: 'animationend', target: overlay });
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0, 'animationend cancels fallback even unfocused');
    // Removing retention unbinds callbacks and forgets state; no ghost cue.
    now = 5000; main.update({ running: true });
    assert.equal(eventState(engine, 'retained-main').phase, 'active');
    // In list/binding fallback mode retention is expressed by retainedBy counts.
    main.rec.retained = false;
    sessions.emitList();
    assert.equal(main.sessionListeners.size, 0, 'removed session unsubscribed');
    assert.equal(main.eventListeners.size, 0, 'removed event source unsubscribed');
    assert.equal(eventState(engine, 'retained-main'), null, 'removed session state forgotten');
    now = 6000; main.finish('completed', 3);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'removed session cannot cue');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0);
    // Re-listing as retained creates a fresh baseline; an already-running session never cues on attach.
    main.rec.retained = true;
    main.rec.state.running = true;
    sessions.emitList();
    assert.equal(main.sessionListeners.size, 1);
    assert.equal(eventState(engine, 'retained-main').baseline, true, 're-attached already-running session is baseline');
    now = 70000; main.finish('completed', 4);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'baseline-active reattach closes silently');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(eventState(engine, 'retained-main').lastCompletion, undefined);
  } finally { h.engine.stop(); h.restore(); }
});

test('v2.2.8 native sessions', 'boot/hydration and hot-reload baselines never fire; session switches to already-running sessions are silent; subagents excluded; newly observed turns fire and removal is clean', () => {
  let now = 10000;
  const sessions = createFakeSessionsService({ useScopes: true });
  // Boot/hydration: retained ordinary session is already running, with a replayed completed turn/end already in event history.
  const boot = sessions.add('boot-active', {
    snapshot: { running: true },
    entries: [{ type: 'event', event: { type: 'turn/end', seq: 1, data: { reason: { kind: 'completed' } } } }],
  });
  // Subagent turns are never eligible.
  const sub = sessions.add('subagent-turn', { snapshot: { running: true, subagent: { parentSessionId: 'boot-active' } } });
  const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'pulse', chimeVolume: 60, minRunDuration: 0 };
  const h = createCueHarness({ profile, getSessions: () => sessions.service, clockNow: () => now });
  try {
    const { engine, doc, root } = h;
    engine.start();
    assert.equal(eventState(engine, 'boot-active').baseline, true);
    assert.equal(eventState(engine, 'boot-active').phase, 'active');
    assert.equal(eventState(engine, 'boot-active').activeSince, 10000);
    assert.equal(eventState(engine, 'subagent-turn'), null, 'subagent snapshot excluded from state machine');
    assert.equal(sub.sessionListeners.size, 1, 'binding still subscribed; ineligible observations are ignored');
    assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'boot/hydration itself never cues');
    // Initial running turn closes silently even though its durable event says completed.
    now = 70000;
    boot.finish('completed', 1);
    assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'baseline-active boot turn closes silently');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(h.pending().length, 0);
    assert.equal(eventState(engine, 'boot-active').phase, 'idle');
    assert.equal(eventState(engine, 'boot-active').lastCompletion, undefined);
    // Subagent activity never fires.
    now = 71000; sub.update({ running: true }); sub.appendTurnEnd(9, 'completed'); sub.finish('completed', 9);
    assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'subagent completion suppressed');
    // Start a fresh observed run; simulate hot reload/restart while it is still active.
    now = 80000; boot.update({ running: true });
    assert.equal(eventState(engine, 'boot-active').activeSince, 80000);
    assert.equal(eventState(engine, 'boot-active').baseline, false);
    engine.stop();
    assert.equal(engine.isTrackingSessions(), false, 'stop detaches native tracking');
    assert.equal(sessions.listListeners.size, 0, 'list subscription released');
    assert.equal(boot.sessionListeners.size, 0, 'session subscription released');
    assert.equal(boot.eventListeners.size, 0, 'event source subscription released');
    assert.equal(eventState(engine, 'boot-active'), null, 'tracker reset on stop');
    engine.start();
    assert.equal(engine.isTrackingSessions(), true);
    assert.equal(eventState(engine, 'boot-active').baseline, true, 'restarted engine treats in-flight run as baseline');
    now = 90000; boot.finish('completed', 2);
    assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'run begun before reload closes silently after restart');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    // After reload baseline closed, a new observed turn fires normally.
    now = 100000; boot.update({ running: true });
    assert.equal(eventState(engine, 'boot-active').baseline, false);
    now = 102000; boot.finish('completed', 3);
    let overlay = doc.getElementById('dsh-gg-run-cue');
    assert.ok(overlay, 'post-reload new turn fires');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(eventState(engine, 'boot-active').lastCompletion.elapsedMs, 2000);
    h.tick(1600);
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    // Session switch/list update introduces an already-running session: attach baseline is silent.
    now = 110000;
    const other = sessions.add('switch-running', { snapshot: { running: true } });
    sessions.emitList();
    assert.equal(other.sessionListeners.size, 1);
    assert.equal(eventState(engine, 'switch-running').baseline, true);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'attaching already-running session does not cue');
    now = 150000; other.finish('aborted', 1);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'baseline closes silently');
    // New idle session attached: idle baseline, then its observed turn fires (baseline=false activeSince reset).
    now = 160000;
    const fresh = sessions.add('switch-idle', { snapshot: { running: false } });
    sessions.emitList();
    assert.equal(eventState(engine, 'switch-idle').phase, 'idle');
    now = 161000; fresh.update({ running: true });
    now = 162000; fresh.finish('completed', 7);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true', 'new session observed turn fires');
    assert.equal(eventState(engine, 'switch-idle').lastCompletion.sessionId, 'switch-idle');
    assert.equal(eventState(engine, 'boot-active').phase, 'idle', 'other tracked sessions untouched');
    h.tick(1600);
    // Removed snapshot forgets state and cannot fire, even if callbacks are manually poked.
    now = 170000; fresh.update({ running: true });
    assert.equal(eventState(engine, 'switch-idle').phase, 'active');
    fresh.update({ removed: true });
    assert.equal(eventState(engine, 'switch-idle'), null, 'removed snapshot forgets active run');
    fresh.appendTurnEnd(8, 'completed'); fresh.state.running = false; fresh.emitSession(); fresh.emitEvents();
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'removed session never fires');
    // Teardown leaves no subscriptions on any retained binding.
    engine.stop();
    assert.equal(sessions.listListeners.size, 0);
    for (const rec of [boot, sub, other, fresh]) {
      assert.equal(rec.sessionListeners.size, 0, `${rec.id}: session listener released`);
      assert.equal(rec.eventListeners.size, 0, `${rec.id}: event listener released`);
    }
  } finally { h.engine.stop(); h.restore(); }
});

test('v2.2.8 native sessions', 'abort/error/cancelled/blocked outcomes and agent or prompt error tokens suppress real engine cues, then clean runs recover; max-tokens is clean', () => {
  let now = 0;
  const sessions = createFakeSessionsService({ useScopes: true });
  const chat = sessions.add('outcomes', { snapshot: { running: false } });
  const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'pulse', chimeVolume: 60, minRunDuration: 0 };
  const h = createCueHarness({ profile, getSessions: () => sessions.service, clockNow: () => now });
  try {
    const { engine, doc, root } = h;
    engine.start();
    let seq = 1;
    const startRun = () => { now += 1000; chat.update({ running: true }); assert.equal(eventState(engine, 'outcomes').phase, 'active'); };
    const expectNoCue = (label) => {
      assert.equal(doc.getElementById('dsh-gg-run-cue'), null, `${label}: no overlay`);
      assert.equal(root.getAttribute('data-gg-cue-pulse'), null, `${label}: no root rim`);
      assert.equal(h.pending().length, 0, `${label}: no fallback timer`);
      assert.equal(eventState(engine, 'outcomes').phase, 'idle', `${label}: state returned idle`);
      assert.equal(eventState(engine, 'outcomes').lastCompletion, undefined, `${label}: no diagnostic completion`);
    };
    // Non-completed terminal turn/end kinds and errors never cue.
    for (const kind of ['aborted', 'error', 'blocked', 'cancelled', 'interrupted']) {
      startRun(); now += 5000; chat.finish(kind, seq);
      expectNoCue(`turn/end ${kind}`);
      seq += 1;
    }
    // Agent error token appearing mid-run suppresses even clean turn/end; clearing recovers.
    startRun(); now += 1000; chat.update({ running: true, lastAgentError: 'provider unavailable' });
    assert.equal(eventState(engine, 'outcomes').failed, true);
    now += 1000; chat.finish('completed', seq); seq += 1;
    expectNoCue('mid-run agent error');
    // Clean run after error clears token.
    now += 1000; chat.update({ running: true, lastAgentError: null });
    assert.equal(eventState(engine, 'outcomes').failed, false);
    now += 2000; chat.finish('completed', seq); seq += 1;
    let overlay = doc.getElementById('dsh-gg-run-cue');
    assert.ok(overlay, 'clean turn after agent error fires');
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    assert.equal(eventState(engine, 'outcomes').lastCompletion.elapsedMs, 2000);
    const previousCleanEndedAt = eventState(engine, 'outcomes').lastCompletion.endedAt;
    h.tick(1600);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
    // Prompt error during run suppresses.
    startRun(); now += 1000;
    chat.update({ running: true, promptError: { op: 'send', error: { code: 'E_DENIED', message: 'denied' } } });
    assert.equal(eventState(engine, 'outcomes').failed, true);
    now += 1000; chat.finish('completed', seq); seq += 1;
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'prompt error suppresses');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    assert.equal(eventState(engine, 'outcomes').lastCompletion.endedAt, previousCleanEndedAt, 'previous clean diagnostic unchanged');
    // Error token appearing exactly on completion observation suppresses.
    now += 1000; chat.update({ running: true, promptError: null, lastAgentError: null });
    now += 3000; chat.appendTurnEnd(seq, 'completed'); seq += 1;
    chat.update({ running: false, lastAgentError: 'late failure' });
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'late agent error suppresses completion');
    assert.equal(eventState(engine, 'outcomes').phase, 'idle');
    // Recovery clean run OR max-tokens clean outcome fires.
    now += 1000; chat.update({ running: true, lastAgentError: null });
    now += 4000; chat.finish('max-tokens', seq); seq += 1;
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true', 'max-tokens counts as clean completion');
    assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
    const clean = eventState(engine, 'outcomes').lastCompletion;
    assert.equal(clean.outcome, 'max-tokens');
    assert.equal(clean.elapsedMs, 4000);
    h.tick(1600);
    // Clean completed outcome still works; repeated notifications dedupe.
    now += 1000; chat.update({ running: true });
    now += 5000; chat.finish('completed', seq);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
    assert.equal(eventState(engine, 'outcomes').lastCompletion.outcome, 'completed');
    h.tick(1600);
    chat.emitSession(); chat.emitEvents(); chat.finish('completed', seq);
    assert.equal(overlay.getAttribute('data-gg-animating'), 'false', 'duplicate terminal notifications do not retrigger');
    assert.equal(h.pending().length, 0);
  } finally { h.engine.stop(); h.restore(); }
});

test('v2.2.8 native sessions', 'late native sessions service: bounded 100ms retries acquire it when it appears, suppress DOM hero fallback throughout, stop at the 30s wall deadline, and cancel cleanly on engine stop', () => {
  const originalWarn = console.warn;
  const warnings = [];
  console.warn = (...args) => { warnings.push(args.map(String).join(' ')); };
  try {
    // Service arrives only on the fourth lookup; DOM hero status changes must never stand in for it.
    let now = 0;
    const sessions = createFakeSessionsService({ useScopes: true });
    const chat = sessions.add('late-session', { snapshot: { running: false } });
    let attachCalls = 0; let available = false;
    const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'pulse', chimeVolume: 60, minRunDuration: 0 };
    const h = createCueHarness({
      withHero: true, profile,
      getSessions: () => { attachCalls += 1; return available ? sessions.service : undefined; },
      clockNow: () => now,
    });
    try {
      const { engine, doc, root } = h;
      engine.start();
      assert.equal(engine.isTrackingSessions(), false, 'not tracking until service resolves');
      assert.equal(attachCalls, 1, 'first lookup returns unavailable');
      assert.deepEqual(h.pending().map((timer) => timer.at), [100], 'one bounded retry timer armed for 100ms');
      assert.equal(sessions.listListeners.size, 0, 'no list subscription yet');
      assert.equal(chat.sessionListeners.size, 0, 'no session subscription yet');
      // Fake DOM hero would normally fire completion; native-session expectation suppresses it entirely while pending.
      doc.hero.setAttribute('data-status', 'active'); doc.hero.setAttribute('aria-valuenow', '40'); h.mutate();
      doc.hero.setAttribute('data-status', 'done'); doc.hero.setAttribute('aria-valuenow', '100'); h.mutate();
      assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'no DOM-fallback completion while native service pending');
      assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
      assert.equal(h.pending().length, 1, 'only retry timer; no visual fallback timer');
      // 99ms: timer not due yet.
      now += 99; h.tick(99);
      assert.equal(attachCalls, 1, 'not polled before 100ms');
      assert.equal(h.pending().length, 1);
      // 100ms: second lookup still unavailable -> next retry armed.
      now += 1; h.tick(1);
      assert.equal(attachCalls, 2);
      assert.equal(engine.isTrackingSessions(), false);
      assert.deepEqual(h.pending().map((timer) => timer.at), [200], 'retry cadence 100ms');
      // Repeated hero status flap still ignored.
      doc.hero.setAttribute('data-status', 'active'); doc.hero.setAttribute('aria-valuenow', '15'); h.mutate();
      doc.hero.setAttribute('data-status', 'done'); doc.hero.setAttribute('aria-valuenow', '100'); h.mutate();
      assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'DOM fallback stays disabled during retry window');
      // 200ms third lookup unavailable; 300ms fourth lookup succeeds.
      now += 100; h.tick(100);
      assert.equal(attachCalls, 3);
      assert.deepEqual(h.pending().map((timer) => timer.at), [300]);
      available = true;
      now += 100; h.tick(100);
      assert.equal(attachCalls, 4, 'timer poll acquired late service');
      assert.equal(engine.isTrackingSessions(), true, 'tracking becomes true once service appears');
      assert.equal(h.pending().length, 0, 'retry timer cleared on acquisition');
      assert.equal(sessions.listListeners.size, 1);
      assert.equal(chat.sessionListeners.size, 1);
      assert.equal(chat.eventListeners.size, 1);
      assert.equal(eventState(engine, 'late-session').phase, 'idle');
      assert.equal(eventState(engine, 'late-session').baseline, false);
      assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'acquisition itself does not cue');
      // From now on only authoritative session state drives cues; hero remains done and ignored.
      now += 1000; chat.update({ running: true });
      assert.equal(eventState(engine, 'late-session').phase, 'active');
      assert.equal(eventState(engine, 'late-session').activeSince, now);
      now += 2000; chat.finish('completed', 1);
      const overlay = doc.getElementById('dsh-gg-run-cue');
      assert.ok(overlay, 'late-acquired session drives real completion cue');
      assert.equal(overlay.getAttribute('data-cue'), 'completion');
      assert.equal(overlay.getAttribute('data-gg-animating'), 'true');
      assert.equal(root.getAttribute('data-gg-cue-pulse'), 'running');
      assert.equal(eventState(engine, 'late-session').lastCompletion.elapsedMs, 2000);
      h.tick(1600);
      assert.equal(overlay.getAttribute('data-gg-animating'), 'false');
      assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
    } finally { h.engine.stop(); h.restore(); }
    assert.equal(attachCalls, 4, 'stop/acquisition schedules no extra lookups');

    // Service never arrives: retries stop at the 30s wall-clock deadline with one warning; no DOM fallback ever.
    now = 0; let absentCalls = 0; warnings.length = 0;
    const h2 = createCueHarness({
      withHero: true, profile,
      getSessions: () => { absentCalls += 1; return undefined; },
      clockNow: () => now,
    });
    try {
      const { engine, doc, root } = h2;
      engine.start();
      assert.equal(absentCalls, 1);
      assert.deepEqual(h2.pending().map((timer) => timer.at), [100]);
      let steps = 0;
      while (h2.pending().length && steps < 400) {
        now += 100; h2.tick(100); steps += 1;
      }
      assert.equal(steps, 300, '300 retries x 100ms reach 30s');
      assert.equal(now, 30000, 'wall deadline at 30000ms');
      assert.equal(absentCalls, 301, 'initial lookup + 300 retries');
      assert.equal(h2.pending().length, 0, 'no timer survives the deadline');
      assert.equal(engine.isTrackingSessions(), false, 'never begins tracking without service');
      assert.equal(warnings.length, 1, 'single bounded-deadline warning');
      assert.ok(warnings[0].includes('Native sessions service stayed unavailable'), 'deadline warning explains inactive observation');
      // After giving up, DOM hero still cannot masquerade as authoritative state.
      doc.hero.setAttribute('data-status', 'active'); doc.hero.setAttribute('aria-valuenow', '50'); h2.mutate();
      doc.hero.setAttribute('data-status', 'done'); doc.hero.setAttribute('aria-valuenow', '100'); h2.mutate();
      assert.equal(doc.getElementById('dsh-gg-run-cue'), null, 'no DOM fallback after native attach deadline');
      assert.equal(root.getAttribute('data-gg-cue-pulse'), null);
      assert.equal(h2.pending().length, 0);
      now += 1000; h2.tick(1000);
      assert.equal(absentCalls, 301, 'no polling after deadline');
    } finally { h2.engine.stop(); h2.restore(); }

    // Stop during pending retry cancels timer and prevents future lookups/warnings.
    now = 0; let stoppedCalls = 0; warnings.length = 0;
    const h3 = createCueHarness({
      withHero: true, profile,
      getSessions: () => { stoppedCalls += 1; return undefined; },
      clockNow: () => now,
    });
    try {
      h3.engine.start();
      assert.equal(stoppedCalls, 1);
      assert.equal(h3.pending().length, 1);
      now += 100; h3.tick(100);
      assert.equal(stoppedCalls, 2, 'one retry before stop');
      assert.equal(h3.pending().length, 1);
      h3.engine.stop();
      assert.equal(h3.pending().length, 0, 'stop clears pending late-attach retry timer');
      assert.equal(h3.engine.isTrackingSessions(), false);
      now += 5000; h3.tick(5000);
      assert.equal(stoppedCalls, 2, 'stopped engine performs no more service lookups');
      assert.equal(warnings.length, 0, 'stopped engine emits no deadline warning');
      assert.equal(h3.doc.getElementById('dsh-gg-run-cue'), null);
    } finally { h3.engine.stop(); h3.restore(); }
  } finally { console.warn = originalWarn; }
});

function createFakeHtmlAudioEnv() {
  const env = { instances: [], createdUrls: [], revoked: [], playBehavior: null };
  class FakeHtmlAudio {
    constructor() {
      this.preload = ''; this.volume = 1; this._src = ''; this.onended = null; this.onerror = null;
      this.playCalls = 0; this.pauseCalls = 0; this.loadCalls = 0; this.srcRemoved = false;
      env.instances.push(this);
    }
    get src() { return this._src; }
    set src(value) { this._src = String(value); this.srcRemoved = false; }
    play() { this.playCalls += 1; return env.playBehavior ? env.playBehavior(this, env.instances.length) : Promise.resolve(); }
    pause() { this.pauseCalls += 1; }
    removeAttribute(name) { if (name === 'src') { this._src = ''; this.srcRemoved = true; } }
    load() { this.loadCalls += 1; }
  }
  env.attach = (win) => {
    win.Audio = FakeHtmlAudio;
    win.URL = {
      createObjectURL(blob) {
        const url = `blob:get-glassed/${env.createdUrls.length + 1}`;
        env.createdUrls.push({ url, blob });
        return url;
      },
      revokeObjectURL(url) { env.revoked.push(url); },
    };
  };
  env.latest = () => env.instances[env.instances.length - 1];
  return env;
}

test('v2.2.8 audio cache', 'successful unlock proactively decodes and caches Pulse, Nova and custom audio on a running AudioContext; repeated previews reuse cached buffers without re-decoding', async () => {
  const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'both', chimeVolume: 60, minRunDuration: 0 };
  for (const [sound, expectedBytes, duration] of [['pulse-courier', 178604, 0.62], ['nova-blip', 138284, 0.48]]) {
    const audio = createFakeAudioEnv({ resumeQueue: ['run'], decodeDuration: duration });
    const h = createCueHarness({ profile, getChimeSound: () => sound });
    try {
      audio.attach(h.win);
      h.win.navigator.userActivation.hasBeenActive = true;
      h.engine.start();
      h.dispatchGesture('pointerdown');
      await microtasks();
      assert.equal(audio.decodeCalls.length, 1, `${sound}: gesture prewarm decodes once`);
      assert.equal(audio.decodeCalls[0].byteLength, expectedBytes, `${sound}: embedded bytes length`);
      assert.equal(audio.decodedBuffers.length, 1);
      assert.equal(audio.decodedBuffers[0].duration, duration);
      const context = audio.latest();
      assert.equal(context.state, 'running');
      assert.equal(context.sources.length, 0, `${sound}: prewarm alone does not start playback`);
      assert.equal(h.engine.preview(), true);
      assert.equal(context.sources.length, 1);
      assert.equal(context.gains.length, 1);
      assert.equal(context.oscillators.length, 0);
      assert.strictEqual(context.sources[0].buffer, audio.decodedBuffers[0], `${sound}: source uses proactively decoded cached buffer`);
      assert.equal(context.sources[0].buffer.duration, duration);
      assert.deepEqual(context.sources[0].startCalls, [[0]]);
      closeTo(context.sources[0].stopCalls[0][0], duration + 0.03, 1e-9);
      closeTo(context.gains[0].gain.events[1].value, 0.144, 1e-12);
      assert.equal(audio.decodeCalls.length, 1, `${sound}: preview reuses prewarmed cache`);
      // Second preview creates a fresh source from the same cached buffer, no decode.
      assert.equal(h.engine.preview(), true);
      assert.equal(context.sources.length, 2);
      assert.equal(audio.decodeCalls.length, 1, `${sound}: repeated preview does not decode again`);
      assert.strictEqual(context.sources[1].buffer, audio.decodedBuffers[0]);
      assert.equal(context.oscillators.length, 0);
    } finally { h.engine.stop(); h.restore(); }
  }
  // Custom blob: proactive decode on unlock, cached playback, then one new decode when the blob changes.
  let customBlob = new Blob([Buffer.alloc(4096, 7)], { type: 'audio/wav' });
  const audio = createFakeAudioEnv({ resumeQueue: ['run'], decodeDuration: 0.75 });
  const h = createCueHarness({ profile, getChimeSound: () => 'custom', getCustomChime: () => customBlob });
  try {
    audio.attach(h.win);
    h.win.navigator.userActivation.hasBeenActive = true;
    h.engine.start();
    h.dispatchGesture('pointerdown');
    await microtasks();
    assert.equal(audio.decodeCalls.length, 1, 'custom chime proactively prewarmed on unlock');
    assert.equal(audio.decodeCalls[0].byteLength, 4096, 'decoded custom blob bytes');
    assert.equal(audio.decodedBuffers.length, 1);
    assert.equal(audio.decodedBuffers[0].duration, 0.75);
    const context = audio.latest();
    assert.equal(context.sources.length, 0, 'custom prewarm alone does not schedule');
    assert.equal(h.engine.preview(), true);
    assert.equal(context.sources.length, 1, 'preview schedules proactively decoded custom buffer');
    assert.strictEqual(context.sources[0].buffer, audio.decodedBuffers[0]);
    assert.deepEqual(context.sources[0].startCalls, [[0]]);
    closeTo(context.sources[0].stopCalls[0][0], 0.78, 1e-9);
    closeTo(context.gains[0].gain.events[1].value, 0.144, 1e-12);
    assert.equal(audio.decodeCalls.length, 1, 'custom cached preview does not re-decode');
    assert.equal(h.engine.preview(), true);
    assert.equal(context.sources.length, 2);
    assert.equal(audio.decodeCalls.length, 1, 'second custom preview still cached');
    // Switching to a different custom blob invalidates cache by identity and decodes exactly once.
    customBlob = new Blob([Buffer.alloc(5000, 9)], { type: 'audio/wav' });
    assert.equal(h.engine.preview(), true);
    await microtasks();
    assert.equal(audio.decodeCalls.length, 2, 'new custom blob decoded once');
    assert.equal(audio.decodeCalls[1].byteLength, 5000);
    assert.equal(context.sources.length, 3);
    assert.strictEqual(context.sources[2].buffer, audio.decodedBuffers[1]);
    assert.equal(h.engine.preview(), true);
    assert.equal(audio.decodeCalls.length, 2, 'new custom blob now cached');
    assert.equal(context.sources.length, 4);
  } finally { h.engine.stop(); h.restore(); }
});

test('v2.2.8 HTMLAudio fallback', 'missing WebAudio, blocked activation, and pending/rejected/throwing resume use clean HTMLAudioElement fallback with embedded src and linear volume; ended/error/reject/teardown clean resources', async () => {
  const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'both', chimeVolume: 60, minRunDuration: 0 };
  const originalWarn = console.warn;
  console.warn = () => {};
  try {
    // No AudioContext constructor: Pulse and Nova embedded data URIs.
    for (const sound of ['pulse-courier', 'nova-blip']) {
      const html = createFakeHtmlAudioEnv();
      const h = createCueHarness({ profile, getChimeSound: () => sound });
      try {
        html.attach(h.win);
        h.engine.start();
        assert.equal(h.engine.preview(), true);
        assert.equal(html.instances.length, 1, `${sound}: HTMLAudio fallback used without WebAudio`);
        let audio = html.latest();
        assert.equal(audio.preload, 'auto');
        closeTo(audio.volume, 0.6, 1e-12);
        assert.equal(audio.src, `data:audio/wav;base64,${t.EMBEDDED_CHIME_BASE64[sound]}`, `${sound}: embedded WAV data URI`);
        assert.equal(audio.playCalls, 1);
        assert.equal(h.doc.getElementById('dsh-gg-run-cue').getAttribute('data-gg-animating'), 'true', 'visual still paired');
        assert.equal(h.pending().length, 1, 'visual fallback timer only');
        // Native error event cleans handlers/media and allows a fresh preview.
        audio.onerror();
        assert.equal(audio.onended, null); assert.equal(audio.onerror, null);
        assert.equal(audio.pauseCalls, 1); assert.equal(audio.srcRemoved, true); assert.equal(audio.loadCalls, 1);
        assert.equal(h.engine.preview(), true);
        assert.equal(html.instances.length, 2, 'new HTMLAudio instance after cleanup');
        audio = html.latest();
        assert.equal(audio.playCalls, 1);
        // Engine teardown cleans the active fallback element.
        h.engine.stop();
        assert.equal(audio.onended, null); assert.equal(audio.onerror, null);
        assert.equal(audio.pauseCalls, 1); assert.equal(audio.srcRemoved, true); assert.equal(audio.loadCalls, 1);
        assert.equal(html.instances[0].pauseCalls, 1, 'old cleaned instance untouched by later teardown');
      } finally { h.engine.stop(); h.restore(); }
    }
    // Suspended context: pending (bounded 400ms wait), rejected and synchronously throwing resume all fall back.
    for (const plan of ['pending', 'reject', 'throw']) {
      const audio = createFakeAudioEnv({ resumeQueue: [plan], decodeDuration: 0.62 });
      const html = createFakeHtmlAudioEnv();
      const h = createCueHarness({ profile });
      try {
        audio.attach(h.win); html.attach(h.win);
        h.win.navigator.userActivation.hasBeenActive = true;
        h.engine.start();
        assert.equal(h.engine.preview(), true);
        const context = audio.latest();
        assert.equal(context.resumeCalls, 1, `${plan}: preview attempts resume`);
        if (plan === 'pending') {
          assert.equal(html.instances.length, 0, 'no fallback before bounded wait elapses');
          assert.deepEqual(h.pending().map((timer) => timer.at).sort((a, b) => a - b), [400, 1600], 'resume wait 400ms + visual fallback 1600ms');
          h.tick(399);
          assert.equal(html.instances.length, 0, 'still waiting at 399ms');
          assert.equal(context.state, 'suspended');
          h.tick(1);
        } else {
          await microtasks();
        }
        assert.equal(html.instances.length, 1, `${plan}: HTMLAudio fallback engages`);
        const element = html.latest();
        assert.equal(element.src, `data:audio/wav;base64,${t.EMBEDDED_CHIME_BASE64['pulse-courier']}`);
        closeTo(element.volume, 0.6, 1e-12);
        assert.equal(element.playCalls, 1);
        assert.equal(context.state, 'suspended');
        assert.equal(context.sources.length, 0, `${plan}: no WebAudio buffer playback`);
        assert.equal(context.decodeCalls.length, 0, `${plan}: no decode without running context`);
        assert.equal(context.oscillators.length, 0);
        if (plan === 'pending') {
          assert.equal(h.pending().length, 1, 'resume wait timer consumed/cancelled; only visual timer remains');
          h.tick(1200);
          assert.equal(h.pending().length, 0);
          assert.equal(h.doc.getElementById('dsh-gg-run-cue').getAttribute('data-gg-animating'), 'false');
          assert.equal(element.pauseCalls, 0, 'HTMLAudio keeps playing independently until ended/teardown');
        }
        h.engine.stop();
        assert.equal(element.pauseCalls, 1, `${plan}: teardown pauses HTMLAudio`);
        assert.equal(element.srcRemoved, true);
        assert.equal(element.loadCalls, 1);
        assert.equal(element.onended, null); assert.equal(element.onerror, null);
      } finally { h.engine.stop(); h.restore(); }
    }
    // hasBeenActive=false while suspended: old visual-only test has no HTMLAudio constructor;
    // when HTMLAudio is available it is the intended fallback and WebAudio resume is never attempted.
    {
      const audio = createFakeAudioEnv({ decodeDuration: 0.62 });
      const html = createFakeHtmlAudioEnv();
      const h = createCueHarness({ profile });
      try {
        audio.attach(h.win); html.attach(h.win);
        assert.equal(h.win.navigator.userActivation.hasBeenActive, false);
        h.engine.start();
        assert.equal(h.engine.preview(), true);
        const context = audio.latest();
        assert.equal(context.resumeCalls, 0, 'autoplay policy: no programmatic WebAudio resume');
        assert.equal(context.sources.length, 0);
        assert.equal(html.instances.length, 1, 'HTMLAudio fallback still announces completion');
        const element = html.latest();
        assert.equal(element.src, `data:audio/wav;base64,${t.EMBEDDED_CHIME_BASE64['pulse-courier']}`);
        closeTo(element.volume, 0.6, 1e-12);
        assert.equal(h.pending().length, 1, 'no WebAudio wait timer created for blocked activation');
        h.engine.stop();
        assert.equal(element.pauseCalls, 1); assert.equal(element.srcRemoved, true); assert.equal(element.loadCalls, 1);
      } finally { h.engine.stop(); h.restore(); }
    }
    // Rejected HTMLAudio play() promise cleans the element (built-in fallback has no second retry).
    {
      const html = createFakeHtmlAudioEnv();
      html.playBehavior = () => Promise.reject(new Error('NotAllowedError (simulated HTMLMedia play rejection)'));
      const h = createCueHarness({ profile });
      try {
        html.attach(h.win);
        h.engine.start();
        assert.equal(h.engine.preview(), true);
        await microtasks();
        assert.equal(html.instances.length, 1);
        const element = html.latest();
        assert.equal(element.playCalls, 1);
        assert.equal(element.pauseCalls, 1); assert.equal(element.srcRemoved, true); assert.equal(element.loadCalls, 1);
        assert.equal(element.onended, null); assert.equal(element.onerror, null);
      } finally { h.engine.stop(); h.restore(); }
    }
  } finally { console.warn = originalWarn; }
});

test('v2.2.8 HTMLAudio fallback', 'custom chime HTMLAudio uses an object URL, revokes it on ended/teardown/rejection, and retries with built-in Pulse when custom playback rejects', async () => {
  const profile = { ...t.PROFILE_DEFAULTS, completionCue: 'chime', chimeVolume: 60, minRunDuration: 0 };
  const customBlob = new Blob([Buffer.alloc(2048, 1)], { type: 'audio/wav' });
  const originalWarn = console.warn;
  console.warn = () => {};
  try {
    // Custom object URL success path: ended cleanup then teardown cleanup of a replacement.
    {
      const html = createFakeHtmlAudioEnv();
      const h = createCueHarness({ profile, getChimeSound: () => 'custom', getCustomChime: () => customBlob });
      try {
        html.attach(h.win);
        h.engine.start();
        assert.equal(h.engine.preview(), true);
        assert.equal(html.createdUrls.length, 1);
        assert.strictEqual(html.createdUrls[0].blob, customBlob);
        let element = html.latest();
        assert.equal(element.src, 'blob:get-glassed/1');
        closeTo(element.volume, 0.6, 1e-12);
        assert.equal(element.playCalls, 1);
        assert.deepEqual(html.revoked, [], 'URL alive while playing');
        element.onended();
        assert.deepEqual(html.revoked, ['blob:get-glassed/1'], 'ended revokes object URL');
        assert.equal(element.pauseCalls, 1); assert.equal(element.srcRemoved, true); assert.equal(element.loadCalls, 1);
        assert.equal(element.onended, null); assert.equal(element.onerror, null);
        // New preview gets a new element/URL; stop revokes that active URL exactly once.
        assert.equal(h.engine.preview(), true);
        assert.equal(html.createdUrls.length, 2);
        element = html.latest();
        assert.equal(element.src, 'blob:get-glassed/2');
        h.engine.stop();
        assert.deepEqual(html.revoked, ['blob:get-glassed/1', 'blob:get-glassed/2']);
        assert.equal(element.pauseCalls, 1); assert.equal(element.srcRemoved, true); assert.equal(element.loadCalls, 1);
        h.engine.preview();
        assert.equal(html.instances.length, 2, 'stopped engine creates no new fallback element');
      } finally { h.engine.stop(); h.restore(); }
    }
    // Custom URL play rejection: revoke custom URL, clean first element, retry built-in Pulse data URI.
    {
      const html = createFakeHtmlAudioEnv();
      html.playBehavior = (audio, index) => (index === 1 ? Promise.reject(new Error('NotAllowedError custom URL')) : Promise.resolve());
      const h = createCueHarness({ profile, getChimeSound: () => 'custom', getCustomChime: () => customBlob });
      try {
        html.attach(h.win);
        h.engine.start();
        assert.equal(h.engine.preview(), true);
        assert.equal(html.instances.length, 1);
        assert.equal(html.latest().src, 'blob:get-glassed/1');
        await microtasks();
        assert.equal(html.instances.length, 2, 'built-in retry uses a fresh element');
        const [first, second] = html.instances;
        assert.equal(first.playCalls, 1);
        assert.equal(first.pauseCalls, 1); assert.equal(first.srcRemoved, true); assert.equal(first.loadCalls, 1);
        assert.equal(first.onended, null); assert.equal(first.onerror, null);
        assert.deepEqual(html.revoked, ['blob:get-glassed/1'], 'failed custom object URL revoked');
        assert.equal(html.createdUrls.length, 1, 'built-in retry does not mint another object URL');
        assert.equal(second.src, `data:audio/wav;base64,${t.EMBEDDED_CHIME_BASE64['pulse-courier']}`, 'custom failure falls back to embedded primary');
        closeTo(second.volume, 0.6, 1e-12);
        assert.equal(second.playCalls, 1);
        h.engine.stop();
        assert.equal(second.pauseCalls, 1); assert.equal(second.srcRemoved, true); assert.equal(second.loadCalls, 1);
        assert.deepEqual(html.revoked, ['blob:get-glassed/1'], 'built-in fallback has no object URL to revoke twice');
      } finally { h.engine.stop(); h.restore(); }
    }
    // Synchronous constructor/play throw cleans the custom URL too.
    {
      const html = createFakeHtmlAudioEnv();
      html.playBehavior = () => { throw new Error('NotSupportedError (simulated synchronous play throw)'); };
      const h = createCueHarness({ profile, getChimeSound: () => 'custom', getCustomChime: () => customBlob });
      try {
        html.attach(h.win);
        h.engine.start();
        assert.equal(h.engine.preview(), true);
        assert.equal(html.instances.length, 1);
        const element = html.latest();
        assert.equal(element.playCalls, 1);
        assert.equal(element.pauseCalls, 1); assert.equal(element.srcRemoved, true); assert.equal(element.loadCalls, 1);
        assert.equal(element.onended, null); assert.equal(element.onerror, null);
        assert.deepEqual(html.revoked, ['blob:get-glassed/1'], 'sync throw cleanup revokes URL');
      } finally { h.engine.stop(); h.restore(); }
    }
  } finally { console.warn = originalWarn; }
});

test('v2.2.8 chime integrity', 'embedded Pulse/Nova chime assets and SHA-256 digests are preserved byte-for-byte through generated client exposure', () => {
  const crypto = require('node:crypto');
  const expected = [
    ['pulse-courier', 'pulse-courier.wav', 178604, 'c9a189f1f87337f5f7cfe2ea4c79e1ec91369b657f8120d857a61465c747ed4e'],
    ['nova-blip', 'nova-blip.wav', 138284, '6b75a17253a889853efd2839651373cc17a750e15600c79afc2518758de62f74'],
  ];
  assert.deepEqual([...t.BUILTIN_CHIME_IDS], ['pulse-courier', 'nova-blip']);
  assert.equal(t.PRIMARY_CHIME_SOUND, 'pulse-courier');
  for (const [id, file, length, digest] of expected) {
    const asset = fs.readFileSync(path.join(root, 'assets', 'chimes', file));
    assert.equal(asset.length, length, `${id}: asset length`);
    assert.equal(crypto.createHash('sha256').update(asset).digest('hex'), digest, `${id}: immutable asset SHA-256`);
    assert.equal(asset.toString('ascii', 0, 4), 'RIFF');
    assert.equal(asset.toString('ascii', 8, 12), 'WAVE');
    const embedded = t.EMBEDDED_CHIME_BASE64[id];
    assert.equal(typeof embedded, 'string');
    assert.ok(!embedded.includes('__GET_GLASSED_'), `${id}: generated base64 marker resolved`);
    const decoded = Buffer.from(embedded, 'base64');
    assert.equal(decoded.length, length, `${id}: embedded decoded length`);
    assert.equal(crypto.createHash('sha256').update(decoded).digest('hex'), digest, `${id}: embedded SHA-256`);
    assert.ok(decoded.equals(asset), `${id}: embedded bytes equal immutable asset`);
  }
  // Custom transactional seams remain exported alongside rebuilt audio.
  for (const fn of ['persistChimeReplacement', 'persistChimeRemoval', 'createCompletionStateMachine', 'createCueEngine']) {
    assert.equal(typeof t[fn], 'function', `${fn} exported`);
  }
});

// ===========================================================================
// 14. v2.2.8 visual cohesion and dead-CSS cleanup
// ===========================================================================
function cueRaw(result) { return normalizedWhitespace(result.raw); }
function cueResolved(result) { return normalizedWhitespace(result.resolved); }
function assertRampColors(resolved, rgb, label) {
  const needle = rgb.join(', ');
  assert.ok(resolved.includes(needle), `${label}: resolved value should carry ramp RGB ${needle}, got ${resolved}`);
}
function assertNeutralRim(raw, label) {
  assert.ok(!/--gg-accent|--gg-danger|status-error|crimson|#e11d|\berror\b/i.test(raw), `${label}: neutral restrained rim, no accent/error paint (${raw})`);
}

test('v2.2.8 visual cohesion', 'outer Settings receives the static sheen, tint-aware rim, revised density alpha and opaque EOF fallback while nested cards keep only the quieter shared settings fill', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      const dark = scheme === 'dark';
      const doc = makeDocument({ scheme, surfaceOpacity: '0.82' });
      applyRamp(doc, scheme, tint);
      const normal = { media: MEDIA_NORMAL };
      // v2.2.8 revises only the derived Settings density alpha; same tint ramp.
      const alpha = css.longhand(doc.body, '--gg-settings-alpha', normal);
      assert.equal(cueRaw(alpha), 'clamp(0.985, calc(0.925 + var(--gg-surf) * 0.075), 0.994)', `${scheme}/${tint}: new Settings density formula`);
      assert.ok(cueResolved(alpha).includes('0.82 * 0.075'), `${scheme}/${tint}: alpha still follows runtime surface opacity`);
      const fill = css.longhand(doc.body, '--gg-settings-fill', normal);
      assert.ok(cueResolved(fill).includes(`rgba(${ramp.hi.join(', ')}, clamp(0.985`), `${scheme}/${tint}: fill top uses hi ramp and new density`);
      assert.ok(cueResolved(fill).includes(`rgba(${ramp.mid.join(', ')}, clamp(0.985`), `${scheme}/${tint}: fill bottom uses mid ramp`);

      const modal = append(doc.body, h('div', { attrs: { 'data-shortcut-modal': 'settings' } }));
      const cards = ['panel', 'generalcard', 'modelscard', 'agentcard'].map((name) => append(modal, h('div', { classes: [hostClass('settings', name)] })));
      const bg = css.longhand(modal, 'background', normal);
      assert.equal(cueRaw(bg), 'var(--gg-settings-sheen), var(--gg-settings-fill)', `${scheme}/${tint}: outer sheen stacks over shared fill`);
      assert.equal(bg.important, true);
      if (dark) assert.ok(bg.selector.includes('[data-ds-dark-theme]') && !bg.selector.includes(':not([data-ds-dark-theme])'), `${scheme}: dark outer selector`);
      else assert.ok(bg.selector.includes(':not([data-ds-dark-theme])'), `${scheme}: light outer selector`);
      const sheen = dark
        ? 'linear-gradient(138deg, rgba(255, 255, 255, 0.115) 0%, rgba(255, 255, 255, 0.025) 31%, transparent 64%, rgba(255, 255, 255, 0.032) 100%)'
        : 'linear-gradient(138deg, rgba(255, 255, 255, 0.30) 0%, rgba(255, 255, 255, 0.065) 31%, transparent 64%, rgba(255, 255, 255, 0.07) 100%)';
      assert.ok(cueResolved(bg).startsWith(sheen), `${scheme}/${tint}: static 138deg sheen resolves verbatim`);
      assert.ok(!/animation/.test(cueRaw(css.longhand(modal, 'animation-name', normal))), `${scheme}/${tint}: sheen is never animated`);
      assert.equal(cueRaw(css.longhand(modal, 'animation', normal)), '', `${scheme}/${tint}: no animation declaration on outer Settings`);
      assertRampColors(cueResolved(bg), ramp.hi, `${scheme}/${tint}/outer/hi`);
      assertRampColors(cueResolved(bg), ramp.mid, `${scheme}/${tint}/outer/mid`);
      // Tint-aware rim and restrained elevation/top lip; never a blur.
      const rim = css.longhand(modal, 'border-color', normal);
      assert.equal(rim.important, true);
      assert.equal(cueRaw(rim), dark ? 'color-mix(in srgb, rgb(var(--gg-neu-hi)) 78%, #ffffff)' : 'color-mix(in srgb, rgb(var(--gg-neu-lo)) 78%, #000000)');
      assertRampColors(cueResolved(rim), dark ? ramp.hi : ramp.lo, `${scheme}/${tint}/outer/rim`);
      const shadow = css.longhand(modal, 'box-shadow', normal);
      assert.equal(shadow.important, true);
      const shadowText = cueResolved(shadow);
      assert.ok(shadowText.includes(dark ? 'rgba(255, 255, 255, 0.26)' : 'rgba(255, 255, 255, 0.66)'), `${scheme}/${tint}: top lip`);
      assert.ok(shadowText.includes(dark ? '0 26px 64px -24px rgba(0, 0, 0, 0.82)' : '0 24px 58px -24px rgba(0, 0, 0, 0.38)'), `${scheme}/${tint}: restrained elevation`);
      assert.ok(shadowText.includes(`rgba(${(dark ? ramp.hi : ramp.lo).join(', ')}, ${dark ? '0.22' : '0.26'})`), `${scheme}/${tint}: tint-aware ring`);
      assert.ok(shadowText.includes(`rgba(${(dark ? ramp.hi : ramp.lo).join(', ')}, ${dark ? '0.28' : '0.34'})`), `${scheme}/${tint}: restrained outer bloom`);
      assert.equal(cueRaw(css.longhand(modal, 'backdrop-filter', normal)), 'none');

      // Normal nested cards keep the quieter shared S2 fill/hairline/shadow: no sheen, no new rim/elevation.
      for (const card of cards) {
        const cardBg = css.longhand(card, 'background', normal);
        assert.equal(cueRaw(cardBg), 'var(--gg-settings-fill)', `${scheme}/${tint}: nested card keeps shared settings fill only`);
        assert.equal(cardBg.important, true);
        assert.ok(!cueResolved(cardBg).includes('138deg'), `${scheme}/${tint}: sheen is outer-only`);
        assert.equal(cueRaw(css.longhand(card, 'box-shadow', normal)), 'var(--gg-s2-shadow)', `${scheme}/${tint}: card keeps shared S2 shadow`);
        assert.equal(cueRaw(css.longhand(card, 'border-color', normal)), 'var(--gg-s2-border)', `${scheme}/${tint}: card keeps shared S2 border`);
      }
      // End-of-file OS winning layer: outer and nested cards become the same opaque solid.
      const reduce = { media: MEDIA_REDUCE };
      const outerOpaque = css.longhand(modal, 'background', reduce);
      assert.equal(cueRaw(outerOpaque), 'var(--gg-dialog-solid)', `${scheme}/${tint}: EOF opaque outer fallback`);
      assert.equal(outerOpaque.important, true);
      assert.match(cueResolved(outerOpaque), OPAQUE_LITERAL, `${scheme}/${tint}: outer resolves opaque`);
      assert.equal(cueRaw(css.longhand(modal, 'backdrop-filter', reduce)), 'none');
      for (const card of cards) {
        const opaque = css.longhand(card, 'background', reduce);
        assert.equal(cueRaw(opaque), 'var(--gg-dialog-solid)', `${scheme}/${tint}: EOF opaque nested card fallback`);
        assert.equal(opaque.important, true);
        assert.equal(cueResolved(opaque), cueResolved(outerOpaque), `${scheme}/${tint}: outer/card use the same final opaque solid`);
        assert.equal(cueRaw(css.longhand(card, 'backdrop-filter', reduce)), 'none');
      }
    }
  }
});

test('v2.2.8 visual cohesion', 'inline code chips are subtle tinted glass and Pwsh command/output wells use recessed neutral glass with a restrained neutral header rim, not accent/error paint', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      const dark = scheme === 'dark';
      const doc = makeDocument({ scheme });
      applyRamp(doc, scheme, tint);
      const normal = { media: MEDIA_NORMAL };
      const reduce = { media: MEDIA_REDUCE };
      // Markdown inline code sits in a non-pre paragraph; fenced pre>code is deliberately untouched.
      const markdown = append(doc.body, h('div', { classes: [hostClass('timeline_tools', 'markdown')] }));
      const paragraph = append(markdown, h('p'));
      const chip = append(paragraph, h('code'));
      const pre = append(markdown, h('pre'));
      const fenced = append(pre, h('code'));
      const chipBg = css.longhand(chip, 'background', normal);
      assert.equal(chipBg.important, true);
      assert.equal(cueRaw(chipBg), dark ? 'rgba(var(--gg-neu-hi), 0.20)' : 'rgba(var(--gg-neu-lo), 0.16)', `${scheme}/${tint}: subtle inline chip fill`);
      assert.equal(cueResolved(chipBg), `rgba(${(dark ? ramp.hi : ramp.lo).join(', ')}, ${dark ? '0.20' : '0.16'})`);
      const chipBorder = css.longhand(chip, 'border-color', normal);
      assert.equal(chipBorder.important, true);
      assert.equal(cueRaw(chipBorder), dark ? 'rgba(var(--gg-neu-hi), 0.44)' : 'rgba(var(--gg-neu-lo), 0.46)');
      assertRampColors(cueResolved(chipBorder), dark ? ramp.hi : ramp.lo, `${scheme}/${tint}/chip/rim`);
      const chipShadow = css.longhand(chip, 'box-shadow', normal);
      assert.equal(cueRaw(chipShadow), dark ? 'inset 0 1px 0 rgba(255, 255, 255, 0.10)' : 'inset 0 1px 0 rgba(255, 255, 255, 0.38)');
      assert.equal(chipShadow.important, true);
      assert.equal(cueRaw(css.longhand(chip, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.ok(!/--gg-accent/.test(cueRaw(chipBg) + cueRaw(chipBorder)), `${scheme}/${tint}: chip stays neutral, not jewelry`);
      for (const prop of ['background', 'border-color', 'box-shadow']) {
        assert.equal(css.longhand(fenced, prop, normal).raw, null, `${scheme}/${tint}: fenced pre>code untouched by chip recipe (${prop})`);
      }
      // EOF opaque chips.
      const opaqueChip = css.longhand(chip, 'background', reduce);
      assert.equal(opaqueChip.important, true);
      assert.equal(cueRaw(opaqueChip), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueResolved(opaqueChip), `rgb(${(dark ? ramp.hi : ramp.lo).join(', ')})`);
      assert.equal(cueRaw(css.longhand(chip, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(chip, 'box-shadow', reduce)), 'none');
      assert.equal(css.longhand(fenced, 'background', reduce).raw, null, `${scheme}/${tint}: fenced code still untouched under reduce`);

      const block = append(doc.body, h('div', { classes: [hostClass('timeline_tools', 'block_4')] }));
      const nestedOutput = append(block, h('div', { classes: [hostClass('timeline_tools', 'output')] }));
      const nestedCommand = append(block, h('div', { classes: [hostClass('timeline_tools', 'command')] }));
      const standaloneOutput = append(doc.body, h('div', { classes: [hostClass('timeline_tools', 'output')] }));
      const standaloneCommand = append(doc.body, h('div', { classes: [hostClass('timeline_tools', 'command')] }));
      const header = append(doc.body, h('div', { classes: [hostClass('timeline_tools', 'header_2')] }));
      const expectedRim = dark ? 'color-mix(in srgb, rgb(var(--gg-neu-hi)) 72%, #ffffff)' : 'color-mix(in srgb, rgb(var(--gg-neu-lo)) 78%, #000000)';
      for (const [label, well] of [['block', block], ['standalone output', standaloneOutput]]) {
        const bg = css.longhand(well, 'background', normal);
        assert.equal(bg.important, true, `${scheme}/${tint}/${label}: glass well important`);
        assert.equal(cueRaw(bg), dark
          ? 'linear-gradient(180deg, rgba(var(--gg-neu-hi), 0.64) 0%, rgba(var(--gg-neu-mid), 0.76) 100%)'
          : 'linear-gradient(180deg, rgba(var(--gg-neu-hi), 0.82) 0%, rgba(var(--gg-neu-mid), 0.68) 100%)', `${scheme}/${tint}/${label}: denser structural neutral gradient`);
        assertRampColors(cueResolved(bg), ramp.hi, `${scheme}/${tint}/${label}/hi`);
        assertRampColors(cueResolved(bg), ramp.mid, `${scheme}/${tint}/${label}/mid`);
        assert.ok(cueResolved(bg).includes(`rgba(${ramp.hi.join(', ')}, ${dark ? '0.64' : '0.82'})`), `${scheme}/${tint}/${label}: dense upper glass stop`);
        assert.ok(cueResolved(bg).includes(`rgba(${ramp.mid.join(', ')}, ${dark ? '0.76' : '0.68'})`), `${scheme}/${tint}/${label}: dense lower glass stop`);
        assert.equal(css.longhand(well, 'border-radius', normal).raw, '16px');
        assert.equal(css.longhand(well, 'border-radius', normal).important, true);
        const rimVar = css.longhand(well, '--gg-pwsh-rim', normal);
        assert.equal(cueRaw(rimVar), expectedRim, `${scheme}/${tint}/${label}: tint-aware neutral rim variable`);
        assertRampColors(cueResolved(rimVar), dark ? ramp.hi : ramp.lo, `${scheme}/${tint}/${label}/rimVar`);
        const border = css.longhand(well, 'border', normal);
        assert.equal(border.important, true);
        assert.ok(cueRaw(border).includes('var(--gg-pwsh-rim) 38%'), `${scheme}/${tint}/${label}: framed restrained neutral border recipe`);
        if (!dark) assert.ok(cueRaw(css.longhand(well, 'border-color', normal)).includes('var(--gg-pwsh-rim) 44%'), `${scheme}/${tint}/${label}: light mode softens rim to 44% mix`);
        assertNeutralRim(cueRaw(border) + cueResolved(border), `${scheme}/${tint}/${label}`);
        const shadow = css.longhand(well, 'box-shadow', normal);
        assert.equal(shadow.important, true);
        assert.ok(cueResolved(shadow).includes(dark ? 'rgba(0, 0, 0, 0.58)' : 'rgba(255, 255, 255, 0.62)'), `${scheme}/${tint}/${label}: framed depth/lip`);
        assertNeutralRim(cueResolved(shadow), `${scheme}/${tint}/${label}/shadow`);
      }
      // Final polish removes the command trough box: both outputs and commands are paint-free over the shared well.
      for (const [label, child] of [['nested output', nestedOutput], ['nested command', nestedCommand]]) {
        const bg = css.longhand(child, 'background', normal);
        assert.equal(cueRaw(bg), 'transparent', `${scheme}/${tint}/${label}: transparent, no stacked trough fill`);
        assert.equal(bg.important, true);
        assert.equal(cueRaw(css.longhand(child, 'box-shadow', normal)), 'none');
        if (label === 'nested output') {
          assert.equal(cueRaw(css.longhand(child, 'border', normal)), '0', `${scheme}/${tint}: nested output drops all framing`);
          assert.equal(css.longhand(child, 'border', normal).important, true);
        }
      }
      // Standalone command input is likewise transparent with no inset box-shadow or trough geometry.
      const commandBg = css.longhand(standaloneCommand, 'background', normal);
      assert.equal(commandBg.important, true);
      assert.equal(cueRaw(commandBg), 'transparent', `${scheme}/${tint}: command has no trough fill`);
      assert.equal(cueResolved(commandBg), 'transparent');
      assert.equal(cueRaw(css.longhand(standaloneCommand, 'background-image', normal)), 'none');
      assert.equal(css.longhand(standaloneCommand, 'background-image', normal).important, true);
      for (const [prop, expected] of [['border', '0'], ['border-radius', '0'], ['box-shadow', 'none']]) {
        const clear = css.longhand(standaloneCommand, prop, normal);
        assert.equal(cueRaw(clear), expected, `${scheme}/${tint}: command ${prop} cleared`);
        assert.equal(clear.important, true);
      }
      assert.equal(cueRaw(css.longhand(standaloneCommand, 'color', normal)), 'var(--dsw-alias-label-primary)');
      for (const [prop, expected] of [['background', 'transparent'], ['background-image', 'none'], ['box-shadow', 'none']]) {
        assert.equal(cueRaw(css.longhand(standaloneCommand, prop, reduce)), expected, `${scheme}/${tint}: reduced command stays paint-free (${prop})`);
      }
      // Expanded Pwsh header: canonical tint-aware opaque mid ramp, normal both modes; warm hardcode removed.
      const headerBg = css.longhand(header, 'background', normal);
      assert.equal(headerBg.important, true);
      assert.equal(cueRaw(headerBg), 'rgb(var(--gg-neu-mid))', `${scheme}/${tint}: sticky header uses canonical tint-aware ramp`);
      assert.equal(cueResolved(headerBg), `rgb(${ramp.mid.join(', ')})`, `${scheme}/${tint}: sticky header resolves opaque mode/tint neutral`);
      assert.ok(!/rgba\(|transparent|gradient/.test(cueResolved(headerBg)), `${scheme}/${tint}: header mask has no alpha or gradient`);
      assert.ok(!rawCss.includes('rgb(37, 34, 31)') && !rawCss.includes('rgb(37,34,31)'), 'hardcoded warm charcoal removed from canonical CSS');
      if (tint === 'neutral') {
        const neutral = cueResolved(headerBg).match(/rgb\((\d+), (\d+), (\d+)\)/).slice(1).map(Number);
        assert.ok(neutral[0] === neutral[1] && neutral[1] === neutral[2], `${scheme}: Neutral header stays equal-channel`);
      } else {
        const cool = cueResolved(headerBg).match(/rgb\((\d+), (\d+), (\d+)\)/).slice(1).map(Number);
        assert.ok(cool[2] > cool[1] && cool[1] > cool[0], `${scheme}: Cool header keeps intended slate tint`);
      }
      const headerImage = css.longhand(header, 'background-image', normal);
      assert.equal(cueRaw(headerImage), 'none', `${scheme}/${tint}: sticky header clears native gradient/image wash`);
      assert.equal(headerImage.important, true);
      assert.equal(cueRaw(css.longhand(header, '--gg-pwsh-rim', normal)), expectedRim);
      assert.equal(cueRaw(css.longhand(header, 'border', normal)), '0');
      assert.equal(css.longhand(header, 'border', normal).important, true);
      assert.equal(cueRaw(css.longhand(header, 'outline', normal)), '0');
      const bottom = css.longhand(header, 'border-bottom', normal);
      assert.equal(cueRaw(bottom), '1px solid color-mix(in srgb, var(--gg-pwsh-rim) 30%, transparent)');
      if (!dark) assert.equal(cueRaw(css.longhand(header, 'border-bottom-color', normal)), 'color-mix(in srgb, var(--gg-pwsh-rim) 34%, transparent)', 'light header hairline stays restrained at 34%');
      assertNeutralRim(cueRaw(bottom) + cueResolved(bottom), `${scheme}/${tint}/header/bottom`);
      assert.ok(cueResolved(bottom).includes(`rgb(${(dark ? ramp.hi : ramp.lo).join(', ')}) ${dark ? '72' : '78'}%`), `${scheme}/${tint}: header hairline follows ramp`);
      const headerShadow = css.longhand(header, 'box-shadow', normal);
      assert.equal(headerShadow.important, true);
      assertNeutralRim(cueRaw(headerShadow) + cueResolved(headerShadow), `${scheme}/${tint}/header/shadow`);
      assert.ok(cueResolved(headerShadow).includes(dark ? `color-mix(in srgb, rgb(${ramp.hi.join(', ')}) 72%, #ffffff) 28%` : 'rgba(255, 255, 255, 0.56)'), `${scheme}/${tint}: restrained header lip`);
      // Sticky stacking/mask contract: the block isolates the header's z7 sticky layer above scrolling stdout.
      assert.equal(css.longhand(block, 'isolation', normal).raw, 'isolate', `${scheme}/${tint}: Pwsh block creates an isolated stacking context`);
      assert.equal(cueRaw(css.longhand(block, 'overflow', normal)), 'clip', `${scheme}/${tint}: framed Pwsh block clips overflow`);
      assert.equal(css.longhand(block, 'border-radius', normal).raw, '16px');
      assert.equal(css.longhand(header, 'position', normal).raw, 'sticky', `${scheme}/${tint}: expanded command header remains sticky`);
      assert.equal(css.longhand(header, 'z-index', normal).raw, '7');
      assert.notEqual(css.longhand(standaloneOutput, 'position', normal).raw, 'sticky', `${scheme}/${tint}: stdout/output is not sticky`);
      assert.notEqual(css.longhand(nestedOutput, 'position', normal).raw, 'sticky', `${scheme}/${tint}: nested stdout/output is not sticky`);
      // EOF reduced transparency: opaque neutral wells/chips/header, nested regions still share the outer well.
      const opaqueBlock = css.longhand(block, 'background', reduce);
      assert.equal(cueRaw(opaqueBlock), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))');
      assert.equal(cueResolved(opaqueBlock), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
      assert.equal(cueRaw(css.longhand(block, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(block, 'box-shadow', reduce)), 'none');
      const opaqueOutput = css.longhand(standaloneOutput, 'background', reduce);
      assert.equal(opaqueOutput.important, true);
      assert.equal(cueRaw(opaqueOutput), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))');
      assert.equal(cueResolved(opaqueOutput), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
      assert.equal(cueRaw(css.longhand(nestedOutput, 'background', reduce)), 'transparent');
      assert.equal(cueRaw(css.longhand(nestedCommand, 'background', reduce)), 'transparent');
      const opaqueHeader = css.longhand(header, 'background', reduce);
      assert.equal(opaqueHeader.important, true);
      assert.equal(cueRaw(opaqueHeader), dark ? 'rgb(var(--gg-neu-lo))' : 'rgb(var(--gg-neu-mid))', `${scheme}/${tint}: reduced header keeps intended neutral tint`);
      assert.equal(cueResolved(opaqueHeader), `rgb(${(dark ? ramp.lo : ramp.mid).join(', ')})`);
      assert.equal(cueRaw(css.longhand(header, 'border-color', reduce)), 'transparent');
      assert.equal(cueRaw(css.longhand(header, 'border-bottom-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(header, 'box-shadow', reduce)), 'none');
    }
  }
});

test('v2.2.8 visual cohesion', 'Automation recommended tiles are frosted neutral glass and Plugins segmented tabs plus both Add-plugin split chevron halves share a unified fill, contrast, divider and focus treatment', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      const dark = scheme === 'dark';
      const doc = makeDocument({ scheme });
      applyRamp(doc, scheme, tint);
      const normal = { media: MEDIA_NORMAL };
      const reduce = { media: MEDIA_REDUCE };
      const hover = { media: MEDIA_NORMAL, states: new Set(['hover']) };
      const focus = { media: MEDIA_NORMAL, states: new Set(['focus-visible']) };
      // Automation -> Recommended icon tiles.
      const tile = append(doc.body, h('div', { classes: [hostClass('automation_tasks', 'tile')] }));
      assert.equal(css.longhand(tile, 'width', normal).raw, '40px');
      assert.equal(css.longhand(tile, 'height', normal).raw, '40px');
      const tileBg = css.longhand(tile, 'background', normal);
      assert.equal(tileBg.important, true);
      assert.equal(cueRaw(tileBg), dark
        ? 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.30),rgba(var(--gg-neu-hi),.16))'
        : 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.66),rgba(var(--gg-neu-hi),.40))');
      assert.ok(cueResolved(tileBg).includes(`rgba(${ramp.hi.join(', ')},.30)`) || cueResolved(tileBg).includes(`rgba(${ramp.hi.join(', ')},.66)`), `${scheme}/${tint}: tile resolves tint-aware glass top`);
      assert.ok(cueResolved(tileBg).includes(`rgba(${ramp.hi.join(', ')},.16)`) || cueResolved(tileBg).includes(`rgba(${ramp.hi.join(', ')},.40)`), `${scheme}/${tint}: tile resolves tint-aware glass bottom`);
      const tileBorder = css.longhand(tile, 'border-color', normal);
      assert.equal(tileBorder.important, true);
      assert.equal(cueRaw(tileBorder), dark ? 'rgba(var(--gg-neu-hi),.34)' : 'rgba(var(--gg-neu-lo),.42)');
      assert.equal(cueResolved(tileBorder), `rgba(${(dark ? ramp.hi : ramp.lo).join(', ')},${dark ? '.34' : '.42'})`);
      assert.equal(css.longhand(tile, 'border-radius', normal).raw, '12px');
      assert.equal(css.longhand(tile, 'border-radius', normal).important, true);
      assert.equal(css.longhand(tile, 'display', normal).raw, 'inline-flex');
      const tileShadow = css.longhand(tile, 'box-shadow', normal);
      assert.equal(tileShadow.important, true);
      assert.ok(cueResolved(tileShadow).includes(dark ? 'rgba(255,255,255,.20)' : 'rgba(255,255,255,.66)'), `${scheme}/${tint}: tile top lip`);
      assert.ok(cueResolved(tileShadow).includes(dark ? 'rgba(0,0,0,.46)' : 'rgba(0,0,0,.28)'), `${scheme}/${tint}: tile restrained depth`);
      assert.equal(cueRaw(css.longhand(tile, 'color', normal)), 'var(--dsw-alias-label-secondary)');
      assert.ok(!/--gg-accent/.test(cueRaw(tileBg) + cueRaw(tileBorder)), `${scheme}/${tint}: unselected icon tile stays neutral`);
      // Automation EOF opaque neutral tile.
      const tileOpaque = css.longhand(tile, 'background', reduce);
      assert.equal(tileOpaque.important, true);
      assert.equal(cueRaw(tileOpaque), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))');
      assert.equal(cueResolved(tileOpaque), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
      assert.equal(cueRaw(css.longhand(tile, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(tile, 'box-shadow', reduce)), 'none');

      // Plugins / native SegmentedTabs scoped to the Plugins tab list.
      const pageList = append(doc.body, h('div', { classes: [hostClass('plugins_page', 'page_tab_list'), hostClass('native_controls', 'segmented_tabs')] }));
      const indicator = append(pageList, h('div', { classes: [hostClass('native_controls', 'segmented_indicator')] }));
      const selectedTab = append(pageList, h('button', { classes: [hostClass('native_controls', 'segmented_tab')], attrs: { 'aria-selected': 'true' } }));
      const idleTab = append(pageList, h('button', { classes: [hostClass('native_controls', 'segmented_tab')], attrs: { 'aria-selected': 'false' } }));
      const tabsBg = css.longhand(pageList, 'background', normal);
      assert.equal(tabsBg.important, true);
      assert.equal(cueRaw(tabsBg), 'rgba(var(--gg-neu-lo),.48)', `${scheme}/${tint}: recessed segmented track`);
      assert.equal(cueResolved(tabsBg), `rgba(${ramp.lo.join(', ')},.48)`);
      assert.equal(cueRaw(css.longhand(pageList, 'border-color', normal)), 'rgba(var(--gg-neu-hi),.18)');
      assert.equal(css.longhand(pageList, 'border-radius', normal).raw, '12px');
      assert.equal(css.longhand(pageList, 'padding', normal).raw, '4px');
      assert.equal(cueRaw(css.longhand(pageList, 'box-shadow', normal)), dark
        ? 'inset 0 1px 2px rgba(0,0,0,.26),inset 0 0 0 .5px rgba(var(--gg-neu-hi),.16)'
        : 'inset 0 1px 2px rgba(0,0,0,.12),inset 0 0 0 .5px rgba(var(--gg-neu-hi),.24)');
      const indicatorBg = css.longhand(indicator, 'background', normal);
      assert.equal(indicatorBg.important, true);
      assert.equal(cueRaw(indicatorBg), 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.50),rgba(var(--gg-neu-hi),.32))');
      assert.ok(cueResolved(indicatorBg).includes(`rgba(${ramp.hi.join(', ')},.50)`), `${scheme}/${tint}: frosted indicator top`);
      assert.ok(cueResolved(indicatorBg).includes(`rgba(${ramp.hi.join(', ')},.32)`), `${scheme}/${tint}: frosted indicator bottom`);
      const indicatorRim = css.longhand(indicator, 'border-color', normal);
      assert.equal(indicatorRim.important, true);
      assert.equal(cueRaw(indicatorRim), 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 38%,rgba(var(--gg-neu-hi),.50))');
      assert.ok(cueResolved(indicatorRim).includes(`rgba(${ramp.hi.join(', ')},.50)`), `${scheme}/${tint}: accent hairline keeps neutral body`);
      assert.ok(/38%/.test(cueResolved(indicatorRim)) && /#[0-9a-f]{6}|rgb\(/i.test(cueResolved(indicatorRim)), `${scheme}/${tint}: gemstone accent only as fine rim`);
      assert.equal(css.longhand(indicator, 'border-radius', normal).raw, '8px');
      assert.equal(cueRaw(css.longhand(indicator, 'box-shadow', normal)), 'inset 0 1px 0 rgba(255,255,255,.24),0 2px 5px -3px rgba(0,0,0,.42)');
      assert.equal(css.longhand(selectedTab, 'height', normal).raw, '34px');
      assert.equal(css.longhand(selectedTab, 'min-height', normal).raw, '34px');
      assert.equal(css.longhand(selectedTab, 'border-radius', normal).raw, '8px');
      assert.equal(css.longhand(selectedTab, 'border-radius', normal).important, true);
      assert.equal(cueRaw(css.longhand(idleTab, 'color', normal)), 'var(--dsw-alias-label-secondary)');
      assert.equal(css.longhand(idleTab, 'color', normal).important, true);
      assert.equal(cueRaw(css.longhand(selectedTab, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(css.longhand(selectedTab, 'color', normal).important, true);
      assert.equal(css.longhand(selectedTab, 'font-weight', normal).raw, '500');
      assert.equal(css.longhand(selectedTab, 'font-weight', normal).important, true);
      assert.equal(css.longhand(idleTab, 'font-weight', normal).raw, '500');
      assert.equal(css.longhand(idleTab, 'font-weight', normal).important, false);
      const tabHover = css.longhand(idleTab, 'background', hover);
      assert.equal(cueRaw(tabHover), 'rgba(var(--gg-neu-hi),.18)', `${scheme}/${tint}: unselected hover wash`);
      assert.equal(cueResolved(tabHover), `rgba(${ramp.hi.join(', ')},.18)`);
      assert.equal(cueRaw(css.longhand(selectedTab, 'background', hover)), '', `${scheme}/${tint}: selected tab does not receive unselected hover wash`);
      // EOF opaque tabs, pill and selected-state contrast preserved.
      for (const [el, expectedBg, expectedBorder] of [[pageList, 'rgb(var(--gg-neu-lo))', 'rgb(var(--gg-neu-mid))'], [indicator, 'rgb(var(--gg-neu-hi))', 'rgb(var(--gg-neu-hi))']]) {
        const opaque = css.longhand(el, 'background', reduce);
        assert.equal(opaque.important, true);
        assert.equal(cueRaw(opaque), expectedBg);
        assert.equal(cueRaw(css.longhand(el, 'border-color', reduce)), expectedBorder);
        assert.equal(cueRaw(css.longhand(el, 'box-shadow', reduce)), 'none');
      }
      assert.equal(cueResolved(css.longhand(pageList, 'background', reduce)), `rgb(${ramp.lo.join(', ')})`);
      assert.equal(cueResolved(css.longhand(indicator, 'background', reduce)), `rgb(${ramp.hi.join(', ')})`);
      assert.equal(cueRaw(css.longhand(selectedTab, 'color', reduce)), 'var(--dsw-alias-label-primary)', 'selected ink survives opaque fallback');
      assert.equal(cueRaw(css.longhand(idleTab, 'color', reduce)), 'var(--dsw-alias-label-secondary)', 'secondary ink survives opaque fallback');

      // Add plugin split dropdown: primary and chevron share one neutral face and one primary ink.
      const addGroup = append(doc.body, h('div', { classes: [hostClass('plugins_page', 'add_group')] }));
      const primary = append(addGroup, h('button', { classes: [hostClass('plugins_page', 'add_primary')] }));
      const chevron = append(addGroup, h('button', { classes: [hostClass('plugins_page', 'add_more')] }));
      assert.equal(cueRaw(css.longhand(addGroup, 'display', normal)), 'inline-flex');
      assert.equal(cueRaw(css.longhand(addGroup, 'align-items', normal)), 'stretch');
      assert.equal(css.longhand(addGroup, 'gap', normal).raw, '0');
      for (const [label, half] of [['primary', primary], ['chevron', chevron]]) {
        for (const prop of ['background', 'background-image']) {
          const fillWinner = css.longhand(half, prop, normal);
          assert.equal(cueRaw(fillWinner), 'var(--gg-s2-fill-hover)', `${scheme}/${tint}/${label}: shared split-button fill (${prop})`);
          assert.equal(fillWinner.important, true);
          assert.ok(cueResolved(fillWinner).includes(`rgba(${ramp.hi.join(', ')}`), `${scheme}/${tint}/${label}: frosted face uses tint-aware hi ramp`);
        }
        assert.equal(css.longhand(half, 'height', normal).raw, '32px');
        assert.equal(css.longhand(half, 'min-height', normal).raw, '32px');
        assert.equal(cueRaw(css.longhand(half, 'border', normal)), '1px solid var(--gg-s2-border)');
        assert.equal(cueRaw(css.longhand(half, 'color', normal)), 'var(--dsw-alias-label-primary)', `${scheme}/${tint}/${label}: both halves primary ink`);
        assert.equal(css.longhand(half, 'color', normal).important, true);
        assert.equal(cueRaw(css.longhand(half, 'text-shadow', normal)), 'none');
        assert.equal(cueRaw(css.longhand(half, 'font-weight', normal)), '500');
        assert.ok(cueResolved(css.longhand(half, 'box-shadow', normal)).includes(dark ? 'rgba(255, 255, 255, 0.135)' : 'rgba(238, 245, 251, 0.38)'), `${scheme}/${tint}/${label}: shared neutral top lip`);
      }
      assert.equal(css.longhand(primary, 'padding', normal).raw, '0 12px');
      assert.equal(css.longhand(primary, 'border-radius', normal).raw, '10px 0 0 10px');
      assert.equal(css.longhand(primary, 'border-right', normal).raw, '0');
      assert.equal(css.longhand(chevron, 'width', normal).raw, '32px');
      assert.equal(css.longhand(chevron, 'min-width', normal).raw, '32px');
      assert.equal(css.longhand(chevron, 'padding', normal).raw, '0');
      assert.equal(css.longhand(chevron, 'border-radius', normal).raw, '0 10px 10px 0');
      assert.equal(cueRaw(css.longhand(chevron, 'border-left', normal)), '1px solid var(--gg-s2-border)');
      assert.ok(cueResolved(css.longhand(chevron, 'border-left', normal)).includes(`rgba(${(dark ? ramp.hi : ramp.lo).join(', ')}, ${dark ? '0.36' : '0.58'})`), `${scheme}/${tint}: divider uses same S2 border ramp`);
      for (const [label, half] of [['primary', primary], ['chevron', chevron]]) {
        const hoverBg = css.longhand(half, 'background', hover);
        assert.equal(cueRaw(hoverBg), 'var(--gg-s3-fill)', `${scheme}/${tint}/${label}: shared hover face`);
        assert.ok(cueResolved(hoverBg).includes(`rgba(${ramp.hi.join(', ')}`), `${scheme}/${tint}/${label}: hover fill follows ramp`);
        assert.equal(cueRaw(css.longhand(half, 'background-image', hover)), 'var(--gg-s3-fill)');
        const hoverBorder = css.longhand(half, 'border-color', hover);
        assert.equal(cueRaw(hoverBorder), 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 42%,var(--gg-s2-border))');
        assert.ok(/42%/.test(cueResolved(hoverBorder)), `${scheme}/${tint}/${label}: accent hover rim stays 42% mix`);
        assert.equal(cueRaw(css.longhand(half, 'color', hover)), 'var(--dsw-alias-label-primary)');
      }
      const primaryOutline = css.longhand(primary, 'outline', focus);
      assert.equal(cueRaw(primaryOutline), '2px solid var(--gg-accent-focus,var(--gg-accent-mid))');
      assert.equal(primaryOutline.important, true);
      assert.equal(css.longhand(primary, 'outline-offset', focus).raw, '2px');
      const chevOutline = css.longhand(chevron, 'outline', focus);
      assert.equal(cueRaw(chevOutline), '2px solid var(--gg-accent-focus,var(--gg-accent-mid))');
      assert.equal(chevOutline.important, true);
      assert.equal(css.longhand(chevron, 'outline-offset', focus).raw, '2px');
      // EOF opaque split halves retain the divider/radii and primary ink.
      for (const half of [primary, chevron]) {
        const opaque = css.longhand(half, 'background', reduce);
        assert.equal(opaque.important, true);
        assert.equal(cueRaw(opaque), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))');
        assert.equal(cueResolved(opaque), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
        assert.equal(cueRaw(css.longhand(half, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
        assert.equal(cueRaw(css.longhand(half, 'box-shadow', reduce)), 'none');
        assert.equal(cueRaw(css.longhand(half, 'color', reduce)), 'var(--dsw-alias-label-primary)');
      }
    }
  }
});

test('v2.2.8 visual cohesion', 'Code review search, result lists/cards, notices and action buttons use tint-aware glass with accessible primary ink, outlined hover/focus, then opaque neutral solids under OS reduce', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      const dark = scheme === 'dark';
      const doc = makeDocument({ scheme });
      applyRamp(doc, scheme, tint);
      const normal = { media: MEDIA_NORMAL };
      const reduce = { media: MEDIA_REDUCE };
      const sel = (name) => hostClass('review_page', name);
      const search = append(doc.body, h('div', { classes: [sel('search')] }));
      const directInput = append(search, h('input'));
      const inputWrap = append(search, h('div', { classes: [hostClass('native_controls', 'input_wrap')] }));
      const wrappedInput = append(inputWrap, h('input'));
      const list = append(doc.body, h('div', { classes: [sel('list')] }));
      const item = append(list, h('div', { classes: [sel('item')] }));
      const compact = append(list, h('div', { classes: [sel('compact_item')] }));
      const selectedItem = append(list, h('div', { classes: [sel('item')], attrs: { 'aria-selected': 'true' } }));
      const notices = append(doc.body, h('div', { classes: [sel('notices')] }));
      const notice = append(notices, h('div', { classes: [sel('notice')] }));
      const noticeActions = append(notice, h('div', { classes: [sel('notice_actions')] }));
      const noticeButton = append(noticeActions, h('button'));
      const noticeRoleButton = append(noticeActions, h('span', { attrs: { role: 'button' } }));
      const noticesButton = append(notices, h('button'));
      const actions = append(doc.body, h('div', { classes: [sel('actions')] }));
      const actionButton = append(actions, h('button'));
      const actionRoleButton = append(actions, h('div', { attrs: { role: 'button' } }));
      const ready = append(doc.body, h('button', { classes: [sel('ready_action')] }));
      // Only the native wrapper paints the recessed neutral well. Inner inputs are paint-free so
      // they cannot stack a second dark/opaque fill or square native border over the rounded frame.
      const wrapBg = css.longhand(inputWrap, 'background-color', normal);
      assert.equal(wrapBg.important, true);
      assert.equal(cueRaw(wrapBg), 'rgba(var(--gg-neu-lo),.36)', `${scheme}/${tint}: outer wrapper owns recessed well fill`);
      assert.equal(cueResolved(wrapBg), `rgba(${ramp.lo.join(', ')},.36)`);
      assert.equal(cueRaw(css.longhand(inputWrap, 'border-color', normal)), 'rgba(var(--gg-neu-hi),.28)');
      assert.equal(css.longhand(inputWrap, 'border-radius', normal).raw, '10px');
      assert.equal(css.longhand(inputWrap, 'border-radius', normal).important, true);
      assert.equal(cueRaw(css.longhand(inputWrap, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(inputWrap, 'text-shadow', normal)), 'none');
      assert.equal(cueRaw(css.longhand(inputWrap, 'box-shadow', normal)), dark
        ? 'inset 0 1px 2px rgba(0,0,0,.22),inset 0 0 0 .5px rgba(var(--gg-neu-hi),.14)'
        : 'inset 0 1px 2px rgba(0,0,0,.10),inset 0 0 0 .5px rgba(var(--gg-neu-hi),.24)');
      for (const [label, input] of [['direct input', directInput], ['wrapped input', wrappedInput]]) {
        for (const prop of ['background', 'background-color']) {
          const clear = css.longhand(input, prop, normal);
          assert.equal(cueRaw(clear), 'transparent', `${scheme}/${tint}/${label}: inner ${prop} must stay transparent`);
          assert.equal(clear.important, true);
        }
        assert.equal(cueRaw(css.longhand(input, 'background-image', normal)), 'none');
        for (const [prop, expected] of [['border', '0'], ['border-radius', '0'], ['box-shadow', 'none'], ['outline', 'none']]) {
          const cleared = css.longhand(input, prop, normal);
          assert.equal(cueRaw(cleared), expected, `${scheme}/${tint}/${label}: inner ${prop} cleared`);
          assert.equal(cleared.important, true);
        }
        assert.equal(cueRaw(css.longhand(input, 'color', normal)), 'var(--dsw-alias-label-primary)');
        assert.equal(cueRaw(css.longhand(input, 'text-shadow', normal)), 'none');
      }
      const focused = css.longhand(inputWrap, 'border-color', { media: MEDIA_NORMAL, states: new Set(['focus-within']) });
      assert.equal(cueRaw(focused), 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 56%,rgba(var(--gg-neu-hi),.36))', `${scheme}/${tint}: wrapper owns focus accent rim`);
      assert.equal(focused.important, true);
      assert.equal(cueRaw(css.longhand(inputWrap, 'outline', { media: MEDIA_NORMAL, states: new Set(['focus-within']) })), 'none');
      assert.equal(cueRaw(css.longhand(directInput, 'border', { media: MEDIA_NORMAL, states: new Set(['focus']) })), '0', `${scheme}/${tint}: focused inner input still paints no border`);
      assert.equal(cueRaw(css.longhand(directInput, 'background', { media: MEDIA_NORMAL, states: new Set(['focus']) })), 'transparent');
      // List container.
      const listBg = css.longhand(list, 'background', normal);
      assert.equal(listBg.important, true);
      assert.equal(cueRaw(listBg), 'rgba(var(--gg-neu-lo),.20)');
      assert.equal(cueResolved(listBg), `rgba(${ramp.lo.join(', ')},.20)`);
      assert.equal(cueRaw(css.longhand(list, 'border-color', normal)), 'rgba(var(--gg-neu-hi),.22)');
      assert.equal(css.longhand(list, 'border-radius', normal).raw, '12px');
      assert.equal(cueRaw(css.longhand(list, 'box-shadow', normal)), 'inset 0 1px 0 rgba(var(--gg-neu-hi),.16)');
      // Result cards, including compact representation.
      for (const [label, card] of [['item', item], ['compact item', compact]]) {
        const bg = css.longhand(card, 'background', normal);
        assert.equal(bg.important, true);
        assert.equal(cueRaw(bg), 'rgba(var(--gg-neu-hi),.09)', `${scheme}/${tint}/${label}: quiet glass card`);
        assert.equal(cueResolved(bg), `rgba(${ramp.hi.join(', ')},.09)`);
        assert.equal(cueRaw(css.longhand(card, 'border-color', normal)), 'rgba(var(--gg-neu-hi),.16)');
        assert.equal(css.longhand(card, 'border-radius', normal).raw, '10px');
        assert.equal(cueRaw(css.longhand(card, 'color', normal)), 'var(--dsw-alias-label-primary)');
        assert.equal(cueRaw(css.longhand(card, 'text-shadow', normal)), 'none');
        assert.ok(!/--gg-accent/.test(cueRaw(bg) + cueRaw(css.longhand(card, 'border-color', normal))), `${scheme}/${tint}/${label}: resting card remains neutral`);
      }
      // Hover / focus-within / selected share the tinted raised wash with a fine gemstone rim.
      for (const [label, card, states] of [['item hover', item, new Set(['hover'])], ['item focus-within', item, new Set(['focus-within'])], ['item selected', selectedItem, null]]) {
        const env = states ? { media: MEDIA_NORMAL, states } : normal;
        const bg = css.longhand(card, 'background', env);
        assert.equal(bg.important, true);
        assert.equal(cueRaw(bg), 'rgba(var(--gg-neu-hi),.20)', `${scheme}/${tint}/${label}: raised card wash`);
        assert.equal(cueResolved(bg), `rgba(${ramp.hi.join(', ')},.20)`);
        const border = css.longhand(card, 'border-color', env);
        assert.equal(cueRaw(border), 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 34%,rgba(var(--gg-neu-hi),.36))', `${scheme}/${tint}/${label}: gemstone-tinted responsive rim`);
        assert.ok(cueResolved(border).includes(`rgba(${ramp.hi.join(', ')},.36)`), `${scheme}/${tint}/${label}: rim keeps tint-aware neutral base`);
        assert.ok(/34%/.test(cueResolved(border)), `${scheme}/${tint}/${label}: accent is a fine 34% mix`);
      }
      // Notices: frosted neutral gradient, mode-specific stronger light face.
      const noticeBg = css.longhand(notice, 'background', normal);
      assert.equal(noticeBg.important, true);
      assert.equal(cueRaw(noticeBg), dark
        ? 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.24),rgba(var(--gg-neu-lo),.18))'
        : 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.58),rgba(var(--gg-neu-lo),.24))');
      assert.ok(cueResolved(noticeBg).includes(`rgba(${ramp.hi.join(', ')},${dark ? '.24' : '.58'})`), `${scheme}/${tint}: notice high stop`);
      assert.ok(cueResolved(noticeBg).includes(`rgba(${ramp.lo.join(', ')},${dark ? '.18' : '.24'})`), `${scheme}/${tint}: notice low stop`);
      assert.equal(cueRaw(css.longhand(notice, 'border-color', normal)), dark ? 'rgba(var(--gg-neu-hi),.30)' : 'rgba(var(--gg-neu-lo),.42)');
      assert.equal(css.longhand(notice, 'border-radius', normal).raw, '10px');
      assert.equal(cueRaw(css.longhand(notice, 'box-shadow', normal)), dark ? 'inset 0 1px 0 rgba(255,255,255,.14)' : 'inset 0 1px 0 rgba(255,255,255,.56)');
      assert.equal(cueRaw(css.longhand(notice, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(notice, 'text-shadow', normal)), 'none');
      // Action buttons: notice actions button, general actions button and standalone ready action share S2 frosted fill/primary ink.
      const reviewButtons = [['notice action', noticeButton], ['notice role=button', noticeRoleButton], ['notices button', noticesButton], ['actions button', actionButton], ['actions role=button', actionRoleButton], ['ready action', ready]];
      for (const [label, button] of reviewButtons) {
        for (const prop of ['background', 'background-image']) {
          const fillWinner = css.longhand(button, prop, normal);
          assert.equal(fillWinner.important, true);
          assert.equal(cueRaw(fillWinner), 'var(--gg-s2-fill-hover)', `${scheme}/${tint}/${label}: S2 frosted button face (${prop})`);
          assert.ok(cueResolved(fillWinner).includes(`rgba(${ramp.hi.join(', ')}`), `${scheme}/${tint}/${label}: button face follows tint ramp`);
          assert.ok(!/(?:24, 33, 47|18, 27, 40|20, 30, 44|8, 12, 19|16, 24, 36)/.test(cueResolved(fillWinner)), `${scheme}/${tint}/${label}: no retired navy in button fill (${cueResolved(fillWinner)})`);
        }
        assert.equal(cueRaw(css.longhand(button, 'border-color', normal)), 'var(--gg-s2-border)');
        assert.ok(!/navy|--gg-accent/.test(cueRaw(css.longhand(button, 'border-color', normal))), `${scheme}/${tint}/${label}: resting button border neutral S2`);
        assert.equal(cueRaw(css.longhand(button, 'box-shadow', normal)), 'inset 0 1px 0 var(--gg-s2-hairline)');
        assert.equal(css.longhand(button, 'border-radius', normal).raw, '9px');
        assert.equal(cueRaw(css.longhand(button, 'color', normal)), 'var(--dsw-alias-label-primary)', `${scheme}/${tint}/${label}: primary ink contrast`);
        assert.equal(css.longhand(button, 'color', normal).important, true);
        assert.equal(cueRaw(css.longhand(button, 'text-shadow', normal)), 'none');
        assert.equal(cueRaw(css.longhand(button, 'font-size', normal)), '12px');
        assert.equal(cueRaw(css.longhand(button, 'font-weight', normal)), '500');
      }
      const buttonHover = css.longhand(actionButton, 'background', { media: MEDIA_NORMAL, states: new Set(['hover']) });
      assert.equal(buttonHover.important, true);
      assert.equal(cueRaw(buttonHover), 'var(--gg-s3-fill)', `${scheme}/${tint}: action hover raises to S3`);
      assert.equal(cueRaw(css.longhand(actionButton, 'background-image', { media: MEDIA_NORMAL, states: new Set(['hover']) })), 'var(--gg-s3-fill)');
      assert.equal(cueRaw(css.longhand(actionButton, 'border-color', { media: MEDIA_NORMAL, states: new Set(['hover']) })), 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 42%,var(--gg-s2-border))');
      assert.equal(cueRaw(css.longhand(ready, 'background', { media: MEDIA_NORMAL, states: new Set(['focus-visible']) })), 'var(--gg-s3-fill)', 'ready action focus-visible shares accent hover');
      assert.equal(cueRaw(css.longhand(ready, 'color', { media: MEDIA_NORMAL, states: new Set(['hover']) })), 'var(--dsw-alias-label-primary)');
      // EOF reduced transparency: opaque neutral wells/cards/notices and frosted buttons remain readable.
      const opaqueWrap = css.longhand(inputWrap, 'background', reduce);
      assert.equal(opaqueWrap.important, true);
      assert.equal(cueRaw(opaqueWrap), 'rgb(var(--gg-neu-lo))', `${scheme}/${tint}: opaque EOF fill stays on wrapper only`);
      assert.equal(cueResolved(opaqueWrap), `rgb(${ramp.lo.join(', ')})`);
      assert.equal(cueRaw(css.longhand(inputWrap, 'border-color', reduce)), 'rgb(var(--gg-neu-hi))');
      assert.equal(cueRaw(css.longhand(inputWrap, 'box-shadow', reduce)), 'none');
      for (const input of [directInput, wrappedInput]) {
        assert.equal(cueRaw(css.longhand(input, 'background', reduce)), 'transparent', `${scheme}/${tint}: opaque EOF never paints inner input`);
        assert.equal(cueRaw(css.longhand(input, 'border', reduce)), '0');
        assert.equal(cueRaw(css.longhand(input, 'box-shadow', reduce)), 'none');
      }
      for (const [label, card] of [['list', list], ['item', item], ['compact item', compact], ['notice', notice]]) {
        const opaque = css.longhand(card, 'background', reduce);
        assert.equal(opaque.important, true);
        assert.equal(cueRaw(opaque), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}/${label}: opaque EOF card`);
        assert.equal(cueResolved(opaque), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
        assert.equal(cueRaw(css.longhand(card, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
        assert.equal(cueRaw(css.longhand(card, 'box-shadow', reduce)), 'none');
      }
      for (const card of [item, selectedItem]) {
        const raised = css.longhand(card, 'background', { media: MEDIA_REDUCE, states: new Set(['hover']) });
        assert.equal(raised.important, true);
        assert.equal(cueRaw(raised), 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}: hover/selected opaque raised tone`);
        assert.equal(cueResolved(raised), `rgb(${ramp.hi.join(', ')})`);
        assert.equal(cueRaw(css.longhand(card, 'border-color', { media: MEDIA_REDUCE, states: new Set(['hover']) })), 'rgb(var(--gg-neu-hi))');
      }
      for (const [, button] of reviewButtons) {
        const opaque = css.longhand(button, 'background', reduce);
        assert.equal(opaque.important, true);
        assert.equal(cueRaw(opaque), 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}: opaque button face`);
        assert.equal(cueResolved(opaque), `rgb(${ramp.hi.join(', ')})`);
        assert.equal(cueRaw(css.longhand(button, 'border-color', reduce)), 'rgb(var(--gg-neu-lo))');
        assert.equal(cueRaw(css.longhand(button, 'box-shadow', reduce)), 'none');
        assert.equal(cueRaw(css.longhand(button, 'color', reduce)), 'var(--dsw-alias-label-primary)', 'primary ink remains under reduce');
      }
    }
  }
});

test('v2.2.8 visual cohesion', 'dead CSS removed without touching diff or non-Pwsh tools; v2.2.8 recipes use only registered aliases and evidence-based absence guards stay executable', () => {
  // The expanded final stylesheet is free of retired declarations that had no runtime consumer.
  const gone = [
    '--gg-accent-menu-bg', '--gg-accent-menu-shadow', '--gg-alpha-soft', '--gg-alpha-glass',
    '--gg-status-error-rgb', '--gg-status-error-ink', '--gg-titlebar-solid', '--gg-pane-border',
    '--gg-card-flat', '--gg-depth-well-lip',
    'body[data-ds-dark-theme]:has(style[data-get-glass-active]) [data-shortcut-modal="settings"]',
    'body:not([data-ds-dark-theme]):has(style[data-get-glass-active]) [data-shortcut-modal="settings"]',
    'html[data-gg-backdrop="active"] body[data-ds-dark-theme]:has(style[data-get-glass-active]) [data-shortcut-modal="settings"]',
    'rgba(18, 27, 40, 0.985)', 'rgba(18, 27, 40, 0.88)', 'rgba(188, 197, 207, 0.86)',
  ];
  for (const token of gone) {
    assert.ok(!expandedCss.includes(token), `retired dead CSS removed: ${token}`);
    assert.ok(!rawCss.includes(token), `retired dead CSS also absent from canonical source: ${token}`);
  }
  assert.ok(!expandedCss.includes('body:has(style[data-get-glass-active])'), 'legacy foreground-dependent Settings :has gates are gone');
assert.equal((stripCssComments(expandedCss).match(/:has\(/g) || []).length, 61, 'v2.2.10 removes nineteen :has occurrences while keeping one density guard, well below the <=80 ceiling');
  // Registry groups added for native surfaces; raw CSS may only reference registry aliases.
  assert.deepEqual(Object.keys(HOST_SELECTORS.automation_tasks).sort(), ['create_group', 'create_more', 'create_primary', 'header_action', 'page', 'recommendation', 'tile']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.plugins_page).sort(), ['add_group', 'add_more', 'add_primary', 'page_bar', 'page_tab_list', 'toolbar_label']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.native_controls).sort(), ['input_wrap', 'segmented_indicator', 'segmented_tab', 'segmented_tabs']);
  assert.equal(Object.keys(HOST_SELECTORS.review_page).length, 12);
  assert.deepEqual(Object.keys(HOST_SELECTORS.context_injection).sort(), ['row', 'row_body', 'row_chevron', 'row_summary']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.process_rows).sort(), ['group_body', 'group_root', 'group_title', 'turn_process_root']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.floating_chat).sort(), ['scroll_to_bottom']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.turn_trigger).sort(), ['body', 'content', 'header', 'root', 'title']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.reasoning_row).sort(), ['header', 'root', 'row', 'summary', 'think_body', 'title']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.tool_details).sort(), ['caption', 'list', 'root']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.code_block).sort(), ['copy_button']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.selection_bar).sort(), ['action', 'bar']);
  assert.deepEqual(Object.keys(HOST_SELECTORS.modal).sort(), ['body', 'close', 'content', 'description', 'dialog', 'footer', 'header', 'mask', 'root', 'title', 'warning', 'warning_icon']);
  assert.equal(HOST_SELECTORS.review_page.search, '_acXkG_search'); assert.equal(HOST_SELECTORS.review_page.ready_action, '_acXkG_readyAction');
  assert.equal(HOST_SELECTORS.plugins_page.add_more, 'V7pFBG_addMore'); assert.equal(HOST_SELECTORS.native_controls.input_wrap, 'dqzJAG_wrap');
  for (const cls of ['olCj9W_page', 'olCj9W_tile', 'olCj9W_createGroup', 'olCj9W_createPrimary', 'olCj9W_createMore', 'olCj9W_headerAction', 'V7pFBG_pageBar', 'V7pFBG_pageTabList', 'V7pFBG_addPrimary', 'V7pFBG_addMore', '_095geW_tabs', '_095geW_indicator', '_095geW_tab', 'dqzJAG_wrap', '_acXkG_search', '_acXkG_list', '_acXkG_item', '_acXkG_compactItem', '_acXkG_notice', '_acXkG_noticeActions', '_acXkG_actions', '_acXkG_readyAction', 'iFrn8G_body', 'hE4tRW_root', 'BE0jCW_root', 'BE0jCW_title', 'BE0jCW_body', 'V4vHZW_toBottom', 'hSzSIW_root', 'hSzSIW_header', 'hSzSIW_title', 'hSzSIW_body', 'hSzSIW_content', 'VJlF5q_root', 'VJlF5q_row', 'WnIAvG_header', '_1h1PMq_root', 'AhNOcG_copyButton', 'YktDMq_copyButton', 'U4oBDW_bar', 'U4oBDW_action', 'YND1Ca_dialog', 'YND1Ca_title', 'YND1Ca_description', 'YND1Ca_body', 'YND1Ca_content', 'YND1Ca_close', 'YND1Ca_footer', 'YND1Ca_warning', 'YND1Ca_warningIcon']) {
    assert.ok(expandedCss.includes(cls), `expanded production CSS carries registry-backed class ${cls}`);
  }
  // Scope audit of the new code/Pwsh recipe: only these timeline_tools aliases are referenced.
  const codeStart = rawCss.indexOf('v2.2.8 — code & Pwsh material cohesion.');
  const nativeStart = rawCss.indexOf('v2.2.8 — Automation / Plugins / Code review native-surface cohesion.');
  assert.ok(codeStart > 0 && nativeStart > codeStart);
  const codeSlice = rawCss.slice(codeStart, nativeStart);
  const touched = new Set([...codeSlice.matchAll(/__GG_HOST_([a-z0-9_]+)__/g)].map((match) => match[1]));
  assert.deepEqual([...touched].sort(), ['timeline_tools_block_4', 'timeline_tools_command', 'timeline_tools_header_2', 'timeline_tools_markdown', 'timeline_tools_output']);
  const nativeEnd = rawCss.indexOf('v2.2.10 — queued prompts belong to the island, not behind it.', nativeStart);
  assert.ok(nativeEnd > nativeStart);
  const nativeSlice = rawCss.slice(nativeStart, nativeEnd);
  const nativeGroupNames = ['automation_tasks', 'code_block', 'context_injection', 'floating_chat', 'modal', 'native_controls', 'plugins_page', 'process_rows', 'reasoning_row', 'review_page', 'selection_bar', 'shell', 'timeline_tools', 'tool_details', 'turn_trigger'];
  const nativeGroups = new Set([...nativeSlice.matchAll(/__GG_HOST_([a-z_]+?)__/g)].map((match) => nativeGroupNames.find((group) => match[1].startsWith(`${group}_`)) || match[1]));
  assert.deepEqual([...nativeGroups].sort(), ['automation_tasks', 'code_block', 'context_injection', 'floating_chat', 'modal', 'native_controls', 'plugins_page', 'process_rows', 'reasoning_row', 'review_page', 'selection_bar', 'shell', 'timeline_tools', 'tool_details', 'turn_trigger']);
  assert.ok(!/_0cITKW_|_diff-|gg-diff/.test(nativeSlice), 'new native recipes do not reach diff modules; Pwsh/copy references are explicit timeline_tools action/item/copy aliases');
  // Executable diff guard: additions/deletions keep their emerald/crimson glass and gutter inks in normal and reduce.
  const doc = makeDocument({ scheme: 'dark' });
  applyRamp(doc, 'dark', 'neutral');
  const add = append(doc.body, h('div', { classes: [hostClass('timeline_tools', 'add_2')] }));
  const del = append(doc.body, h('div', { classes: [hostClass('timeline_tools', 'del_2')] }));
  const addNumber = append(add, h('span', { classes: [hostClass('timeline_tools', 'number')] }));
  const delNumber = append(del, h('span', { classes: [hostClass('timeline_tools', 'number')] }));
  for (const env of [{ media: MEDIA_NORMAL }, { media: MEDIA_REDUCE }]) {
    const addBg = css.longhand(add, 'background', env);
    assert.equal(addBg.important, true); assert.equal(cueRaw(addBg), 'var(--gg-diff-add-bg)', 'diff add keeps its own emerald token');
    assert.ok(cueRaw(css.longhand(add, 'box-shadow', env)).includes('--gg-diff-add-marker'), 'diff add keeps its marker inset');
    const delBg = css.longhand(del, 'background', env);
    assert.equal(delBg.important, true); assert.equal(cueRaw(delBg), 'var(--gg-diff-del-bg)', 'diff del keeps its own crimson token');
    assert.ok(cueRaw(css.longhand(del, 'box-shadow', env)).includes('--gg-diff-del-marker'), 'diff del keeps its marker inset');
    for (const [number, token] of [[addNumber, 'var(--gg-diff-add-ink, var(--diff-marker))'], [delNumber, 'var(--gg-diff-del-ink, var(--diff-marker))']]) {
      assert.equal(cueRaw(css.longhand(number, 'background-color', env)), 'var(--diff-gutter-fill)', 'diff gutter number still paints its own gutter fill');
      assert.equal(cueRaw(css.longhand(number, 'color', env)), token, 'diff gutter ink stays green/red, not neutral Pwsh ink');
    }
    for (const winner of [addBg, delBg, css.longhand(add, 'box-shadow', env), css.longhand(del, 'box-shadow', env)]) {
      assert.ok(!/pwsh|settings-sheen|gg-neu-hi/.test(winner.selector || ''), 'diff winner is never a v2.2.8 neutral recipe');
    }
  }
  // Other tool/code/terminal cards keep their existing recipes; the neutral Pwsh well is not leaked onto them.
  for (const name of ['card', 'card_2', 'card_3', 'block', 'block_2', 'block_3', 'block_5', 'block_6', 'header', 'header_3', 'header_4']) {
    const el = append(doc.body, h('div', { classes: [hostClass('timeline_tools', name)] }));
    for (const prop of ['background', 'border-color', 'box-shadow']) {
      const winner = css.longhand(el, prop, { media: MEDIA_NORMAL });
      const raw = cueRaw(winner);
      assert.ok(!raw.includes('--gg-pwsh-rim') && !raw.includes('rgba(var(--gg-neu-hi), 0.14) 0%') && !raw.includes('rgba(var(--gg-neu-hi), 0.18), rgba(var(--gg-neu-hi), 0.08)'), `${name}.${prop}: not restyled by Pwsh recipe (${raw})`);
    }
  }
});

test('v2.2.8 visual cohesion', 'final correction pass: Context injection rows are recessive glass with opaque reduce; Plugins page-bar veils never paint a Light banner; Automation Light/EOF page washes stay neutral; Completed/Analysis process rows rest transparent and only gain rounded glass on hover or focus-visible', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      const dark = scheme === 'dark';
      const doc = makeDocument({ scheme });
      applyRamp(doc, scheme, tint);
      const normal = { media: MEDIA_NORMAL };
      const reduce = { media: MEDIA_REDUCE };

      // Native desktop theme uses a hover-capable pointer; this activates the generic ghost-trigger
      // quarantine @media (hover:hover) layer that process rows must be explicitly excluded from.
      const desktop = { media: { ...MEDIA_NORMAL, hover: 'hover' } };
      const desktopReduce = { media: { ...MEDIA_REDUCE, hover: 'hover' } };

      // 3. Context injection expanded row body: standard dense assistant/Think material, never navy.
      const injected = append(doc.body, h('div', { classes: [hostClass('context_injection', 'row_body')] }));
      const injectBg = css.longhand(injected, 'background', normal);
      assert.equal(injectBg.important, true);
      assert.equal(cueRaw(injectBg), 'var(--gg-assistant-bg)', `${scheme}/${tint}: context injection consumes neutral assistant material`);
      assert.ok(cueResolved(injectBg).includes(`rgba(${ramp.hi.join(', ')}, calc(`), `${scheme}/${tint}: context injection gradient follows hi ramp`);
      assert.ok(!/(?:24, 33, 47|18, 27, 40|20, 30, 44|8, 12, 19|16, 24, 36)/.test(cueResolved(injectBg)), `${scheme}/${tint}: context injection has no navy cast (${cueResolved(injectBg)})`);
      assert.equal(cueRaw(css.longhand(injected, 'border', normal)), '1px solid var(--gg-assistant-border)');
      assert.equal(cueRaw(css.longhand(injected, 'box-shadow', normal)), 'var(--gg-assistant-shadow)');
      assert.equal(css.longhand(injected, 'border-radius', normal).raw, '18px');
      assert.equal(css.longhand(injected, 'border-radius', normal).important, true);
      assert.equal(cueRaw(css.longhand(injected, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(injected, 'text-shadow', normal)), 'none');
      const injectOpaque = css.longhand(injected, 'background', reduce);
      assert.equal(injectOpaque.important, true);
      assert.equal(cueRaw(injectOpaque), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}: context glass opaque EOF`);
      assert.equal(cueResolved(injectOpaque), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
      assert.equal(cueRaw(css.longhand(injected, 'background-image', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(injected, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(injected, 'box-shadow', reduce)), 'none');

      // 4. Plugins page bar: no native opaque white veil in Light (or Dark) normal; only EOF ::before is opaque neutral.
      const pageBar = append(doc.body, h('div', { classes: [hostClass('plugins_page', 'page_bar')] }));
      for (const pseudo of ['::before', '::after']) {
        for (const prop of ['background', 'background-image', 'border-color', 'box-shadow']) {
          const clear = css.longhand(pageBar, prop, normal, pseudo);
          const expected = prop === 'background-image' ? 'none' : prop === 'box-shadow' ? 'none' : 'transparent';
          assert.equal(cueRaw(clear), expected, `${scheme}/${tint}/pageBar/${pseudo}/${prop}: veil transparent, never opaque white banner`);
          assert.equal(clear.important, true);
        }
      }
      const veilBefore = css.longhand(pageBar, 'background', reduce, '::before');
      assert.equal(veilBefore.important, true);
      assert.equal(cueRaw(veilBefore), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}: only reduced EOF page-bar cover uses opaque neutral`);
      assert.equal(cueResolved(veilBefore), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
      assert.equal(cueRaw(css.longhand(pageBar, 'background-image', reduce, '::before')), 'none');
      assert.equal(cueRaw(css.longhand(pageBar, 'background', reduce, '::after')), 'transparent', `${scheme}/${tint}: trailing veil remains clear under reduce`);

      // 5. Automation page: keep native Dark base; Light wash is restrained neutral translucent; EOF opaque.
      const automationPage = append(doc.body, h('div', { classes: [hostClass('automation_tasks', 'page')] }));
      const autoNormal = css.longhand(automationPage, 'background', normal);
      if (dark) {
        assert.equal(autoNormal.raw, null, `${scheme}/${tint}: Dark native Automation page base is intentionally not overridden`);
        assert.equal(css.longhand(automationPage, 'background-image', normal).raw, null);
      } else {
        assert.equal(autoNormal.important, true);
        assert.equal(cueRaw(autoNormal), 'rgba(var(--gg-neu-hi),.24)', `${scheme}/${tint}: Light Automation page wash toned down, no opaque white veil`);
        assert.equal(cueResolved(autoNormal), `rgba(${ramp.hi.join(', ')},.24)`);
        assert.equal(cueRaw(css.longhand(automationPage, 'background-image', normal)), 'none');
        assert.equal(css.longhand(automationPage, 'background-image', normal).important, true);
      }
      const autoOpaque = css.longhand(automationPage, 'background', reduce);
      assert.equal(autoOpaque.important, true);
      assert.equal(cueRaw(autoOpaque), dark ? 'rgb(var(--gg-neu-lo))' : 'rgb(var(--gg-neu-mid))', `${scheme}/${tint}: Automation page opaque EOF fallback`);
      assert.equal(cueResolved(autoOpaque), `rgb(${(dark ? ramp.lo : ramp.mid).join(', ')})`);
      assert.equal(cueRaw(css.longhand(automationPage, 'background-image', reduce)), 'none');

      // 6. Completed turn root + Analysis group title: transparent/borderless resting rows; glass only on hover/focus-visible.
      const completed = append(doc.body, h('button', { classes: [hostClass('process_rows', 'turn_process_root')], attrs: { 'aria-expanded': 'true' } }));
      const analysis = append(doc.body, h('button', { classes: [hostClass('process_rows', 'group_title')], attrs: { 'aria-expanded': 'true' } }));
      const processRoot = append(doc.body, h('div', { classes: [hostClass('process_rows', 'group_root')] }));
      const processBody = append(doc.body, h('div', { classes: [hostClass('process_rows', 'group_body')] }));
      const restingRows = [['Completed root', completed], ['Analysis title', analysis], ['process group root', processRoot], ['process group body', processBody]];
      for (const [label, row] of restingRows) {
        for (const prop of ['background', 'background-color']) {
          const clear = css.longhand(row, prop, desktop);
          assert.equal(cueRaw(clear), 'transparent', `${scheme}/${tint}/${label}: resting row has no box fill (${prop})`);
          assert.equal(clear.important, true);
        }
        for (const [prop, expected] of [['background-image', 'none'], ['border', '0'], ['box-shadow', 'none'], ['text-shadow', 'none']]) {
          const clear = css.longhand(row, prop, desktop);
          assert.equal(cueRaw(clear), expected, `${scheme}/${tint}/${label}: resting ${prop} cleared`);
          assert.equal(clear.important, true);
        }
        assert.equal(cueRaw(css.longhand(row, 'color', desktop)), 'var(--dsw-alias-label-primary)');
      }
      assert.equal(css.longhand(completed, 'border-radius', desktop).raw, '9px');
      assert.equal(css.longhand(analysis, 'border-radius', desktop).raw, '9px');
      assert.equal((css.longhand(completed, 'background', desktop).selector || '').includes('process_rows_turn_process_root') || (css.longhand(completed, 'background', desktop).selector || '').includes(hostClass('process_rows', 'turn_process_root')), true, 'resting Completed winner is the process-row reset, never the ghost quarantine');
      for (const rowLabel of ['hover', 'focus-visible']) {
        const states = new Set([rowLabel]);
        const env = { media: desktop.media, states };
        for (const [label, row] of [['Completed root', completed], ['Analysis title', analysis]]) {
          const hoverBg = css.longhand(row, 'background', env);
          assert.equal(hoverBg.important, true, `${scheme}/${tint}/${label}/${rowLabel}: subtle glass fill`);
          assert.equal(cueRaw(hoverBg), dark ? 'rgba(var(--gg-neu-hi),.20)' : 'rgba(var(--gg-neu-lo),.14)', `${scheme}/${tint}/${label}/${rowLabel}: mode-specific glass wash`);
          assert.equal(cueResolved(hoverBg), `rgba(${(dark ? ramp.hi : ramp.lo).join(', ')},${dark ? '.20' : '.14'})`);
          assert.equal(css.longhand(row, 'border-radius', env).raw, '10px', `${scheme}/${tint}/${label}/${rowLabel}: rounded glass on interaction`);
          assert.equal(css.longhand(row, 'border-radius', env).important, true);
          const hoverShadow = css.longhand(row, 'box-shadow', env);
          assert.equal(hoverShadow.important, true);
          assert.equal(cueRaw(hoverShadow), dark
            ? 'inset 0 0 0 1px rgba(var(--gg-neu-hi),.24),inset 0 1px 0 rgba(255,255,255,.12)'
            : 'inset 0 0 0 1px rgba(var(--gg-neu-lo),.30),inset 0 1px 0 rgba(255,255,255,.48)', `${scheme}/${tint}/${label}/${rowLabel}: inset neutral rim + lip only`);
          assert.equal(cueResolved(hoverShadow), dark
            ? `inset 0 0 0 1px rgba(${ramp.hi.join(', ')},.24),inset 0 1px 0 rgba(255,255,255,.12)`
            : `inset 0 0 0 1px rgba(${ramp.lo.join(', ')},.30),inset 0 1px 0 rgba(255,255,255,.48)`);
          assert.equal(cueRaw(css.longhand(row, 'color', env)), 'var(--dsw-alias-label-primary)');
        }
        // Group wrappers/body are not interactive targets: they stay clear even while a sibling is hovered.
        for (const [label, row] of [['process group root', processRoot], ['process group body', processBody]]) {
          assert.equal(cueRaw(css.longhand(row, 'background', { media: desktop.media, states })), 'transparent', `${scheme}/${tint}/${label}: never gains interaction glass`);
        }
      }
      // EOF reduce: interaction glass becomes opaque neutral with solid neutral inset ring; resting rows stay clear.
      for (const [label, row] of [['Completed root', completed], ['Analysis title', analysis]]) {
        assert.equal(cueRaw(css.longhand(row, 'background', desktopReduce)), 'transparent', `${scheme}/${tint}/${label}: still transparent at rest under reduce`);
        for (const state of ['hover', 'focus-visible']) {
          const env = { media: desktopReduce.media, states: new Set([state]) };
          const solid = css.longhand(row, 'background', env);
          assert.equal(solid.important, true);
          assert.equal(cueRaw(solid), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}/${label}/${state}: solid neutral EOF interaction tone`);
          assert.equal(cueResolved(solid), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
          assert.equal(css.longhand(row, 'border-radius', env).raw, '10px');
          const ring = css.longhand(row, 'box-shadow', env);
          assert.equal(ring.important, true);
          assert.equal(cueRaw(ring), dark ? 'inset 0 0 0 1px rgb(var(--gg-neu-hi))' : 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
          assert.equal(cueResolved(ring), `inset 0 0 0 1px rgb(${(dark ? ramp.hi : ramp.lo).join(', ')})`);
          assert.equal(cueRaw(css.longhand(row, 'color', env)), 'var(--dsw-alias-label-primary)');
        }
      }
    }
  }
});

test('v2.2.8 visual cohesion', 'final polish pass: scroll-to-bottom neutral glass density/hover/opaque EOF; dense subagent completed card; Think-only transparent header and interaction-only row glass; Automation +New shared frosted halves with contrast and solid EOF', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      const dark = scheme === 'dark';
      const doc = makeDocument({ scheme });
      applyRamp(doc, scheme, tint);
      const normal = { media: MEDIA_NORMAL };
      const reduce = { media: MEDIA_REDUCE };
      const desktop = { media: { ...MEDIA_NORMAL, hover: 'hover' } };
      const desktopReduce = { media: { ...MEDIA_REDUCE, hover: 'hover' } };

      // 1. Floating chat scroll-to-bottom: dense neutral glass, accent-rimmed hover lift, opaque neutral EOF.
      const scroll = append(doc.body, h('button', { classes: [hostClass('floating_chat', 'scroll_to_bottom')] }));
      const scrollBg = css.longhand(scroll, 'background', normal);
      assert.equal(scrollBg.important, true);
      assert.equal(cueRaw(scrollBg), `rgba(var(--gg-neu-hi),${dark ? '.92' : '.90'})`);
      assert.equal(cueResolved(scrollBg), `rgba(${ramp.hi.join(', ')},${dark ? '.92' : '.90'})`);
      const scrollImage = css.longhand(scroll, 'background-image', normal);
      assert.equal(scrollImage.important, true);
      assert.equal(cueRaw(scrollImage), dark
        ? 'linear-gradient(180deg,rgba(255,255,255,.10),transparent 55%)'
        : 'linear-gradient(180deg,rgba(255,255,255,.34),transparent 60%)');
      const scrollRim = css.longhand(scroll, 'border-color', normal);
      assert.equal(scrollRim.important, true);
      assert.equal(cueRaw(scrollRim), dark ? 'color-mix(in srgb,rgb(var(--gg-neu-hi)) 74%,#ffffff)' : 'color-mix(in srgb,rgb(var(--gg-neu-lo)) 78%,#000000)');
      assert.equal(cueResolved(scrollRim), dark ? `color-mix(in srgb,rgb(${ramp.hi.join(', ')}) 74%,#ffffff)` : `color-mix(in srgb,rgb(${ramp.lo.join(', ')}) 78%,#000000)`);
      assert.equal(css.longhand(scroll, 'border-radius', normal).raw, '100px');
      assert.equal(css.longhand(scroll, 'border-radius', normal).important, true);
      const scrollShadow = css.longhand(scroll, 'box-shadow', normal);
      assert.equal(scrollShadow.important, true);
      assert.equal(cueRaw(scrollShadow), dark
        ? 'inset 0 1px 0 rgba(255,255,255,.20),0 8px 20px -14px rgba(0,0,0,.54)'
        : 'inset 0 1px 0 rgba(255,255,255,.62),0 8px 20px -14px rgba(0,0,0,.34)');
      assert.equal(cueRaw(css.longhand(scroll, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(css.longhand(scroll, 'color', normal).important, true);
      assert.equal(cueRaw(css.longhand(scroll, 'text-shadow', normal)), 'none');
      const scrollHoverEnv = { media: desktop.media, states: new Set(['hover']) };
      const scrollHoverBg = css.longhand(scroll, 'background', scrollHoverEnv);
      assert.equal(scrollHoverBg.important, true);
      assert.equal(cueRaw(scrollHoverBg), 'rgba(var(--gg-neu-hi),.98)', `${scheme}/${tint}: hover brightens/densifies neutral glass`);
      assert.equal(cueResolved(scrollHoverBg), `rgba(${ramp.hi.join(', ')},.98)`);
      const scrollHoverRim = css.longhand(scroll, 'border-color', scrollHoverEnv);
      assert.equal(scrollHoverRim.important, true);
      assert.equal(cueRaw(scrollHoverRim), 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 46%,rgba(var(--gg-neu-hi),.54))');
      assert.ok(/46%/.test(cueResolved(scrollHoverRim)) && cueResolved(scrollHoverRim).includes(`rgba(${ramp.hi.join(', ')},.54)`), `${scheme}/${tint}: hover accent rim keeps tint-aware neutral base`);
      assert.equal(cueRaw(css.longhand(scroll, 'box-shadow', scrollHoverEnv)), 'inset 0 1px 0 rgba(255,255,255,.28),0 12px 24px -14px rgba(0,0,0,.62)');
      assert.equal(css.longhand(scroll, 'transform', scrollHoverEnv).raw, 'translateY(-1px)');
      assert.equal(css.longhand(scroll, 'transform', scrollHoverEnv).important, true);
      const scrollOpaque = css.longhand(scroll, 'background', reduce);
      assert.equal(scrollOpaque.important, true);
      assert.equal(cueRaw(scrollOpaque), 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}: EOF scroll control is opaque neutral`);
      assert.equal(cueResolved(scrollOpaque), `rgb(${ramp.hi.join(', ')})`);
      assert.equal(cueRaw(css.longhand(scroll, 'background-image', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(scroll, 'border-color', reduce)), 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(scroll, 'box-shadow', reduce)), 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(scroll, 'color', reduce)), 'var(--dsw-alias-label-primary)');

      // 2. Subagent completed trigger: dense frosted structural card, paint-free header/title/body/content.
      const turn = append(doc.body, h('div', { classes: [hostClass('turn_trigger', 'root')] }));
      const turnHeader = append(turn, h('div', { classes: [hostClass('turn_trigger', 'header')] }));
      const turnTitle = append(turn, h('div', { classes: [hostClass('turn_trigger', 'title')] }));
      const turnBody = append(turn, h('div', { classes: [hostClass('turn_trigger', 'body')] }));
      const turnContent = append(turn, h('div', { classes: [hostClass('turn_trigger', 'content')] }));
      const turnBg = css.longhand(turn, 'background', normal);
      assert.equal(turnBg.important, true);
      assert.equal(cueRaw(turnBg), dark
        ? 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.90) 0%,rgba(var(--gg-neu-mid),.78) 100%)'
        : 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.88) 0%,rgba(var(--gg-neu-mid),.76) 100%)', `${scheme}/${tint}: dense subagent card gradient`);
      assert.ok(cueResolved(turnBg).includes(`rgba(${ramp.hi.join(', ')},${dark ? '.90' : '.88'}) 0%`), `${scheme}/${tint}: completed card top ramp`);
      assert.ok(cueResolved(turnBg).includes(`rgba(${ramp.mid.join(', ')},${dark ? '.78' : '.76'}) 100%`), `${scheme}/${tint}: completed card dense mid bottom`);
      assert.equal(cueRaw(css.longhand(turn, 'border-color', normal)), 'var(--gg-s2-border)');
      assert.equal(css.longhand(turn, 'border-color', normal).important, true);
      assert.equal(css.longhand(turn, 'border-radius', normal).raw, '16px');
      assert.equal(css.longhand(turn, 'border-radius', normal).important, true);
      assert.equal(cueRaw(css.longhand(turn, 'box-shadow', normal)), dark
        ? 'inset 0 1px 0 var(--gg-s2-hairline),0 12px 28px -24px rgba(0,0,0,.58)'
        : 'inset 0 1px 0 rgba(255,255,255,.64),0 12px 28px -24px rgba(0,0,0,.32)');
      assert.equal(css.longhand(turn, 'box-shadow', normal).important, true);
      assert.equal(cueRaw(css.longhand(turn, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(turn, 'text-shadow', normal)), 'none');
      for (const [prop, expected] of [['background', 'transparent'], ['background-image', 'none'], ['border', '0'], ['box-shadow', 'none']]) {
        const cleared = css.longhand(turnHeader, prop, normal);
        assert.equal(cueRaw(cleared), expected, `${scheme}/${tint}: completed subagent header ${prop} cleared`);
        assert.equal(cleared.important, true);
      }
      for (const prop of ['color', 'text-shadow']) assert.equal(css.longhand(turnHeader, prop, normal).important, true);
      assert.equal(cueRaw(css.longhand(turnHeader, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(turnTitle, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(turnTitle, 'text-shadow', normal)), 'none');
      for (const [label, part] of [['body', turnBody], ['content', turnContent]]) {
        assert.equal(cueRaw(css.longhand(part, 'background', normal)), 'transparent', `${scheme}/${tint}: completed card ${label} stays paint-free`);
        assert.equal(cueRaw(css.longhand(part, 'color', normal)), 'var(--dsw-alias-label-primary)');
        assert.equal(cueRaw(css.longhand(part, 'text-shadow', normal)), 'none');
      }
      const turnOpaque = css.longhand(turn, 'background', reduce);
      assert.equal(turnOpaque.important, true);
      assert.equal(cueRaw(turnOpaque), dark ? 'var(--gg-neu-solid-raised)' : 'var(--gg-neu-solid)');
      assert.match(cueResolved(turnOpaque), OPAQUE_LITERAL, `${scheme}/${tint}: completed card EOF resolves opaque solid`);
      assert.ok(!/rgba\(|gradient|transparent/.test(cueResolved(turnOpaque)));
      assert.equal(cueRaw(css.longhand(turn, 'background-image', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(turn, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(turn, 'box-shadow', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(turn, 'color', reduce)), 'var(--dsw-alias-label-primary)');

      // 3. Think/Reasoning: scoped transparent header, rest row unboxed, row glass only on hover or focus-visible.
      const thinkRoot = append(doc.body, h('div', { classes: [hostClass('reasoning_row', 'root')], attrs: { 'data-variant': 'think' } }));
      const thinkRow = append(thinkRoot, h('div', { classes: [hostClass('reasoning_row', 'row')] }));
      const thinkHeader = append(thinkRow, h('div', { classes: [hostClass('reasoning_row', 'header')] }));
      for (const [prop, expected] of [['position', 'relative'], ['top', 'auto'], ['z-index', 'auto'], ['background', 'transparent'], ['background-image', 'none'], ['border', '0'], ['box-shadow', 'none'], ['-webkit-backdrop-filter', 'none'], ['backdrop-filter', 'none']]) {
        const reset = css.longhand(thinkHeader, prop, normal);
        assert.equal(cueRaw(reset), expected, `${scheme}/${tint}: Think-only header ${prop} reset`);
        assert.equal(reset.important, true);
      }
      // Shared/other header class is not globally flattened by the Think-scoped reset.
      const otherRoot = append(doc.body, h('div', { classes: [hostClass('reasoning_row', 'root')], attrs: { 'data-variant': 'summary' } }));
      const otherHeader = append(otherRoot, h('div', { classes: [hostClass('reasoning_row', 'header')] }));
      assert.notEqual(cueRaw(css.longhand(otherHeader, 'position', normal)), 'relative', `${scheme}/${tint}: non-Think header is not scoped by Think reset`);
      assert.equal(css.longhand(otherHeader, 'background', normal).raw, null, `${scheme}/${tint}: non-Think header keeps its own background cascade`);
      assert.equal(cueRaw(css.longhand(thinkRow, 'background', normal)), '', `${scheme}/${tint}: Think row has no resting fill`);
      assert.equal(cueRaw(css.longhand(thinkRow, 'box-shadow', normal)), '', `${scheme}/${tint}: Think row has no resting box/ring`);
      assert.equal(css.longhand(thinkRow, 'border-radius', normal).raw, '10px');
      assert.equal(css.longhand(thinkRow, 'border-radius', normal).important, true);
      assert.equal(cueRaw(css.longhand(thinkHeader, 'background', { media: desktop.media, states: new Set(['hover']) })), 'transparent', `${scheme}/${tint}: header remains clear when row is hovered`);
      for (const state of ['hover', 'focus-visible']) {
        const env = { media: desktop.media, states: new Set([state]) };
        assert.equal(cueRaw(css.longhand(thinkHeader, 'background', env)), 'transparent', `${scheme}/${tint}/${state}: only row paints, header stays transparent`);
        assert.equal(cueRaw(css.longhand(thinkHeader, 'box-shadow', env)), 'none');
        const rowBg = css.longhand(thinkRow, 'background', env);
        assert.equal(rowBg.important, true);
        assert.equal(cueRaw(rowBg), dark ? 'rgba(var(--gg-neu-hi),.18)' : 'rgba(var(--gg-neu-lo),.14)', `${scheme}/${tint}/${state}: Think row interaction glass`);
        assert.equal(cueResolved(rowBg), `rgba(${(dark ? ramp.hi : ramp.lo).join(', ')},${dark ? '.18' : '.14'})`);
        assert.equal(css.longhand(thinkRow, 'border-radius', env).raw, '10px');
        const rowShadow = css.longhand(thinkRow, 'box-shadow', env);
        assert.equal(rowShadow.important, true);
        assert.equal(cueRaw(rowShadow), dark
          ? 'inset 0 0 0 1px rgba(var(--gg-neu-hi),.24),inset 0 1px 0 rgba(255,255,255,.12)'
          : 'inset 0 0 0 1px rgba(var(--gg-neu-lo),.30),inset 0 1px 0 rgba(255,255,255,.48)');
        assert.equal(cueResolved(rowShadow), dark
          ? `inset 0 0 0 1px rgba(${ramp.hi.join(', ')},.24),inset 0 1px 0 rgba(255,255,255,.12)`
          : `inset 0 0 0 1px rgba(${ramp.lo.join(', ')},.30),inset 0 1px 0 rgba(255,255,255,.48)`);
        assert.equal(cueRaw(css.longhand(thinkRow, 'outline', env)), 'none');
      }
      assert.equal(css.longhand(thinkRow, 'background', reduce).raw, null, `${scheme}/${tint}: reduced Think row still has no resting fill`);
      for (const state of ['hover', 'focus-visible']) {
        const env = { media: desktopReduce.media, states: new Set([state]) };
        const solid = css.longhand(thinkRow, 'background', env);
        assert.equal(solid.important, true);
        assert.equal(cueRaw(solid), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}/${state}: EOF Think row solid interaction glass`);
        assert.equal(cueResolved(solid), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
        assert.equal(css.longhand(thinkRow, 'border-radius', env).raw, '10px');
        const ring = css.longhand(thinkRow, 'box-shadow', env);
        assert.equal(ring.important, true);
        assert.equal(cueRaw(ring), dark ? 'inset 0 0 0 1px rgb(var(--gg-neu-hi))' : 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
        assert.equal(cueResolved(ring), `inset 0 0 0 1px rgb(${(dark ? ramp.hi : ramp.lo).join(', ')})`);
      }

      // 4. Automation +New split: both halves share one frosted gradient, contrast and radii, never inverted.
      const createGroup = append(doc.body, h('div', { classes: [hostClass('automation_tasks', 'create_group')] }));
      const createPrimary = append(createGroup, h('button', { classes: [hostClass('automation_tasks', 'create_primary')] }));
      const createMore = append(createGroup, h('button', { classes: [hostClass('automation_tasks', 'create_more')] }));
      assert.equal(cueRaw(css.longhand(createGroup, 'display', normal)), 'inline-flex');
      assert.equal(cueRaw(css.longhand(createGroup, 'align-items', normal)), 'stretch');
      assert.equal(css.longhand(createGroup, 'gap', normal).raw, '0');
      for (const [label, half] of [['primary', createPrimary], ['chevron', createMore]]) {
        const bg = css.longhand(half, 'background', normal);
        assert.equal(bg.important, true);
        assert.equal(cueRaw(bg), dark
          ? 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.40),rgba(var(--gg-neu-mid),.55))'
          : 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.72),rgba(var(--gg-neu-mid),.58))', `${scheme}/${tint}/${label}: shared +New frosted face`);
        assert.equal(cueRaw(css.longhand(half, 'background-image', normal)), cueRaw(bg));
        assert.ok(cueResolved(bg).includes(`rgba(${ramp.hi.join(', ')},${dark ? '.40' : '.72'})`), `${scheme}/${tint}/${label}: +New hi ramp stop`);
        assert.ok(cueResolved(bg).includes(`rgba(${ramp.mid.join(', ')},${dark ? '.55' : '.58'})`), `${scheme}/${tint}/${label}: +New mid ramp stop`);
        assert.equal(cueRaw(css.longhand(half, 'color', normal)), dark ? '#f7f8fa' : 'var(--dsw-alias-label-primary)', `${scheme}/${tint}/${label}: dark uses light ink, Light uses theme primary ink (no inversion)`);
        assert.equal(css.longhand(half, 'color', normal).important, true);
        assert.equal(cueRaw(css.longhand(half, 'border-color', normal)), dark ? 'rgba(var(--gg-neu-hi),.48)' : 'rgba(var(--gg-neu-lo),.52)');
        assert.equal(css.longhand(half, 'height', normal).raw, '32px');
        assert.equal(css.longhand(half, 'min-height', normal).raw, '32px');
        assert.equal(cueRaw(css.longhand(half, 'box-shadow', normal)), dark
          ? 'inset 0 1px 0 rgba(255,255,255,.16),0 6px 14px -12px rgba(0,0,0,.48)'
          : 'inset 0 1px 0 rgba(255,255,255,.66),0 6px 14px -12px rgba(0,0,0,.30)');
        assert.equal(cueRaw(css.longhand(half, 'text-shadow', normal)), 'none');
        assert.equal(cueRaw(css.longhand(half, 'font-size', normal)), '13px');
        assert.equal(cueRaw(css.longhand(half, 'font-weight', normal)), '500');
        const hoverEnv = { media: desktop.media, states: new Set(['hover']) };
        const hoverBg = css.longhand(half, 'background', hoverEnv);
        assert.equal(hoverBg.important, true);
        assert.equal(cueRaw(hoverBg), dark
          ? 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.58),rgba(var(--gg-neu-mid),.70))'
          : 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.88),rgba(var(--gg-neu-mid),.74))', `${scheme}/${tint}/${label}: shared brighter hover face`);
        assert.equal(cueRaw(css.longhand(half, 'border-color', hoverEnv)), dark
          ? 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 46%,rgba(var(--gg-neu-hi),.48))'
          : 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 46%,rgba(var(--gg-neu-lo),.52))', `${scheme}/${tint}/${label}: hover accent rim mixes with mode ramp`);
        assert.equal(cueRaw(css.longhand(half, 'box-shadow', hoverEnv)), 'inset 0 1px 0 rgba(255,255,255,.24),0 8px 16px -12px rgba(0,0,0,.48)');
        assert.equal(cueRaw(css.longhand(half, 'color', hoverEnv)), dark ? '#f7f8fa' : 'var(--dsw-alias-label-primary)');
        const focusEnv = { media: desktop.media, states: new Set(['focus-visible']) };
        const outline = css.longhand(half, 'outline', focusEnv);
        assert.equal(cueRaw(outline), '2px solid var(--gg-accent-focus,var(--gg-accent-mid))');
        assert.equal(outline.important, true);
        assert.equal(css.longhand(half, 'outline-offset', focusEnv).raw, '2px');
        for (const [state, env] of [['rest', reduce], ['hover', { media: desktopReduce.media, states: new Set(['hover']) }], ['focus-visible', { media: desktopReduce.media, states: new Set(['focus-visible']) }]]) {
          const solid = css.longhand(half, 'background', env);
          assert.equal(solid.important, true);
          assert.equal(cueRaw(solid), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}/${label}/${state}: EOF solid neutral face wins even on hover/focus`);
          assert.equal(cueResolved(solid), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
          assert.equal(cueRaw(css.longhand(half, 'background-image', env)), 'none');
          assert.equal(cueRaw(css.longhand(half, 'border-color', env)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
          assert.equal(cueRaw(css.longhand(half, 'box-shadow', env)), 'none');
          assert.equal(cueRaw(css.longhand(half, 'color', env)), 'var(--dsw-alias-label-primary)', `${scheme}/${tint}/${label}/${state}: EOF primary ink contrast`);
        }
      }
      assert.equal(css.longhand(createPrimary, 'padding', normal).raw, '0 12px');
      assert.equal(css.longhand(createPrimary, 'border-radius', normal).raw, '10px 0 0 10px');
      assert.equal(cueRaw(css.longhand(createPrimary, 'border-right', normal)), '0');
      assert.equal(css.longhand(createMore, 'width', normal).raw, '32px');
      assert.equal(css.longhand(createMore, 'min-width', normal).raw, '32px');
      assert.equal(css.longhand(createMore, 'padding', normal).raw, '0');
      assert.equal(css.longhand(createMore, 'border-radius', normal).raw, '0 10px 10px 0');
      assert.equal(cueRaw(css.longhand(createMore, 'border-left', normal)), '1px solid rgba(var(--gg-neu-hi),.42)');
      if (!dark) assert.equal(cueRaw(css.longhand(createMore, 'border-left-color', normal)), 'rgba(var(--gg-neu-lo),.46)', 'Light divider uses the lo-ramp hairline');
    }
  }
});

test('v2.2.8 visual cohesion', 'final copy/result/selection pass: recorded result uses neutral assistant glass with opaque EOF; Pwsh and code-block Copy stay quiet at rest and frosted on hover/focus; floating Copy popover and selection bar are dense neutral glass with quiet item washes and solid EOF', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      const dark = scheme === 'dark';
      const doc = makeDocument({ scheme });
      applyRamp(doc, scheme, tint);
      const normal = { media: MEDIA_NORMAL };
      const reduce = { media: MEDIA_REDUCE };
      const desktop = { media: { ...MEDIA_NORMAL, hover: 'hover' } };
      const desktopReduce = { media: { ...MEDIA_REDUCE, hover: 'hover' } };

      // Recorded result / ToolDetails: same dense neutral assistant material as Think, never navy.
      const recorded = append(doc.body, h('div', { classes: [hostClass('tool_details', 'root')] }));
      const recBg = css.longhand(recorded, 'background', normal);
      assert.equal(recBg.important, true);
      assert.equal(cueRaw(recBg), 'var(--gg-assistant-bg)', `${scheme}/${tint}: recorded result consumes neutral assistant material`);
      assert.ok(cueResolved(recBg).includes(`rgba(${ramp.hi.join(', ')}, calc(`), `${scheme}/${tint}: recorded result gradient follows hi ramp`);
      assert.ok(!/(?:24, 33, 47|18, 27, 40|20, 30, 44|8, 12, 19|16, 24, 36)/.test(cueResolved(recBg)), `${scheme}/${tint}: recorded result has no navy cast (${cueResolved(recBg)})`);
      assert.equal(cueRaw(css.longhand(recorded, 'border', normal)), '1px solid var(--gg-assistant-border)');
      assert.equal(cueRaw(css.longhand(recorded, 'box-shadow', normal)), 'var(--gg-assistant-shadow)');
      assert.equal(css.longhand(recorded, 'border-radius', normal).raw, '18px');
      assert.equal(css.longhand(recorded, 'border-radius', normal).important, true);
      assert.equal(cueRaw(css.longhand(recorded, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(recorded, 'text-shadow', normal)), 'none');
      const recOpaque = css.longhand(recorded, 'background', reduce);
      assert.equal(recOpaque.important, true);
      assert.equal(cueRaw(recOpaque), 'var(--gg-assistant-solid)');
      assert.match(cueResolved(recOpaque), OPAQUE_LITERAL, `${scheme}/${tint}: recorded result EOF opaque solid`);
      assert.ok(!/rgba\(|gradient|navy|24, 33, 47/.test(cueResolved(recOpaque)), `${scheme}/${tint}: recorded result EOF has no alpha/navy`);
      assert.equal(cueRaw(css.longhand(recorded, 'background-image', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(recorded, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(recorded, 'box-shadow', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(recorded, 'color', reduce)), 'var(--dsw-alias-label-primary)');

      // Both new Copy controls: quiet paint-free rest, neutral frosted pill only on hover/focus-visible, solid EOF.
      const copies = [['Pwsh copy', append(doc.body, h('button', { classes: [hostClass('timeline_tools', 'copybutton_2')] }))], ['CodeBlock copy', append(doc.body, h('button', { classes: [hostClass('code_block', 'copy_button')] }))]];
      for (const [label, button] of copies) {
        assert.equal(cueRaw(css.longhand(button, 'opacity', normal)), '1', `${scheme}/${tint}/${label}: resting opacity restored to 1`);
        assert.equal(css.longhand(button, 'opacity', normal).important, true);
        for (const prop of ['background', 'background-color']) assert.equal(cueRaw(css.longhand(button, prop, normal)), 'transparent', `${scheme}/${tint}/${label}: rest ${prop} transparent`);
        for (const [prop, expected] of [['background-image', 'none'], ['border', '0'], ['box-shadow', 'none']]) assert.equal(cueRaw(css.longhand(button, prop, normal)), expected, `${scheme}/${tint}/${label}: rest ${prop}`);
        assert.equal(css.longhand(button, 'border-radius', normal).raw, '8px');
        assert.equal(css.longhand(button, 'padding', normal).raw, '2px 7px');
        assert.equal(cueRaw(css.longhand(button, 'color', normal)), 'var(--dsw-alias-label-secondary)', `${scheme}/${tint}/${label}: muted resting ink`);
        assert.equal(cueRaw(css.longhand(button, 'text-shadow', normal)), 'none');
        for (const state of ['hover', 'focus-visible']) {
          const env = { media: desktop.media, states: new Set([state]) };
          const bg = css.longhand(button, 'background', env);
          assert.equal(bg.important, true);
          assert.equal(cueRaw(bg), dark ? 'rgba(var(--gg-neu-hi),.26)' : 'rgba(var(--gg-neu-lo),.18)', `${scheme}/${tint}/${label}/${state}: tinted neutral frosted pill`);
          assert.equal(cueResolved(bg), dark ? `rgba(${ramp.hi.join(', ')},.26)` : `rgba(${ramp.lo.join(', ')},.18)`);
          assert.equal(cueRaw(css.longhand(button, 'background-image', env)), dark ? 'linear-gradient(180deg,rgba(255,255,255,.10),transparent 60%)' : 'linear-gradient(180deg,rgba(255,255,255,.34),transparent 60%)');
          assert.equal(cueRaw(css.longhand(button, 'box-shadow', env)), dark
            ? 'inset 0 0 0 1px rgba(var(--gg-neu-hi),.34),inset 0 1px 0 rgba(255,255,255,.12)'
            : 'inset 0 0 0 1px rgba(var(--gg-neu-lo),.32),inset 0 1px 0 rgba(255,255,255,.42)', `${scheme}/${tint}/${label}/${state}: neutral inset hairline/lip`);
          assert.equal(css.longhand(button, 'border-radius', env).raw, '8px');
          assert.equal(cueRaw(css.longhand(button, 'color', env)), 'var(--dsw-alias-label-primary)', `${scheme}/${tint}/${label}/${state}: primary ink`);
          assert.equal(css.longhand(button, 'color', env).important, true);
          const solid = css.longhand(button, 'background', { media: desktopReduce.media, states: new Set([state]) });
          assert.equal(solid.important, true);
          assert.equal(cueRaw(solid), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-mid))', `${scheme}/${tint}/${label}/${state}: EOF solid`);
          assert.equal(cueResolved(solid), `rgb(${(dark ? ramp.hi : ramp.mid).join(', ')})`);
          assert.equal(cueRaw(css.longhand(button, 'background-image', { media: desktopReduce.media, states: new Set([state]) })), 'none');
          assert.equal(cueRaw(css.longhand(button, 'box-shadow', { media: desktopReduce.media, states: new Set([state]) })), 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
          assert.equal(cueRaw(css.longhand(button, 'color', { media: desktopReduce.media, states: new Set([state]) })), 'var(--dsw-alias-label-primary)');
        }
      }
      const copyWrap = append(doc.body, h('div', { classes: [hostClass('timeline_tools', 'action')] }));
      assert.equal(cueRaw(css.longhand(copyWrap, 'opacity', normal)), '1', `${scheme}/${tint}: fenced Copy wrapper only restores opacity`);

      // Shared shell MenuSurface = floating Copy popover: dense neutral frosted glass, transparent surface child.
      const popover = append(doc.body, h('div', { classes: [hostClass('shell', 'material')] }));
      const surface = append(popover, h('div', { classes: [hostClass('shell', 'surface')] }));
      const item = append(surface, h('div', { classes: [hostClass('timeline_tools', 'item')] }));
      const popBg = css.longhand(popover, 'background', normal);
      assert.equal(popBg.important, true);
      assert.equal(cueRaw(popBg), dark
        ? 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.96) 0%,rgba(var(--gg-neu-mid),.94) 100%)'
        : 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.96) 0%,rgba(var(--gg-neu-mid),.92) 100%)', `${scheme}/${tint}: high-density frosted neutral popover .92-.96`);
      assert.ok(cueResolved(popBg).includes(`rgba(${ramp.hi.join(', ')},.96)`), `${scheme}/${tint}: popover hi density`);
      assert.ok(cueResolved(popBg).includes(`rgba(${ramp.mid.join(', ')},${dark ? '.94' : '.92'})`), `${scheme}/${tint}: popover mid density`);
      assert.equal(cueRaw(css.longhand(popover, 'border', normal)), '1px solid rgba(255,255,255,.16)');
      assert.equal(cueRaw(css.longhand(popover, 'border-color', normal)), dark ? 'rgba(255,255,255,.16)' : 'rgba(var(--gg-neu-lo),.60)');
      assert.equal(cueRaw(css.longhand(popover, 'border-radius', normal)), '14px');
      assert.equal(cueRaw(css.longhand(popover, 'box-shadow', normal)), dark
        ? 'inset 0 0 0 1px rgba(var(--gg-neu-hi),.24),inset 0 1px 0 rgba(255,255,255,.20),0 18px 38px -18px rgba(0,0,0,.66)'
        : 'inset 0 0 0 1px rgba(var(--gg-neu-lo),.44),inset 0 1px 0 rgba(255,255,255,.66),0 16px 34px -18px rgba(0,0,0,.36)', `${scheme}/${tint}: popover rim + top lip`);
      assert.equal(cueRaw(css.longhand(popover, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(popover, 'text-shadow', normal)), 'none');
      const surfBg = css.longhand(surface, 'background', normal);
      assert.equal(cueRaw(surfBg), 'transparent', `${scheme}/${tint}: surface child defers to single popover layer`);
      assert.equal(surfBg.important, true);
      for (const [prop, expected] of [['background-color', 'transparent'], ['background-image', 'none'], ['border', '0'], ['box-shadow', 'none']]) assert.equal(cueRaw(css.longhand(surface, prop, normal)), expected, `${scheme}/${tint}: surface ${prop}`);
      assert.equal(css.longhand(surface, 'border-radius', normal).raw, '14px');
      assert.equal(cueRaw(css.longhand(surface, 'color', normal)), 'var(--dsw-alias-label-primary)');
      for (const state of ['hover', 'focus-visible']) {
        const env = { media: desktop.media, states: new Set([state]) };
        const bg = css.longhand(item, 'background', env);
        assert.equal(bg.important, true);
        assert.equal(cueRaw(bg), dark ? 'rgba(var(--gg-neu-hi),.22)' : 'rgba(var(--gg-neu-lo),.16)', `${scheme}/${tint}/popover item ${state}: quiet neutral wash`);
        assert.equal(cueResolved(bg), dark ? `rgba(${ramp.hi.join(', ')},.22)` : `rgba(${ramp.lo.join(', ')},.16)`);
        assert.equal(cueRaw(css.longhand(item, 'color', env)), 'var(--dsw-alias-label-primary)');
        assert.equal(cueRaw(css.longhand(item, 'text-shadow', env)), 'none');
        const solid = css.longhand(item, 'background', { media: desktopReduce.media, states: new Set([state]) });
        assert.equal(cueRaw(solid), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-mid))', `${scheme}/${tint}/popover item ${state}: EOF solid wash`);
        assert.equal(cueResolved(solid), `rgb(${(dark ? ramp.hi : ramp.mid).join(', ')})`);
        assert.equal(cueRaw(css.longhand(item, 'background-image', { media: desktopReduce.media, states: new Set([state]) })), 'none');
        assert.equal(cueRaw(css.longhand(item, 'box-shadow', { media: desktopReduce.media, states: new Set([state]) })), 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
      }
      const popOpaque = css.longhand(popover, 'background', reduce);
      assert.equal(popOpaque.important, true);
      assert.equal(cueRaw(popOpaque), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))');
      assert.equal(cueResolved(popOpaque), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
      assert.equal(cueRaw(css.longhand(popover, 'background-image', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(popover, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(popover, 'box-shadow', reduce)), dark ? 'inset 0 0 0 1px rgb(var(--gg-neu-hi))' : 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
      assert.equal(css.longhand(popover, 'border-radius', reduce).raw, '14px');
      assert.equal(cueRaw(css.longhand(popover, 'color', reduce)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(surface, 'background', reduce)), 'transparent', `${scheme}/${tint}: EOF surface child stays transparent`);
      assert.equal(cueRaw(css.longhand(surface, 'box-shadow', reduce)), 'none');

      // Floating dense selection action bar: frosted neutral pill + quiet actions with solid EOF.
      const selection = append(doc.body, h('div', { classes: [hostClass('selection_bar', 'bar')] }));
      const selAction = append(selection, h('button', { classes: [hostClass('selection_bar', 'action')] }));
      const selBg = css.longhand(selection, 'background', normal);
      assert.equal(selBg.important, true);
      assert.equal(cueRaw(selBg), dark
        ? 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.95) 0%,rgba(var(--gg-neu-mid),.94) 100%)'
        : 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.95) 0%,rgba(var(--gg-neu-mid),.92) 100%)', `${scheme}/${tint}: dense frosted selection pill`);
      assert.ok(cueResolved(selBg).includes(`rgba(${ramp.hi.join(', ')},.95)`), `${scheme}/${tint}: selection bar hi density`);
      assert.equal(cueRaw(css.longhand(selection, 'border', normal)), '1px solid rgba(255,255,255,.16)');
      assert.equal(cueRaw(css.longhand(selection, 'border-color', normal)), dark ? 'rgba(255,255,255,.16)' : 'rgba(var(--gg-neu-lo),.58)');
      assert.equal(css.longhand(selection, 'border-radius', normal).raw, '999px');
      assert.equal(cueRaw(css.longhand(selection, 'box-shadow', normal)), dark
        ? 'inset 0 0 0 1px rgba(var(--gg-neu-hi),.24),inset 0 1px 0 rgba(255,255,255,.24),0 12px 26px -14px rgba(0,0,0,.60)'
        : 'inset 0 0 0 1px rgba(var(--gg-neu-lo),.40),inset 0 1px 0 rgba(255,255,255,.68),0 10px 24px -14px rgba(0,0,0,.34)');
      assert.equal(cueRaw(css.longhand(selection, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(selection, 'text-shadow', normal)), 'none');
      for (const prop of ['background', 'background-color']) assert.equal(cueRaw(css.longhand(selAction, prop, normal)), 'transparent');
      for (const [prop, expected] of [['background-image', 'none'], ['border', '0'], ['box-shadow', 'none'], ['border-radius', 'inherit'], ['text-shadow', 'none']]) assert.equal(cueRaw(css.longhand(selAction, prop, normal)), expected, `${scheme}/${tint}: selection action rest ${prop}`);
      assert.equal(cueRaw(css.longhand(selAction, 'color', normal)), 'var(--dsw-alias-label-primary)');
      for (const state of ['hover', 'focus-visible']) {
        const env = { media: desktop.media, states: new Set([state]) };
        const bg = css.longhand(selAction, 'background', env);
        assert.equal(bg.important, true);
        assert.equal(cueRaw(bg), dark ? 'rgba(var(--gg-neu-hi),.26)' : 'rgba(var(--gg-neu-lo),.16)', `${scheme}/${tint}/selection action ${state}: quiet frosted wash`);
        assert.equal(cueRaw(css.longhand(selAction, 'box-shadow', env)), dark ? 'inset 0 0 0 1px rgba(var(--gg-neu-hi),.34)' : 'inset 0 0 0 1px rgba(var(--gg-neu-lo),.34)');
        assert.equal(cueRaw(css.longhand(selAction, 'color', env)), 'var(--dsw-alias-label-primary)');
        const solid = css.longhand(selAction, 'background', { media: desktopReduce.media, states: new Set([state]) });
        assert.equal(cueRaw(solid), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-mid))', `${scheme}/${tint}/selection action ${state}: EOF solid wash`);
        assert.equal(cueResolved(solid), `rgb(${(dark ? ramp.hi : ramp.mid).join(', ')})`);
        assert.equal(cueRaw(css.longhand(selAction, 'background-image', { media: desktopReduce.media, states: new Set([state]) })), 'none');
        assert.equal(cueRaw(css.longhand(selAction, 'box-shadow', { media: desktopReduce.media, states: new Set([state]) })), 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
        assert.equal(cueRaw(css.longhand(selAction, 'color', { media: desktopReduce.media, states: new Set([state]) })), 'var(--dsw-alias-label-primary)');
      }
      const selOpaque = css.longhand(selection, 'background', reduce);
      assert.equal(cueRaw(selOpaque), dark ? 'rgb(var(--gg-neu-mid))' : 'rgb(var(--gg-neu-hi))', `${scheme}/${tint}: selection bar EOF solid`);
      assert.equal(cueResolved(selOpaque), `rgb(${(dark ? ramp.mid : ramp.hi).join(', ')})`);
      assert.equal(cueRaw(css.longhand(selection, 'background-image', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(selection, 'border-color', reduce)), dark ? 'rgb(var(--gg-neu-hi))' : 'rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(selection, 'box-shadow', reduce)), dark ? 'inset 0 0 0 1px rgb(var(--gg-neu-hi))' : 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(selection, 'color', reduce)), 'var(--dsw-alias-label-primary)');
    }
  }
});

// ===========================================================================
// 15. v2.2.9 simplified Settings controls and native glass finish
// ===========================================================================
test('v2.2.9 Progress controls', 'schema stays at sixteen fields/storage v6 with unchanged barStyle enums; the two-way model maps Animated/Static to facet/off, disables Motion Speed only while Static, and real controller commits preserve values through round-trip', () => {
  assert.equal(schema.version, '2.2.10');
  assert.equal(schema.settings.key, 'dsh-get-glassed:backdrop:v1');
  assert.equal(schema.settings.version, 6);
  const expectedFields = [
    'glassDensity', 'surfaceOpacity', 'wallpaperOpacity', 'blur', 'dim', 'vignette', 'rimLight',
    'readingProtection', 'barStyle', 'flowSpeed', 'heroGlow', 'completionCue', 'chimeVolume',
    'minRunDuration', 'tintCast', 'unifiedCommandIsland',
  ];
  assert.deepEqual(schema.profileFields.map((field) => field.key), expectedFields);
  assert.deepEqual({ ...t.PROFILE_DEFAULTS }, {
    glassDensity: 'standard', surfaceOpacity: 82, wallpaperOpacity: 100, blur: 18, dim: 40, vignette: 22, rimLight: 78,
    readingProtection: false, barStyle: 'cut-prism', flowSpeed: 50, heroGlow: true, completionCue: 'both',
    chimeVolume: 60, minRunDuration: 10, tintCast: 'neutral', unifiedCommandIsland: true,
  });
  assert.deepEqual(Object.keys(t.serializeProfile(t.PROFILE_DEFAULTS)), expectedFields);
  assert.deepEqual([...schema.profileFields.find((field) => field.key === 'barStyle').allowed], ['cut-prism', 'off']);
  assert.deepEqual([...schema.profileFields.find((field) => field.key === 'completionCue').allowed], ['off', 'pulse', 'chime', 'both']);
  assert.ok(Object.isFrozen(t.BAR_MODE_OPTIONS));
  assert.deepEqual(Array.from(t.BAR_MODE_OPTIONS, (option) => `${option.id}:${option.mode}:${option.labelKey}`), [
    'cut-prism:animated:barStyle.cut-prism', 'off:static:barStyle.off',
  ]);
  const models = (input) => {
    const model = t.barModeControlModel(input);
    return {
      value: model.value, mode: model.mode, motionDisabled: model.motionDisabled,
      options: Array.from(model.options, (option) => ({ ...option })),
    };
  };
  assert.deepEqual(models('cut-prism'), {
    value: 'cut-prism', mode: 'animated', motionDisabled: false,
    options: [
      { id: 'cut-prism', mode: 'animated', labelKey: 'barStyle.cut-prism', checked: true },
      { id: 'off', mode: 'static', labelKey: 'barStyle.off', checked: false },
    ],
  });
  assert.deepEqual(models('off'), {
    value: 'off', mode: 'static', motionDisabled: true,
    options: [
      { id: 'cut-prism', mode: 'animated', labelKey: 'barStyle.cut-prism', checked: false },
      { id: 'off', mode: 'static', labelKey: 'barStyle.off', checked: true },
    ],
  });
  for (const invalid of ['unknown', '', null, undefined, 0, false]) assert.equal(models(invalid).value, 'cut-prism', `invalid ${String(invalid)} safely maps Animated`);
  // Runtime COPY exposes the shortened visible control language.
  for (const [key, value] of [
    ['enable.label', 'Enabled'], ['background.choose', 'Choose Image'], ['tuning.tintCast', 'Tint'], ['tuning.surfaceOpacity', 'Opacity'],
    ['progress.barStyle', 'Style'], ['progress.barStyle', 'Style'], ['barStyle.cut-prism', 'Animated'], ['barStyle.off', 'Static'],
    ['progress.flowSpeed', 'Motion Speed'], ['progress.flowSlow', 'Slow'], ['progress.flowBrisk', 'Fast'], ['progress.heroGlow', 'Active Glow'],
    ['cues.completion', 'Alert Mode'], ['cues.chimeSound', 'Sound'], ['cues.chimeVolume', 'Volume'], ['cues.minDuration', 'Minimum Duration'], ['cues.test', 'Test'],
  ]) assert.ok(runtimeSource.includes(`'${key}': '${value}'`), `${key} visible label ${value}`);
  // Source wiring for the keyboard radio pill + in-place disabled state + trailing group.
  for (const token of ["className: 'dsh-gg-segment dsh-gg-bar-mode'", "role: 'radiogroup'", "role: 'radio'", "'aria-checked': option.checked ? 'true' : 'false'",
    "tabIndex: option.checked ? 0 : -1", 'event.preventDefault()', 'chooseBarMode(option.id)', 'target.focus()',
    "backdrop.setProfileSetting('barStyle', value)", "'flowSpeed', flowSpeedId, 'progress.flowSpeed'", "motionDisabled ? 'true' : undefined",
    "className: 'dsh-gg-chime-controls dsh-gg-chime-controls--test-only'", "'data-trailing-group': 'true'"]) {
    assert.ok(runtimeSource.includes(token), `v2.2.9 UI hook: ${token}`);
  }
  for (const token of ['const blurText = `${bg.blur}px`;', "if (format === 'px') return `${numeric}px`;", "if (format === 'seconds') return `${numeric}s`;", 'return `${numeric}%`;', "if (format === 'speed') return formatFlowDuration(numeric);"]) {
    assert.ok(runtimeSource.includes(token), `compact readout formatting: ${token}`);
  }
  assert.ok(!runtimeSource.includes('} px') && !runtimeSource.includes('} px`'), 'no spaced px suffix remains');
  // Real controller: commits persist, Animated restores Motion Speed, Static dims without destroying its saved value.
  const first = makeControllerHarness({ saved: t.makeDefaultBackdropSettings() });
  let persistedOff;
  try {
    const controller = first.controller;
    assert.equal(first.root.getAttribute('data-gg-bar-style'), 'cut-prism');
    assert.equal(first.snapshot().profile.barStyle, 'cut-prism');
    assert.equal(models(first.snapshot().profile.barStyle).motionDisabled, false);
    assert.equal(controller.setProfileSetting('flowSpeed', 73), true);
    assert.equal(controller.setProfileSetting('heroGlow', false), true);
    assert.equal(controller.setProfileSetting('barStyle', 'off'), true);
    assert.equal(first.root.getAttribute('data-gg-bar-style'), 'off', 'Static commits the root bar-style attribute');
    assert.equal(first.snapshot().profile.barStyle, 'off');
    assert.equal(first.snapshot().profile.flowSpeed, 73, 'Static does not reset Motion Speed value');
    assert.equal(first.snapshot().profile.heroGlow, false, 'sibling Active Glow retained');
    assert.equal(models(first.snapshot().profile.barStyle).motionDisabled, true);
    assert.equal(first.persisted().profiles.dark.barStyle, 'off');
    assert.equal(first.persisted().profiles.dark.flowSpeed, 73);
    assert.equal(first.persisted().profiles.dark.heroGlow, false);
    persistedOff = first.persisted();
    // Animated is one click/keyboard commit away and restores the untouched Motion Speed control.
    assert.equal(controller.setProfileSetting('barStyle', 'cut-prism'), true);
    assert.equal(first.root.getAttribute('data-gg-bar-style'), 'cut-prism');
    assert.equal(first.snapshot().profile.barStyle, 'cut-prism');
    assert.equal(first.snapshot().profile.flowSpeed, 73);
    assert.equal(models(first.snapshot().profile.barStyle).motionDisabled, false);
    assert.equal(first.persisted().profiles.dark.barStyle, 'cut-prism');
    assert.equal(first.persisted().profiles.dark.flowSpeed, 73);
    // Round-trip a stored Static document through a fresh controller.
    assert.equal(controller.setProfileSetting('barStyle', 'off'), true);
    persistedOff = first.persisted();
  } finally { first.controller.dispose(); }
  const second = makeControllerHarness({ saved: persistedOff });
  try {
    assert.equal(second.root.getAttribute('data-gg-bar-style'), 'off', 'persisted Static rehydrates root attribute');
    assert.equal(second.snapshot().profile.barStyle, 'off');
    assert.equal(models(second.snapshot().profile.barStyle).mode, 'static');
    assert.equal(models(second.snapshot().profile.barStyle).motionDisabled, true);
    assert.equal(second.snapshot().profile.flowSpeed, 73, 'disabled saved Motion Speed round-trips intact');
    assert.equal(second.snapshot().profile.heroGlow, false);
    assert.equal(second.controller.setProfileSetting('barStyle', 'cut-prism'), true);
    assert.equal(second.persisted().profiles.dark.barStyle, 'cut-prism');
    assert.equal(second.persisted().profiles.dark.flowSpeed, 73);
    assert.equal(models(second.snapshot().profile.barStyle).motionDisabled, false, 'Animated restores the control after rehydrate');
  } finally { second.controller.dispose(); }
});

test('v2.2.9 visual glass', 'shared native dialogs use dense static 140-degree tinted glass with restrained rim/elevation, quiet nested fields and buttons, and 100% opaque solids at EOF; unselected palette tiles, Progress radio states, disabled Motion Speed and Sound+Test trailing layout resolve as specified', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const ramp = (tint === 'neutral' ? NEUTRAL_RAMP : COOL_RAMP)[scheme];
      const dark = scheme === 'dark';
      const doc = makeDocument({ scheme });
      applyRamp(doc, scheme, tint);
      const normal = { media: MEDIA_NORMAL };
      const reduce = { media: MEDIA_REDUCE };
      const desktop = { media: { ...MEDIA_NORMAL, hover: 'hover' } };
      // --- Shared native Modal shell (not the separately styled Settings shortcut). ---
      const dialog = append(doc.body, h('div', { classes: [hostClass('modal', 'dialog')] }));
      const bg = css.longhand(dialog, 'background', normal);
      assert.equal(bg.important, true, `${scheme}/${tint}: native dialog uses its dense v2.2.9 recipe`);
      assert.ok(bg.selector.includes(hostClass('modal', 'dialog')) && bg.selector.includes(':not([data-shortcut-modal="settings"])'));
      assert.ok(cueRaw(bg).includes(dark ? 'linear-gradient(140deg,rgba(255,255,255,.09) 0%,rgba(255,255,255,.018) 30%,transparent 62%,rgba(255,255,255,.028) 100%)' : 'linear-gradient(140deg,rgba(255,255,255,.18) 0%,rgba(255,255,255,.045) 31%,transparent 64%,rgba(255,255,255,.06) 100%)'), `${scheme}/${tint}: static 140deg neutral sheen`);
      assert.ok(cueRaw(bg).includes(`rgba(var(--gg-neu-hi),${dark ? '.988' : '.989'}) 0%,rgba(var(--gg-neu-mid),${dark ? '.988' : '.987'}) 100%`), `${scheme}/${tint}: dense .985-.994 neutral fill`);
      assert.ok(cueResolved(bg).includes(`rgba(${ramp.hi.join(', ')},${dark ? '.988' : '.989'})`), `${scheme}/${tint}: dialog hi fill tint`);
      assert.ok(cueResolved(bg).includes(`rgba(${ramp.mid.join(', ')},${dark ? '.988' : '.987'})`), `${scheme}/${tint}: dialog mid fill tint`);
      assert.ok(!/navy|24, 33, 47|18, 27, 40/.test(cueResolved(bg)), `${scheme}/${tint}: dialog avoids navy`);
      assert.equal(cueRaw(css.longhand(dialog, 'border', normal)), '0');
      assert.equal(css.longhand(dialog, 'animation-name', normal).raw, null, `${scheme}/${tint}: sheen is static, never animated`);
      assert.equal(cueRaw(css.longhand(dialog, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.equal(cueRaw(css.longhand(dialog, 'text-shadow', normal)), 'none');
      const shadow = css.longhand(dialog, 'box-shadow', normal);
      assert.equal(shadow.important, true);
      const sh = cueRaw(shadow);
      assert.ok(sh.includes(dark ? 'inset 0 1px 0 rgba(255,255,255,.26)' : 'inset 0 1px 0 rgba(255,255,255,.68)'), `${scheme}/${tint}: restrained top lip`);
      assert.ok(sh.includes(dark ? '0 0 0 1px color-mix(in srgb,rgb(var(--gg-neu-hi)) 78%,#ffffff)' : '0 0 0 1px color-mix(in srgb,rgb(var(--gg-neu-lo)) 78%,#000000)'), `${scheme}/${tint}: tint-aware hairline ring`);
      assert.ok(sh.includes(dark ? '0 28px 68px -24px rgba(0,0,0,.80)' : '0 26px 60px -24px rgba(0,0,0,.38)'), `${scheme}/${tint}: restrained elevation`);
      assert.ok(cueResolved(shadow).includes(`rgb(${(dark ? ramp.hi : ramp.lo).join(', ')}) 78%`), `${scheme}/${tint}: shadow ring follows ramp`);
      // Nested fields are quieter: one painted recessed wrapper or direct textarea/select trough.
      const wrap = append(dialog, h('div', { classes: [hostClass('native_controls', 'input_wrap')] }));
      const area = append(dialog, h('textarea'));
      const select = append(dialog, h('select'));
      for (const [label, field] of [['input wrap', wrap], ['textarea', area], ['select', select]]) {
        const fieldBg = css.longhand(field, 'background', normal);
        assert.equal(fieldBg.important, true);
        assert.equal(cueRaw(fieldBg), 'rgba(var(--gg-neu-lo),.36)', `${scheme}/${tint}/${label}: quiet neutral trough`);
        assert.equal(cueResolved(fieldBg), `rgba(${ramp.lo.join(', ')},.36)`);
        assert.equal(cueRaw(css.longhand(field, 'border-color', normal)), 'rgba(var(--gg-neu-hi),.28)');
        assert.equal(css.longhand(field, 'border-radius', normal).raw, '10px');
        assert.equal(cueRaw(css.longhand(field, 'box-shadow', normal)), dark ? 'inset 0 1px 2px rgba(0,0,0,.20)' : 'inset 0 1px 2px rgba(0,0,0,.10)');
        assert.equal(cueRaw(css.longhand(field, 'color', normal)), 'var(--dsw-alias-label-primary)');
      }
      const focusField = css.longhand(wrap, 'border-color', { media: MEDIA_NORMAL, states: new Set(['focus-within']) });
      assert.equal(cueRaw(focusField), 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 52%,rgba(var(--gg-neu-hi),.36))');
      assert.equal(focusField.important, true);
      // Footer buttons: S2 frosted neutral face, primary ink, S3/accent hover and focus outline.
      const footer = append(dialog, h('div', { classes: [hostClass('modal', 'footer')] }));
      const footerButton = append(footer, h('button'));
      const footerRole = append(footer, h('span', { attrs: { role: 'button' } }));
      for (const button of [footerButton, footerRole]) {
        for (const prop of ['background', 'background-image']) {
          const fill = css.longhand(button, prop, normal);
          assert.equal(fill.important, true); assert.equal(cueRaw(fill), 'var(--gg-s2-fill-hover)');
          assert.ok(cueResolved(fill).includes(`rgba(${ramp.hi.join(', ')}`), `${scheme}/${tint}: footer face follows tint`);
        }
        assert.equal(cueRaw(css.longhand(button, 'border-color', normal)), 'var(--gg-s2-border)');
        assert.equal(css.longhand(button, 'border-radius', normal).raw, '9px');
        assert.equal(cueRaw(css.longhand(button, 'box-shadow', normal)), 'inset 0 1px 0 var(--gg-s2-hairline)');
        assert.equal(cueRaw(css.longhand(button, 'color', normal)), 'var(--dsw-alias-label-primary)');
        assert.equal(css.longhand(button, 'height', normal).raw, '32px');
        assert.equal(cueRaw(css.longhand(button, 'text-shadow', normal)), 'none');
        const hover = { media: desktop.media, states: new Set(['hover']) };
        assert.equal(cueRaw(css.longhand(button, 'background', hover)), 'var(--gg-s3-fill)');
        assert.equal(cueRaw(css.longhand(button, 'border-color', hover)), 'color-mix(in srgb,var(--gg-accent-focus,var(--gg-accent-mid)) 42%,var(--gg-s2-border))');
      }
      const close = append(dialog, h('button', { classes: [hostClass('modal', 'close')] }));
      assert.equal(cueRaw(css.longhand(close, 'background', normal)), 'transparent');
      assert.equal(cueRaw(css.longhand(close, 'border', normal)), '0');
      assert.equal(cueRaw(css.longhand(close, 'box-shadow', normal)), 'none');
      assert.equal(cueRaw(css.longhand(close, 'color', normal)), 'var(--dsw-alias-label-secondary)');
      const closeHover = css.longhand(close, 'background', { media: desktop.media, states: new Set(['hover']) });
      assert.equal(cueRaw(closeHover), dark ? 'rgba(var(--gg-neu-hi),.20)' : 'rgba(var(--gg-neu-lo),.14)');
      assert.equal(css.longhand(close, 'border-radius', { media: desktop.media, states: new Set(['hover']) }).raw, '8px');
      // EOF reduced transparency: 100% opaque tinted solid dialog, nested quiet controls become opaque neutral solids.
      const opaque = css.longhand(dialog, 'background', reduce);
      assert.equal(opaque.important, true);
      assert.equal(cueRaw(opaque), dark ? 'var(--gg-neu-solid-raised)' : 'var(--gg-neu-solid)');
      assert.match(cueResolved(opaque), OPAQUE_LITERAL, `${scheme}/${tint}: EOF dialog is fully opaque solid`);
      assert.ok(!/rgba\(|gradient|transparent|navy/.test(cueResolved(opaque)));
      assert.equal(cueRaw(css.longhand(dialog, 'background-image', reduce)), 'none');
      assert.equal(cueRaw(css.longhand(dialog, 'box-shadow', reduce)), dark ? '0 0 0 1px rgb(var(--gg-neu-hi))' : '0 0 0 1px rgb(var(--gg-neu-lo))');
      assert.equal(cueRaw(css.longhand(dialog, 'color', reduce)), 'var(--dsw-alias-label-primary)');
      for (const [label, field] of [['input wrap', wrap], ['textarea', area], ['select', select]]) {
        const solid = css.longhand(field, 'background', reduce);
        assert.equal(solid.important, true); assert.equal(cueRaw(solid), 'rgb(var(--gg-neu-lo))', `${scheme}/${tint}/${label}: EOF opaque neutral field`);
        assert.equal(cueResolved(solid), `rgb(${ramp.lo.join(', ')})`);
        assert.equal(cueRaw(css.longhand(field, 'border-color', reduce)), 'rgb(var(--gg-neu-hi))');
        assert.equal(cueRaw(css.longhand(field, 'box-shadow', reduce)), 'none');
        assert.equal(cueRaw(css.longhand(field, 'color', reduce)), 'var(--dsw-alias-label-primary)');
      }
      for (const button of [footerButton, footerRole]) {
        const solid = css.longhand(button, 'background', reduce);
        assert.equal(solid.important, true); assert.equal(cueRaw(solid), 'rgb(var(--gg-neu-hi))');
        assert.equal(cueResolved(solid), `rgb(${ramp.hi.join(', ')})`);
        assert.equal(cueRaw(css.longhand(button, 'background-image', reduce)), 'none');
        assert.equal(cueRaw(css.longhand(button, 'border-color', reduce)), 'rgb(var(--gg-neu-lo))');
        assert.equal(cueRaw(css.longhand(button, 'box-shadow', reduce)), 'inset 0 0 0 1px rgb(var(--gg-neu-lo))');
        assert.equal(cueRaw(css.longhand(button, 'color', reduce)), 'var(--dsw-alias-label-primary)');
      }

      // --- Unselected palette tiles rest as neutral smoked glass; selected accent tile keeps its own recipe. ---
      const paletteRest = append(doc.body, h('button', { classes: ['dsh-gg-palette'], attrs: { 'aria-pressed': 'false' } }));
      const paletteOn = append(doc.body, h('button', { classes: ['dsh-gg-palette'], attrs: { 'aria-pressed': 'true' } }));
      const palBg = css.longhand(paletteRest, 'background', normal);
      assert.equal(palBg.important, true);
      assert.equal(cueRaw(palBg), 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.20) 0%,rgba(var(--gg-neu-mid),.12) 100%)', `${scheme}/${tint}: unselected resting surface`);
      assert.ok(cueResolved(palBg).includes(`rgba(${ramp.hi.join(', ')},.20) 0%`) && cueResolved(palBg).includes(`rgba(${ramp.mid.join(', ')},.12) 100%`), `${scheme}/${tint}: resting palette follows Dark/Light tint ramp`);
      assert.equal(cueRaw(css.longhand(paletteRest, 'border-color', normal)), 'rgba(var(--gg-neu-hi),.34)');
      assert.equal(cueRaw(css.longhand(paletteRest, 'box-shadow', normal)), 'inset 0 1px 0 rgba(255,255,255,.10),0 4px 12px -10px rgba(0,0,0,.30)');
      assert.equal(cueRaw(css.longhand(paletteRest, 'color', normal)), 'var(--dsw-alias-label-primary)');
      const palHover = css.longhand(paletteRest, 'background', { media: desktop.media, states: new Set(['hover']) });
      assert.equal(cueRaw(palHover), 'linear-gradient(180deg,rgba(var(--gg-neu-hi),.30) 0%,rgba(var(--gg-neu-mid),.18) 100%)');
      assert.equal(cueRaw(css.longhand(paletteRest, 'border-color', { media: desktop.media, states: new Set(['hover']) })), 'rgba(var(--gg-neu-hi),.48)');
      assert.ok(!(css.longhand(paletteOn, 'background', normal).selector || '').includes('dsh-gg-palette:not([aria-pressed="true"])'), `${scheme}/${tint}: selected palette is not repainted by unselected resting recipe`);

      // --- Progress two-way radio pill states. ---
      const radioOn = append(doc.body, h('button', { classes: ['dsh-gg-segment-btn', 'dsh-gg-bar-mode-btn'], attrs: { 'aria-checked': 'true' } }));
      const radioOff = append(doc.body, h('button', { classes: ['dsh-gg-segment-btn', 'dsh-gg-bar-mode-btn'], attrs: { 'aria-checked': 'false' } }));
      const checkedBg = css.longhand(radioOn, 'background', normal);
      assert.equal(checkedBg.important, true); assert.equal(cueRaw(checkedBg), 'var(--gg-s2-fill)');
      assert.equal(cueRaw(css.longhand(radioOn, 'background-image', normal)), 'var(--gg-s2-fill)');
      assert.equal(cueRaw(css.longhand(radioOn, 'border', normal)), '1px solid var(--gg-active-rim)');
      assert.equal(cueRaw(css.longhand(radioOn, 'box-shadow', normal)), 'var(--gg-active-shadow)');
      assert.equal(cueRaw(css.longhand(radioOn, 'color', normal)), 'var(--dsw-alias-label-primary)');
      assert.ok(cueResolved(checkedBg).includes(`rgba(${ramp.hi.join(', ')}`), `${scheme}/${tint}: pressed radio uses raised neutral glass`);
      const checkedHover = css.longhand(radioOn, 'background', { media: desktop.media, states: new Set(['hover']) });
      assert.equal(cueRaw(checkedHover), 'var(--gg-s3-fill)');
      assert.equal(cueRaw(css.longhand(radioOn, 'border-color', { media: desktop.media, states: new Set(['hover']) })), 'var(--gg-active-rim)');
      assert.equal(cueRaw(css.longhand(radioOn, 'box-shadow', { media: desktop.media, states: new Set(['hover']) })), 'var(--gg-active-shadow)');
      const uncheckedHover = css.longhand(radioOff, 'background', { media: desktop.media, states: new Set(['hover']) });
      assert.equal(cueRaw(uncheckedHover), 'rgba(var(--gg-neu-hi),.18)', `${scheme}/${tint}: unselected radio only gains quiet neutral hover wash`);
      assert.equal(cueResolved(uncheckedHover), `rgba(${ramp.hi.join(', ')},.18)`);
      assert.equal(cueRaw(css.longhand(radioOff, 'color', { media: desktop.media, states: new Set(['hover']) })), 'var(--dsw-alias-label-primary)');

      // --- Static disables/dims Motion Speed in place; Animated/enabled has no dim rule. ---
      const enabledWrap = append(doc.body, h('div', { classes: ['dsh-gg-flow-speed'] }));
      const disabledWrap = append(doc.body, h('div', { classes: ['dsh-gg-flow-speed', 'dsh-gg-flow-speed--disabled'], attrs: { 'data-disabled': 'true', 'aria-disabled': 'true' } }));
      const disabledRow = append(disabledWrap, h('div', { classes: ['dsh-gg-slider-row', 'dsh-gg-slider-row--disabled'], attrs: { 'data-disabled': 'true', 'aria-disabled': 'true' } }));
      const disabledScale = append(disabledWrap, h('div', { classes: ['dsh-gg-range-scale', 'dsh-gg-range-scale--disabled'], attrs: { 'data-disabled': 'true', 'aria-disabled': 'true' } }));
      const disabledLabel = append(disabledRow, h('label', { classes: ['dsh-gg-slider-label'] }));
      const disabledValue = append(disabledRow, h('output', { classes: ['dsh-gg-value'] }));
      const disabledEnd = append(disabledScale, h('span', { classes: ['dsh-gg-range-end'] }));
      const disabledInput = append(disabledRow, h('input', { classes: ['dsh-gg-range'] }));
      assert.equal(css.longhand(enabledWrap, 'opacity', normal).raw, null, `${scheme}/${tint}: Animated Motion Speed stays full render opacity`);
      for (const [label, el] of [['wrapper', disabledWrap], ['slider row', disabledRow], ['range scale', disabledScale]]) {
        const dim = css.longhand(el, 'opacity', normal);
        assert.equal(dim.important, true); assert.equal(Number(dim.raw), 0.52, `${scheme}/${tint}/${label}: Static dims in place to .52`);
      }
      for (const [label, el] of [['label', disabledLabel], ['value output', disabledValue], ['range end', disabledEnd]]) {
        const tone = css.longhand(el, 'color', normal);
        assert.equal(tone.important, true); assert.equal(cueRaw(tone), 'var(--dsw-alias-label-tertiary)', `${scheme}/${tint}/${label}: disabled text uses tertiary ink`);
      }
      assert.equal(css.longhand(disabledInput, 'cursor', normal).raw, 'default');
      assert.equal(css.longhand(disabledInput, 'cursor', normal).important, true);
      for (const prop of ['display', 'grid-template-columns', 'height', 'min-height']) {
        assert.equal(css.longhand(disabledWrap, prop, normal).raw, css.longhand(enabledWrap, prop, normal).raw, `${scheme}/${tint}: disabled Motion Speed keeps layout geometry (${prop})`);
      }

      // --- Completion Sound + Test share one right-aligned control column. ---
      const chimeRow = append(doc.body, h('div', { classes: ['dsh-gg-chime-row'], attrs: { 'data-setting': 'chimeSound', 'data-control': 'chimeSound', 'data-trailing-group': 'true' } }));
      const chimeLabel = append(chimeRow, h('span', { classes: ['dsh-gg-select-label', 'dsh-gg-chime-label'] }));
      const chimeControls = append(chimeRow, h('div', { classes: ['dsh-gg-chime-controls'] }));
      const picker = append(chimeControls, h('div', { classes: ['dsh-gg-select-picker'] }));
      append(picker, h('button', { classes: ['dsh-gg-select-trigger'] }));
      const chimeTest = append(chimeControls, h('button', { classes: ['dsh-gg-test-cue', 'dsh-gg-chime-test'] }));
      const assertVal = (el, prop, expected, label) => {
        const got = css.longhand(el, prop, normal);
        assert.equal(cueRaw(got), expected, label); assert.equal(got.important, true, label + ' important');
      };
      assertVal(chimeRow, 'display', 'flex', `${scheme}/${tint}: Sound row flex`);
      assertVal(chimeRow, 'align-items', 'center', `${scheme}/${tint}: Sound row vertical alignment`);
      assertVal(chimeRow, 'justify-content', 'flex-start', `${scheme}/${tint}: label/controls group starts in control column`);
      assertVal(chimeRow, 'gap', '8px', `${scheme}/${tint}: trailing gap`);
      assertVal(chimeRow, 'width', '100%', `${scheme}/${tint}: row spans control width`);
      assertVal(chimeLabel, 'flex', '0 1 auto', `${scheme}/${tint}: label intrinsic but shrinkable`);
      assertVal(chimeLabel, 'color', 'var(--dsw-alias-label-primary)', `${scheme}/${tint}: chime label primary ink`);
      assertVal(chimeLabel, 'font-size', '13px', `${scheme}/${tint}: chime label size`);
      assertVal(chimeControls, 'display', 'flex', `${scheme}/${tint}: trailing controls group flex`);
      assertVal(chimeControls, 'flex', '1 1 auto', `${scheme}/${tint}: controls group fills remainder`);
      assertVal(chimeControls, 'justify-content', 'flex-end', `${scheme}/${tint}: picker + Test flush right`);
      assertVal(chimeControls, 'gap', '8px', `${scheme}/${tint}: picker/Test gap`);
      assertVal(chimeControls, 'margin-left', 'auto', `${scheme}/${tint}: right-column auto alignment`);
      assertVal(picker, 'position', 'relative', `${scheme}/${tint}: picker positioned`);
      assertVal(picker, 'flex', '0 1 208px', `${scheme}/${tint}: picker flexible 208px basis`);
      assertVal(picker, 'width', '208px', `${scheme}/${tint}: picker width`);
      assertVal(picker, 'max-width', '208px', `${scheme}/${tint}: picker max width`);
      assertVal(chimeTest, 'display', 'inline-flex', `${scheme}/${tint}: Test button inline flex`);
      assertVal(chimeTest, 'align-items', 'center', `${scheme}/${tint}: Test centers label`);
      assertVal(chimeTest, 'justify-content', 'center', `${scheme}/${tint}: Test centers label horizontally`);
      assertVal(chimeTest, 'flex', '0 0 auto', `${scheme}/${tint}: Test does not shrink/grow`);
      assertVal(chimeTest, 'min-width', '52px', `${scheme}/${tint}: Test minimum width`);
      assertVal(chimeTest, 'height', '32px', `${scheme}/${tint}: Test height`);
      assertVal(chimeTest, 'padding', '0 12px', `${scheme}/${tint}: Test padding`);
      assertVal(chimeTest, 'border-radius', '10px', `${scheme}/${tint}: Test rounded glass`);
      assertVal(chimeTest, 'font-size', '12px', `${scheme}/${tint}: Test label size`);
      assertVal(chimeTest, 'font-weight', '600', `${scheme}/${tint}: Test weight`);
      // When Sound is absent, the standalone Test row still aligns its nested controls to the same right edge.
      const testOnlyRow = append(doc.body, h('div', { classes: ['dsh-gg-chime-row', 'dsh-gg-chime-row--test-only'], attrs: { 'data-setting': 'chimeSound', 'data-trailing-group': 'true' } }));
      const testOnlyControls = append(testOnlyRow, h('div', { classes: ['dsh-gg-chime-controls', 'dsh-gg-chime-controls--test-only'] }));
      const testOnlyButton = append(testOnlyControls, h('button', { classes: ['dsh-gg-test-cue', 'dsh-gg-chime-test'] }));
      assertVal(testOnlyRow, 'justify-content', 'flex-end', `${scheme}/${tint}: test-only row right aligned`);
      assertVal(testOnlyControls, 'flex', '1 1 auto', `${scheme}/${tint}: test-only controls group fills right column`);
      assertVal(testOnlyControls, 'justify-content', 'flex-end', `${scheme}/${tint}: test-only controls right aligned`);
      assertVal(testOnlyControls, 'margin-left', 'auto', `${scheme}/${tint}: test-only controls auto pushed right`);
      assert.equal(cueRaw(css.longhand(testOnlyButton, 'min-width', normal)), '52px');
      assert.equal(cueRaw(css.longhand(testOnlyButton, 'border-radius', normal)), '10px');
    }
  }
});

// ===========================================================================
// 16. v2.2.10 queued-prompt stacking, borderless island and solid fallback
// ===========================================================================
test('v2.2.10 queued prompt glass', 'queued tray paints above the shared island with no nested box when unified, stays native-sheet based when unified is off, and promotes only that off sheet to an opaque solid under reduced transparency in Dark/Light x Neutral/Cool', () => {
  for (const scheme of ['dark', 'light']) {
    for (const tint of ['neutral', 'cool']) {
      const label = `${scheme}/${tint}`;
      const build = (island) => {
        const doc = makeDocument({ scheme });
        doc.html.attrs['data-gg-command-island'] = island;
        applyRamp(doc, scheme, tint);
        const stack = append(doc.body, h('div', { classes: [hostClass('chat', 'composerstack')] }));
        // Mirrors host order: queue dock precedes the composer card in the stack.
        const dock = append(stack, h('div', { classes: [hostClass('queue', 'dock')], attrs: { 'data-queue-dock': '' } }));
        const panel = append(dock, h('div', { classes: [hostClass('queue', 'panel')] }));
        const list = append(panel, h('ul', { classes: [hostClass('queue', 'list')] }));
        const row = append(list, h('li', { classes: [hostClass('queue', 'row')] }));
        const rowTwo = append(list, h('li', { classes: [hostClass('queue', 'row')] }));
        const preview = append(row, h('span', { classes: [hostClass('queue', 'preview')] }));
        const actions = append(row, h('div', { classes: [hostClass('queue', 'actions')] }));
        const edit = append(actions, h('button', { classes: [hostClass('queue', 'action')] }));
        const remove = append(actions, h('button', { classes: [hostClass('queue', 'action')] }));
        const steer = append(actions, h('button', { classes: [hostClass('queue', 'action')] }));
        const inputRoot = append(stack, h('div', { classes: [hostClass('chat', 'root')] }));
        const card = append(inputRoot, h('div', { classes: [hostClass('chat', 'card')] }));
        return { doc, stack, dock, panel, list, row, rowTwo, preview, actions, edit, remove, steer, card };
      };
      const normal = { scheme, media: MEDIA_NORMAL };
      const reduce = { scheme, media: MEDIA_REDUCE };
      const desktopHover = { scheme, media: { ...MEDIA_NORMAL, hover: 'hover' }, states: new Set(['hover']) };
      const focus = { scheme, media: MEDIA_NORMAL, states: new Set(['focus-visible']) };
      const raw = (el, prop, env, pseudo) => css.longhand(el, prop, env, pseudo);

      // --- Unified Island ON: slab lives on the real stack, never on the card. ---
      const on = build('on');
      const raised = raw(on.dock, 'position', normal);
      assert.equal(raised.raw, 'relative', `${label}: existing queue wrapper positioned, never moved`);
      assert.equal(raised.important, true);
      assert.equal(raw(on.dock, 'z-index', normal).raw, '3', `${label}: queue sits above stack paint and below overlays`);
      assert.equal(raw(on.dock, 'z-index', normal).important, true);
      assert.equal(raw(on.dock, 'pointer-events', normal).raw, 'auto', `${label}: queue interactions stay enabled`);
      assert.equal(raw(on.dock, 'background', normal).raw, 'transparent');
      const stackPosition = raw(on.stack, 'position', normal);
      assert.equal(stackPosition.raw, 'relative', `${label}: enclosing flex stack is the positioned flow anchor`);
      assert.equal(stackPosition.important, true);
      assert.equal(raw(on.stack, 'isolation', normal).raw, 'isolate', `${label}: stack owns the paint stacking context`);
      assert.equal(raw(on.stack, 'row-gap', normal).raw, '7px');
      assert.equal(raw(on.stack, 'row-gap', normal).important, true);
      assert.equal(raw(on.stack, '--dsh-composer-stack-gap', normal).raw, '7px');
      assert.equal(raw(on.stack, '--gg-island-radius', normal).raw, 'var(--dsw-radius-panel, 18px)');
      assert.equal(raw(on.stack, '--gg-island-bottom-inset', normal).raw, '29px', `${label}: only inset stops above constant native metrics strip`);
      for (const retired of ['--gg-island-dock-height', '--gg-queue-expanded', '--gg-queue-extent', '--gg-queue-timeline-extra', '--gg-queue-timeline-reach']) assert.equal(raw(on.stack, retired, normal).raw, null, `${label}: retired reach variable absent: ${retired}`);
      const slab = (prop, env = normal) => raw(on.stack, prop, env, '::before');
      assert.ok(['""', '"" !important'].includes(String(slab('content').raw)) || cueRaw(slab('content')) === '""', `${label}: stack ::before is the real painted slab`);
      assert.equal(slab('content').important, true);
      assert.equal(slab('display').raw, 'block');
      assert.equal(slab('display').important, true);
      assert.equal(slab('position').raw, 'absolute');
      assert.equal(slab('top').raw, '0', `${label}: top is locked to stack real top (zero negative overshoot)`);
      assert.equal(slab('bottom').raw, 'var(--gg-island-bottom-inset, 29px)', `${label}: bottom inset excludes metrics strip only`);
      assert.equal(slab('height').raw, 'auto', `${label}: height follows real content flow at any row/draft count`);
      assert.equal(slab('left').raw, '50%');
      assert.equal(slab('transform').raw, 'translateX(-50%)');
      assert.equal(slab('width').raw, 'calc(min(calc(100% - 2 * var(--dsh-composer-side-clearance, 24px)), var(--dsh-composer-card-max-width, 912px)) + 2px)');
      assert.equal(slab('z-index').raw, '-1', `${label}: paint stays beneath all interactive stack children`);
      assert.equal(slab('z-index').important, true);
      assert.equal(slab('pointer-events').raw, 'none', `${label}: decorative slab never intercepts clicks`);
      assert.equal(slab('pointer-events').important, true);
      assert.equal(slab('border-radius').raw, 'var(--gg-island-radius, 18px)');
      assert.equal(slab('backdrop-filter').raw, 'none', `${label}: slab adds no backdrop blur`);
      assert.equal(slab('backdrop-filter').important, true);
      assert.equal(cueRaw(slab('box-shadow')), 'var(--gg-composer-shadow)');
      const slabBg = cueRaw(slab('background'));
      for (const layer of ['var(--gg-composer-rim) border-box', 'var(--gg-composer-sheen) padding-box', 'linear-gradient(var(--gg-composer-fill), var(--gg-composer-fill)) padding-box', 'var(--gg-composer-backing) padding-box']) assert.ok(slabBg.includes(layer), `${label}: stack paint carries ${layer}`);
      const focusedSlab = slab('box-shadow', { scheme, media: MEDIA_NORMAL, states: new Set(['focus-within']) });
      assert.equal(cueRaw(focusedSlab), 'var(--gg-composer-shadow-focus)', `${label}: composer focus lights the complete stack slab`);
      assert.equal(cueRaw(raw(on.stack, '--gg-composer-fill', normal)), 'rgba(var(--gg-neu-hi), .97)', `${label}: queued stack fill is dense enough to suppress ghosting`);
      assert.equal(cueRaw(raw(on.stack, '--gg-composer-backing', normal)), 'rgba(var(--gg-neu-hi), .92)');
      // Adding the real task-progress dock before the queue changes box height
      // only through normal flex flow; no reach token or paint inset changes.
      append(on.stack, h('section', { classes: ['timeline-dock'] }));
      assert.equal(raw(on.stack, '--gg-island-dock-height', normal).raw, null, `${label}: timeline dock needs no reach token`);
      assert.equal(slab('top').raw, '0', `${label}: paint top stays zero with timeline dock present`);
      assert.equal(slab('height').raw, 'auto', `${label}: paint height stays flow-derived with timeline dock present`);
      on.stack.children.pop();
      // Native card surface, sheen and rim pseudos are all disabled in-flow.
      assert.equal(raw(on.card, 'background', normal).raw, 'transparent', `${label}: card itself drops its surface inside the stack slab`);
      assert.equal(raw(on.card, 'background', normal).important, true);
      assert.equal(raw(on.card, 'box-shadow', normal).raw, 'none');
      assert.equal(raw(on.card, 'border-color', normal).raw, 'transparent');
      assert.equal(raw(on.card, 'border-radius', normal).raw, '0 0 var(--gg-island-radius, var(--dsw-radius-panel, 18px)) var(--gg-island-radius, var(--dsw-radius-panel, 18px))');
      for (const pseudo of ['::before', '::after']) {
        assert.equal(raw(on.card, 'content', normal, pseudo).raw, 'none', `${label}: retired card ${pseudo} paint is hidden`);
        assert.equal(raw(on.card, 'display', normal, pseudo).raw, 'none');
        assert.equal(raw(on.card, 'z-index', normal, pseudo).raw, null, `${label}: no card pseudo stacking hacks`);
      }
      for (const el of [on.dock, on.panel, on.row, on.rowTwo]) {
        for (const prop of ['background', 'background-color', 'background-image', 'border', 'box-shadow']) {
          const got = raw(el, prop, normal);
          // Every nested box is removed; rows stay transparent over the one slab.
          if (prop === 'background') assert.equal(got.raw, 'transparent', `${label}: ${prop} cleared on ${el.classes[0]}`);
          else if (prop === 'background-color') assert.equal(got.raw, 'transparent', `${label}: ${prop} cleared on ${el.classes[0]}`);
          else assert.equal(got.raw, prop === 'border' ? '0' : 'none', `${label}: ${prop} cleared on ${el.classes[0]}`);
          assert.equal(got.important, true, `${label}: ${prop} override on ${el.classes[0]}`);
        }
      }
      const panel = raw(on.panel, 'border-radius', normal);
      assert.equal(panel.raw, '0', `${label}: transparent panel no longer clips rounded corners`);
      assert.equal(raw(on.panel, 'overflow', normal).raw, 'visible');
      assert.equal(raw(on.panel, 'backdrop-filter', normal).raw, 'none', `${label}: no inner backdrop blur`);
      assert.equal(raw(on.panel, 'backdrop-filter', normal).important, true);
      for (const pseudo of ['::before', '::after']) {
        for (const prop of ['content', 'display', 'background', 'border', 'box-shadow', 'backdrop-filter']) {
          const got = raw(on.panel, prop, normal, pseudo);
          assert.equal(got.raw, prop === 'border' ? '0' : 'none', `${label}: ${pseudo} ${prop} removed from nested tray`);
          assert.equal(got.important, true);
        }
        assert.equal(raw(on.panel, 'pointer-events', normal, pseudo).raw, 'none');
      }

      // --- Crisp ink and restrained state feedback. ---
      const primary = 'var(--dsw-alias-label-primary)';
      const secondary = 'var(--dsw-alias-label-secondary)';
      const accent = 'var(--gg-accent-focus, var(--gg-accent-mid))';
      assert.equal(cueRaw(raw(on.preview, 'color', normal)), primary, `${label}: queued message uses primary ink`);
      assert.equal(raw(on.preview, 'color', normal).important, true);
      assert.equal(raw(on.preview, 'opacity', normal).raw, '1');
      assert.equal(raw(on.preview, 'text-shadow', normal).raw, 'none');
      for (const action of [on.edit, on.remove, on.steer]) {
        assert.equal(cueRaw(raw(action, 'color', normal)), secondary, `${label}: icon uses crisp secondary ink at rest`);
        assert.equal(raw(action, 'color', normal).important, true);
        assert.equal(raw(action, 'background', normal).raw, 'transparent');
        assert.equal(raw(action, 'box-shadow', normal).raw, 'none');
        assert.equal(cueRaw(raw(action, 'background', desktopHover)), 'rgba(var(--gg-neu-hi), .16)', `${label}: quiet neutral icon hover wash`);
        assert.equal(raw(action, 'color', desktopHover).raw, primary, `${label}: hover icon promotes to primary ink`);
        assert.equal(raw(action, 'outline', focus).raw, `2px solid ${accent}`, `${label}: keyboard focus uses accent outline`);
        assert.equal(raw(action, 'outline-offset', focus).raw, '0');
        assert.equal(raw(action, 'color', focus).raw, primary);
      }
      // Steer/send-up is the third action in a normal row; its hover wash is accent-aware.
      assert.equal(on.actions.children.length, 3);
      const steerRule = sheet.rules.find((rule) => rule.selector.includes('.F07MqG_actions > .F07MqG_action:last-child:nth-child(3):hover:not(:disabled)'));
      assert.ok(steerRule, `${label}: steer/send-up accent hover rule exists`);
      assert.ok(steerRule.declarations.some((d) => d.prop === 'background' && d.value.includes('var(--gg-accent-focus, var(--gg-accent-mid)) 18%')));
      assert.ok(steerRule.declarations.some((d) => d.prop === 'color' && d.value === accent));

      // --- Reduced transparency, island ON: transparent tray over opaque slab. ---
      assert.equal(raw(on.panel, 'background', reduce).raw, 'transparent');
      assert.equal(raw(on.panel, 'display', reduce, '::before').raw, 'none');
      const reducedSlab = slab('background', reduce);
      assert.equal(reducedSlab.raw, 'var(--gg-composer-solid)', `${label}: opaque stack slab under the transparent tray`);
      assert.equal(reducedSlab.important, true);
      assert.equal(slab('top', reduce).raw, '0', `${label}: reduced fallback keeps real-flow anchor`);
      assert.equal(cueRaw(raw(on.preview, 'color', reduce)), primary, `${label}: primary ink survives reduced transparency`);
      assert.equal(raw(on.preview, 'opacity', reduce).raw, '1');

      // --- Unified Island OFF: native themed sheet remains; reduce makes it opaque. ---
      const off = build('off');
      assert.equal(css.longhand(off.dock, 'z-index', normal).raw, null, `${label}: off keeps native queue flow/order`);
      assert.equal(css.longhand(off.panel, 'border-radius', normal).raw, null, `${label}: off does not remove native sheet shape`);
      assert.equal(css.longhand(off.panel, 'background', normal).raw, null, `${label}: off leaves native ::before sheet in charge`);
      assert.equal(css.longhand(off.row, 'background', normal).raw, null, `${label}: off does not strip native row material`);
      assert.equal(cueRaw(css.longhand(off.preview, 'color', normal)), primary, `${label}: off queued text still crisp primary ink`);
      assert.equal(css.longhand(off.remove, 'color', normal).raw, secondary, `${label}: off icons still crisp secondary ink`);
      assert.equal(cueRaw(css.longhand(off.remove, 'background', desktopHover)), 'rgba(var(--gg-neu-hi), .16)', `${label}: neutral hover available with island off`);
      const offSheet = raw(off.panel, 'background', reduce, '::before');
      assert.equal(offSheet.raw, 'var(--gg-composer-solid)', `${label}: off reduced-transparency sheet is an opaque solid`);
      assert.equal(offSheet.important, true);
      assert.equal(raw(off.panel, 'background-image', reduce, '::before').raw, 'none');
      assert.equal(raw(off.panel, 'backdrop-filter', reduce, '::before').raw, 'none', `${label}: off reduced-transparency sheet drops backdrop blur`);
      assert.equal(raw(off.panel, 'backdrop-filter', reduce, '::before').important, true);
    }
  }
});

(async () => {
  let passed = 0; const failures = [];
  let currentGroup = '';
  for (const entry of tests) {
    if (entry.group !== currentGroup) { currentGroup = entry.group; console.log(`\n${currentGroup}`); }
    try {
      await entry.fn();
      passed += 1;
      console.log(`  ok   ${entry.name}`);
    } catch (error) {
      failures.push({ name: entry.name, error });
      console.log(`  FAIL ${entry.name}`);
      console.log(`       ${String(error && error.message ? error.message : error).split('\n').join('\n       ')}`);
      if (process.env.GG_QA_TRACE) console.log(error.stack);
    }
  }
  console.log(`\n${passed} passed, ${failures.length} failed, ${tests.length} behavioral checks.`);
  if (failures.length) process.exitCode = 1;
})();
