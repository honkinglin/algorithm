import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/137.md', tracer: 'singleNumberII', fn: 'singleNumber', args: ['nums'],
  gen: () => {
    const pool = Array.from({ length: 16 }, (_, i) => i).sort(() => Math.random() - 0.5)
    const k = rnd(5)
    const nums = [pool[0]]
    for (let i = 1; i <= k; i++) nums.push(pool[i], pool[i], pool[i])
    return { nums: nums.sort(() => Math.random() - 0.5) }
  },
  brute: ({ nums }) => nums.find((x) => nums.filter((y) => y === x).length === 1),
}
