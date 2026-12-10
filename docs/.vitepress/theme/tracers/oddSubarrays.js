// Leetcode 1524 · 和为奇数的子数组数目
// 故事：只关心「累计是奇还是偶」。一段的和是奇数 ⇔ 两端的累计奇偶不同。
// 所以今天累计是偶，就和以前所有「奇」的日子配对；今天累计是奇，就和以前所有「偶」的日子配对。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numOfSubarrays(self, arr: List[int]) -> int:
        odd = 0
        even = 1
        ans = 0
        pre_sum = 0
        for num in arr:
            pre_sum += num
            if pre_sum % 2 == 0:
                ans += odd
                even += 1
            else:
                ans += even
                odd += 1
        return ans % (10**9 + 7)
`

export function trace({ arr = [] } = {}) {
  const cells = arr.map(String)
  if (!arr.length) return only(cells, '请输入至少一个数字。')
  const { steps, snap } = makeRecorder(cells)
  let odd = 0
  let even = 1
  let ans = 0
  let pre = 0
  const V = () => [{ name: 'pre_sum', value: pre }, { name: 'odd 奇累计的天数', value: odd }, { name: 'even 偶累计的天数', value: even }, { name: 'ans', value: ans }]
  snap({ line: [3, 4, 5, 6], vars: V(), say: '准备：累计 0 是偶数，所以「偶累计的天数」从 1 开始（还没开始的那一天）。' })
  const done = {}
  arr.forEach((x, i) => {
    pre += x
    let say = `走到 ${x}，pre_sum = ${pre}，是${pre % 2 === 0 ? '偶' : '奇'}数。`
    if (pre % 2 === 0) {
      ans += odd
      even++
      say += `和以前 ${odd} 个奇累计配对，各成一段奇数和，ans = ${ans}。偶累计天数变成 ${even}。`
    } else {
      ans += even
      odd++
      say += `和以前 ${even - 0} 个偶累计配对，各成一段奇数和，ans = ${ans}。奇累计天数变成 ${odd}。`
    }
    snap({
      line: pre % 2 === 0 ? [7, 8, 9, 10, 11] : [7, 8, 12, 13, 14], vars: V(), right: i, marks: { ...done, [i]: 'probe' }, speaker: 'R', say,
    })
    done[i] = 'drop'
  })
  snap({ line: 15, vars: V(), marks: done, say: `对 10^9 + 7 取余后，答案 = ${ans % (10 ** 9 + 7)}。` })
  return steps
}
