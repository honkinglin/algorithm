// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def sumNumbers(self, root: Optional[TreeNode]) -> int:
        def dfs(node, num):
            if not node:
                return 0
            if not node.left and not node.right:
                return num * 10 + node.val
            left_sum = dfs(node.left, num * 10 + node.val)
            right_sum = dfs(node.right, num * 10 + node.val)
            return left_sum + right_sum
        return dfs(root, 0)
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree, no paths. Answer = 0.' })
    return steps
  }
  const stack = []
  const leaves = {}
  const notes = {}
  let total = 0
  const S = (cur, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(leaves).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, num }) => `dfs(${tr.nodes[id].v}, ${num})`)), vars: [{ name: 'total so far', value: String(total) }], ...o })
  }
  const rec = (id, num) => {
    const n = tr.nodes[id]
    stack.push({ id, num })
    const cur = num * 10 + n.v
    notes[id] = String(cur)
    if (n.l === null && n.r === null) {
      leaves[id] = true
      total += cur
      S(id, { line: [6, 7], speaker: 'K', mood: 'happy', say: `${n.v} is a leaf, the path ends: num * 10 + ${n.v} = ${num} * 10 + ${n.v} = ${cur}, so this path stands for ${cur}. Total so far = ${total}.` })
      stack.pop()
      return cur
    }
    S(id, { line: [3, 8, 9], speaker: 'K', say: `Arrive at ${n.v}. The number so far is ${num}; adding itself gives ${num} * 10 + ${n.v} = ${cur}, passed down to the children. ${n.l === null || n.r === null ? 'Only one child, the empty side returns 0.' : ''}` })
    const ls = n.l === null ? 0 : rec(n.l, cur)
    const rs = n.r === null ? 0 : rec(n.r, cur)
    stack.pop()
    S(null, { line: 10, speaker: 'K', say: `${n.v} receives ${ls} from the left and ${rs} from the right, adds them and passes up ${ls + rs}.` })
    return ls + rs
  }
  const ans = rec(tr.root, 0)
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: `The root returns the sum of all path numbers. Answer = ${ans}.` })
  return steps
}

export const trace = withLang('en', run)
