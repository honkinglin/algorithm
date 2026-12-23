// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def getMinimumDifference(self, root: Optional[TreeNode]) -> int:
        prev = None
        ans = float('inf')
        def dfs(node):
            nonlocal ans, prev
            if not node:
                return
            dfs(node.left)
            if prev is not None:
                ans = min(ans, node.val - prev.val)
            prev = node
            dfs(node.right)
        dfs(root)
        return ans
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (tr.nodes.length < 2) return only([], 'At least 2 nodes are needed for a difference.')
  const order = []
  const walk = (id) => { if (id === null) return; walk(tr.nodes[id].l); order.push(id); walk(tr.nodes[id].r) }
  walk(tr.root)
  const cells = order.map((id) => String(tr.nodes[id].v))
  const { steps, snap } = makeRecorder(cells)
  let ans = Infinity
  let prev = null
  const done = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    Object.keys(done).forEach((i) => { marks[i] = 'drop' })
    const tm = {}
    stack.forEach((id) => { tm[id] = 'warn' })
    Object.keys(done).forEach((i) => { tm[order[i]] = 'drop' })
    if (cur !== null) tm[order[cur]] = 'probe'
    if (cur !== null) marks[cur] = 'probe'
    if (prev !== null) marks[prev] = 'warn'
    return snap({ marks, ...view(tr, { marks: tm }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [{ name: 'ans', value: ans === Infinity ? 'inf' : ans }], ...o })
  }
  S(null, { line: [3, 4], speaker: 'K', say: `An inorder walk (left → root → right) reads a BST from small to large: ${cells.join(' → ')}. The smallest difference is between neighbours, so just remember the previous number prev and subtract on each new one.` })
  const dfs = (id) => {
    if (id === null) return
    stack.push(id)
    dfs(tr.nodes[id].l)
    const idx = order.indexOf(id)
    const v = tr.nodes[id].v
    let line
    let say
    let mood = 'calm'
    if (prev === null) {
      line = [10, 12]
      say = `Read ${v}: the first number, nothing before it, just store it as prev.`
    } else {
      const d = v - tr.nodes[order[prev]].v
      const better = d < ans
      line = [10, 11, 12]
      if (better) mood = 'happy'
      say = `Read ${v}: ${v} - ${tr.nodes[order[prev]].v} = ${d} from the previous ${tr.nodes[order[prev]].v}. ${better ? (ans === Infinity ? 'This is the first difference, take it as the minimum for now.' : `Smaller than the previous minimum ${ans}, update!`) : `Not smaller than the minimum ${ans}.`}`
      ans = Math.min(ans, d)
    }
    stack.pop()
    S(idx, { line, speaker: 'K', mood, say })
    if (prev !== null) done[prev] = true
    prev = idx
    dfs(tr.nodes[id].r)
  }
  dfs(tr.root)
  Object.keys(done).forEach((k) => { delete done[k] })
  prev = null
  S(null, { line: [15], speaker: 'K', mood: 'happy', say: `All read. Answer = ${ans}.` })
  return steps
}

export const trace = withLang('en', run)
