import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/57.md', tracer: 'insertInterval', fn: 'insert', args: ['intervals', 'newInterval'],
  gen: () => { let at = 0; const intervals = Array.from({ length: rnd(6) }, () => { const s = at + rnd(4); const e = s + rnd(3); at = e + 1; return [s, e] }); const s = rnd(18); return { intervals, newInterval: [s, s + rnd(6)] } },
  brute: ({ intervals, newInterval }) => { const all = [...intervals, newInterval].map((p) => [...p]).sort((a, b) => a[0] - b[0]); const r = []; for (const p of all) { const l = r.at(-1); if (l && p[0] <= l[1]) l[1] = Math.max(l[1], p[1]); else r.push(p) } return r },
}
