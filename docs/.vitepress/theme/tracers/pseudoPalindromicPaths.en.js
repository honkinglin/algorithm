// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def pseudoPalindromicPaths(self, root: Optional[TreeNode]) -> int:
        def dfs(node, odd_set):
            if not node:
                return 0
            if node.val in odd_set:
                odd_set.remove(node.val)
            else:
                odd_set.add(node.val)
            if not node.left and not node.right:
                return 1 if len(odd_set) <= 1 else 0
            left_count = dfs(node.left, set(odd_set))
            right_count = dfs(node.right, set(odd_set))
            return left_count + right_count
        return dfs(root, set())
`

const fmtSet = (s) => '{' + [...s].sort((a, b) => a - b).join(',') + '}'

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [4, 5], speaker: 'K', say: 'Empty tree, no paths. Answer = 0.' })
    return steps
  }
  const stack = []
  const kind = {}
  const notes = {}
  let count = 0
  const S = (cur, set, o) => {
    const marks = {}
    stack.forEach(({ id }) => { marks[id] = 'warn' })
    Object.keys(kind).forEach((id) => { marks[id] = kind[id] })
    if (cur !== null) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: { ...notes } }), stack: callStack(stack.map(({ id, s }) => `dfs(${tr.nodes[id].v}, ${s})`)), vars: [{ name: 'odd_set', value: set }, { name: 'pseudo-palindromic paths', value: String(count) }], ...o })
  }
  const rec = (id, parent) => {
    const n = tr.nodes[id]
    const set = new Set(parent)
    const had = set.has(n.v)
    if (had) set.delete(n.v)
    else set.add(n.v)
    stack.push({ id, s: fmtSet(set) })
    notes[id] = fmtSet(set)
    const act = had ? `${n.v} is already in the set (seen an odd number of times); now it is even, take it out` : `${n.v} is not in the set, it now appears an odd number of times, put it in`
    if (n.l === null && n.r === null) {
      const ok = set.size <= 1
      if (ok) { count += 1; kind[id] = 'add' } else kind[id] = 'drop'
      S(id, fmtSet(set), { line: [6, 7, 9, 10, 11], speaker: 'K', mood: ok ? 'happy' : 'surprised', say: `Arrive at leaf ${n.v}: ${act}, the set becomes ${fmtSet(set)}. At the leaf the set holds ${set.size} number(s), ${ok ? 'at most 1, so it can form a palindrome: this path counts' : 'more than 1, no palindrome: this path does not count'}. ${ok ? `Pseudo-palindromic paths = ${count}.` : ''}` })
      stack.pop()
      return
    }
    S(id, fmtSet(set), { line: [3, 6, 7, 8, 9], speaker: 'K', say: `Arrive at ${n.v}: ${act}, the set becomes ${fmtSet(set)}. Each child gets its own copy, so the sides do not affect each other.` })
    if (n.l !== null) rec(n.l, set)
    if (n.r !== null) rec(n.r, set)
    stack.pop()
  }
  rec(tr.root, new Set())
  stack.length = 0
  S(null, '{}', { line: [14, 15], speaker: 'K', mood: 'happy', say: `Every root-to-leaf path has been checked. Answer = ${count}.` })
  return steps
}

export const trace = withLang('en', run)
