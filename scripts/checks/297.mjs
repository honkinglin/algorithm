import { randTree } from './_gen.mjs'
export default {
  page: 'docs/zh/binary-tree/297.md', tracer: 'serializeTree', fn: 'Codec', args: ['root'], tree: ['root'], treeOut: true, codec: true,
  jsFn: '(root) => new Codec().deserialize(new Codec().serialize(root))',
  gen: () => ({ root: randTree(7, -9, 19) }),
  brute: ({ root }) => root,
}
