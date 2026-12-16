// Leetcode 530 · 二叉搜索树的最小绝对差
// 故事：中序遍历会把 BST 从小到大排成一条线，最小的差一定出在相邻的两个数之间。
import { makeRecorder, only } from './_kit.js'
import { parse, view, callStack } from './_tree.js'

export const code = `class Solution:
    def getMinimumDifference(self, root: Optional[TreeNode]) -> int:
        prev = None
        ans = float('inf')
        def dfs(node):
            nonlocal ans, prev
            if not node:
                return
            dfs(node.left)
            if prev is not None:
                ans = min(ans, node.val - prev.val)
            prev = node
            dfs(node.right)
        dfs(root)
        return ans
`

export function trace({ root = '' } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  if (tr.nodes.length < 2) return only([], '至少需要 2 个节点才有「差」。')
  const order = []
  const walk = (id) => { if (id === null) return; walk(tr.nodes[id].l); order.push(id); walk(tr.nodes[id].r) }
  walk(tr.root)
  const cells = order.map((id) => String(tr.nodes[id].v))
  const { steps, snap } = makeRecorder(cells)
  let ans = Infinity
  let prev = null
  const done = {}
  const stack = []
  const S = (cur, o) => {
    const marks = {}
    Object.keys(done).forEach((i) => { marks[i] = 'drop' })
    const tm = {}
    stack.forEach((id) => { tm[id] = 'warn' })
    Object.keys(done).forEach((i) => { tm[order[i]] = 'drop' })
    if (cur !== null) tm[order[cur]] = 'probe'
    if (cur !== null) marks[cur] = 'probe'
    if (prev !== null) marks[prev] = 'warn'
    return snap({ marks, ...view(tr, { marks: tm }), stack: callStack(stack.map((id) => `dfs(${tr.nodes[id].v})`)), vars: [{ name: 'ans', value: ans === Infinity ? 'inf' : ans }], ...o })
  }
  S(null, { line: [3, 4], speaker: 'K', say: `中序遍历（左 → 中 → 右）会把 BST 的数从小到大读出来：${cells.join(' → ')}。最小的差一定出在相邻的两个数之间，所以只要记着「上一个读到的数 prev」，每读到一个新的就减一下。` })
  const dfs = (id) => {
    if (id === null) return
    stack.push(id)
    dfs(tr.nodes[id].l)
    const idx = order.indexOf(id)
    const v = tr.nodes[id].v
    let line
    let say
    let mood = 'calm'
    if (prev === null) {
      line = [10, 12]
      say = `读到 ${v}：这是读到的第一个数，前面没有人，只把它记成 prev。`
    } else {
      const d = v - tr.nodes[order[prev]].v
      const better = d < ans
      line = [10, 11, 12]
      if (better) mood = 'happy'
      say = `读到 ${v}：和上一个 ${tr.nodes[order[prev]].v} 相差 ${v} - ${tr.nodes[order[prev]].v} = ${d}。${better ? (ans === Infinity ? '这是第一个差，先当作最小值。' : `比之前的最小值 ${ans} 更小，刷新！`) : `没有比最小值 ${ans} 更小。`}`
      ans = Math.min(ans, d)
    }
    stack.pop()
    S(idx, { line, speaker: 'K', mood, say })
    if (prev !== null) done[prev] = true
    prev = idx
    dfs(tr.nodes[id].r)
  }
  dfs(tr.root)
  Object.keys(done).forEach((k) => { delete done[k] })
  prev = null
  S(null, { line: [15], speaker: 'K', mood: 'happy', say: `全部读完。答案 = ${ans}。` })
  return steps
}
