// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, queueView } from './_tree.js'

export const code = `class Solution:
    def minDepth(self, root: Optional[TreeNode]) -> int:
        if not root:
            return 0
        queue = [(root, 1)]
        while queue:
            node, depth = queue.pop(0)
            if not node.left and not node.right:
                return depth
            if node.left:
                queue.append((node.left, depth + 1))
            if node.right:
                queue.append((node.right, depth + 1))
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [3, 4], speaker: 'K', say: 'Empty tree, minimum depth 0. Answer = 0.' })
    return steps
  }
  const val = (id) => tr.nodes[id].v
  const notes = { [tr.root]: '1' }
  const seen = {}
  let queue = [{ id: tr.root, d: 1 }]
  const S = (cur, o) => {
    const marks = {}
    queue.forEach((q) => { marks[q.id] = 'warn' })
    Object.keys(seen).forEach((id) => { marks[id] = 'drop' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: queueView(queue.map((q) => val(q.id))), vars: [], ...o })
  }
  S(null, { line: [3, 5], speaker: 'K', say: 'The queue holds (node, depth). The number at the lower right of a node is its depth. Put the root in first, depth 1.' })
  while (queue.length) {
    const { id, d } = queue.shift()
    const n = tr.nodes[id]
    seen[id] = true
    if (n.l === null && n.r === null) {
      queue.unshift({ id, d })
      S(id, { line: [6, 7, 8, 9], speaker: 'K', mood: 'happy', vars: [{ name: 'node', value: val(id) }, { name: 'depth', value: d }], say: `The front is ${val(id)}, depth ${d}. It has no children: a leaf! Searching level by level, this is the first leaf met, so it is the nearest. Answer = ${d}.` })
      return steps
    }
    const kids = [n.l, n.r].filter((c) => c !== null)
    for (const c of kids) { queue.push({ id: c, d: d + 1 }); notes[c] = String(d + 1) }
    S(id, { line: [6, 7, 8, 10, 11, 12, 13], speaker: 'K', vars: [{ name: 'node', value: val(id) }, { name: 'depth', value: d }], say: `The front is ${val(id)}, depth ${d}, not a leaf (it has children). Its children ${kids.map(val).join(', ')} join the back with depth ${d + 1}.` })
  }
  return steps
}

export const trace = withLang('en', run)
