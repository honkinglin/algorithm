// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, T } from './_tree.js'

export const code = `class Solution:
    def flipEquiv(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> bool:
        def dfs(node1, node2):
            if not node1 and not node2:
                return True
            if not node1 or not node2 or node1.val != node2.val:
                return False
            no_flip = dfs(node1.left, node2.left) and dfs(node1.right, node2.right)
            flip = dfs(node1.left, node2.right) and dfs(node1.right, node2.left)
            return no_flip or flip
        return dfs(root1, root2)
`

const MAX_CALLS = 40

function run({ root1 = '', root2 = '' } = {}) {
  const t1 = parse(root1)
  const t2 = parse(root2)
  if (t1.error) return only([], t1.error)
  if (t2.error) return only([], t2.error)
  const val = (t, id) => (id === null ? null : t.nodes[id].v)
  // 先数一数递归次数，值有很多重复的时候会爆炸
  let calls = 0
  const count = (a, b) => {
    calls++
    if (calls > MAX_CALLS) return false
    if (a === null && b === null) return true
    if (a === null || b === null || val(t1, a) !== val(t2, b)) return false
    const nf = count(t1.nodes[a].l, t2.nodes[b].l) && count(t1.nodes[a].r, t2.nodes[b].r)
    const f = count(t1.nodes[a].l, t2.nodes[b].r) && count(t1.nodes[a].r, t2.nodes[b].l)
    return nf || f
  }
  count(t1.root, t2.root)
  if (calls > MAX_CALLS) return only([], 'This input needs too many recursive calls (too many repeated values), please use smaller trees with more distinct values.')
  const { steps, snap } = makeRecorder([])
  const stack = []
  const okA = {}
  const okB = {}
  const nm = (t, id) => (id === null ? 'empty' : String(t.nodes[id].v))
  const S = (a, b, o) => {
    const ma = {}
    const mb = {}
    Object.keys(okA).forEach((i) => { ma[i] = 'add' })
    Object.keys(okB).forEach((i) => { mb[i] = 'add' })
    stack.forEach(([x, y]) => { if (x !== null) ma[x] = 'warn'; if (y !== null) mb[y] = 'warn' })
    if (a !== null) ma[a] = 'probe'
    if (b !== null) mb[b] = 'probe'
    return snap({ cells: [], trees: [T(t1, { label: 'root1', marks: ma }), T(t2, { label: 'root2', marks: mb })], stack: { items: stack.map(([x, y]) => `dfs(${nm(t1, x)}, ${nm(t2, y)})`), marks: stack.length ? { [stack.length - 1]: 'probe' } : {}, label: 'call stack' }, vars: [], ...o })
  }
  S(null, null, { line: [3], speaker: 'K', say: 'Flip equivalence: the left and right subtrees of any node may be swapped; can root1 become root2? Each pair of nodes has two options: compare children straight (no flip) or crosswise (flip); one succeeding is enough.' })
  const dfs = (a, b) => {
    if (a === null && b === null) {
      S(null, null, { line: [4, 5], speaker: 'K', say: 'Both sides empty: identical, return True.' })
      return true
    }
    if (a === null || b === null || val(t1, a) !== val(t2, b)) {
      S(a, b, { line: [6, 7], speaker: 'K', mood: 'surprised', say: a === null || b === null ? `One side is ${nm(t1, a)} and the other ${nm(t2, b)}, one has a node and one does not: cannot be equivalent, return False.` : `${nm(t1, a)} and ${nm(t2, b)} differ in value, cannot be equivalent, return False.` })
      return false
    }
    stack.push([a, b])
    const A = t1.nodes[a]
    const B = t2.nodes[b]
    S(a, b, { line: [6, 8], speaker: 'K', say: `Both are ${A.v}, equal values. Try no flip first: left to left, right to right.` })
    const noFlip = dfs(A.l, B.l) && dfs(A.r, B.r)
    let flip = false
    if (noFlip) {
      S(a, b, { line: [8, 10], speaker: 'K', mood: 'happy', say: `The pair ${A.v} works without flipping, no need to try. Return True.` })
    } else {
      S(a, b, { line: [8, 9], speaker: 'K', say: `The pair ${A.v} fails without flipping. Now try a flip: left to right, right to left.` })
      flip = dfs(A.l, B.r) && dfs(A.r, B.l)
      S(a, b, { line: [9, 10], speaker: 'K', mood: flip ? 'happy' : 'surprised', say: flip ? `It matches after flipping. Return True.` : `Flipping fails too. The pair ${A.v} returns False.` })
    }
    stack.pop()
    if (noFlip || flip) { okA[a] = true; okB[b] = true }
    return noFlip || flip
  }
  const ans = dfs(t1.root, t2.root)
  stack.length = 0
  S(null, null, { line: [11], speaker: 'K', mood: ans ? 'happy' : 'surprised', say: `The whole trees are compared. Answer = ${ans}.` })
  return steps
}

export const trace = withLang('en', run)
