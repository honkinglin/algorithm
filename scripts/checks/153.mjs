import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/153.md', tracer: 'findMin', fn: 'findMin', args: ['nums'],
  gen: () => { const pool = Array.from({ length: 20 }, (_, i) => i - 5); const a = []; for (let n = 1 + rnd(10); n > 0; n--) a.push(pool.splice(rnd(pool.length), 1)[0]); a.sort((x, y) => x - y); const k = rnd(a.length); return { nums: [...a.slice(k), ...a.slice(0, k)] } },
  brute: ({ nums }) => Math.min(...nums),
}
