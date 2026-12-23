// (English narration)
import { makeRecorder, only } from './_kit.js'
import { withLang } from './_lang.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def findSecondMinimumValue(self, root: Optional[TreeNode]) -> int:
        if not root:
            return -1
        smallest = root.val
        def dfs(node):
            if not node:
                return -1
            if node.val > smallest:
                return node.val
            left = dfs(node.left)
            right = dfs(node.right)
            if left != -1 and right != -1:
                return min(left, right)
            return left if left != -1 else right
        return dfs(root)
`

function run({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [3, 4], speaker: 'K', say: 'Empty tree, no second minimum. Answer = -1.' })
    return steps
  }
  const smallest = tr.nodes[tr.root].v
  const ret = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    const notes = {}
    Object.keys(ret).forEach((id) => { notes[id] = `↑${ret[id]}`; if (ret[id] !== -1) marks[id] = 'add' })
    stack.forEach((id) => { marks[id] = 'warn' })
    if (cur !== null) marks[cur] = o.hit ? 'add' : 'probe'
    const { hit, ...rest } = o
    return snap({ cells: [], ...view(tr, { marks, notes }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [{ name: 'smallest', value: smallest }], ...rest })
  }
  S(null, { line: [5], speaker: 'K', say: `The root ${smallest} is certainly the smallest (each parent equals the smaller of its two children). So the second minimum is the smallest of the first numbers found that are bigger than ${smallest}.` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    if (n.v > smallest) {
      ret[id] = n.v
      S(id, { hit: true, line: [9, 10], speaker: 'K', mood: 'happy', say: `Arrive at ${n.v}: bigger than the minimum ${smallest}, it may be second. Return ${n.v} at once; everything below is only bigger.` })
      stack.pop()
      return n.v
    }
    if (n.l === null && n.r === null) {
      ret[id] = -1
      S(id, { line: [9, 11, 12, 13, 15], speaker: 'K', say: `Arrive at ${n.v}: equal to the minimum and a leaf, no bigger number to find, return -1.` })
      stack.pop()
      return -1
    }
    S(id, { line: [9, 11, 12], speaker: 'K', say: `Arrive at ${n.v}: equal to the minimum ${smallest}, cannot be second. Keep searching both sides.` })
    const l = n.l === null ? -1 : dfs(n.l)
    const r = n.r === null ? -1 : dfs(n.r)
    let res
    let say
    let line
    if (l !== -1 && r !== -1) {
      res = Math.min(l, r)
      line = [13, 14]
      say = `Back at ${n.v}: the left found ${l} and the right ${r}, take the smaller, ${res}.`
    } else {
      res = l !== -1 ? l : r
      line = [13, 15]
      say = res === -1 ? `Back at ${n.v}: neither side found a number bigger than ${smallest}, return -1.` : `Back at ${n.v}: only one side found ${res}, pass it up.`
    }
    ret[id] = res
    stack.pop()
    S(id, { line, speaker: 'K', mood: res === -1 ? 'calm' : 'happy', say })
    return res
  }
  const ans = dfs(tr.root)
  stack.length = 0
  S(null, { line: [16], speaker: 'K', mood: 'happy', say: `The final result at the root. Answer = ${ans}.` })
  return steps
}

export const trace = withLang('en', run)
