import { randTree, rnd } from './_gen.mjs'
const distinct = (a) => { const vs = a.filter((v) => v !== null).map((_, i) => i + 1).sort(() => Math.random() - 0.5); let k = 0; return a.map((v) => (v === null ? null : vs[k++])) }
export default {
  page: 'docs/zh/binary-tree/1379.md', tracer: 'getTargetCopy', fn: 'getTargetCopy', args: ['original', 'cloned', 'target'], tree: ['original', 'cloned'], nodeArgs: ['target'], nodeOut: true,
  gen: () => { for (;;) { const original = distinct(randTree(13)); const vs = original.filter((v) => v !== null); if (vs.length) return { original, cloned: original, target: vs[rnd(vs.length)] } } },
  brute: ({ target }) => target,
}
