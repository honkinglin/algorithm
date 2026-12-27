// Leetcode 99 · 恢复二叉搜索树
// 故事：按中序点名本该从小到大，有两个人站错了位置，找出来对调。
import { makeRecorder, only } from './_kit.js'
import { parse, view, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def recoverTree(self, root: Optional[TreeNode]) -> None:
        first = second = prev = None
        stack, node = [], root
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            if prev and prev.val > node.val:
                if not first:
                    first = prev
                second = node
            prev = node
            node = node.right
        first.val, second.val = second.val, first.val
`

export function trace({ root = '' } = {}) {
  const t = parse(root)
  if (t.error) return only([], t.error)
  const order = []
  const walk = (i) => { if (i === null) return; walk(t.nodes[i].l); order.push(i); walk(t.nodes[i].r) }
  walk(t.root)
  const vals = order.map((i) => t.nodes[i].v)
  const sorted = [...vals].sort((a, b) => a - b)
  const wrong = vals.filter((v, i) => v !== sorted[i]).length
  if (order.length < 2 || order.length > 9 || new Set(vals).size !== vals.length || wrong !== 2) return only([], T('给 2 到 9 个互不相同的值，并且是一棵恰好两个节点被交换的二叉搜索树。', 'Give 2 to 9 distinct values forming a binary search tree with exactly two nodes swapped.'))
  const { steps, snap } = makeRecorder([])
  let first = null
  let second = null
  let prev = null
  const seen = []
  const S = (marks, o) => snap({ cells: [], ...view(t, { marks: { ...marks, ...(first !== null ? { [first]: 'conflict' } : {}), ...(second !== null ? { [second]: 'conflict' } : {}) } }), vars: [{ name: T('中序', 'inorder'), value: seen.join(' ') || '-' }], ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('搜索树的中序遍历应当从小到大。只要记住上一个值，就能发现哪里变小了。', 'An inorder walk of a search tree should rise. Remember the previous value to spot a drop.') })
  for (const id of order) {
    const v = t.nodes[id].v
    seen.push(v)
    const drop = prev !== null && t.nodes[prev].v > v
    if (drop) {
      const firstDrop = first === null
      const before = t.nodes[prev].v
      if (firstDrop) first = prev
      second = id
      S({}, { line: [10, 11, 12, 13], speaker: 'K', mood: 'surprised', say: firstDrop ? T(`${before} 后面来了 ${v}，变小了：大的那个 ${before} 记作 first，${v} 暂记作 second。`, `${v} follows ${before}, a drop: mark ${before} as first and ${v} as second for now.`) : T(`又变小了一次（${before} → ${v}）：second 改成 ${v}。`, `A second drop (${before} to ${v}): second becomes ${v}.`) })
    } else {
      S({ [id]: 'probe' }, { line: [9, 14, 15], speaker: 'K', say: T(`访问 ${v}，顺序正常。`, `Visit ${v}: still in order.`) })
    }
    prev = id
  }
  const a = t.nodes[first].v
  const b = t.nodes[second].v
  t.nodes[first].v = b
  t.nodes[second].v = a
  S({}, { line: 16, speaker: 'K', mood: 'happy', say: T(`把 ${a} 和 ${b} 对调。答案 = ${fmtLevel(t)}。`, `Swap ${a} and ${b}. Answer = ${fmtLevel(t)}.`) })
  return steps
}
