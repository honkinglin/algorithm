// Leetcode 287 · 寻找重复数
// 故事：每个格子写着「下一站去几号」。两个格子写了同一个号，路上就会出现一个环，环的入口就是重复的数。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findDuplicate(self, nums: List[int]) -> int:
        slow = fast = 0
        while True:
            slow = nums[slow]
            fast = nums[nums[fast]]
            if slow == fast:
                break
        slow = 0
        while slow != fast:
            slow = nums[slow]
            fast = nums[fast]
        return slow
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  const n = nums.length - 1
  if (nums.length < 2 || nums.length > 10 || nums.some((v) => v < 1 || v > n)) return only(cells.slice(0, 10), T('请输入 2 到 10 个数字，每个数都在 1 到「个数减 1」之间。', 'Enter 2 to 10 numbers, each between 1 and the count minus 1.'))
  const { steps, snap } = makeRecorder(cells)
  let slow = 0
  let fast = 0
  const S = (o, marks = {}) => snap({ marks, pointers: [{ name: 'slow', index: slow }, { name: 'fast', index: fast }], vars: [{ name: 'slow', value: slow }, { name: 'fast', value: fast }], ...o })
  S({ line: 3, speaker: 'K', say: T('把数组当链表看：站在下标 i，下一步走到下标 nums[i]。从 0 出发。', 'Read the array as a linked list: from index i you step to index nums[i]. Start at 0.') })
  do {
    slow = nums[slow]
    fast = nums[nums[fast]]
    S({ line: [5, 6, 7], speaker: 'K', mood: slow === fast ? 'happy' : 'calm', say: slow === fast ? T(`slow 走 1 步，fast 走 2 步，两人在下标 ${slow} 相遇。说明有环。`, `slow takes 1 step, fast takes 2, and they meet at index ${slow}: there is a cycle.`) : T(`slow 走到 ${slow}，fast 走到 ${fast}。`, `slow moves to ${slow}, fast to ${fast}.`) })
  } while (slow !== fast)
  slow = 0
  S({ line: [8, 9], speaker: 'K', say: T('slow 回到起点 0，fast 留在原地。接下来两人都一步一步走。', 'Send slow back to 0 and leave fast where it is. Now both move one step at a time.') })
  while (slow !== fast) {
    slow = nums[slow]
    fast = nums[fast]
    S({ line: [10, 11, 12], speaker: 'K', say: T(`slow 到 ${slow}，fast 到 ${fast}。`, `slow at ${slow}, fast at ${fast}.`) })
  }
  S({ line: 13, speaker: 'K', mood: 'happy', say: T(`再次相遇的下标就是环的入口，有两个格子都指向它。答案 = ${slow}。`, `They meet again at the cycle entrance, which two cells point to. Answer = ${slow}.`) }, Object.fromEntries(nums.map((v, i) => [i, v === slow ? 'add' : null]).filter((e) => e[1])))
  return steps
}
