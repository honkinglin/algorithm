// Leetcode 523 · 连续的子数组和
// 故事：前缀和除以 k 的余数撞上了，中间那段就是 k 的倍数。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def checkSubarraySum(self, nums: List[int], k: int) -> bool:
        first = {0: -1}
        rem = 0
        for i, v in enumerate(nums):
            rem = (rem + v) % k
            if rem not in first:
                first[rem] = i
            elif i - first[rem] >= 2:
                return True
        return False
`

export function trace({ nums = [], k = 1 } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  k = Number(k)
  if (!a.length || a.length > 10 || a.some((v) => !Number.isInteger(v) || v < 0) || !Number.isInteger(k) || k < 1) return only([], T('请输入 1 到 10 个非负整数，k 为正整数。', 'Enter 1 to 10 non-negative integers and a positive k.'))
  const { steps, snap } = makeRecorder(a)
  const first = new Map([[0, -1]])
  let rem = 0
  const S = (o) => snap({ cells: a, vars: [{ name: T('余数→下标', 'remainder→index'), value: [...first].map(([r, i]) => `${r}→${i}`).join('  ') }, { name: 'rem', value: rem }, { name: 'k', value: k }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('两个前缀和对 k 同余，它们之差（中间那段的和）就是 k 的倍数。还要长度至少 2。', 'If two prefix sums share a remainder mod k, the stretch between them is a multiple of k. It must have length at least 2.') })
  for (let i = 0; i < a.length; i++) {
    rem = (rem + a[i]) % k
    if (!first.has(rem)) {
      first.set(rem, i)
      S({ marks: { [i]: 'probe' }, line: [6, 7, 8], speaker: 'K', say: T(`余数 ${rem} 第一次出现，记下标 ${i}。`, `Remainder ${rem} is new: record index ${i}.`) })
    } else if (i - first.get(rem) >= 2) {
      const j = first.get(rem)
      S({ window: win(j + 1, i), marks: { [i]: 'add' }, line: [9, 10], speaker: 'K', mood: 'happy', say: T(`余数 ${rem} 在下标 ${j} 出现过，中间这段长 ${i - j}。答案 = true。`, `Remainder ${rem} was seen at index ${j}; the stretch has length ${i - j}. Answer = true.`) })
      return steps
    } else {
      S({ marks: { [i]: 'warn' }, line: 9, speaker: 'K', say: T(`余数 ${rem} 见过，但中间只有 1 个数，长度不够。不更新下标。`, `Remainder ${rem} was seen, but only one number lies between: too short. Keep the old index.`) })
    }
  }
  S({ line: 11, speaker: 'K', say: T('扫完也没有符合的子数组。答案 = false。', 'No qualifying subarray exists. Answer = false.') })
  return steps
}
