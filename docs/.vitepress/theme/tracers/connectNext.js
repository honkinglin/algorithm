// Leetcode 116 · 填充每个节点的下一个右侧节点指针
// 故事：上一层已经手拉手，沿着这条链帮下一层牵手。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { parse, view, fmt2 } from './_tree.js'

export const code = `class Solution:
    def connect(self, root: 'Node') -> 'Node':
        leftmost = root
        while leftmost and leftmost.left:
            node = leftmost
            while node:
                node.left.next = node.right
                if node.next:
                    node.right.next = node.next.left
                node = node.next
            leftmost = leftmost.left
        return root
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const size = tr.nodes.length
  let full = (size & (size + 1)) === 0
  const depth = (id) => (id === null ? 0 : 1 + depth(tr.nodes[id].l))
  const perfect = (id, d) => (id === null ? d === 0 : perfect(tr.nodes[id].l, d - 1) && perfect(tr.nodes[id].r, d - 1))
  full = full && perfect(tr.root, depth(tr.root))
  if (!full) return only([], T('这道题要求完美二叉树（节点数 1、3、7、15）。', 'This problem needs a perfect binary tree (1, 3, 7 or 15 nodes).'))
  const { steps, snap } = makeRecorder([])
  const val = (id) => tr.nodes[id].v
  const next = {}
  const notes = {}
  const link = (a, b) => { next[a] = b; notes[a] = '→' + val(b) }
  const levels = () => {
    const out = []
    for (let l = tr.root; l !== null; l = tr.nodes[l].l) {
      const row = []
      for (let x = l; x !== undefined; x = next[x]) row.push(val(x))
      out.push(row)
    }
    return out
  }
  const S = (marks, o) => snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), vars: [], ...o })
  if (tr.root === null) {
    S({}, { line: [3, 4, 12], speaker: 'K', say: T('空树，什么都不用连。答案 = []。', 'An empty tree needs no links. Answer = [].') })
    return steps
  }
  S({ [tr.root]: 'probe' }, { line: 3, speaker: 'K', say: T('根节点这一层只有它自己，已经算连好了。', 'The root level has one node, so it is already linked.') })
  for (let lm = tr.root; tr.nodes[lm].l !== null; lm = tr.nodes[lm].l) {
    for (let x = lm; x !== undefined; x = next[x]) {
      const { l, r } = tr.nodes[x]
      link(l, r)
      S({ [x]: 'probe', [l]: 'add', [r]: 'add' }, { line: 7, speaker: 'K', say: T(`同一个父亲 ${val(x)}：左孩子 ${val(l)} 指向右孩子 ${val(r)}。`, `Same parent ${val(x)}: left child ${val(l)} points to right child ${val(r)}.`) })
      if (next[x] !== undefined) {
        const nl = tr.nodes[next[x]].l
        link(r, nl)
        S({ [x]: 'probe', [next[x]]: 'probe', [r]: 'add', [nl]: 'add' }, { line: [8, 9], speaker: 'K', mood: 'surprised', say: T(`跨父亲：借 ${val(x)} → ${val(next[x])} 这条线，让 ${val(r)} 指向 ${val(nl)}。`, `Across parents: use the link ${val(x)} → ${val(next[x])} to point ${val(r)} at ${val(nl)}.`) })
      }
    }
  }
  S({}, { line: 12, speaker: 'K', mood: 'happy', say: T(`每层都从左到右串好了。答案 = ${fmt2(levels())}。`, `Every level is chained left to right. Answer = ${fmt2(levels())}.`) })
  return steps
}
