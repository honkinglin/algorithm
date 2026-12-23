import { rnd, ints } from './_gen.mjs'
const list = () => ints(rnd(7), -5, 9).sort((a, b) => a - b)
export default {
  page: 'docs/zh/linked-list/21.md', tracer: 'mergeTwoLists', fn: 'mergeTwoLists', args: ['list1', 'list2'], list: ['list1', 'list2'], listOut: true,
  gen: () => ({ list1: list(), list2: list() }),
  brute: ({ list1, list2 }) => [...list1, ...list2].sort((a, b) => a - b),
}
