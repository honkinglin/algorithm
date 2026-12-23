// (English narration)
import { only } from './_kit.js'
import { runAnswer } from './_answer.js'
import { withLang } from './_lang.js'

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

function run({ ranks = [], cars = 0 } = {}) {
  const cells = ranks.map(String)
  if (!ranks.length) return only(cells, 'Enter the rank of each mechanic, e.g. 4,2,3,1.')
  if (ranks.length > 6 || ranks.some((v) => !(v >= 1 && v <= 100))) return only(cells, 'At most 6 mechanics, ranks from 1 to 100.')
  if (!(cars >= 1 && cars <= 100)) return only(cells, 'cars must be from 1 to 100.')
  const hi = Math.min(...ranks) * cars * cars
  return runAnswer({
    cells, lo: 1, hi, mode: 'min', ansName: 'min_time', badNote: 'Not enough time to finish, allow more',
    intro: `Setup: the time ranges from 1 to ${hi} (the mechanic with the lowest rank ${Math.min(...ranks)} needs ${hi} minutes to repair all ${cars} cars alone). Set min_time = ${hi} first. Each time guess a time t: a mechanic of rank r repairs floor(sqrt(t // r)) cars, and the total must be ≥ ${cars}.`,
    probe: (x) => {
      const parts = ranks.map((r) => Math.floor(Math.sqrt(Math.floor(x / r))))
      const total = parts.reduce((a, b) => a + b, 0)
      return { ok: total >= cars, total, calc: `Cars per mechanic: ${parts.join(' + ')} = ${total}`, cmp: `${total} ${total >= cars ? '≥' : '<'} ${cars}` }
    },
  })
}

export const trace = withLang('en', run)
