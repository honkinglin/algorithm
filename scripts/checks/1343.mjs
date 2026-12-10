import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/sliding-window/1343.md', tracer: 'numOfSubarrays', fn: 'numOfSubarrays', args: ['arr', 'k', 'threshold'],
  gen: () => { const arr = ints(1 + rnd(9), 1, 9); return { arr, k: 1 + rnd(arr.length), threshold: 1 + rnd(8) } },
  brute: ({ arr, k, threshold }) => { let c = 0; for (let i = 0; i + k <= arr.length; i++) if (arr.slice(i, i + k).reduce((x, y) => x + y, 0) / k >= threshold) c++; return c },
}
