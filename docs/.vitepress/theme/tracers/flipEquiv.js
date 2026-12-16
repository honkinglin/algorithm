// Leetcode 951 · 翻转等价二叉树
// 故事：两棵树比一比：每个节点都有两种可能，「不翻转」对着比，或者「翻转」交叉比，有一种成立就行。
import { makeRecorder, only } from './_kit.js'
import { parse, T } from './_tree.js'

export const code = `class Solution:
    def flipEquiv(self, root1: Optional[TreeNode], root2: Optional[TreeNode]) -> bool:
        def dfs(node1, node2):
            if not node1 and not node2:
                return True
            if not node1 or not node2 or node1.val != node2.val:
                return False
            no_flip = dfs(node1.left, node2.left) and dfs(node1.right, node2.right)
            flip = dfs(node1.left, node2.right) and dfs(node1.right, node2.left)
            return no_flip or flip
        return dfs(root1, root2)
`

const MAX_CALLS = 40

export function trace({ root1 = '', root2 = '' } = {}) {
  const t1 = parse(root1)
  const t2 = parse(root2)
  if (t1.error) return only([], t1.error)
  if (t2.error) return only([], t2.error)
  const val = (t, id) => (id === null ? null : t.nodes[id].v)
  // 先数一数递归次数，值有很多重复的时候会爆炸
  let calls = 0
  const count = (a, b) => {
    calls++
    if (calls > MAX_CALLS) return false
    if (a === null && b === null) return true
    if (a === null || b === null || val(t1, a) !== val(t2, b)) return false
    const nf = count(t1.nodes[a].l, t2.nodes[b].l) && count(t1.nodes[a].r, t2.nodes[b].r)
    const f = count(t1.nodes[a].l, t2.nodes[b].r) && count(t1.nodes[a].r, t2.nodes[b].l)
    return nf || f
  }
  count(t1.root, t2.root)
  if (calls > MAX_CALLS) return only([], '这组输入要递归的次数太多（节点值重复太多），请换成更小、值更不重复的树。')
  const { steps, snap } = makeRecorder([])
  const stack = []
  const okA = {}
  const okB = {}
  const nm = (t, id) => (id === null ? '空' : String(t.nodes[id].v))
  const S = (a, b, o) => {
    const ma = {}
    const mb = {}
    Object.keys(okA).forEach((i) => { ma[i] = 'add' })
    Object.keys(okB).forEach((i) => { mb[i] = 'add' })
    stack.forEach(([x, y]) => { if (x !== null) ma[x] = 'warn'; if (y !== null) mb[y] = 'warn' })
    if (a !== null) ma[a] = 'probe'
    if (b !== null) mb[b] = 'probe'
    return snap({ cells: [], trees: [T(t1, { label: 'root1', marks: ma }), T(t2, { label: 'root2', marks: mb })], stack: { items: stack.map(([x, y]) => `dfs(${nm(t1, x)}, ${nm(t2, y)})`), marks: stack.length ? { [stack.length - 1]: 'probe' } : {}, label: '递归栈' }, vars: [], ...o })
  }
  S(null, null, { line: [3], speaker: 'K', say: '翻转等价：可以随便交换任意节点的左右子树，能不能把 root1 变成 root2？每对节点有两种可能：孩子对着比（不翻转），或者交叉比（翻转），有一种成立就行。' })
  const dfs = (a, b) => {
    if (a === null && b === null) {
      S(null, null, { line: [4, 5], speaker: 'K', say: '两边都是空：一模一样，返回 True。' })
      return true
    }
    if (a === null || b === null || val(t1, a) !== val(t2, b)) {
      S(a, b, { line: [6, 7], speaker: 'K', mood: 'surprised', say: a === null || b === null ? `一边是 ${nm(t1, a)}、一边是 ${nm(t2, b)}，一边有节点一边没有，不可能等价，返回 False。` : `${nm(t1, a)} 和 ${nm(t2, b)} 值不一样，不可能等价，返回 False。` })
      return false
    }
    stack.push([a, b])
    const A = t1.nodes[a]
    const B = t2.nodes[b]
    S(a, b, { line: [6, 8], speaker: 'K', say: `两边都是 ${A.v}，值一样。先试「不翻转」：左对左、右对右。` })
    const noFlip = dfs(A.l, B.l) && dfs(A.r, B.r)
    let flip = false
    if (noFlip) {
      S(a, b, { line: [8, 10], speaker: 'K', mood: 'happy', say: `${A.v} 这对不翻转就成立了，不用再试翻转。返回 True。` })
    } else {
      S(a, b, { line: [8, 9], speaker: 'K', say: `${A.v} 这对不翻转不行。再试「翻转」：左对右、右对左。` })
      flip = dfs(A.l, B.r) && dfs(A.r, B.l)
      S(a, b, { line: [9, 10], speaker: 'K', mood: flip ? 'happy' : 'surprised', say: flip ? `翻转之后对上了。返回 True。` : `翻转也不行。${A.v} 这对返回 False。` })
    }
    stack.pop()
    if (noFlip || flip) { okA[a] = true; okB[b] = true }
    return noFlip || flip
  }
  const ans = dfs(t1.root, t2.root)
  stack.length = 0
  S(null, null, { line: [11], speaker: 'K', mood: ans ? 'happy' : 'surprised', say: `整棵树比完了。答案 = ${ans}。` })
  return steps
}
