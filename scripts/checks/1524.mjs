import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/prefix-sum/1524.md', tracer: 'oddSubarrays', fn: 'numOfSubarrays', args: ['arr'],
  gen: () => ({ arr: ints(1 + rnd(9), 1, 9) }),
  brute: ({ arr }) => { let c = 0; for (let i = 0; i < arr.length; i++) { let s = 0; for (let j = i; j < arr.length; j++) { s += arr[j]; if (s % 2) c++ } } return c },
}
