// Leetcode 108 · 将有序数组转换为二叉搜索树
// 故事：每次选区间正中间的数当根，左边的数去做左子树，右边的数去做右子树。
import { makeRecorder, only, win } from './_kit.js'
import { view, callStack, fmtLevel, clone } from './_tree.js'

export const code = `class Solution:
    def sortedArrayToBST(self, nums: List[int]) -> Optional[TreeNode]:
        def build(l, r):
            if l > r:
                return None
            mid = (l + r) // 2
            root = TreeNode(nums[mid])
            root.left = build(l, mid - 1)
            root.right = build(mid + 1, r)
            return root
        return build(0, len(nums) - 1)
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字（从小到大排好序）。')
  if (nums.length > 15) return only(cells, '最多 15 个数字。')
  if (nums.some((v, i) => i && v < nums[i - 1])) return only(cells, '数组要从小到大排好序。')
  const { steps, snap } = makeRecorder(cells)
  const t = { nodes: [], root: null }
  const placed = {}
  const stack = []
  const S = (l, r, mid, cur, o) => {
    const marks = {}
    Object.keys(placed).forEach((i) => { marks[i] = 'add' })
    if (mid !== null) marks[mid] = 'probe'
    const tm = {}
    stack.forEach((id) => { tm[id] = 'warn' })
    if (cur !== null) tm[cur] = 'probe'
    return snap({ marks, window: win(l, r), pointers: [], ...view(t, { marks: tm }), stack: callStack(stack.map((x) => `build(${x.l}, ${x.r})`)), vars: [], ...o })
  }
  const build = (l, r, parent, side) => {
    if (l > r) return
    const mid = Math.floor((l + r) / 2)
    t.nodes.push({ v: nums[mid], l: null, r: null })
    const id = t.nodes.length - 1
    if (parent === null) t.root = id
    else t.nodes[parent][side] = id
    placed[mid] = true
    stack.push({ l, r, id })
    const lc = mid - l
    const rc = r - mid
    S(l, r, mid, id, { line: [3, 6, 7], speaker: 'K', mood: 'happy', say: `区间 [${l}, ${r}]：中点 mid = (${l} + ${r}) // 2 = ${mid}，取 ${nums[mid]} 当根${parent === null ? '' : `，挂在 ${t.nodes[parent].v} 的${side === 'l' ? '左' : '右'}边`}。左边剩 ${lc} 个数，右边剩 ${rc} 个数，数量最多差 1，所以天然平衡。` })
    build(l, mid - 1, id, 'l')
    build(mid + 1, r, id, 'r')
    stack.pop()
  }
  snap({ marks: {}, window: win(0, nums.length - 1), pointers: [], ...view(t), vars: [], line: [3, 11], speaker: 'K', say: `数组已经排好序。每次取区间正中间的数做根，它左边的数（都比它小）去建左子树，右边的数（都比它大）去建右子树。` })
  build(0, nums.length - 1, null, null)
  stack.length = 0
  S(0, -1, null, null, { line: 10, speaker: 'K', mood: 'happy', say: `所有数都放好了，得到一棵平衡的二叉搜索树。按层序写出来：答案 = ${fmtLevel(t)}。` })
  return steps
}
