import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/287.md', tracer: 'findDuplicate', fn: 'findDuplicate', args: ['nums'],
  // 1..n 打乱后，把若干个位置改成同一个重复值
  gen: () => { const n = 1 + rnd(9); const pool = Array.from({ length: n }, (_, i) => i + 1); const d = 1 + rnd(n); const rest = pool.filter((v) => v !== d); const extra = rnd(rest.length + 1); const nums = [d, d, ...rest.slice(extra), ...Array(extra).fill(d)]; for (let i = nums.length - 1; i > 0; i--) { const j = rnd(i + 1); [nums[i], nums[j]] = [nums[j], nums[i]] } return { nums } },
  brute: ({ nums }) => nums.find((v, i) => nums.indexOf(v) !== i),
}
