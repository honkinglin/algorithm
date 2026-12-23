// (English narration)
import { makeRecorder, only, win } from './_kit.js'
import { withLang } from './_lang.js'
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

function run({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, 'Enter at least one number (sorted ascending).')
  if (nums.length > 15) return only(cells, 'At most 15 numbers.')
  if (nums.some((v, i) => i && v < nums[i - 1])) return only(cells, 'The array must be sorted in ascending order.')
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
    S(l, r, mid, id, { line: [3, 6, 7], speaker: 'K', mood: 'happy', say: `Range [${l}, ${r}]: mid = (${l} + ${r}) // 2 = ${mid}, take ${nums[mid]} as the root${parent === null ? '' : `, attached to the ${side === 'l' ? 'left' : 'right'} of ${t.nodes[parent].v}`}. ${lc} number(s) remain on the left and ${rc} on the right, differing by at most 1, so it is naturally balanced.` })
    build(l, mid - 1, id, 'l')
    build(mid + 1, r, id, 'r')
    stack.pop()
  }
  snap({ marks: {}, window: win(0, nums.length - 1), pointers: [], ...view(t), vars: [], line: [3, 11], speaker: 'K', say: `The array is sorted. Each time take the middle of the range as the root; the numbers on its left (all smaller) build the left subtree, those on its right (all bigger) the right.` })
  build(0, nums.length - 1, null, null)
  stack.length = 0
  S(0, -1, null, null, { line: 10, speaker: 'K', mood: 'happy', say: `Every number is placed, giving a balanced binary search tree. In level order: Answer = ${fmtLevel(t)}.` })
  return steps
}

export const trace = withLang('en', run)
