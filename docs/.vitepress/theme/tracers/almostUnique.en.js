// (English narration)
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
  if (!nums.length) return only(cells, 'Enter at least one number.')
  if (!(k >= 1 && k <= nums.length)) return only(cells, `k must be between 1 and ${nums.length}.`)
  if (!(m >= 1)) return only(cells, 'm must be at least 1.')
  const { steps, snap } = makeRecorder(cells)
  const freq = new Map()
  let sum = 0
  let ans = 0
  const S = (o) =>
    snap({
      vars: [
        { name: 'freq ledger', kind: 'set', value: [...freq].sort((a, b) => a[0] - b[0]).map(([x, c]) => `${x}×${c}`) },
        { name: 'len(freq)', value: freq.size },
        { name: 'window_sum', value: sum },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  snap({ line: [3, 4, 5], say: `Setup: the bracelet has length ${k} and needs at least ${m} different numbers. freq records how many of each are in the bracelet.` })
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    sum += x
    freq.set(x, (freq.get(x) ?? 0) + 1)
    const bits = [`R threads ${x}`]
    const extra = {}
    if (i >= k) {
      const y = nums[i - k]
      sum -= y
      freq.set(y, freq.get(y) - 1)
      if (freq.get(y) === 0) freq.delete(y)
      bits.push(`L takes off ${y}`)
      extra[i - k] = 'drop'
    }
    const full = i >= k - 1
    let say
    let rec = false
    if (!full) {
      say = `${bits.join(', ')}. The bracelet is not full yet (${i + 1} / ${k}), keep collecting.`
    } else if (freq.size >= m) {
      rec = sum > ans
      ans = Math.max(ans, sum)
      say = `${bits.join(', ')}. Total ${sum}, ${freq.size} distinct number(s) ≥ ${m}, valid.` + (rec ? `New record ${ans} 🎉` : `Not above the record ${ans}.`)
    } else {
      say = `${bits.join(', ')}. Total ${sum}, but only ${freq.size} distinct number(s), fewer than ${m}, not valid.`
    }
    const l = Math.max(0, i - k + 1)
    S({
      line: full ? (i >= k ? [6, 7, 8, 9, 10, 11, 12, 13, 14] : [6, 7, 8, 13, 14]) : [6, 7, 8],
      window: [l, i], left: l, right: i,
      marks: { ...Object.fromEntries(Array.from({ length: i - l + 1 }, (_, t) => [l + t, full && freq.size >= m ? 'add' : 'probe'])), ...extra },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm', say,
    })
  }
  S({ line: 15, say: ans === 0 ? 'No bracelet has enough distinct numbers. Answer = 0.' : `Every bracelet has been checked. Answer = ${ans}.` })
  return steps
}
