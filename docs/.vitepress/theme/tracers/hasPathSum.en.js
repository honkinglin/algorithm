// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def hasPathSum(self, root: Optional[TreeNode], targetSum: int) -> bool:
        if not root:
            return False
        if not root.left and not root.right:
            return root.val == targetSum
        new_target = targetSum - root.val
        return self.hasPathSum(root.left, new_target) or self.hasPathSum(root.right, new_target)
`

function run({ root = '', targetSum = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [{ name: 'targetSum', value: targetSum }], line: [3, 4], speaker: 'K', say: 'An empty tree has no root-to-leaf path. Answer = false.' })
    return steps
  }
  const stack = []
  const dead = {}
  const notes = {}
  let found = false
  const S = (cur, o, pathOk = false) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = pathOk ? 'add' : 'warn' })
    Object.keys(dead).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = pathOk ? 'add' : 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, t }) => `has(${tr.nodes[id].v}, need ${t})`)), vars: [], ...o })
  }
  const rec = (id, t) => {
    const n = tr.nodes[id]
    stack.push({ id, t })
    notes[id] = 'need ' + t
    let res
    if (n.l === null && n.r === null) {
      res = n.v === t
      if (res) found = true
      S(id, { line: [5, 6], speaker: 'K', mood: res ? 'happy' : 'surprised', say: `Leaf ${n.v}: still need ${t}, ${n.v} ${res ? '=' : '≠'} ${t}, ${res ? 'exact! This path adds up to the target, return True.' : 'no match, this path fails, return False.'}` }, res)
      if (!res) dead[id] = true
    } else {
      const nt = t - n.v
      S(id, { line: [3, 7, 8], speaker: 'K', say: `Arrive at ${n.v}, still need ${t}. Subtract itself, below we need ${t} − ${n.v} = ${nt}. ${n.l === null ? 'The left is empty; an empty tree is no path, returns False; go right.' : n.r === null ? 'The right is empty, only the left.' : 'Try left first, then right if that fails.'}` })
      res = n.l !== null && rec(n.l, nt)
      if (!res && n.r !== null && !found) res = rec(n.r, nt)
    }
    stack.pop()
    if (!res) dead[id] = true
    return res
  }
  const ans = rec(tr.root, targetSum)
  stack.length = 0
  S(null, { line: 8, speaker: 'K', mood: ans ? 'happy' : 'calm', say: ans ? `Found on the left, so the right of the or is skipped. Such a path exists. Answer = true.` : `Every root-to-leaf path was tried and none adds up to ${targetSum}. Answer = false.` })
  return steps
}

export const trace = withLang('en', run)
