// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def smallestFromLeaf(self, root: Optional[TreeNode]) -> str:
        def dfs(node, path):
            if not node:
                return None
            path = chr(ord('a') + node.val) + path
            if not node.left and not node.right:
                return path
            left = dfs(node.left, path)
            right = dfs(node.right, path)
            if left and right:
                return min(left, right)
            return left or right
        return dfs(root, "")
`

const ch = (v) => String.fromCharCode(97 + v)

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (tr.root === null) return only([], 'Enter at least one node.')
  if (tr.nodes.some((n) => !Number.isInteger(n.v) || n.v < 0 || n.v > 25)) return only([], 'Node values must be from 0 to 25 (0 is a, 25 is z).')
  const { steps, snap } = makeRecorder([])
  const stack = []
  const letters = {}
  tr.nodes.forEach((n, i) => { letters[i] = ch(n.v) })
  const S = (cur, extra, o) => {
    const marks = {}
    stack.forEach((id) => { marks[id] = 'warn' })
    Object.assign(marks, extra || {})
    if (cur !== null && !marks[cur]) marks[cur] = 'probe'
    return snap({ cells: [], ...view(tr, { marks, notes: letters }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [], ...o })
  }
  S(null, {}, { line: [3], speaker: 'K', say: 'Each value is a letter (0 = a, 1 = b, ...), shown in small print beside the node. Read from some leaf up to the root for the lexicographically smallest string. Method: on the way down, put the letter at the front of the line; at a leaf the line reads leaf to root.' })
  const dfs = (id, path) => {
    const n = tr.nodes[id]
    const np = ch(n.v) + path
    stack.push(id)
    if (n.l === null && n.r === null) {
      S(id, { [id]: 'add' }, { line: [6, 7, 8], speaker: 'K', mood: 'happy', say: `Arrive at ${n.v} (${ch(n.v)}), put it at the front: ${np}. It is a leaf, the full string is "${np}", return.`, vars: [{ name: 'path', value: np }] })
      stack.pop()
      return np
    }
    S(id, {}, { line: [6, 9, 10], speaker: 'K', say: `Arrive at ${n.v} (${ch(n.v)}), put it at the front: ${np}. Not a leaf yet, go on.`, vars: [{ name: 'path', value: np }] })
    const l = n.l === null ? null : dfs(n.l, np)
    const r = n.r === null ? null : dfs(n.r, np)
    let res
    let say
    if (l !== null && r !== null) {
      res = l < r ? l : r
      say = `Back at ${n.v}: the left brings "${l}" and the right "${r}". ${l === r ? 'They are equal' : 'Compare dictionary order'}, take the smaller "${res}".`
    } else {
      res = l !== null ? l : r
      say = `Back at ${n.v}: only one side has one, use "${res}".`
    }
    S(id, {}, { line: [11, 12, 13], speaker: 'K', say, vars: [{ name: 'path', value: np }] })
    stack.pop()
    return res
  }
  const ans = dfs(tr.root, '')
  stack.length = 0
  S(null, {}, { line: [14], speaker: 'K', mood: 'happy', say: `All leaves compared. Answer = ${ans}.` })
  return steps
}

export const trace = withLang('en', run)
