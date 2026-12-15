export default {
  page: 'docs/zh/binary-tree/222.md', tracer: 'countNodes', fn: 'countNodes', args: ['root'], tree: ['root'],
  gen: () => ({ root: Array.from({ length: Math.floor(Math.random() * 16) }, () => 1 + Math.floor(Math.random() * 9)) }),
  brute: ({ root }) => root.length,
}
