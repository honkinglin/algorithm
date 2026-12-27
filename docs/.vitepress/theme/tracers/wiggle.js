// Leetcode 376 · 摆动序列
// 故事：走山路只记拐弯：上一步是下坡，这步上坡才算多一个点。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def wiggleMaxLength(self, nums: List[int]) -> int:
        up = down = 1
        for i in range(1, len(nums)):
            if nums[i] > nums[i - 1]:
                up = down + 1
            elif nums[i] < nums[i - 1]:
                down = up + 1
        return max(up, down)
`

export function trace({ nums = [] } = {}) {
  const cells = [...nums]
  if (!cells.length || cells.length > 12) return only([], T('请输入 1 到 12 个整数。', 'Enter 1 to 12 integers.'))
  const { steps, snap } = makeRecorder(cells)
  let up = 1
  let down = 1
  const S = (marks, o) => snap({ cells, marks, vars: [{ name: 'up', value: String(up) }, { name: 'down', value: String(down) }], ...o })
  S({ 0: 'add' }, { line: 3, speaker: 'K', say: T('up 是最后一步上坡的最长摆动长度，down 是最后一步下坡的。', 'up is the longest wiggle ending on a rise, down the longest ending on a fall.') })
  for (let i = 1; i < cells.length; i++) {
    const a = cells[i - 1]
    const b = cells[i]
    if (b > a) {
      up = down + 1
      S({ [i - 1]: 'ext', [i]: 'add' }, { line: [5, 6], speaker: 'K', say: T(`${a} 到 ${b} 上坡：up = down + 1 = ${up}。`, `${a} to ${b} rises: up = down + 1 = ${up}.`) })
    } else if (b < a) {
      down = up + 1
      S({ [i - 1]: 'ext', [i]: 'add' }, { line: [7, 8], speaker: 'K', say: T(`${a} 到 ${b} 下坡：down = up + 1 = ${down}。`, `${a} to ${b} falls: down = up + 1 = ${down}.`) })
    } else {
      S({ [i]: 'drop' }, { line: [5, 7], speaker: 'K', say: T(`${b} 和前一个一样，平路不算。`, `${b} equals the previous one; flat ground does not count.`) })
    }
  }
  S({}, { line: 9, speaker: 'K', mood: 'happy', say: T(`取两者较大的。答案 = ${Math.max(up, down)}。`, `Take the larger of the two. Answer = ${Math.max(up, down)}.`) })
  return steps
}
