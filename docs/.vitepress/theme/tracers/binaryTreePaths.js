// Leetcode 257 · 二叉树的所有路径
// 故事：带着一本路径笔记往下走，到叶子就把整条路径拼成字符串存起来，退回来时擦掉自己（回溯）。
import { makeRecorder, only } from './_kit.js'
import { parse, view } from './_tree.js'

export const code = `class Solution:
    def binaryTreePaths(self, root: Optional[TreeNode]) -> List[str]:
        ans = []
        path = []
        def dfs(node):
            if not node:
                return
            path.append(str(node.val))
            if not node.left and not node.right:
                ans.append('->'.join(path))
            dfs(node.left)
            dfs(node.right)
            path.pop()
        dfs(root)
        return ans
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [6, 7], speaker: 'K', say: '空树，没有路径。答案 = []。' })
    return steps
  }
  const path = []
  const ids = []
  const ans = []
  const good = {}
  const fmt = () => '[' + ans.map((s) => `"${s}"`).join(',') + ']'
  const S = (cur, o) => {
    const marks = {}
    ids.forEach((id) => { marks[id] = 'warn' })
    Object.keys(good).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = good[cur] ? 'add' : 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: { items: [...path], label: 'path', marks: path.length ? { [path.length - 1]: 'probe' } : {} }, vars: [{ name: 'ans', value: fmt() }], ...o })
  }
  const rec = (id) => {
    const n = tr.nodes[id]
    path.push(String(n.v))
    ids.push(id)
    const leaf = n.l === null && n.r === null
    if (leaf) {
      ans.push(path.join('->'))
      good[id] = true
      S(id, { line: [8, 9, 10], speaker: 'K', mood: 'happy', say: `进入 ${n.v}，记进 path。它是叶子，路径到头了：用 "->" 把 path 连起来，得到 "${path.join('->')}"，存进 ans。` })
    } else S(id, { line: [8], speaker: 'K', say: `进入 ${n.v}，记进 path：[${path.join(',')}]。它还有孩子，继续往下走。` })
    if (n.l !== null) rec(n.l)
    if (n.r !== null) rec(n.r)
    path.pop()
    ids.pop()
    S(null, { line: 13, speaker: 'K', say: `${n.v} 这边走完了，从 path 里擦掉 ${n.v}（回溯），回到上一个节点。` })
  }
  rec(tr.root)
  S(null, { line: [14, 15], speaker: 'K', mood: 'happy', say: `所有路径都走过了。答案 = ${fmt()}。` })
  return steps
}
