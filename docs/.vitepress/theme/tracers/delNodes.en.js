// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, T, callStack, clone, subtreeOf, fmtLevel } from './_tree.js'

export const code = `class Solution:
    def delNodes(self, root: Optional[TreeNode], to_delete: List[int]) -> List[TreeNode]:
        result = []
        delete_set = set(to_delete)
        def dfs(node):
            if not node:
                return None
            node.left = dfs(node.left)
            node.right = dfs(node.right)
            if node.val in delete_set:
                if node.left:
                    result.append(node.left)
                if node.right:
                    result.append(node.right)
                return None
            return node
        if dfs(root):
            result.append(root)
        return result
`

function run({ root = '', to_delete = [] } = {}) {
  const t0 = parse(root)
  if (t0.error) return only([], t0.error)
  const vars0 = [{ name: 'to_delete', value: '[' + to_delete.join(',') + ']' }]
  const { steps, snap } = makeRecorder([])
  if (t0.root === null) {
    snap({ cells: [], ...view(t0), vars: vars0, line: [6, 7], speaker: 'K', say: 'Empty tree, no forest. Answer = [].' })
    return steps
  }
  const tr = clone(t0)
  const del = new Set(to_delete)
  const stack = []
  const result = []
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    result.forEach((id) => { marks[id] = 'add' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    const labels = result.map((id) => ({ name: 'root', id }))
    return snap({ cells: [], ...view(tr, { marks, labels }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [...vars0, { name: 'result', value: '[' + result.map((id) => tr.nodes[id].v).join(',') + ']' }], ...o })
  }
  S(null, {}, { line: [3, 4], speaker: 'K', say: `Delete the nodes whose value is in [${to_delete.join(', ')}]. A deleted node cuts its left and right children loose, each becoming the root of a new tree in the forest. Work bottom up: children first, then yourself.` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    S(id, {}, { line: [7, 8], speaker: 'K', say: `Arrive at ${n.v}: handle both sides first.` })
    if (n.l !== null) n.l = dfs(n.l)
    if (n.r !== null) n.r = dfs(n.r)
    if (del.has(n.v)) {
      const added = []
      if (n.l !== null) { result.push(n.l); added.push(tr.nodes[n.l].v) }
      if (n.r !== null) { result.push(n.r); added.push(tr.nodes[n.r].v) }
      S(id, { [id]: 'drop' }, { line: [9, 10, 11, 12, 13, 14], speaker: 'K', mood: 'surprised', say: `Back at ${n.v}: it is on the delete list! ${added.length ? `Its children ${added.join(', ')} lose their parent and become roots of new trees, added to result.` : 'It has no children and simply vanishes.'} Return None.` })
      stack.pop()
      return null
    }
    S(id, {}, { line: [9, 15], speaker: 'K', say: `Back at ${n.v}: not on the delete list, keep it.` })
    stack.pop()
    return id
  }
  const r = dfs(tr.root)
  stack.length = 0
  if (r !== null) result.push(r)
  const trees = result.map((id) => subtreeOf(tr, id))
  snap({ cells: [], trees: trees.map((t, i) => T(t, { label: `tree ${i + 1}`, marks: Object.fromEntries(t.nodes.map((_, k) => [k, 'add'])) })), vars: vars0, line: [16, 17, 18], speaker: 'K', mood: 'happy', say: r !== null ? `The root ${tr.nodes[r].v} was not deleted, so it is a root too, added to result. The forest is complete: ${trees.length} tree(s). Answer = [${trees.map(fmtLevel).join(',')}].` : `The root was deleted and is not added. The forest is complete: ${trees.length} tree(s). Answer = [${trees.map(fmtLevel).join(',')}].` })
  return steps
}

export const trace = withLang('en', run)
