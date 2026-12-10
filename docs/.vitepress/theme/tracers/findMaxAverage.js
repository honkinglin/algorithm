// Leetcode 643 · 子数组最大平均数 I
// 故事：定长手链（长度 k）。小R 串上一颗新珠子，小L 同时摘掉最老的一颗，总重只需要"加新减旧"。
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def findMaxAverage(self, nums: List[int], k: int) -> float:
        window_sum = sum(nums[:k])
        max_sum = window_sum
        for i in range(k, len(nums)):
            window_sum += nums[i] - nums[i - k]
            max_sum = max(max_sum, window_sum)
        return max_sum / k
`

export function trace({ nums = [], k = 1 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  if (!(k >= 1 && k <= nums.length)) return only(cells, `k 要在 1 到 ${nums.length} 之间。`)
  const { steps, snap } = makeRecorder(cells)
  let sum = nums.slice(0, k).reduce((a, b) => a + b, 0)
  let best = sum
  let bestWin = [0, k - 1]
  const S = (o) =>
    snap({
      best: bestWin,
      vars: [{ name: 'window_sum', value: sum }, { name: 'max_sum', value: best }, { name: 'k', value: k }],
      ...o,
    })

  snap({ line: 3, say: `准备：手链固定长 ${k}。先把最前面的 ${k} 颗珠子串起来，算出总重。` })
  S({
    line: [3, 4], window: [0, k - 1], left: 0, right: k - 1, marks: Object.fromEntries(nums.slice(0, k).map((_, i) => [i, 'add'])),
    speaker: 'R', say: `第一条手链是第 0 到第 ${k - 1} 颗，总重 ${sum}，先记成最大值（平均 ${sum}/${k}）。`,
  })

  for (let i = k; i < nums.length; i++) {
    const out = nums[i - k]
    const inn = nums[i]
    sum += inn - out
    const rec = sum > best
    if (rec) { best = sum; bestWin = [i - k + 1, i] }
    S({
      line: [5, 6, 7], window: [i - k + 1, i], left: i - k + 1, right: i, marks: { [i]: 'add', [i - k]: 'drop' },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `小R 串上第 ${i} 颗（${inn}），小L 摘掉最老的第 ${i - k} 颗（${out}）。总重 = 上次 + ${inn} − ${out} = ${sum}。` + (rec ? '刷新最大值 🎉' : `没超过最大值 ${best}。`),
    })
  }

  S({ line: 8, window: bestWin, say: `最重的手链总重 ${best}，平均数 = ${best} / ${k}，答案 = ${best / k}。` })
  return steps
}
