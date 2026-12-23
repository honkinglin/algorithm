// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if not root:
            return 0
        return 1 + max(self.maxDepth(root.left), self.maxDepth(root.right))
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  const done = {}
  const notes = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.keys(done).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map((id) => `maxDepth(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [3, 4], speaker: 'K', say: 'Empty tree, no levels. Answer = 0.' })
    return steps
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    const kids = [n.l, n.r].filter((c) => c !== null).length
    S(id, { line: [2, 3, 4, 5], speaker: 'K', say: `Arrive at ${n.v}. ${kids === 0 ? 'It is a leaf, both sides are empty trees (depth 0).' : kids === 2 ? 'Ask the left child first, then the right: how many levels do you have?' : `It has only a ${n.l !== null ? 'left' : 'right'} child, the other side is an empty tree (depth 0). Ask the side with a child first.`}` })
    const ld = n.l === null ? 0 : rec(n.l)
    const rd = n.r === null ? 0 : rec(n.r)
    stack.pop()
    const d = 1 + Math.max(ld, rd)
    done[id] = true
    notes[id] = String(d)
    S(null, { line: 5, speaker: 'K', mood: 'happy', say: `At ${n.v}: left ${ld}, right ${rd}; take the larger and add its own level: 1 + max(${ld}, ${rd}) = ${d}. Return ${d}.` })
    return d
  }
  const ans = rec(tr.root)
  S(null, { line: 5, speaker: 'K', mood: 'happy', say: `What the root returns is the depth of the whole tree. Answer = ${ans}.` })
  return steps
}

export const trace = withLang('en', run)
