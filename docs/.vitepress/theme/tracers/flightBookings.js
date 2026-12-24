// Leetcode 1109 · 航班预订统计
// 故事：不用给每个航班逐个加：只在起点写 +座位，终点后一个写 -座位。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def corpFlightBookings(self, bookings: List[List[int]], n: int) -> List[int]:
        diff = [0] * (n + 1)
        for first, last, seats in bookings:
            diff[first - 1] += seats
            diff[last] -= seats
        for i in range(1, n):
            diff[i] += diff[i - 1]
        return diff[:n]
`

export function trace({ bookings = [], n = 1 } = {}) {
  const B = Array.isArray(bookings) ? bookings : String(bookings).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number))
  if (!Number.isInteger(n) || n < 1 || n > 10 || !B.length || B.length > 6 || B.some((b) => b.length !== 3 || !(b[0] >= 1 && b[1] >= b[0] && b[1] <= n))) return only([], T('n 取 1 到 10；预订写成 首,尾,座位（分号分开，最多 6 条）。', 'n is 1 to 10; write bookings as first,last,seats (semicolon separated, at most 6).'))
  const d = Array(n + 1).fill(0)
  const { steps, snap } = makeRecorder(d)
  const S = (o) => snap({ cells: [...d], ...o })
  S({ line: [3], speaker: 'K', say: T(`长度 ${n + 1} 的差分数组，多出的一格用来接「结束标记」。`, `A difference array of length ${n + 1}; the extra cell catches end markers.`) })
  for (const [first, last, seats] of B) {
    d[first - 1] += seats
    d[last] -= seats
    S({ marks: { [first - 1]: 'add', [last]: 'conflict' }, line: [4, 5, 6], speaker: 'K', say: T(`航班 ${first} 到 ${last} 各加 ${seats}：只改两个位置。`, `Flights ${first} to ${last} get ${seats} each: change just two cells.`) })
  }
  for (let i = 1; i < n; i++) {
    d[i] += d[i - 1]
    S({ right: i, marks: { [i]: 'add' }, line: [7, 8], speaker: 'K', say: T(`加上左边的累计，第 ${i + 1} 个航班是 ${d[i]}。`, `Add the running total: flight ${i + 1} has ${d[i]}.`) })
  }
  S({ window: [0, n - 1], line: 9, speaker: 'K', mood: 'happy', say: T(`前 n 个就是结果。答案 = [${d.slice(0, n).join(',')}]。`, `The first n cells are the result. Answer = [${d.slice(0, n).join(',')}].`) })
  return steps
}
