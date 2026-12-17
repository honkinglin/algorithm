import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/46.md', tracer: 'permute', fn: 'permute', args: ['nums'], unordered: true,
  gen: () => ({ nums: [...Array(10).keys()].sort(() => Math.random() - 0.5).slice(0, 1 + rnd(3)) }),
  brute: ({ nums }) => { const out = []; const go = (p, rest) => { if (!rest.length) out.push(p); rest.forEach((x, i) => go([...p, x], rest.filter((_, j) => j !== i))) }; go([], nums); return out },
}
