// Leetcode 55 · 跳跃游戏
// 故事：一路记着「最远能够到哪里」，只要脚下这格够得着就能继续。
import { makeRecorder, win, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def canJump(self, nums: List[int]) -> bool:
        far = 0
        for i, step in enumerate(nums):
            if i > far:
                return False
            far = max(far, i + step)
        return True
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, T('请输入至少一个数字。', 'Enter at least one number.'))
  if (nums.some((v) => v < 0)) return only(cells, T('每格的跳跃力不能是负数。', 'Jump lengths cannot be negative.'))
  const { steps, snap } = makeRecorder(cells)
  let far = 0
  const last = nums.length - 1
  snap({ vars: [{ name: 'far', value: far }], line: 3, speaker: 'K', say: T('每格的数字是从这里最多能往后跳几步。far = 目前最远够得到的下标。', 'Each number is the longest jump from that cell. far = the farthest index reachable so far.') })
  for (let i = 0; i <= last; i++) {
    if (i > far) {
      snap({ window: win(0, far), marks: { [i]: 'conflict' }, right: i, moodR: 'surprised', vars: [{ name: 'i', value: i }, { name: 'far', value: far }], line: [4, 5, 6], speaker: 'R', mood: 'surprised', say: T(`下标 ${i} 超过了最远能到的 ${far}，根本站不到这里。答案 = false。`, `Index ${i} is beyond the farthest reachable ${far}, we can never stand here. Answer = false.`) })
      return steps
    }
    const reach = i + nums[i]
    const better = reach > far
    far = Math.max(far, reach)
    snap({ window: win(0, Math.min(far, last)), marks: { [i]: 'probe' }, right: i, moodR: better ? 'happy' : 'calm', vars: [{ name: 'i', value: i }, { name: 'far', value: far }], line: [4, 5, 7], speaker: 'R', mood: better ? 'happy' : 'calm', say: T(`站在下标 ${i}，从这里最远到 ${i} + ${nums[i]} = ${reach}。` + (better ? `把 far 推到 ${far}。` : `没超过 far = ${far}。`), `At index ${i}, the farthest from here is ${i} + ${nums[i]} = ${reach}. ` + (better ? `Push far to ${far}.` : `Not beyond far = ${far}.`)) })
  }
  snap({ window: win(0, last), marks: { [last]: 'add' }, vars: [{ name: 'far', value: far }], line: 8, speaker: 'K', mood: 'happy', say: T('每一格都够得着，包括最后一格。答案 = true。', 'Every cell is reachable, including the last one. Answer = true.') })
  return steps
}
