// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        x = root.val
        if p.val < x and q.val < x:
            return self.lowestCommonAncestor(root.left, p, q)
        if p.val > x and q.val > x:
            return self.lowestCommonAncestor(root.right, p, q)
        return root
`

function run({ root = '', p = 0, q = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const find = (v) => tr.nodes.findIndex((n) => n.v === v)
  const pi = find(p)
  const qi = find(q)
  if (tr.root === null || pi < 0 || qi < 0) return only([], 'p and q must both be values of nodes in the tree.')
  const { steps, snap } = makeRecorder([])
  const stack = []
  const labels = [{ name: 'p', id: pi }, { name: 'q', id: qi }]
  const vars = [{ name: 'p', value: String(p) }, { name: 'q', value: String(q) }]
  const S = (cur, marks0, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, marks0 || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, labels }), stack: callStack(stack.map((id) => `lca(${tr.nodes[id].v})`)), vars, ...o })
  }
  S(null, {}, { line: [2], speaker: 'K', say: `Find the lowest common ancestor of p = ${p} and q = ${q}. Start at the root and use smaller left, bigger right: at each node, comparing p and q with it tells where to go.` })
  let id = tr.root
  for (;;) {
    const n = tr.nodes[id]
    stack.push(id)
    if (p < n.v && q < n.v) {
      S(id, {}, { line: [3, 4, 5], speaker: 'K', say: `Arrive at ${n.v}. Both p = ${p} and q = ${q} are smaller than ${n.v}, so both are in the left subtree and so is the ancestor. Go left.` })
      id = n.l
    } else if (p > n.v && q > n.v) {
      S(id, {}, { line: [3, 6, 7], speaker: 'K', say: `Arrive at ${n.v}. Both p = ${p} and q = ${q} are bigger than ${n.v}, so both are in the right subtree and so is the ancestor. Go right.` })
      id = n.r
    } else {
      S(id, { [id]: 'add' }, { line: [3, 8], speaker: 'K', mood: 'happy', say: n.v === p || n.v === q ? `Arrive at ${n.v}: it is ${n.v === p ? 'p' : 'q'} itself (a node may be its own ancestor) and the other is below it. That is the one! Answer = ${n.v}.` : `Arrive at ${n.v}: one of p and q is smaller and one bigger, so it splits them to two sides. It is the lowest common ancestor! Answer = ${n.v}.` })
      return steps
    }
  }
}

export const trace = withLang('en', run)
