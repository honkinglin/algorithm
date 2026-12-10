// Leetcode 2090 · 半径为 k 的子数组平均值
// 故事：定长手链（长度 2k+1），手链的中心珠子就是「被求平均的那一格」。两头不够半径的位置，直接记 -1。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def getAverages(self, nums: List[int], k: int) -> List[int]:
        n = len(nums)
        avgs = [-1] * n
        size = 2 * k + 1
        if size > n:
            return avgs
        window_sum = sum(nums[:size])
        avgs[k] = window_sum // size
        for i in range(k + 1, n - k):
            window_sum += nums[i + k] - nums[i - k - 1]
            avgs[i] = window_sum // size
        return avgs
`

const show = (a) => `[${a.join(',')}]`

export function trace({ nums = [], k = 0 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  if (!(k >= 0)) return only(cells, 'k 不能是负数。')
  const n = nums.length
  const size = 2 * k + 1
  const { steps, snap } = makeRecorder(cells)
  const avgs = Array(n).fill(-1)
  let sum = 0
  const S = (o) => snap({ vars: [{ name: 'size', value: size }, { name: 'window_sum', value: sum }, { name: 'avgs', value: show(avgs) }], ...o })

  snap({ line: [3, 4, 5], say: `准备：半径 ${k}，手链长度 = 2×${k}+1 = ${size}。先把答案 avgs 全填 -1。` })
  if (size > n) {
    S({ line: [6, 7], speaker: 'N', mood: 'calm', say: `手链要 ${size} 颗，可数组一共才 ${n} 个，谁也凑不齐。全部是 -1，答案 = ${show(avgs)}。` })
    return steps
  }
  sum = nums.slice(0, size).reduce((a, b) => a + b, 0)
  avgs[k] = Math.floor(sum / size)
  S({
    line: [8, 9], window: [0, size - 1], left: 0, right: size - 1, marks: { [k]: 'add' },
    speaker: 'R', mood: 'happy', moodR: 'happy',
    say: `先串起前 ${size} 颗，总重 ${sum}。中心是下标 ${k}，平均数 = ${sum} // ${size} = ${avgs[k]}。`,
  })
  for (let i = k + 1; i < n - k; i++) {
    const inn = nums[i + k]
    const out = nums[i - k - 1]
    sum += inn - out
    avgs[i] = Math.floor(sum / size)
    S({
      line: [10, 11, 12], window: [i - k, i + k], left: i - k, right: i + k, marks: { [i]: 'add', [i - k - 1]: 'drop' },
      speaker: 'R', mood: 'happy', moodR: 'happy',
      say: `手链右移一格：串上 ${inn}，摘掉 ${out}，总重 ${sum}。中心是下标 ${i}，平均数 = ${sum} // ${size} = ${avgs[i]}。`,
    })
  }
  S({ line: 13, say: `前后不够半径的位置保持 -1，其余都算好了，答案 = ${show(avgs)}。` })
  return steps
}
