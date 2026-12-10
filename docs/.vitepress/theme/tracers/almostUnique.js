// Leetcode 2841 · 几乎唯一子数组的最大和
// 故事：定长手链（长度 k）。除了总重，还要一本「花色登记簿」freq：手链里至少要有 m 种不同的数才算合格。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxSum(self, nums: List[int], m: int, k: int) -> int:
        freq = {}
        window_sum = 0
        ans = 0
        for i in range(len(nums)):
            window_sum += nums[i]
            freq[nums[i]] = freq.get(nums[i], 0) + 1
            if i >= k:
                window_sum -= nums[i - k]
                freq[nums[i - k]] -= 1
                if freq[nums[i - k]] == 0:
                    del freq[nums[i - k]]
            if i >= k - 1 and len(freq) >= m:
                ans = max(ans, window_sum)
        return ans
`

export function trace({ nums = [], m = 1, k = 1 } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  if (!(k >= 1 && k <= nums.length)) return only(cells, `k 要在 1 到 ${nums.length} 之间。`)
  if (!(m >= 1)) return only(cells, 'm 至少是 1。')
  const { steps, snap } = makeRecorder(cells)
  const freq = new Map()
  let sum = 0
  let ans = 0
  const S = (o) =>
    snap({
      vars: [
        { name: 'freq 登记簿', kind: 'set', value: [...freq].sort((a, b) => a[0] - b[0]).map(([x, c]) => `${x}×${c}`) },
        { name: 'len(freq)', value: freq.size },
        { name: 'window_sum', value: sum },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  snap({ line: [3, 4, 5], say: `准备：手链长 ${k}，要求至少 ${m} 种不同的数。freq 登记每种数在手链里有几颗。` })
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    sum += x
    freq.set(x, (freq.get(x) ?? 0) + 1)
    const bits = [`小R 串上 ${x}`]
    const extra = {}
    if (i >= k) {
      const y = nums[i - k]
      sum -= y
      freq.set(y, freq.get(y) - 1)
      if (freq.get(y) === 0) freq.delete(y)
      bits.push(`小L 摘掉 ${y}`)
      extra[i - k] = 'drop'
    }
    const full = i >= k - 1
    let say
    let rec = false
    if (!full) {
      say = `${bits.join('，')}。手链还没串满（${i + 1} / ${k}），先攒着。`
    } else if (freq.size >= m) {
      rec = sum > ans
      ans = Math.max(ans, sum)
      say = `${bits.join('，')}。总重 ${sum}，有 ${freq.size} 种数 ≥ ${m}，合格。` + (rec ? `刷新纪录 ${ans} 🎉` : `没超过纪录 ${ans}。`)
    } else {
      say = `${bits.join('，')}。总重 ${sum}，但只有 ${freq.size} 种数，不到 ${m}，不合格。`
    }
    const l = Math.max(0, i - k + 1)
    S({
      line: full ? (i >= k ? [6, 7, 8, 9, 10, 11, 12, 13, 14] : [6, 7, 8, 13, 14]) : [6, 7, 8],
      window: [l, i], left: l, right: i,
      marks: { ...Object.fromEntries(Array.from({ length: i - l + 1 }, (_, t) => [l + t, full && freq.size >= m ? 'add' : 'probe'])), ...extra },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm', say,
    })
  }
  S({ line: 15, say: ans === 0 ? '没有哪条手链种类够多，答案 = 0。' : `所有手链都看过了，答案 = ${ans}。` })
  return steps
}
