// Leetcode 222 · 完全二叉树的节点个数
// 故事：沿最左边量一次高，沿最右边量一次高。一样高就是满的，直接用公式；不一样就拆成左右两半再量。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def countNodes(self, root: Optional[TreeNode]) -> int:
        def leftHeight(node):
            h = 0
            while node:
                h += 1
                node = node.left
            return h
        def rightHeight(node):
            h = 0
            while node:
                h += 1
                node = node.right
            return h
        lh = leftHeight(root)
        rh = rightHeight(root)
        if lh == rh:
            return 2 ** lh - 1
        return 1 + self.countNodes(root.left) + self.countNodes(root.right)
`

function isComplete(tr) {
  const pos = []
  const go = (id, p) => { if (id === null) return; pos.push(p); go(tr.nodes[id].l, 2 * p); go(tr.nodes[id].r, 2 * p + 1) }
  go(tr.root, 1)
  pos.sort((a, b) => a - b)
  return pos.every((p, i) => p === i + 1)
}

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (!isComplete(tr)) return only([], '这不是一棵完全二叉树（最后一层以外必须填满，最后一层要靠左），请换一个输入。')
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [15, 18], speaker: 'K', say: '空树，高度 0，2^0 - 1 = 0。答案 = 0。' })
    return steps
  }
  const stack = []
  const counted = {}
  const notes = {}
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(counted).forEach((id) => { marks[id] = 'add' })
    ;(extra || []).forEach((id) => { marks[id] = 'probe' })
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map((id) => `count(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  const spine = (id, side) => { const out = []; while (id !== null) { out.push(id); id = tr.nodes[id][side] } return out }
  const all = (id) => (id === null ? [] : [id, ...all(tr.nodes[id].l), ...all(tr.nodes[id].r)])
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    const ls = spine(id, 'l')
    const rs = spine(id, 'r')
    S(id, ls, { line: [15], speaker: 'K', say: `以 ${n.v} 为根：沿着最左边一路往下数，左高 lh = ${ls.length}（黄色这条路）。` })
    S(id, rs, { line: [16], speaker: 'K', say: `再沿着最右边一路往下数，右高 rh = ${rs.length}（黄色这条路）。` })
    let res
    if (ls.length === rs.length) {
      res = 2 ** ls.length - 1
      all(id).forEach((x) => { counted[x] = true })
      notes[id] = String(res)
      S(null, [], { line: [17, 18], speaker: 'K', mood: 'happy', say: `lh = rh = ${ls.length}：左右一样高，说明这棵子树是满的！不用一个个数，直接 2^${ls.length} - 1 = ${res}。` })
    } else {
      S(id, [], { line: 19, speaker: 'K', mood: 'surprised', say: `lh = ${ls.length}，rh = ${rs.length}，不一样高，不是满的。只好 1 + 左子树 + 右子树，把左右两半分别交给递归。` })
      const l = n.l === null ? 0 : rec(n.l)
      const r = n.r === null ? 0 : rec(n.r)
      res = 1 + l + r
      notes[id] = String(res)
      counted[id] = true
      S(null, [], { line: 19, speaker: 'K', say: `${n.v}：1 + ${l} + ${r} = ${res}。` })
    }
    stack.pop()
    return res
  }
  const ans = rec(tr.root)
  S(null, [], { line: 19, speaker: 'K', mood: 'happy', say: `答案 = ${ans}。` })
  return steps
}
