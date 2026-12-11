// Leetcode 2187 · 完成旅途的最少时间
// 故事：二分答案（时间 t）。时间越长，每辆车跑的趟数越多。第 i 辆车在 t 内能跑 t // time[i] 趟。
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'

export const code = `class Solution:
    def minimumTime(self, time: List[int], totalTrips: int) -> int:
        left, right = 1, min(time) * totalTrips
        ans = right
        while left <= right:
            mid = (left + right) // 2
            total = 0
            for t in time:
                total += mid // t
            if total >= totalTrips:
                ans = mid
                right = mid - 1
            else:
                left = mid + 1
        return ans
`

export function trace({ time = [], totalTrips = 0 } = {}) {
  const cells = time.map(String)
  if (!time.length) return only(cells, '请输入每辆车跑一趟需要的时间，例如 1,2,3。')
  if (time.length > 6 || time.some((v) => !(v >= 1 && v <= 100))) return only(cells, '最多 6 辆车，每趟时间 1 到 100。')
  if (!(totalTrips >= 1 && totalTrips <= 1000)) return only(cells, 'totalTrips 请填 1 到 1000。')
  const hi = Math.min(...time) * totalTrips
  return runAnswer({
    cells, lo: 1, hi, mode: 'min', badNote: '时间不够，跑不完，要给更多时间',
    intro: `准备：时间范围是 1 到 ${hi}（最快的车 ${Math.min(...time)} 一趟，一辆车独自跑完 ${totalTrips} 趟需要 ${hi}）。先把 ans 设为 ${hi}。每次猜一个时间 t，数一数 t 时间内各辆车能跑几趟（t // time[i]），合计要 ≥ ${totalTrips}。`,
    probe: (x) => {
      const parts = time.map((t) => Math.floor(x / t))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total >= totalTrips, total, calc: `各车能跑 ${parts.join(' + ')} = ${total} 趟`, cmp: `${total} ${total >= totalTrips ? '≥' : '<'} ${totalTrips}` }
    },
  })
}
