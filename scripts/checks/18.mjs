import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/18.md', tracer: 'fourSum', fn: 'fourSum', args: ['nums', 'target'], unordered: true,
  gen: () => ({ nums: ints(1 + rnd(8), -3, 3), target: -2 + rnd(5) }),
  brute: ({ nums, target }) => {
    const a = [...nums].sort((x, y) => x - y), seen = new Set(), out = []
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) for (let k = j + 1; k < a.length; k++) for (let l = k + 1; l < a.length; l++) {
      const key = `${a[i]},${a[j]},${a[k]},${a[l]}`
      if (a[i] + a[j] + a[k] + a[l] === target && !seen.has(key)) { seen.add(key); out.push([a[i], a[j], a[k], a[l]]) }
    }
    return out
  },
}
