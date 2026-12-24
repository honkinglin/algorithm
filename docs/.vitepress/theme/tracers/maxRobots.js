// Leetcode 2398 · 预算内的最多机器人数目
// 故事：雇一排连续的机器人：最贵的开机费只付一次，运行费按人数翻倍；超预算就让左边的下岗。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maximumRobots(self, chargeTimes: List[int], runningCosts: List[int], budget: int) -> int:
        q = deque()
        l = total = best = 0
        for r in range(len(chargeTimes)):
            total += runningCosts[r]
            while q and chargeTimes[q[-1]] <= chargeTimes[r]:
                q.pop()
            q.append(r)
            while q and chargeTimes[q[0]] + (r - l + 1) * total > budget:
                total -= runningCosts[l]
                if q[0] == l:
                    q.popleft()
                l += 1
            best = max(best, r - l + 1)
        return best
`

export function trace({ chargeTimes = [], runningCosts = [], budget = 0 } = {}) {
  const n = chargeTimes.length
  if (!n || n > 10 || runningCosts.length !== n || chargeTimes.some((x) => x < 1) || runningCosts.some((x) => x < 1) || budget < 1) return only(chargeTimes, T('两个数组长度相同（1 到 10 个正整数），budget 是正整数。', 'Both arrays have the same length (1 to 10 positive integers) and budget is positive.'))
  const { steps, snap } = makeRecorder(chargeTimes)
  const q = []
  let l = 0
  let total = 0
  let best = 0
  const S = (r, o) => snap({ left: l, right: r, window: win(l, r), vars: [{ name: 'total', value: total }, { name: 'max', value: q.length ? chargeTimes[q[0]] : '-' }, { name: 'best', value: best }], ...o })
  snap({ vars: [{ name: 'runningCosts', value: JSON.stringify(runningCosts) }, { name: 'budget', value: budget }], line: [3, 4], speaker: 'L', say: T(`上面是开机费。花费 = 最大开机费 + 人数 × 运行费之和，不能超过 ${budget}。`, `The cells are charge times. Cost = largest charge + count × sum of running costs, at most ${budget}.`) })
  for (let r = 0; r < n; r++) {
    total += runningCosts[r]
    while (q.length && chargeTimes[q[q.length - 1]] <= chargeTimes[r]) q.pop()
    q.push(r)
    const cost = chargeTimes[q[0]] + (r - l + 1) * total
    const from = l
    while (q.length && chargeTimes[q[0]] + (r - l + 1) * total > budget) {
      total -= runningCosts[l]
      if (q[0] === l) q.shift()
      l++
    }
    const len = r - l + 1
    best = Math.max(best, len)
    S(r, { line: l > from ? [10, 11, 12, 13, 14, 15] : [6, 7, 9, 15], speaker: 'R', say: l > from ? T(`加入第 ${r} 个后花费 ${cost} 超预算，左边下岗 ${l - from} 个，还剩 ${len} 个。`, `With robot ${r} the cost is ${cost}, over budget: ${l - from} leave from the left, ${len} remain.`) : T(`加入第 ${r} 个，花费 ${cost} 没超，当前 ${len} 个。`, `Add robot ${r}: cost ${cost} fits, ${len} hired.`) })
  }
  snap({ vars: [{ name: 'best', value: best }], line: 16, speaker: 'L', mood: 'happy', say: T(`扫描完了。答案 = ${best}。`, `The scan is done. Answer = ${best}.`) })
  return steps
}
