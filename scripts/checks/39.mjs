import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/backtrack/39.md', tracer: 'combinationSum', fn: 'combinationSum', args: ['candidates', 'target'], unordered: true,
  gen: () => { const pool = [2, 3, 4, 5, 6, 7, 8]; const candidates = []; for (let n = 1 + rnd(4); n > 0; n--) candidates.push(pool.splice(rnd(pool.length), 1)[0]); return { candidates, target: 1 + rnd(10) } },
  brute: ({ candidates, target }) => { const c = [...candidates].sort((a, b) => a - b); const out = []; const go = (i, path, sum) => { if (i === c.length) { if (sum === target) out.push(path); return } for (let k = 0; sum + k * c[i] <= target; k++) go(i + 1, [...path, ...Array(k).fill(c[i])], sum + k * c[i]) }; go(0, [], 0); return out },
}
