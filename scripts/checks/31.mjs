import { rnd, ints } from './_gen.mjs'
const perms = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])))
const cmp = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0 }
export default {
  page: 'docs/zh/array/31.md', tracer: 'nextPermutation', fn: 'nextPermutation', args: ['nums'], inplace: 0,
  gen: () => ({ nums: ints(1 + rnd(6), 1, 5) }),
  // 列出全部排列排序，取下一个
  brute: ({ nums }) => { const all = perms(nums).sort(cmp); return all.find((p) => cmp(p, nums) > 0) ?? all[0] },
}
