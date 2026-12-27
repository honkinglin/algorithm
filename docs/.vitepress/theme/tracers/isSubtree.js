// Leetcode 572 · 另一棵树的子树
// 故事：拿着小树的图纸，走到大树的每个节点上对一对。
import { makeRecorder, only } from './_kit.js'
import { parse, T as tree, fmtLevel, subtreeOf } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:
        def same(a, b):
            if not a or not b:
                return a is b
            return a.val == b.val and same(a.left, b.left) and same(a.right, b.right)
        def walk(node):
            if not node:
                return False
            return same(node, subRoot) or walk(node.left) or walk(node.right)
        return walk(root)
`

export function trace({ root = '', subRoot = '' } = {}) {
  const big = parse(root)
  const small = parse(subRoot)
  if (big.error || small.error) return only([], big.error || small.error)
  if (big.root === null || small.root === null) return only([], T('两棵树都至少要有一个节点。', 'Both trees need at least one node.'))
  const { steps, snap } = makeRecorder([])
  const S = (bm, sm, o) => snap({ cells: [], trees: [tree(big, { label: T('大树 root', 'root'), marks: bm }), tree(small, { label: T('图纸 subRoot', 'subRoot'), marks: sm })], ...o })
  S({}, {}, { line: 11, speaker: 'K', say: T('从根开始，按前序走遍大树。每到一个节点，就问：以它为根的整棵子树和图纸一样吗？', 'Walk the big tree in preorder. At each node ask: is the whole subtree rooted here identical to the pattern?') })
  // 返回 null 表示完全相同，否则返回第一处不同
  const diff = (a, b, hit) => {
    if (a === null || b === null) return a === b ? null : { a, b }
    if (big.nodes[a].v !== small.nodes[b].v) return { a, b }
    hit.push([a, b])
    return diff(big.nodes[a].l, small.nodes[b].l, hit) || diff(big.nodes[a].r, small.nodes[b].r, hit)
  }
  const walk = (id) => {
    if (id === null) return false
    const hit = []
    const d = diff(id, small.root, hit)
    const bm = Object.fromEntries(hit.map(([a]) => [a, 'add']))
    const sm = Object.fromEntries(hit.map(([, b]) => [b, 'add']))
    const v = big.nodes[id].v
    if (!d) {
      S(bm, sm, { line: [3, 6, 10], speaker: 'K', mood: 'happy', say: T(`从节点 ${v} 开始，每个节点和空位都对上了！`, `Starting at node ${v}, every node and every empty spot matches!`) })
      return true
    }
    if (d.a !== null) bm[d.a] = 'drop'
    if (d.b !== null) sm[d.b] = 'drop'
    const name = (t, i) => (i === null ? T('空', 'empty') : t.nodes[i].v)
    S(bm, sm, { line: [6, 10], speaker: 'K', say: T(`从节点 ${v} 开始对比：遇到大树 ${name(big, d.a)} 对图纸 ${name(small, d.b)}，不一样。`, `Compare from node ${v}: the tree has ${name(big, d.a)} where the pattern has ${name(small, d.b)}. No match.`) })
    return walk(big.nodes[id].l) || walk(big.nodes[id].r)
  }
  const ans = walk(big.root)
  S({}, {}, { line: 11, speaker: 'K', mood: ans ? 'happy' : 'calm', say: T(`${ans ? '找到了一模一样的子树。' : '每个节点都试过了，没有一模一样的。'}答案 = ${ans}。`, `${ans ? 'Found an identical subtree.' : 'Every node was tried, none is identical.'} Answer = ${ans}.`) })
  return steps
}
