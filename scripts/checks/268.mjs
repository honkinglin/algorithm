import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/268.md', tracer: 'missingNumber', fn: 'missingNumber', args: ['nums'],
  gen: () => { const n = 1 + rnd(10); const a = Array.from({ length: n + 1 }, (_, i) => i).sort(() => Math.random() - 0.5); a.pop(); return { nums: a } },
  brute: ({ nums }) => Array.from({ length: nums.length + 1 }, (_, i) => i).find((v) => !nums.includes(v)),
}
