// Leetcode 136 · 只出现一次的数字
// 故事：舞会配对，成双的手拉手离场，最后落单的那个还站在中间。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def singleNumber(self, nums: List[int]) -> int:
        res = 0
        for x in nums:
            res ^= x
        return res
`

export function trace({ nums = [] } = {}) {
  const count = new Map()
  for (const v of nums) count.set(v, (count.get(v) ?? 0) + 1)
  const odd = [...count.values()]
  if (nums.length > 11 || nums.some((v) => v < -99 || v > 99) || odd.filter((c) => c === 1).length !== 1 || odd.some((c) => c > 2)) return only([], T('请输入：一个数出现一次，其余都出现两次，最多 11 个，范围 -99 到 99。', 'Enter one number appearing once and all others twice, at most 11, between -99 and 99.'))
  const { steps, snap } = makeRecorder(nums.map(String))
  let res = 0
  const seen = new Set()
  const S = (i, o) => snap({ pointers: i === null ? [] : [{ name: 'i', index: i }], vars: [{ name: 'res', value: res }, { name: T('还没配对', 'unpaired'), value: [...seen], kind: 'set' }], ...o })
  S(null, { line: 3, speaker: 'K', say: T('异或有两个性质：x ^ x = 0，x ^ 0 = x，而且顺序无所谓。', 'XOR has two properties: x ^ x = 0 and x ^ 0 = x, and order does not matter.') })
  nums.forEach((x, i) => {
    res ^= x
    const paired = seen.delete(x)
    if (!paired) seen.add(x)
    S(i, { line: [4, 5], speaker: 'K', mood: paired ? 'happy' : 'calm', marks: { [i]: paired ? 'add' : 'probe' }, say: paired ? T(`又来了一个 ${x}，和之前那个抵消掉。res = ${res}。`, `Another ${x}: it cancels the earlier one. res = ${res}.`) : T(`第一次见到 ${x}，异或进去。res = ${res}。`, `First ${x}: XOR it in. res = ${res}.`) })
  })
  S(null, { line: 6, speaker: 'K', mood: 'happy', say: T(`成对的都抵消了，剩下的就是落单的。答案 = ${res}。`, `All pairs cancelled, leaving the single one. Answer = ${res}.`) })
  return steps
}
