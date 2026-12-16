// Leetcode 671 · 二叉树中第二小的节点
// 故事：根一定是最小值。往下找第一个比它大的数：碰到就收工，不用再往它下面看了（它下面只会更大）。
import { makeRecorder, only } from './_kit.js'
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

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [], line: [3, 4], speaker: 'K', say: '空树，没有第二小的值。答案 = -1。' })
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
  S(null, { line: [5], speaker: 'K', say: `根 ${smallest} 一定是整棵树最小的（每个父亲都等于两个孩子里较小的那个）。所以第二小的数，就是树里第一个比 ${smallest} 大的数里最小的。` })
  const dfs = (id) => {
    const n = tr.nodes[id]
    stack.push(id)
    if (n.v > smallest) {
      ret[id] = n.v
      S(id, { hit: true, line: [9, 10], speaker: 'K', mood: 'happy', say: `来到 ${n.v}：比最小值 ${smallest} 大，它可能是第二小的。直接返回 ${n.v}，它下面的数只会更大，不用再看了。` })
      stack.pop()
      return n.v
    }
    if (n.l === null && n.r === null) {
      ret[id] = -1
      S(id, { line: [9, 11, 12, 13, 15], speaker: 'K', say: `来到 ${n.v}：和最小值一样大，而且是叶子，没有更大的数可找，返回 -1。` })
      stack.pop()
      return -1
    }
    S(id, { line: [9, 11, 12], speaker: 'K', say: `来到 ${n.v}：和最小值 ${smallest} 一样大，不能当第二小。继续去左右两边找。` })
    const l = n.l === null ? -1 : dfs(n.l)
    const r = n.r === null ? -1 : dfs(n.r)
    let res
    let say
    let line
    if (l !== -1 && r !== -1) {
      res = Math.min(l, r)
      line = [13, 14]
      say = `回到 ${n.v}：左边找到 ${l}，右边找到 ${r}，取较小的 ${res}。`
    } else {
      res = l !== -1 ? l : r
      line = [13, 15]
      say = res === -1 ? `回到 ${n.v}：左右两边都没找到比 ${smallest} 大的数，返回 -1。` : `回到 ${n.v}：只有一边找到了 ${res}，把它往上传。`
    }
    ret[id] = res
    stack.pop()
    S(id, { line, speaker: 'K', mood: res === -1 ? 'calm' : 'happy', say })
    return res
  }
  const ans = dfs(tr.root)
  stack.length = 0
  S(null, { line: [16], speaker: 'K', mood: 'happy', say: `根节点收到的最终结果。答案 = ${ans}。` })
  return steps
}
