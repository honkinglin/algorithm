// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack, toLevel } from './_tree.js'

export const code = `class Solution:
    def searchBST(self, root: Optional[TreeNode], val: int) -> Optional[TreeNode]:
        def dfs(node, val):
            if not node:
                return None
            if val < node.val:
                return dfs(node.left, val)
            elif val > node.val:
                return dfs(node.right, val)
            else:
                return node
        return dfs(root, val)
`

const sub = (tr, id) => '[' + toLevel({ nodes: tr.nodes, root: id }).map((v) => (v === null ? 'null' : v)).join(',') + ']'

function run({ root = '', val = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  const vars = [{ name: 'val', value: String(val) }]
  const stack = []
  const gone = {}
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(gone).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, ...(o.extra || {}) }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars, ...o })
  }
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars, line: [4, 5], speaker: 'K', say: `Empty tree, ${val} not found. Answer = [].` })
    return steps
  }
  const all = (id) => (id === null ? [] : [id, ...all(tr.nodes[id].l), ...all(tr.nodes[id].r)])
  let id = tr.root
  S(null, { line: [3, 12], speaker: 'K', say: `Find ${val} in the binary search tree. At each node compare: smaller go left, bigger go right, discarding half the tree each time.` })
  while (id !== null) {
    const n = tr.nodes[id]
    stack.push(id)
    if (val === n.v) {
      const marks = {}
      all(id).forEach((x) => { marks[x] = 'add' })
      stack.pop()
      snap({ cells: [], ...view(tr, { marks }), stack: callStack(stack.map((x) => `dfs(${tr.nodes[x].v})`)), vars, line: [9, 10, 11], speaker: 'K', mood: 'happy', say: `${val} == ${n.v}, found! Return this node with its whole subtree (green). Answer = ${sub(tr, id)}.` })
      return steps
    }
    const next = val < n.v ? n.l : n.r
    const dir = val < n.v ? 'left' : 'right'
    S(id, { line: val < n.v ? [6, 7] : [8, 9], speaker: 'K', say: `Arrive at ${n.v}. ${val} ${val < n.v ? '<' : '>'} ${n.v}, the target is ${val < n.v ? 'smaller' : 'bigger'}, so it is on the ${dir}. The whole ${val < n.v ? 'right' : 'left'} subtree is discarded. ${next === null ? `But the ${dir} side is empty.` : ''}` })
    all(val < n.v ? n.r : n.l).forEach((x) => { gone[x] = true })
    id = next
  }
  S(null, { line: [4, 5], speaker: 'K', mood: 'surprised', say: `Reached an empty spot without meeting ${val}: it is not in the tree, return None. Answer = [].` })
  return steps
}

export const trace = withLang('en', run)
