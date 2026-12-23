// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, T, callStack } from './_tree.js'

export const code = `class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if p is None or q is None:
            return p is q
        if p.val != q.val:
            return False
        return self.isSameTree(p.left, q.left) and self.isSameTree(p.right, q.right)
`

function run({ p = '', q = '' } = {}) {
  const a = parse(p)
  const b = parse(q)
  if (a.error || b.error) return only([], a.error || b.error)
  if (a.nodes.length > 9 || b.nodes.length > 9) return only([], 'At most 9 nodes per tree.')
  const { steps, snap } = makeRecorder([])
  const okA = {}
  const okB = {}
  const stack = []
  const nm = (t, id) => (id === null ? 'empty' : t.nodes[id].v)
  const S = (ia, ib, o, bad = false) => {
    const mA = { ...okA }
    const mB = { ...okB }
    const kind = bad ? 'conflict' : 'probe'
    if (ia !== null) mA[ia] = kind
    if (ib !== null) mB[ib] = kind
    const lab = (t, i, name) => (i === null ? [] : [{ name, id: i }])
    return snap({ cells: [], trees: [T(a, { label: 'p', marks: mA, labels: lab(a, ia, 'p') }), T(b, { label: 'q', marks: mB, labels: lab(b, ib, 'q') })], stack: callStack(stack), vars: [], ...o })
  }
  const rec = (ia, ib) => {
    stack.push(`isSame(${nm(a, ia)},${nm(b, ib)})`)
    let res
    if (ia === null || ib === null) {
      res = ia === ib
      S(ia, ib, { line: [3, 4], speaker: 'K', mood: res ? 'happy' : 'surprised', say: res ? 'Both sides are empty: neither has a node here, the same, return True.' : `${ia === null ? 'p' : 'q'} is empty here while the other tree has node ${ia === null ? nm(b, ib) : nm(a, ia)}: the shapes differ, return False.` }, !res)
    } else if (a.nodes[ia].v !== b.nodes[ib].v) {
      res = false
      S(ia, ib, { line: [5, 6], speaker: 'K', mood: 'surprised', say: `p has ${nm(a, ia)} here and q has ${nm(b, ib)}: different numbers, return False.` }, true)
    } else {
      okA[ia] = 'add'
      okB[ib] = 'add'
      S(ia, ib, { line: [3, 5, 7], speaker: 'K', say: `p and q both have ${nm(a, ia)} here, the same. Now compare the left subtrees, then the right.` })
      res = rec(a.nodes[ia].l, b.nodes[ib].l)
      if (res) res = rec(a.nodes[ia].r, b.nodes[ib].r)
      else S(ia, ib, { line: 7, speaker: 'K', say: `The left side already differs, so the right of the and need not be checked (short circuit): return False.` })
    }
    stack.pop()
    return res
  }
  const ans = rec(a.root, b.root)
  S(null, null, { line: 7, speaker: 'K', mood: ans ? 'happy' : 'calm', say: ans ? `Every position is the same. Answer = true.` : `There is a difference. Answer = false.` })
  return steps
}

export const trace = withLang('en', run)
