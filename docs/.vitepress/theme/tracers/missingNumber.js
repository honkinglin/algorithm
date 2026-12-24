// Leetcode 268 · 丢失的数字
// 故事：配对消消乐：0 到 n 的号码牌和手里的数两两抵消，剩下的就是丢的那个。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        x = len(nums)
        for i, v in enumerate(nums):
            x ^= i ^ v
        return x
`

export function trace({ nums = [] } = {}) {
  const a = [...nums]
  const n = a.length
  if (!n || n > 10 || new Set(a).size !== n || a.some((v) => v < 0 || v > n)) return only(a, T('nums 要是从 0 到 n 里取的 n 个不同的数，最多 10 个。', 'nums must be n distinct numbers taken from 0..n, at most 10.'))
  const { steps, snap } = makeRecorder(a)
  let x = n
  const vars = () => [{ name: 'x', value: x }]
  snap({ vars: vars(), line: 3, speaker: 'L', say: T(`号码本该是 0 到 ${n}，现在少了一个。异或的脾气是：相同的两个数抵消成 0。x 先放进 ${n}。`, `The numbers should be 0..${n} but one is missing. XOR cancels equal numbers to 0. x starts with ${n}.`) })
  a.forEach((v, i) => {
    const old = x
    x ^= i ^ v
    snap({ right: i, marks: { [i]: 'add' }, vars: vars(), line: [4, 5], speaker: 'R', say: T(`把下标 ${i} 和数值 ${v} 一起放进来：${old} ^ ${i} ^ ${v} = ${x}。`, `Mix in index ${i} and value ${v}: ${old} ^ ${i} ^ ${v} = ${x}.`) })
  })
  snap({ vars: vars(), line: 6, speaker: 'L', mood: 'happy', say: T(`成对的都抵消了，只剩没有搭档的那个号码。答案 = ${x}。`, `All pairs have cancelled, leaving the number with no partner. Answer = ${x}.`) })
  return steps
}
