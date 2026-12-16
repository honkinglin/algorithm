// Leetcode 872 · 叶子相似的树
// 故事：把两棵树的叶子从左到右抄成两张名单，名单一样，就是叶子相似。
import { makeRecorder, only } from './_kit.js'
import { parse, T } from './_tree.js'

export const code = `class Solution:
    def leafSimilar(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> bool:
        leaves1 = []
        leaves2 = []
        def dfs(node, leaves):
            if not node:
                return
            if not node.left and not node.right:
                leaves.append(node.val)
            dfs(node.left, leaves)
            dfs(node.right, leaves)
        dfs(root1, leaves1)
        dfs(root2, leaves2)
        return leaves1 == leaves2
`

export function trace({ root1 = '', root2 = '' } = {}) {
  const t1 = parse(root1)
  const t2 = parse(root2)
  if (t1.error) return only([], t1.error)
  if (t2.error) return only([], t2.error)
  const { steps, snap } = makeRecorder([])
  const leaves = [[], []]
  const got = [{}, {}]
  const fmt = (a) => '[' + a.join(',') + ']'
  const S = (which, cur, o) => {
    const mk = (t, k) => {
      const marks = {}
      Object.keys(got[k]).forEach((id) => { marks[id] = 'add' })
      if (which === k && cur !== null) marks[cur] = 'probe'
      return T(t, { label: k ? 'root2' : 'root1', marks })
    }
    return snap({ cells: [], trees: [mk(t1, 0), mk(t2, 1)], vars: [{ name: 'leaves1', value: fmt(leaves[0]) }, { name: 'leaves2', value: fmt(leaves[1]) }], ...o })
  }
  S(-1, null, { line: [3, 4], speaker: 'K', say: '把两棵树的叶子（没有孩子的节点）从左到右抄成两张名单 leaves1 和 leaves2，最后比较两张名单是不是一样。树长什么样不重要。' })
  const walk = (k, t, id) => {
    if (id === null) return
    const n = t.nodes[id]
    walk(k, t, n.l)
    if (n.l === null && n.r === null) {
      leaves[k].push(n.v)
      got[k][id] = true
      S(k, id, { line: [8, 9], speaker: 'K', say: `读到叶子 ${n.v}，抄进 leaves${k + 1}：${fmt(leaves[k])}。` })
    }
    walk(k, t, n.r)
  }
  const run = (k, t, line) => {
    walk(k, t, t.root)
    if (!leaves[k].length) S(k, null, { line, speaker: 'K', say: `root${k + 1} 是空树，名单是空的。` })
  }
  run(0, t1, 12)
  S(1, null, { line: [13], speaker: 'K', say: `root1 的叶子名单抄好了：${fmt(leaves[0])}。现在轮到 root2。` })
  run(1, t2, 13)
  const same = leaves[0].length === leaves[1].length && leaves[0].every((v, i) => v === leaves[1][i])
  S(1, null, { line: [14], speaker: 'K', mood: same ? 'happy' : 'surprised', say: `两张名单：${fmt(leaves[0])} 和 ${fmt(leaves[1])}，${same ? '一模一样' : '不一样'}。答案 = ${same}。` })
  return steps
}
