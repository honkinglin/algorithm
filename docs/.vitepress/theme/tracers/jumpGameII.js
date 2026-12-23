// Leetcode 45 · 跳跃游戏 II
// 故事：坐接力公交，在当前这班车能到的范围里，打听哪一站换乘能到得最远。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def jump(self, nums: List[int]) -> int:
        jumps = end = far = 0
        for i in range(len(nums) - 1):
            far = max(far, i + nums[i])
            if i == end:
                jumps += 1
                end = far
        return jumps
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 10) return only([], T('请输入 1 到 10 个数字。', 'Enter 1 to 10 numbers.'))
  let reach = 0
  for (let i = 0; i < nums.length && i <= reach; i++) reach = Math.max(reach, i + nums[i])
  if (nums.some((v) => v < 0) || reach < nums.length - 1) return only(nums.map(String), T('数字不能为负，并且要能跳到最后一格。', 'Numbers must be non-negative and the last index must be reachable.'))
  const { steps, snap } = makeRecorder(nums.map(String))
  const last = nums.length - 1
  let jumps = 0
  let end = 0
  let far = 0
  const S = (i, o) => snap({ window: win(0, Math.min(end, last)), pointers: i === null ? [] : [{ name: 'i', index: i }], vars: [{ name: 'jumps', value: jumps }, { name: 'end', value: end }, { name: 'far', value: far }], ...o })
  S(null, { line: 3, speaker: 'K', say: T('每个数字是从这一格最多能往前跳几步。框住的是跳 jumps 次能到的范围。', 'Each number is the longest jump from that cell. The frame covers what can be reached with `jumps` jumps.') })
  for (let i = 0; i < last; i++) {
    far = Math.max(far, i + nums[i])
    S(i, { line: [4, 5], speaker: 'K', marks: { [i]: 'probe' }, say: T(`站在下标 ${i} 最远能到 ${i + nums[i]}，目前打听到的最远处是 ${far}。`, `From index ${i} you can reach ${i + nums[i]}; the farthest seen so far is ${far}.`) })
    if (i === end) {
      jumps++
      end = far
      S(i, { line: [6, 7, 8], speaker: 'K', mood: 'happy', say: T(`走到了当前范围的边上，必须再跳一次。新范围到下标 ${end}。`, `This is the edge of the current range, so one more jump is needed. The new range ends at index ${end}.`) })
    }
  }
  S(null, { line: 9, speaker: 'K', mood: 'happy', marks: { [last]: 'add' }, say: T(`终点已经在范围里。答案 = ${jumps}。`, `The last index is inside the range. Answer = ${jumps}.`) })
  return steps
}
