// Leetcode 283 · 移动零
// 故事：小R 往前扫，遇到"非零"就和小L 守着的空位交换；小L 左边永远是排好的"非零区"。
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def moveZeroes(self, nums: List[int]) -> None:
        left = 0
        for right in range(len(nums)):
            if nums[right] != 0:
                nums[left], nums[right] = nums[right], nums[left]
                left += 1
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], '请输入至少一个数字。')
  const a = [...nums]
  const { steps, snap } = makeRecorder(a.map(String))
  let left = 0
  const fin = () => JSON.stringify(a)
  const S = ({ right = null, ...o }) =>
    snap({
      cells: a.map(String), left, right,
      window: win(0, left - 1),
      vars: [{ name: 'left', value: left }, { name: 'right', value: right ?? '—' }],
      ...o,
    })

  S({ line: 3, say: '准备：小L 守在"非零区"的下一个空位（left = 0），小R 从头往后扫。目标：所有非零数按原顺序排到前面，0 自然就被挤到后面。' })

  for (let right = 0; right < a.length; right++) {
    if (a[right] === 0) {
      S({
        right, line: [4, 5], marks: { [right]: 'conflict' }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `小R 看到第 ${right} 格是 0，跳过。小L 原地不动，继续守着第 ${left} 格这个空位。`,
      })
      continue
    }
    const v = a[right]
    const same = left === right
    ;[a[left], a[right]] = [a[right], a[left]]
    left++
    S({
      right, line: [4, 5, 6, 7], marks: { [left - 1]: 'add' }, speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
      say: same
        ? `小R 看到第 ${right} 格是 ${v}，非零。小L 正好站在这一格，自己和自己交换（等于没动），小L 往前一步。`
        : `小R 看到第 ${right} 格是 ${v}，非零。和小L 守着的第 ${left - 1} 格（那里是 0）交换：${v} 到了前面，0 被换到了后面。小L 往前一步。`,
    })
  }

  S({ line: 7, marks: {}, say: `扫完了，小L 左边全是非零数，后面全是 0，答案 = ${fin()}。` })
  return steps
}
