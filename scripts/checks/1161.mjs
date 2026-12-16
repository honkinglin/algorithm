import { randTree } from './_gen.mjs'
import { parse } from '../../docs/.vitepress/theme/tracers/_tree.js'
export default {
  page: 'docs/zh/binary-tree/1161.md', tracer: 'maxLevelSum', fn: 'maxLevelSum', args: ['root'], tree: ['root'],
  gen: () => { for (;;) { const root = randTree(13, -5, 9); if (root.length) return { root } } },
  brute: ({ root }) => { const t = parse(root); let q = [t.root]; let best = -Infinity; let bl = 1; let lv = 1; while (q.length) { const s = q.reduce((x, id) => x + t.nodes[id].v, 0); if (s > best) { best = s; bl = lv } q = q.flatMap((id) => [t.nodes[id].l, t.nodes[id].r].filter((c) => c !== null)); lv++ } return bl },
}
