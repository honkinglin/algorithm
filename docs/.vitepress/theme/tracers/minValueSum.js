// Leetcode 3117 · 划分数组得到最小的值之和
// 故事：切香肠：每一段的「按位与」要对上指定数字，付的钱是每段最后一个数。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minimumValueSum(self, nums: List[int], andValues: List[int]) -> int:
        m = len(andValues)
        states = {(0, -1): 0}
        for x in nums:
            nxt = {}
            for (j, cur), cost in states.items():
                if j == m:
                    continue
                v = cur & x
                if v < andValues[j]:
                    continue
                nxt[(j, v)] = min(nxt.get((j, v), inf), cost)
                if v == andValues[j]:
                    nxt[(j + 1, -1)] = min(nxt.get((j + 1, -1), inf), cost + x)
            states = nxt
        return states.get((m, -1), -1)
`

export function trace({ nums = [], andValues = [] } = {}) {
  if (!nums.length || nums.length > 8 || !andValues.length || andValues.length > 4 || nums.some((x) => x < 1 || x > 31) || andValues.some((x) => x < 0 || x > 31)) return only(nums, T('nums 是 1 到 8 个 1~31 的数，andValues 是 1 到 4 个 0~31 的数。', 'nums holds 1 to 8 numbers in 1..31 and andValues 1 to 4 numbers in 0..31.'))
  const m = andValues.length
  const { steps, snap } = makeRecorder(nums)
  let states = [[0, -1, 0]]
  const S = (i, o) => snap({ right: i, stack: { type: 'queue', items: states.map(([j, c, cost]) => `${j}${T('段', 'seg')}${c < 0 ? '' : `&${c}`}:${cost}`), label: T('状态', 'states') }, vars: [{ name: 'andValues', value: JSON.stringify(andValues) }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('一个状态 = 已经切好几段、当前这段的按位与、花费。刚开始 0 段。', 'A state is segments finished, the AND of the current segment, and the cost. We start with 0 segments.') })
  nums.forEach((x, i) => {
    const nxt = new Map()
    const put = (j, v, c) => { const key = `${j},${v}`; if (!nxt.has(key) || nxt.get(key)[2] > c) nxt.set(key, [j, v, c]) }
    for (const [j, cur, cost] of states) {
      if (j === m) continue
      const v = cur < 0 ? x : cur & x
      if (v < andValues[j]) continue
      put(j, v, cost)
      if (v === andValues[j]) put(j + 1, -1, cost + x)
    }
    states = [...nxt.values()]
    S(i, { line: [6, 7, 10, 11, 13, 14, 15, 16], speaker: 'K', say: states.length ? T(`吃进 ${x}：与值太小的状态淘汰；与值刚好对上的可以在这里切一刀，花费加 ${x}。现在有 ${states.length} 个状态。`, `Take ${x}: states whose AND fell too low die; those matching exactly may cut here, adding ${x}. ${states.length} state${states.length === 1 ? '' : 's'} now.`) : T(`吃进 ${x}：所有状态都淘汰了。`, `Take ${x}: every state has died.`) })
  })
  const hit = states.find(([j, c]) => j === m && c < 0)
  const out = hit ? hit[2] : -1
  S(null, { line: 17, speaker: 'K', mood: hit ? 'happy' : 'surprised', say: hit ? T(`正好切成 ${m} 段且用完所有数。答案 = ${out}。`, `Exactly ${m} segments use every number. Answer = ${out}.`) : T('没办法按要求切开。答案 = -1。', 'No valid split exists. Answer = -1.') })
  return steps
}
