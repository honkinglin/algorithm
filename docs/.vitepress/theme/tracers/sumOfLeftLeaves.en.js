// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def sumOfLeftLeaves(self, root: Optional[TreeNode]) -> int:
        def dfs(node: Optional[TreeNode], is_left: bool) -> int:
            if node is None:
                return 0
            if not node.left and not node.right:
                return node.val if is_left else 0
            left_sum = dfs(node.left, True)
            right_sum = dfs(node.right, False)
            return left_sum + right_sum
        return dfs(root, False)
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree, no leaves. Answer = 0.' })
    return steps
  }
  const stack = []
  const done = {}
  const notes = {}
  const hit = {}
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = hit[id] ? 'add' : 'drop' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, left }) => `dfs(${tr.nodes[id].v}, ${left ? 'left' : 'right'})`)), vars: [], ...o })
  }
  const rec = (id, left) => {
    const n = tr.nodes[id]
    stack.push({ id, left })
    let sum
    if (n.l === null && n.r === null) {
      sum = left ? n.v : 0
      done[id] = true
      hit[id] = left
      notes[id] = String(sum)
      S(id, { line: [6, 7], speaker: 'K', mood: left ? 'happy' : 'calm', say: left ? `${n.v} is a leaf and a left child: pass up ${n.v}.` : `${n.v} is a leaf but it is ${stack.length === 1 ? 'the root (not a left child)' : 'a right child'}: does not count, pass up 0.` })
    } else {
      S(id, { line: [4, 8, 9], speaker: 'K', say: `Arrive at ${n.v} (a ${left ? 'left' : 'right'} child), not a leaf. The left child gets is_left = True, the right False; add what both pass up.` })
      const ls = n.l === null ? 0 : rec(n.l, true)
      const rs = n.r === null ? 0 : rec(n.r, false)
      sum = ls + rs
      done[id] = true
      notes[id] = String(sum)
      stack.pop()
      stack.push({ id, left })
      S(id, { line: 10, speaker: 'K', mood: 'happy', say: `${n.v} receives ${ls} from the left and ${rs} from the right, adds them and passes up ${sum}.` })
    }
    stack.pop()
    return sum
  }
  const ans = rec(tr.root, false)
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: `What the root passes up is the sum of all left leaves. Answer = ${ans}.` })
  return steps
}

export const trace = withLang('en', run)
