import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/array/136.md', tracer: 'singleNumber', fn: 'singleNumber', args: ['nums'],
  gen: () => { const pool = Array.from({ length: 41 }, (_, i) => i - 20); const take = () => pool.splice(rnd(pool.length), 1)[0]; const single = take(); const nums = [single]; for (let i = rnd(6); i > 0; i--) { const v = take(); nums.splice(rnd(nums.length + 1), 0, v); nums.splice(rnd(nums.length + 1), 0, v) } return { nums, single } },
  brute: ({ single }) => single,
}
