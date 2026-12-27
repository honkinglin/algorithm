import { rnd } from './_gen.mjs'
const perms = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])))
export default {
  page: 'docs/zh/array/179.md', tracer: 'largestNumber', fn: 'largestNumber', args: ['nums'],
  gen: () => ({ nums: Array.from({ length: 1 + rnd(5) }, () => [0, 3, 30, 34, 5, 9, 121, 12][rnd(8)]) }),
  brute: ({ nums }) => { const best = perms(nums.map(String)).map((p) => p.join('')).sort().at(-1); return /^0+$/.test(best) ? '0' : best },
}
