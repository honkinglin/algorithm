// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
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

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (!isComplete(tr)) return only([], 'This is not a complete binary tree (every level but the last full, the last filled from the left), please change the input.')
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [15, 18], speaker: 'K', say: 'Empty tree, height 0, 2^0 - 1 = 0. Answer = 0.' })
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
    S(id, ls, { line: [15], speaker: 'K', say: `Rooted at ${n.v}: count down the leftmost side, left height lh = ${ls.length} (the yellow path).` })
    S(id, rs, { line: [16], speaker: 'K', say: `Then count down the rightmost side, right height rh = ${rs.length} (the yellow path).` })
    let res
    if (ls.length === rs.length) {
      res = 2 ** ls.length - 1
      all(id).forEach((x) => { counted[x] = true })
      notes[id] = String(res)
      S(null, [], { line: [17, 18], speaker: 'K', mood: 'happy', say: `lh = rh = ${ls.length}: equal heights, so this subtree is full! No counting one by one: 2^${ls.length} - 1 = ${res}.` })
    } else {
      S(id, [], { line: 19, speaker: 'K', mood: 'surprised', say: `lh = ${ls.length}, rh = ${rs.length}, unequal, so not full. It is 1 + left subtree + right subtree, handed to recursion.` })
      const l = n.l === null ? 0 : rec(n.l)
      const r = n.r === null ? 0 : rec(n.r)
      res = 1 + l + r
      notes[id] = String(res)
      counted[id] = true
      S(null, [], { line: 19, speaker: 'K', say: `${n.v}: 1 + ${l} + ${r} = ${res}.` })
    }
    stack.pop()
    return res
  }
  const ans = rec(tr.root)
  S(null, [], { line: 19, speaker: 'K', mood: 'happy', say: `Answer = ${ans}.` })
  return steps
}

export const trace = withLang('en', run)
