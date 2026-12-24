import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-search/1095.md', tracer: 'mountainSearch', fn: 'findInMountainArray', args: ['target', 'arr'],
  jsFn: '(target, arr) => findInMountainArray(target, { get: (i) => arr[i], length: () => arr.length })',
  pyFn: "lambda target, arr: Solution().findInMountainArray(target, type('M', (), {'get': lambda s, i: arr[i], 'length': lambda s: len(arr)})())",
  gen: () => { const pick = () => [...Array(15).keys()].sort(() => Math.random() - 0.5).slice(0, 1 + rnd(5)).sort((a, b) => a - b); const up = pick(); const down = pick().filter((x) => x < 20).reverse(); return { target: rnd(18), arr: [...up, 20, ...down] } },
  brute: ({ target, arr }) => arr.indexOf(target),
}
