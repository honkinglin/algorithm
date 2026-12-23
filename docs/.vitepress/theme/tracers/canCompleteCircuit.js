// Leetcode 134 · 加油站
// 故事：环岛自驾，哪一站油箱见底了，就从它的下一站重新出发。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def canCompleteCircuit(self, gas: List[int], cost: List[int]) -> int:
        if sum(gas) < sum(cost):
            return -1
        start = tank = 0
        for i in range(len(gas)):
            tank += gas[i] - cost[i]
            if tank < 0:
                start = i + 1
                tank = 0
        return start
`

export function trace({ gas = [], cost = [] } = {}) {
  if (!gas.length || gas.length > 10 || cost.length !== gas.length || [...gas, ...cost].some((v) => v < 0)) return only([], T('gas 和 cost 长度要相同（1 到 10），且不能为负。', 'gas and cost need the same length (1 to 10) and no negatives.'))
  const diff = gas.map((v, i) => v - cost[i])
  const { steps, snap } = makeRecorder(diff.map(String))
  const total = diff.reduce((a, b) => a + b, 0)
  let start = 0
  let tank = 0
  const S = (i, o) => snap({ pointers: [...(i === null ? [] : [{ name: 'i', index: i }]), ...(start < diff.length ? [{ name: 'start', index: start }] : [])], vars: [{ name: 'start', value: start }, { name: 'tank', value: tank }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T(`格子里是每站「加的油 - 开到下一站的油耗」。总和是 ${total}。`, `Each cell is the fuel gained minus the fuel needed to reach the next station. The total is ${total}.`) })
  if (total < 0) {
    S(null, { line: [3, 4], speaker: 'K', say: T('总油量不够跑一圈，从哪出发都不行。答案 = -1。', 'There is not enough fuel for a full loop from anywhere. Answer = -1.') })
    return steps
  }
  for (let i = 0; i < diff.length; i++) {
    tank += diff[i]
    S(i, { line: [6, 7], speaker: 'K', marks: { [i]: 'probe' }, say: T(`经过第 ${i} 站，油箱变化 ${diff[i]}，现在是 ${tank}。`, `Through station ${i}: the tank changes by ${diff[i]} and is now ${tank}.`) })
    if (tank < 0) {
      start = i + 1
      tank = 0
      S(i, { line: [8, 9, 10], speaker: 'K', mood: 'surprised', marks: { [i]: 'conflict' }, say: T(`没油了。之前的站都当不了起点，改从第 ${start} 站重新出发。`, `Out of fuel. No station so far can be the start, so restart from station ${start}.`) })
    }
  }
  S(null, { line: 11, speaker: 'K', mood: 'happy', marks: { [start]: 'add' }, say: T(`总油量够用，最后留下的起点就是答案。答案 = ${start}。`, `The total is enough, so the surviving start works. Answer = ${start}.`) })
  return steps
}
