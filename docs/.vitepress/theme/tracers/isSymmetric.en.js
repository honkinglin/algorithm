// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def isSymmetric(self, root: Optional[TreeNode]) -> bool:
        return self.isSameTree(root.left, root.right)
    def isSameTree(self, p, q):
        if not p or not q:
            return p is q
        if p.val != q.val:
            return False
        return self.isSameTree(p.left, q.right) and self.isSameTree(p.right, q.left)
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (tr.root === null) return only([], 'Enter at least one node.')
  if (tr.nodes.length > 11) return only([], 'At most 11 nodes.')
  const { steps, snap } = makeRecorder([])
  const ok = {}
  const stack = []
  const nm = (id) => (id === null ? 'empty' : tr.nodes[id].v)
  const S = (ia, ib, o, bad = false) => {
    const marks = { ...ok }
    const kind = bad ? 'conflict' : 'probe'
    if (ia !== null) marks[ia] = kind
    if (ib !== null) marks[ib] = kind
    const labels = [ia !== null ? { name: 'p', id: ia } : null, ib !== null ? { name: 'q', id: ib } : null].filter(Boolean)
    return snap({ cells: [], ...view(tr, { marks, labels }), stack: callStack(stack), vars: [], ...o })
  }
  const rec = (ia, ib) => {
    stack.push(`isSame(${nm(ia)},${nm(ib)})`)
    let res
    if (ia === null || ib === null) {
      res = ia === ib
      S(ia, ib, { line: [5, 6], speaker: 'K', mood: res ? 'happy' : 'surprised', say: res ? 'Both mirror positions are empty: the same, return True.' : `At mirror positions one side is empty while the other has node ${ia === null ? nm(ib) : nm(ia)}: not symmetric, return False.` }, !res)
    } else if (tr.nodes[ia].v !== tr.nodes[ib].v) {
      res = false
      S(ia, ib, { line: [7, 8], speaker: 'K', mood: 'surprised', say: `At mirror positions one side is ${nm(ia)} and the other ${nm(ib)}: different numbers, return False.` }, true)
    } else {
      ok[ia] = 'add'
      ok[ib] = 'add'
      S(ia, ib, { line: [5, 7, 9], speaker: 'K', say: `p is ${nm(ia)} and q is ${nm(ib)}, equal at mirror positions. Now compare p's left with q's right, and p's right with q's left.` })
      res = rec(tr.nodes[ia].l, tr.nodes[ib].r)
      if (res) res = rec(tr.nodes[ia].r, tr.nodes[ib].l)
      else S(ia, ib, { line: 9, speaker: 'K', say: 'The first pair is already asymmetric, so the right of the and is skipped: return False.' })
    }
    stack.pop()
    return res
  }
  const n = tr.nodes[tr.root]
  S(null, null, { line: 3, speaker: 'K', say: 'The root always mirrors itself; only the left and right subtrees need to be mirrors. p starts at the left subtree, q at the right, walking in opposite directions.' })
  const ans = rec(n.l, n.r)
  S(null, null, { line: 3, speaker: 'K', mood: ans ? 'happy' : 'calm', say: ans ? 'All mirror positions match. Answer = true.' : 'Somewhere it is asymmetric. Answer = false.' })
  return steps
}

export const trace = withLang('en', run)
