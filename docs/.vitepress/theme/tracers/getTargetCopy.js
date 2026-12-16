// Leetcode 1379 · 找出克隆二叉树中的相同节点
// 故事：两棵一模一样的树，两个人同步走，原树里的人找到 target，克隆树里同一位置的人就是答案。
import { makeRecorder, only } from './_kit.js'
import { parse, T, callStack, clone } from './_tree.js'

export const code = `class Solution:
    def getTargetCopy(self, original: TreeNode, cloned: TreeNode, target: TreeNode) -> TreeNode:
        def dfs(o, c):
            if not o:
                return None
            if o == target:
                return c
            left = dfs(o.left, c.left)
            if left:
                return left
            return dfs(o.right, c.right)
        return dfs(original, cloned)
`

export function trace({ original = '', target = 0 } = {}) {
  const t = parse(original)
  if (t.error) return only([], t.error)
  const ti = t.nodes.findIndex((n) => n.v === target)
  if (t.root === null || ti < 0) return only([], 'target 必须是树里存在的节点值。')
  const cl = clone(t)
  const { steps, snap } = makeRecorder([])
  const stack = []
  const dead = {}
  const S = (cur, found, o) => {
    const mk = (k) => {
      const marks = {}
      Object.keys(dead).forEach((id) => { marks[id] = 'drop' })
      stack.forEach((id) => { marks[id] = 'warn' })
      if (cur !== null) marks[cur] = found ? 'add' : 'probe'
      return T(k ? cl : t, k ? { label: 'cloned（克隆树）', marks } : { label: 'original（原树）', marks, labels: [{ name: 'target', id: ti }] })
    }
    return snap({ cells: [], trees: [mk(0), mk(1)], stack: callStack(stack.map((id) => `dfs(${t.nodes[id].v})`)), vars: [{ name: 'target', value: target }], ...o })
  }
  S(null, false, { line: [3], speaker: 'K', say: `原树里有个 target = ${target}，要在克隆树里找到「同一个位置」的节点。两棵树一模一样，所以两个人同步走：原树往左，克隆树也往左；原树往右，克隆树也往右。原树这边碰到 target，克隆树这边的同一位置就是答案。` })
  let ans = null
  const dfs = (id) => {
    if (id === null) return false
    const n = t.nodes[id]
    stack.push(id)
    if (id === ti) {
      ans = id
      S(id, true, { line: [5, 6], speaker: 'K', mood: 'happy', say: `原树走到 ${n.v}：就是 target！克隆树同一位置的节点（也是 ${n.v}）就是答案。` })
      stack.pop()
      return true
    }
    S(id, false, { line: [5, 7], speaker: 'K', say: `两边同时走到 ${n.v}：原树这个不是 target，${n.l === null ? '没有左孩子' : '先同步往左边找'}。` })
    if (dfs(n.l)) { stack.pop(); return true }
    if (dfs(n.r)) { stack.pop(); return true }
    dead[id] = true
    stack.pop()
    return false
  }
  dfs(t.root)
  stack.length = 0
  S(ans, true, { line: [11], speaker: 'K', mood: 'happy', say: `克隆树里同一位置的节点找到了。答案 = ${t.nodes[ans].v}。` })
  return steps
}
