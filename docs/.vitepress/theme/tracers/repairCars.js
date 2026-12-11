// Leetcode 2594 · 修车的最少时间
// 故事：二分答案（时间 t）。能力值 r 的机械工修 n 辆要 r·n² 分钟，所以 t 分钟内能修 floor(sqrt(t // r)) 辆。
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'

export const code = `class Solution:
    def repairCars(self, ranks: List[int], cars: int) -> int:
        left, right = 1, min(ranks) * (cars ** 2)
        min_time = right
        while left <= right:
            mid = (left + right) // 2
            total = 0
            for r in ranks:
                total += int((mid // r) ** 0.5)
            if total >= cars:
                min_time = mid
                right = mid - 1
            else:
                left = mid + 1
        return min_time
`

export function trace({ ranks = [], cars = 0 } = {}) {
  const cells = ranks.map(String)
  if (!ranks.length) return only(cells, '请输入每位机械工的能力值，例如 4,2,3,1。')
  if (ranks.length > 6 || ranks.some((v) => !(v >= 1 && v <= 100))) return only(cells, '最多 6 位机械工，能力值 1 到 100。')
  if (!(cars >= 1 && cars <= 100)) return only(cells, 'cars 请填 1 到 100。')
  const hi = Math.min(...ranks) * cars * cars
  return runAnswer({
    cells, lo: 1, hi, mode: 'min', ansName: 'min_time', badNote: '时间不够，修不完，要给更多时间',
    intro: `准备：时间范围是 1 到 ${hi}（能力值最小的 ${Math.min(...ranks)} 号机械工独自修完 ${cars} 辆要 ${hi} 分钟）。先把 min_time 设为 ${hi}。每次猜一个时间 t：能力值 r 的人能修 floor(sqrt(t // r)) 辆，合计要 ≥ ${cars}。`,
    probe: (x) => {
      const parts = ranks.map((r) => Math.floor(Math.sqrt(Math.floor(x / r))))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total >= cars, total, calc: `各人能修 ${parts.join(' + ')} = ${total} 辆`, cmp: `${total} ${total >= cars ? '≥' : '<'} ${cars}` }
    },
  })
}
