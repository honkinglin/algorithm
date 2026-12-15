// Leetcode 113 · 路径总和 II
// 故事：带着一本「路径笔记」往下走。进一个节点就把它记上，离开时擦掉（回溯），走到叶子刚好凑够就把整条路抄进答案。
import { makeRecorder, only } from './_kit.js'
import { parse, view } from './_tree.js'
import { fmt2 } from './_tree.js'

export const code = `class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> List[List[int]]:
        res = []
        def dfs(node: Optional[TreeNode], remaining: int, path: List[int]):
            if not node:
                return
            path.append(node.val)
            if not node.left and not node.right:
                if node.val == remaining:
                    res.append(list(path))
            dfs(node.left, remaining - node.val, path)
            dfs(node.right, remaining - node.val, path)
            path.pop()
        dfs(root, targetSum, [])
        return res
`

export function trace({ root = '', targetSum = 0 } = {}) {
  const tr = parse(root)
  if (tr.error) return only([], tr.error)
  const { steps, snap } = makeRecorder([])
  if (tr.root === null) {
    snap({ cells: [], ...view(tr), vars: [{ name: 'targetSum', value: targetSum }], line: [5, 6], speaker: 'K', say: '空树，没有任何路径。答案 = []。' })
    return steps
  }
  const path = []
  const ids = []
  const res = []
  const good = {}
  const S = (cur, o) => {
    const marks = {}
    ids.forEach((id) => { marks[id] = 'warn' })
    Object.keys(good).forEach((id) => { marks[id] = 'add' })
    if (cur !== null) marks[cur] = good[cur] ? 'add' : 'probe'
    return snap({ cells: [], ...view(tr, { marks }), stack: { items: [...path], label: 'path', marks: path.length ? { [path.length - 1]: 'probe' } : {} }, vars: [{ name: 'res', value: fmt2(res) }], ...o })
  }
  const rec = (id, rem) => {
    const n = tr.nodes[id]
    path.push(n.v)
    ids.push(id)
    const leaf = n.l === null && n.r === null
    let say = `进入 ${n.v}：记进 path，还差 ${rem}。`
    let line = [7]
    let mood = 'calm'
    if (leaf) {
      line = [7, 8, 9]
      if (n.v === rem) {
        res.push([...path])
        ids.forEach((i) => { good[i] = true })
        line = [7, 8, 9, 10]
        mood = 'happy'
        say += `它是叶子，${n.v} = ${rem}，刚好凑够！把整条路径 [${path.join(',')}] 抄一份（list(path)）放进 res。`
      } else say += `它是叶子，${n.v} ≠ ${rem}，没凑够，这条路不算。`
    } else say += `${n.v} 往下还差 ${rem - n.v}。`
    S(id, { line, speaker: 'K', mood, say })
    if (n.l !== null) rec(n.l, rem - n.v)
    if (n.r !== null) rec(n.r, rem - n.v)
    path.pop()
    ids.pop()
    S(null, { line: 13, speaker: 'K', say: `${n.v} 这边的左右都走完了，从 path 里擦掉 ${n.v}（回溯），回到上一个节点。` })
  }
  rec(tr.root, targetSum)
  S(null, { line: [14, 15], speaker: 'K', mood: 'happy', say: `所有路径都走过了。答案 = ${fmt2(res)}。` })
  return steps
}
