// (English narration)
// Leetcode 1524 · Number of Sub-arrays With Odd Sum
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
  if (!arr.length) return only(cells, 'Please enter at least one number.')
  const { steps, snap } = makeRecorder(cells)
  let odd = 0
  let even = 1
  let ans = 0
  let pre = 0
  const V = () => [{ name: 'pre_sum', value: pre }, { name: 'odd (days with odd total)', value: odd }, { name: 'even (days with even total)', value: even }, { name: 'ans', value: ans }]
  snap({ line: [3, 4, 5, 6], vars: V(), say: 'Setup: a running total of 0 is even, so “days with an even total” starts at 1 (the day before we begin).' })
  const done = {}
  arr.forEach((x, i) => {
    pre += x
    let say = `At ${x}, pre_sum = ${pre}, which is ${pre % 2 === 0 ? 'even' : 'odd'}. `
    if (pre % 2 === 0) {
      ans += odd
      even++
      say += `It pairs with the ${odd} earlier odd total(s), each giving an odd-sum segment: ans = ${ans}. Days with an even total become ${even}.`
    } else {
      ans += even
      odd++
      say += `It pairs with the ${even - 0} earlier even total(s), each giving an odd-sum segment: ans = ${ans}. Days with an odd total become ${odd}.`
    }
    snap({
      line: pre % 2 === 0 ? [7, 8, 9, 10, 11] : [7, 8, 12, 13, 14], vars: V(), right: i, marks: { ...done, [i]: 'probe' }, speaker: 'R', say,
    })
    done[i] = 'drop'
  })
  snap({ line: 15, vars: V(), marks: done, say: `Taken modulo 10^9 + 7. Answer = ${ans % (10 ** 9 + 7)}.` })
  return steps
}
