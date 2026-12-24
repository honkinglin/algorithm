import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/heap/295.md', tracer: 'medianFinder', fn: 'MedianFinder', args: ['ops'],
  jsFn: "(ops) => { const s = new MedianFinder(); return ops.map(([m, ...a]) => { const r = s[m](...a); return r === undefined ? null : r }) }",
  cls: { name: 'MedianFinder', init: 0, ops: true },
  gen: () => { let size = 0; const ops = []; for (let n = 1 + rnd(10); n > 0; n--) { const m = size && rnd(3) === 0 ? 'findMedian' : 'addNum'; if (m === 'addNum') size++; ops.push(m === 'addNum' ? [m, rnd(19) - 9] : [m]) } return { ops } },
  brute: ({ ops }) => { const s = []; return ops.map(([m, a]) => { if (m === 'addNum') { s.push(a); s.sort((x, y) => x - y); return null } const k = s.length >> 1; return s.length % 2 ? s[k] : (s[k - 1] + s[k]) / 2 }) },
}
