// Leetcode 334 · 递增的三元子序列
// 故事：两个「门槛」first 和 second，越压越低。后面只要来一个比 second 还大的数，就凑出三连升了。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def increasingTriplet(self, nums: List[int]) -> bool:
        first = second = float('inf')
        for num in nums:
            if num <= first:
                first = num
            elif num <= second:
                second = num
            else:
                return True
        return False
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], '请输入至少一个数字。')
  const cells = nums.map(String)
  const { steps, snap } = makeRecorder(cells)
  let first = Infinity
  let second = Infinity
  let fi = -1
  let si = -1
  const show = (x) => (x === Infinity ? '∞' : x)
  const S = (i, o) => {
    const marks = {}
    if (fi >= 0) marks[fi] = 'warn'
    if (si >= 0) marks[si] = 'add'
    if (i !== null && marks[i] === undefined) marks[i] = 'probe'
    return snap({ marks, right: i, vars: [{ name: 'first', value: show(first) }, { name: 'second', value: show(second) }], ...o })
  }
  S(null, { line: [3], speaker: 'K', say: '要找三个越来越大的数。不用记下标，只记两个「门槛」：first 是目前见过的最小数，second 是「已经有数比它小」的最小数。一开始两个门槛都是无穷大。' })
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    if (x <= first) {
      const had = second !== Infinity
      first = x
      fi = i
      S(i, { line: [5, 6], speaker: 'K', say: `${x} ≤ first，换成更小的起点：first = ${x}。${had ? `second 不动：它之前已经有一个更小的数排在前面了（那个数的位置在它之前），所以只要再来一个比 second（${second}）大的数就够了。` : ''}` })
    } else if (x <= second) {
      second = x
      si = i
      S(i, { line: [5, 7, 8], speaker: 'K', say: `${x} 比 first（${first}）大，但不超过 second，说明找到了一个更小的「第二个数」：second = ${x}。现在有了 ${first} < ${x}，差第三个。` })
    } else {
      S(i, { line: [5, 7, 9, 10], speaker: 'K', mood: 'happy', say: `${x} 比 second（${second}）还大！已经有 first < second < ${x}，三连升凑齐了。答案 = true。` })
      return steps
    }
  }
  S(null, { line: [11], speaker: 'K', say: '数组扫完了，没有凑出三连升。答案 = false。' })
  return steps
}
