import { rnd } from './_gen.mjs'
export default {
  page: 'docs/zh/linked-list/817.md', tracer: 'numComponents', fn: 'numComponents', args: ['head', 'nums'], list: ['head'],
  gen: () => { const head = Array.from({ length: 1 + rnd(9) }, (_, i) => i).sort(() => Math.random() - 0.5); return { head, nums: head.filter(() => rnd(2)) } },
  brute: ({ head, nums }) => head.map((v) => (nums.includes(v) ? '1' : ' ')).join('').split(' ').filter(Boolean).length,
}
