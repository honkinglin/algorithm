import { rnd } from './_gen.mjs'
const list = () => Array.from({ length: 12 }, (_, i) => i + 1).filter(() => rnd(2)).slice(0, 8)
export default {
  page: 'docs/zh/two-pointer/1213.md', tracer: 'threeIntersection', fn: 'arraysIntersection', args: ['arr1', 'arr2', 'arr3'],
  gen: () => ({ arr1: list(), arr2: list(), arr3: list() }),
  brute: ({ arr1, arr2, arr3 }) => arr1.filter((v) => arr2.includes(v) && arr3.includes(v)),
}
