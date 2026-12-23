// Leetcode 448 · 找到所有数组中消失的数字
// 故事：点名时在座位上盖章（变成负数），最后没盖章的座位就是缺席的号码。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findDisappearedNumbers(self, nums: List[int]) -> List[int]:
        for x in nums:
            i = abs(x) - 1
            nums[i] = -abs(nums[i])
        return [i + 1 for i, v in enumerate(nums) if v > 0]
`

export function trace({ nums = [] } = {}) {
  const n = nums.length
  if (!n || n > 10 || nums.some((v) => v < 1 || v > n)) return only([], T('请输入 1 到 10 个数字，每个数都在 1 到个数之间。', 'Enter 1 to 10 numbers, each between 1 and the count.'))
  const a = [...nums]
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: a.map(String), ...o })
  S({ line: 3, speaker: 'K', say: T(`号码是 1 到 ${n}，正好对应下标 0 到 ${n - 1}。见到号码 v，就把下标 v-1 的数变成负数。`, `The numbers 1 to ${n} match indexes 0 to ${n - 1}. On seeing v, make the number at index v-1 negative.`) })
  for (let k = 0; k < n; k++) {
    const v = Math.abs(a[k])
    const i = v - 1
    const again = a[i] < 0
    a[i] = -Math.abs(a[i])
    S({ line: [4, 5], speaker: 'K', marks: { [i]: again ? 'warn' : 'add', ...(i === k ? {} : { [k]: 'probe' }) }, pointers: [{ name: 'i', index: k }], say: again ? T(`下标 ${k} 的号码是 ${v}，下标 ${i} 已经盖过章了。`, `Index ${k} says ${v}, and index ${i} is already stamped.`) : T(`下标 ${k} 的号码是 ${v}，给下标 ${i} 盖章。`, `Index ${k} says ${v}: stamp index ${i}.`) })
  }
  const miss = a.map((v, i) => (v > 0 ? i + 1 : 0)).filter(Boolean)
  S({ line: 6, speaker: 'K', mood: 'happy', marks: Object.fromEntries(miss.map((v) => [v - 1, 'conflict'])), say: T(`还是正数的下标加 1，就是没出现的号码。答案 = [${miss.join(',')}]。`, `Each still-positive index plus 1 is a missing number. Answer = [${miss.join(',')}].`) })
  return steps
}
