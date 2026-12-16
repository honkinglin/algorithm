// Leetcode 988 · 从叶结点开始的最小字符串
// 故事：从根往下走，一路把字母「放到队伍最前面」；走到叶子，队伍就是从叶子读到根的字符串。左右比一比，取字典序小的。
import { makeRecorder, only } from './_kit.js'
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

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (tr.root === null) return only([], '请输入至少一个节点。')
  if (tr.nodes.some((n) => !Number.isInteger(n.v) || n.v < 0 || n.v > 25)) return only([], '节点的值要在 0 到 25 之间（0 是 a，25 是 z）。')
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
  S(null, {}, { line: [3], speaker: 'K', say: '每个节点的值对应一个字母（0 = a，1 = b……），树上节点旁边的小字就是它的字母。要从某个叶子读到根，得到字典序最小的字符串。办法：往下走的时候，把字母放到队伍的最前面，走到叶子，队伍就是「从叶子读到根」的样子。' })
  const dfs = (id, path) => {
    const n = tr.nodes[id]
    const np = ch(n.v) + path
    stack.push(id)
    if (n.l === null && n.r === null) {
      S(id, { [id]: 'add' }, { line: [6, 7, 8], speaker: 'K', mood: 'happy', say: `来到 ${n.v}（${ch(n.v)}），放到队伍最前面：${np}。它是叶子，得到完整字符串「${np}」，返回。`, vars: [{ name: 'path', value: np }] })
      stack.pop()
      return np
    }
    S(id, {}, { line: [6, 9, 10], speaker: 'K', say: `来到 ${n.v}（${ch(n.v)}），放到队伍最前面：${np}。还不是叶子，继续往下。`, vars: [{ name: 'path', value: np }] })
    const l = n.l === null ? null : dfs(n.l, np)
    const r = n.r === null ? null : dfs(n.r, np)
    let res
    let say
    if (l !== null && r !== null) {
      res = l < r ? l : r
      say = `回到 ${n.v}：左边带回「${l}」，右边带回「${r}」。${l === r ? '两个一样' : '比字典序'}，取较小的「${res}」。`
    } else {
      res = l !== null ? l : r
      say = `回到 ${n.v}：只有一边有，直接用「${res}」。`
    }
    S(id, {}, { line: [11, 12, 13], speaker: 'K', say, vars: [{ name: 'path', value: np }] })
    stack.pop()
    return res
  }
  const ans = dfs(tr.root, '')
  stack.length = 0
  S(null, {}, { line: [14], speaker: 'K', mood: 'happy', say: `所有叶子都比过了。答案 = ${ans}。` })
  return steps
}
