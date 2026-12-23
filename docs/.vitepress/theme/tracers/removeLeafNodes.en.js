// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack, clone, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def removeLeafNodes(self, root: Optional[TreeNode], target: int) -> Optional[TreeNode]:
        def dfs(node):
            if not node:
                return None
            node.left = dfs(node.left)
            node.right = dfs(node.right)
            if not node.left and not node.right and node.val == target:
                return None
            return node
        return dfs(root)
`

function run({ root = '', target = 0 } = {}) {
  const t0 = parse(root)
  if (t0.error) return only([], t0.error)
  const { steps, snap } = makeRecorder([])
  const vars = [{ name: 'target', value: target }]
  if (t0.root === null) {
    snap({ cells: [], ...view(t0), vars, line: [4, 5], speaker: 'K', say: 'Empty tree. Answer = [].' })
    return steps
  }
  const tr = clone(t0)
  const stack = []
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars, ...o })
  }
  S(null, {}, { line: [3], speaker: 'K', say: `Delete every leaf with value ${target}; if a parent then becomes a leaf with value ${target}, delete it too. Working bottom up makes this happen naturally: handle the children first, then check whether you are a leaf.` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, {}, { line: [6, 7], speaker: 'K', say: `Arrive at ${n.v}: handle both sides first.` })
    if (n.l !== null) n.l = dfs(n.l)
    if (n.r !== null) n.r = dfs(n.r)
    const leaf = n.l === null && n.r === null
    if (leaf && n.v === target) {
      S(id, { [id]: 'drop' }, { line: [8, 9], speaker: 'K', mood: 'surprised', say: `Back at ${n.v}: now a leaf (no children left) with value ${target}, delete it! Return None.` })
      stack.pop()
      return null
    }
    S(id, { [id]: 'add' }, { line: [8, 10], speaker: 'K', mood: 'happy', say: leaf ? `Back at ${n.v}: a leaf, but the value is not ${target}, keep it.` : `Back at ${n.v}: it still has children, not a leaf, keep it.` })
    stack.pop()
    return id
  }
  tr.root = dfs(tr.root)
  stack.length = 0
  S(null, {}, { line: [11], speaker: 'K', mood: 'happy', say: `All done. Answer = ${fmtLevel(tr)}.` })
  return steps
}

export const trace = withLang('en', run)
