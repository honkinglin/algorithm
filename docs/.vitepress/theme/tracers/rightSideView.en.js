// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def rightSideView(self, root: Optional[TreeNode]) -> List[int]:
        ans = []
        def dfs(node, depth):
            if not node:
                return
            if depth == len(ans):
                ans.append(node.val)
            dfs(node.right, depth + 1)
            dfs(node.left, depth + 1)
        dfs(root, 0)
        return ans
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [5, 6], speaker: 'K', say: 'Empty tree, nothing to see. Answer = [].' })
    return steps
  }
  const ans = []
  const seen = {}
  const notes = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(seen).forEach((id) => { marks[id] = seen[id] })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, d }) => `dfs(${tr.nodes[id].v}, ${d})`)), vars: [{ name: 'ans', value: '[' + ans.join(',') + ']' }], ...o })
  }
  const rec = (id, d) => {
    const n = tr.nodes[id]
    stack.push({ id, d })
    notes[id] = 'level ' + (d + 1) + ' '
    if (d === ans.length) {
      ans.push(n.v)
      seen[id] = 'add'
      S(id, { line: [4, 7, 8], speaker: 'K', mood: 'happy', say: `Arrive at ${n.v}, depth ${d}. ans has only ${d} number(s), so level ${d + 1} has no representative yet: this is the first node of level ${d + 1} reached, the rightmost one, visible from the right. Record ${n.v}.` })
    } else {
      seen[id] = 'drop'
      S(id, { line: [4, 7], speaker: 'K', say: `Arrive at ${n.v}, depth ${d}. Level ${d + 1} already has one (ans length ${ans.length}), so ${n.v} is hidden behind it.` })
    }
    if (n.r !== null) rec(n.r, d + 1)
    if (n.l !== null) rec(n.l, d + 1)
    stack.pop()
  }
  S(null, { line: [3, 11], speaker: 'K', say: 'Stand on the right of the tree: only the rightmost node of each level is visible. Visit the right subtree first, then the left; the first node reached on each level is the visible one. depth equal to len(ans) means this level is not recorded yet.' })
  rec(tr.root, 0)
  stack.length = 0
  S(null, { line: 12, speaker: 'K', mood: 'happy', say: `All walked. Answer = [${ans.join(',')}].` })
  return steps
}

export const trace = withLang('en', run)
