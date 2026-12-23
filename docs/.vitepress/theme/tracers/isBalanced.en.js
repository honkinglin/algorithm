// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def isBalanced(self, root: Optional[TreeNode]) -> bool:
        def get_height(node):
            if node is None:
                return 0
            left_height = get_height(node.left)
            if left_height == -1:
                return -1
            right_height = get_height(node.right)
            if right_height == -1 or abs(left_height - right_height) > 1:
                return -1
            return max(left_height, right_height) + 1
        return get_height(root) != -1
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree, height 0, no node is unbalanced. Answer = true.' })
    return steps
  }
  const stack = []
  const good = {}
  const bad = {}
  const notes = {}
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(good).forEach((id) => { marks[id] = 'add' })
    Object.keys(bad).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map((id) => `get_height(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, { line: [3, 4, 6], speaker: 'K', say: `Arrive at ${n.v}. Ask the left first: how tall are you, and balanced? ${n.l === null ? '(the left is an empty tree, height 0)' : ''}` })
    const lh = n.l === null ? 0 : rec(n.l)
    if (lh === -1) {
      stack.pop()
      bad[id] = true
      notes[id] = '-1'
      S(null, { line: [7, 8], speaker: 'K', mood: 'surprised', say: `The left already reported unbalanced (-1), so ${n.v} need not look right: pass -1 up.` })
      return -1
    }
    S(id, { line: 9, speaker: 'K', say: `The left height is ${lh}. Now ask the right. ${n.r === null ? '(the right is an empty tree, height 0)' : ''}` })
    const rh = n.r === null ? 0 : rec(n.r)
    stack.pop()
    if (rh === -1) {
      bad[id] = true
      notes[id] = '-1'
      S(null, { line: [10, 11], speaker: 'K', mood: 'surprised', say: `The right already reported unbalanced (-1), so ${n.v} passes -1 up too.` })
      return -1
    }
    if (Math.abs(lh - rh) > 1) {
      bad[id] = true
      notes[id] = '-1'
      S(null, { line: [10, 11], speaker: 'K', mood: 'surprised', say: `${n.v}: left height ${lh}, right height ${rh}, difference ${Math.abs(lh - rh)}, more than 1, unbalanced! Return -1.` })
      return -1
    }
    const h = Math.max(lh, rh) + 1
    good[id] = true
    notes[id] = String(h)
    S(null, { line: 12, speaker: 'K', mood: 'happy', say: `${n.v}: left ${lh}, right ${rh}, difference ${Math.abs(lh - rh)}, not more than 1, balanced. Height = max(${lh}, ${rh}) + 1 = ${h}.` })
    return h
  }
  const h = rec(tr.root)
  S(null, { line: 13, speaker: 'K', mood: h === -1 ? 'surprised' : 'happy', say: `The root returns ${h}: ${h === -1 ? '-1, so some node is unbalanced' : 'not -1, so the whole tree is balanced'}. Answer = ${h !== -1}.` })
  return steps
}

export const trace = withLang('en', run)
