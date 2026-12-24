import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/2181.md', tracer: 'mergeZeros', fn: 'mergeNodes', args: ['head'], list: ['head'], listOut: true,
  gen: () => { let head = [0]; for (let s = 1 + rnd(3); s > 0; s--) head = head.concat(ints(1 + rnd(3), 1, 9), 0); return { head: head.length > 12 ? [0, 1, 0] : head } },
  brute: ({ head }) => { const out = []; let t = 0; head.slice(1).forEach((v) => { if (v) t += v; else { out.push(t); t = 0 } }); return out },
}
