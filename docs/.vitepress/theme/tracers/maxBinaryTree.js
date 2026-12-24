// Leetcode 654 · 最大二叉树
// 故事：一段人里最高的当队长，左边的人归左队，右边的归右队。
import { makeRecorder, only } from './_kit.js'
import { view, fmtLevel } from './_tree.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def constructMaximumBinaryTree(self, nums: List[int]) -> Optional[TreeNode]:
        stack = []
        for x in nums:
            node = TreeNode(x)
            while stack and stack[-1].val < x:
                node.left = stack.pop()
            if stack:
                stack[-1].right = node
            stack.append(node)
        return stack[0]
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 9 || new Set(nums).size !== nums.length) return only(nums, T('请输入 1 到 9 个互不相同的数。', 'Enter 1 to 9 distinct numbers.'))
  const { steps, snap } = makeRecorder(nums)
  const nodes = []
  const stack = []
  const t = () => ({ nodes, root: stack[0] })
  const S = (i, o) => snap({ right: i, stack: { items: stack.map((k) => nodes[k].v), label: T('单调栈', 'stack') }, ...(stack.length ? view(t(), { marks: i === null ? {} : { [i]: 'probe' } }) : {}), ...o })
  S(null, { line: 3, speaker: 'K', say: T('从左到右扫一遍。栈里从下到上越来越小，最底下那个就是整棵树的根。', 'Scan left to right. The stack decreases upward and its bottom is the root of the whole tree.') })
  nums.forEach((x, i) => {
    nodes.push({ v: x, l: null, r: null })
    let popped = 0
    while (stack.length && nodes[stack[stack.length - 1]].v < x) { nodes[i].l = stack.pop(); popped++ }
    if (stack.length) nodes[stack[stack.length - 1]].r = i
    const under = stack.length ? nodes[stack[stack.length - 1]].v : null
    stack.push(i)
    S(i, { line: popped ? [5, 6, 7, 8, 9, 10] : [5, 8, 9, 10], speaker: 'K', say: T(`${x} 进来${popped ? `，弹出 ${popped} 个比它小的，它们成了左子树` : ''}${under === null ? '，它现在是根' : `，挂到 ${under} 的右边`}。`, `${x} arrives${popped ? `, popping ${popped} smaller node${popped === 1 ? '' : 's'} that become its left subtree` : ''}${under === null ? '; it is now the root' : `, and hangs to the right of ${under}`}.`) })
  })
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: T(`栈底就是根。答案 = ${fmtLevel(t())}。`, `The bottom of the stack is the root. Answer = ${fmtLevel(t())}.`) })
  return steps
}
