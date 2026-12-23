// (English narration)
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'
import { withLang } from './_lang.js'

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

function run({ time = [], totalTrips = 0 } = {}) {
  const cells = time.map(String)
  if (!time.length) return only(cells, 'Enter the time each bus needs for one trip, e.g. 1,2,3.')
  if (time.length > 6 || time.some((v) => !(v >= 1 && v <= 100))) return only(cells, 'At most 6 buses, each trip taking 1 to 100.')
  if (!(totalTrips >= 1 && totalTrips <= 1000)) return only(cells, 'totalTrips must be from 1 to 1000.')
  const hi = Math.min(...time) * totalTrips
  return runAnswer({
    cells, lo: 1, hi, mode: 'min', badNote: 'Not enough time to finish, allow more',
    intro: `Setup: the time ranges from 1 to ${hi} (the fastest bus takes ${Math.min(...time)} per trip, and alone needs ${hi} for ${totalTrips} trips). Set ans = ${hi} first. Each time guess a time t and count the trips each bus makes within it (t // time[i]); the total must be ≥ ${totalTrips}.`,
    probe: (x) => {
      const parts = time.map((t) => Math.floor(x / t))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total >= totalTrips, total, calc: `Trips per bus: ${parts.join(' + ')} = ${total}`, cmp: `${total} ${total >= totalTrips ? '≥' : '<'} ${totalTrips}` }
    },
  })
}

export const trace = withLang('en', run)
