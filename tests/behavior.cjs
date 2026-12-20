'use strict';
// Executable behavioral checks for Get Glassed! v2.2.4 hardening.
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
  let expected = token.value == null ? '' : String(token.value);
  let value = actual;
  if (token.operator.endsWith('=') && token.operator !== '*=' && token.name !== 'class') {
    // HTML enumerated attributes are case-insensitive; class stays exact.
    value = value.toLowerCase(); expected = expected.toLowerCase();
  }
  switch (token.operator) {
    case '=': return actual === token.value || value === expected;
    case '~=': return actual.split(/\s+/).includes(token.value);
    case '|=': return actual === token.value || actual.startsWith(`${token.value}-`);
    case '^=': return actual.startsWith(token.value);
    case '$=': return actual.endsWith(token.value);
    case '*=': return actual.includes(token.value);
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
    return null;
  }
  const LONGHAND_SOURCES = {
    'background-color': ['background-color', 'background'],
    'background-image': ['background-image', 'background'],
    'animation-name': ['animation-name', 'animation'],
    'animation-duration': ['animation-duration', 'animation'],
    'animation-play-state': ['animation-play-state', 'animation'],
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
    ['tools dialog', hostClass('timeline_tools', 'dialog'), '--gg-dialog-solid'],
    ['chat header', hostClass('chat', 'header'), '--gg-header-solid'],
    ['user bubble', '_0b_jRq_bubble', '--gg-bubble-solid'],
  ];
  for (const scheme of ['dark', 'light']) {
    for (const [label, cls, token] of surfaces) {
      const doc = makeDocument({ scheme, readingProtection: 'off', surfaceOpacity: '0.10' });
      const el = addSurface(doc, cls);
      const bg = css.longhand(el, 'background-color', { media: MEDIA_REDUCE });
      assert.equal(bg.important, true, `${scheme}/${label}: OS fallback must win with !important (winner ${bg.selector})`);
      const expectedRaw = token.startsWith('rgb(') ? token : `var(${token})`;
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

test('CSS motion & cue states', 'paused or background-hidden windows freeze an active pulse and release will-change', () => {
  for (const variant of [{ paused: true }, { hidden: true }]) {
    const { overlay, env } = cueOverlayDoc(MEDIA_NORMAL, variant);
    overlay.attrs['data-gg-animating'] = 'true';
    const name = css.longhand(overlay, 'animation-name', env);
    const state = css.longhand(overlay, 'animation-play-state', env);
    const will = css.longhand(overlay, 'will-change', env);
    assert.equal(name.raw, 'dsh-gg-light-pulse', `${JSON.stringify(variant)}: paused still owns the pulse keyframes, awaiting resume`);
    assert.equal(state.raw, 'paused', `${JSON.stringify(variant)}: active pulse must freeze, got ${state.raw} via ${state.selector}`);
    assert.equal(will.raw, 'auto', `${JSON.stringify(variant)}: frozen pulse must not retain compositor hint, got ${will.raw} via ${will.selector}`);
  }
});

test('CSS motion & cue states', 'Command Island rim echo animates only while root pulse is running; reduced motion and approval/teardown leave it inert', () => {
  function rimDoc(media, pulseAttr) {
    const doc = makeDocument({ scheme: 'dark' });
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
function makeControllerHarness({ saved, chimeStore = null, colorScheme = 'dark', sharedLog = null, chimeStoreAccess = 'plain' } = {}) {
  const log = sharedLog || [];
  const initialSettings = saved || t.makeDefaultBackdropSettings();
  const storage = makeFakeStorage(new Map([[schema.settings.key, JSON.stringify(initialSettings)]]), log);
  sandbox.window.localStorage = storage;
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
    removeAttribute(k) { this.attrs.delete(k); }, appendChild(child) { this.children.push(child); child.parentNode = this; return child; },
    removeChild(child) { const i = this.children.indexOf(child); if (i >= 0) this.children.splice(i, 1); child.parentNode = null; return child; },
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
    getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; },
    addEventListener() {}, removeEventListener() {},
  };
  sandbox.document = fakeDocument;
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
    controller, storage, root, body, fakeDocument, chimeStore, ctx, log, overrideLog, overrideEvents,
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
test('Schema, presets & reset', 'v2.2.4 manifest agrees everywhere and the Standard density preset (dim 40) equals a fresh default profile', async () => {
  assert.equal(pkg.version, '2.2.4');
  assert.equal(schema.version, pkg.version);
  assert.equal(t.SCHEMA.version, pkg.version);
  assert.equal(api.GET_GLASSED_VERSION, pkg.version);
  assert.ok(clientSource.includes('"version":"2.2.4"'));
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

function createCueHarness({ withHero = false, profile = null } = {}) {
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
    addEventListener(type, listener) { if (type === 'focus' && typeof listener === 'function') focusListeners.add(listener); },
    removeEventListener(type, listener) { if (type === 'focus') focusListeners.delete(listener); },
    navigator: { userActivation: { hasBeenActive: false } },
  };
  const activeProfile = profile || { ...t.PROFILE_DEFAULTS, completionCue: 'pulse', chimeVolume: 60, minRunDuration: 0 };
  let enabled = true;
  const engine = api.__test.createCueEngine({
    window: win, document: doc,
    getProfile: () => activeProfile,
    isEnabled: () => enabled,
    getCustomChime: () => null,
    getChimeSound: () => 'pulse-courier',
  });
  return {
    doc, root, win, engine, log, timers, observers, focusListeners, raf,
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
  assert.equal(Object.keys(COOL_WALLPAPER_EXPECTED).length, 8);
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
    assert.strictEqual(coolTokens['--dsw-alias-tooltip-bg'], neutral['--dsw-alias-tooltip-bg'], 'non-shared tooltip token passed through unchanged');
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
// Runner
// ===========================================================================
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
