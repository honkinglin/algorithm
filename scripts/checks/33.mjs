import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/33.md', tracer: 'search', fn: 'search', args: ['nums', 'target'],
  gen: () => { const pool = Array.from({ length: 20 }, (_, i) => i - 5); const a = []; for (let n = 1 + rnd(10); n > 0; n--) a.push(pool.splice(rnd(pool.length), 1)[0]); a.sort((x, y) => x - y); const k = rnd(a.length); return { nums: [...a.slice(k), ...a.slice(0, k)], target: rnd(3) ? a[rnd(a.length)] : -5 + rnd(20) } },
  brute: ({ nums, target }) => nums.indexOf(target),
}
