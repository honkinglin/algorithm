import { rnd } from './_gen.mjs'
const expr = (d) => { if (d > 1 || !rnd(3)) return rnd(2) ? 't' : 'f'; const op = '!&|'[rnd(3)]; return `${op}(${Array.from({ length: op === '!' ? 1 : 1 + rnd(3) }, () => expr(d + 1)).join(',')})` }
const ev = (s) => { let i = 0; const go = () => { const c = s[i++]; if (c === 't') return true; if (c === 'f') return false; i++; const v = [go()]; while (s[i] === ',') { i++; v.push(go()) } i++; return c === '!' ? !v[0] : c === '&' ? v.every(Boolean) : v.some(Boolean) }; return go() }
export default {
  page: 'docs/zh/stack/1106.md', tracer: 'parseBoolExpr', fn: 'parseBoolExpr', args: ['expression'],
  gen: () => { let expression; do expression = expr(0); while (expression.length > 24); return { expression } },
  brute: ({ expression }) => ev(expression),
}
