// Leetcode 1343 · 大小为 K 且平均值大于等于阈值的子数组数目
// 故事：定长手链。平均数 ≥ threshold，等价于总重 ≥ k × threshold，这样全程只用整数。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numOfSubarrays(self, arr: List[int], k: int, threshold: int) -> int:
        window_sum = sum(arr[:k])
        count = 1 if window_sum >= k * threshold else 0
        for i in range(k, len(arr)):
            window_sum += arr[i] - arr[i - k]
            if window_sum >= k * threshold:
                count += 1
        return count
`

export function trace({ arr = [], k = 1, threshold = 0 } = {}) {
  const cells = arr.map(String)
  if (!arr.length) return only(cells, '请输入至少一个数字。')
  if (!(k >= 1 && k <= arr.length)) return only(cells, `k 要在 1 到 ${arr.length} 之间。`)
  const { steps, snap } = makeRecorder(cells)
  const need = k * threshold
  let sum = arr.slice(0, k).reduce((a, b) => a + b, 0)
  let count = 0
  const S = (o) =>
    snap({ vars: [{ name: 'window_sum', value: sum }, { name: `k×threshold`, value: need }, { name: 'count', value: count }], ...o })

  snap({ line: 3, say: `准备：手链固定长 ${k}。平均数 ≥ ${threshold} 就是总重 ≥ ${k} × ${threshold} = ${need}，不用算小数。` })
  const first = sum >= need
  if (first) count++
  S({
    line: [3, 4], window: [0, k - 1], left: 0, right: k - 1, marks: Object.fromEntries(arr.slice(0, k).map((_, i) => [i, first ? 'add' : 'drop'])),
    speaker: 'R', mood: first ? 'happy' : 'calm', moodR: first ? 'happy' : 'calm',
    say: `第一条手链总重 ${sum}，${first ? `≥ ${need}，合格，count = 1` : `< ${need}，不合格`}。`,
  })

  for (let i = k; i < arr.length; i++) {
    const out = arr[i - k]
    const inn = arr[i]
    sum += inn - out
    const ok = sum >= need
    if (ok) count++
    S({
      line: ok ? [5, 6, 7, 8] : [5, 6, 7], window: [i - k + 1, i], left: i - k + 1, right: i, marks: { [i]: ok ? 'add' : 'drop', [i - k]: 'drop' },
      speaker: 'R', mood: ok ? 'happy' : 'calm', moodR: ok ? 'happy' : 'calm',
      say: `小R 串上 ${inn}，小L 摘掉 ${out}，总重 = ${sum}。` + (ok ? `≥ ${need}，合格，count = ${count}。` : `< ${need}，不合格。`),
    })
  }

  S({ line: 9, say: `所有手链都看过了，答案 = ${count}。` })
  return steps
}
