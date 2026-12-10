import { rnd, ints } from './_gen.mjs'
export default {
  page: 'docs/zh/two-pointer/15.md', tracer: 'threeSum', fn: 'threeSum', args: ['nums'], unordered: true,
  gen: () => ({ nums: ints(1 + rnd(8), -4, 4) }),
  brute: ({ nums }) => {
    const a = [...nums].sort((x, y) => x - y), seen = new Set(), out = []
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) for (let k = j + 1; k < a.length; k++) {
      if (a[i] + a[j] + a[k] === 0 && !seen.has(`${a[i]},${a[j]},${a[k]}`)) { seen.add(`${a[i]},${a[j]},${a[k]}`); out.push([a[i], a[j], a[k]]) }
    }
    return out
  },
}
