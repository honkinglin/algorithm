// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        def dfs(node, left, right):
            if not node:
                return True
            if not (left < node.val < right):
                return False
            isLeftValid = dfs(node.left, left, node.val)
            if not isLeftValid:
                return False
            isRightValid = dfs(node.right, node.val, right)
            if not isRightValid:
                return False
            return True
        return dfs(root, float('-inf'), float('inf'))
`

const f = (x) => (x === -Infinity ? '-∞' : x === Infinity ? '∞' : String(x))

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree, no offending node, so it is valid. Answer = true.' })
    return steps
  }
  const stack = []
  const ok = {}
  const notes = {}
  let broken = null
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(ok).forEach((id) => { marks[id] = 'add' })
    if (broken !== null) marks[broken] = 'drop'
    if (cur !== null && broken === null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, lo, hi }) => `dfs(${tr.nodes[id].v}, ${f(lo)}, ${f(hi)})`)), vars: [], ...o })
  }
  const rec = (id, lo, hi) => {
    const n = tr.nodes[id]
    stack.push({ id, lo, hi })
    notes[id] = `(${f(lo)},${f(hi)})`
    if (!(lo < n.v && n.v < hi)) {
      broken = id
      S(id, { line: [6, 7], speaker: 'K', mood: 'surprised', say: `Arrive at ${n.v}, it must lie in (${f(lo)}, ${f(hi)}), but ${n.v} ${n.v <= lo ? `<= ${f(lo)}` : `>= ${f(hi)}`}: a violation! Return False at once.` })
      stack.pop()
      return false
    }
    ok[id] = true
    S(id, { line: [3, 6], speaker: 'K', say: `Arrive at ${n.v}, allowed range (${f(lo)}, ${f(hi)}); ${n.v} is inside, fine. Going left the upper bound tightens to ${n.v}; going right the lower bound tightens to ${n.v}.` })
    if (n.l !== null && !rec(n.l, lo, n.v)) { stack.pop(); return false }
    if (n.r !== null && !rec(n.r, n.v, hi)) { stack.pop(); return false }
    stack.pop()
    return true
  }
  const res = rec(tr.root, -Infinity, Infinity)
  stack.length = 0
  S(null, { line: res ? 14 : [9, 10, 12, 13], speaker: 'K', mood: res ? 'happy' : 'surprised', say: res ? `Every node is within its allowed range. Answer = true.` : `A node violates the rule, False goes all the way to the root and the rest need no look. Answer = false.` })
  return steps
}

export const trace = withLang('en', run)
