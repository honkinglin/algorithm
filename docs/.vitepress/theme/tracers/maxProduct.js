// Leetcode 152 · 乘积最大子数组
// 故事：记两本账：最大和最小。遇到负数，倒数第一会翻身变第一。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        hi = lo = best = nums[0]
        for x in nums[1:]:
            cand = (x, hi * x, lo * x)
            hi, lo = max(cand), min(cand)
            best = max(best, hi)
        return best
`

export function trace({ nums = [] } = {}) {
  if (!nums.length || nums.length > 10 || nums.some((v) => v < -10 || v > 10)) return only([], T('请输入 1 到 10 个 -10 到 10 之间的数。', 'Enter 1 to 10 numbers between -10 and 10.'))
  const { steps, snap } = makeRecorder(nums.map(String))
  let hi = nums[0]
  let lo = nums[0]
  let best = nums[0]
  const S = (i, o) => snap({ pointers: [{ name: 'i', index: i }], vars: [{ name: 'hi', value: hi + 0 }, { name: 'lo', value: lo + 0 }, { name: 'best', value: best + 0 }], ...o })
  S(0, { line: 3, speaker: 'K', marks: { 0: 'add' }, say: T(`从第一个数开始。hi 是以当前位置结尾的最大乘积，lo 是最小乘积。`, 'Start with the first number. hi is the largest product ending here, lo the smallest.') })
  for (let i = 1; i < nums.length; i++) {
    const x = nums[i]
    const cand = [x, hi * x + 0, lo * x + 0]
    S(i, { line: [4, 5], speaker: 'K', marks: { [i]: 'probe' }, say: T(`来了 ${x}。三种可能：自己重新开始 ${cand[0]}，接在最大后面 ${cand[1]}，接在最小后面 ${cand[2]}。`, `Next is ${x}. Three options: start over ${cand[0]}, extend the largest ${cand[1]}, extend the smallest ${cand[2]}.`) })
    hi = Math.max(...cand)
    lo = Math.min(...cand)
    const rec = hi > best
    best = Math.max(best, hi)
    S(i, { line: [6, 7], speaker: 'K', mood: rec ? 'happy' : 'calm', say: rec ? T(`新的 hi = ${hi}，lo = ${lo}。刷新纪录！`, `New hi = ${hi}, lo = ${lo}. A new record!`) : T(`新的 hi = ${hi}，lo = ${lo}。纪录还是 ${best + 0}。`, `New hi = ${hi}, lo = ${lo}. The record stays ${best + 0}.`) })
  }
  S(nums.length - 1, { line: 8, speaker: 'K', mood: 'happy', say: T(`全部看完。答案 = ${best + 0}。`, `All numbers seen. Answer = ${best + 0}.`) })
  return steps
}
