// Leetcode 1094 · Car Pooling (English narration)
// Story: a bus. Instead of counting passengers at every station, write +n at the pickup station and −n at the drop-off station (a difference array), then add up once from left to right.
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def carPooling(self, trips: List[List[int]], capacity: int) -> bool:
        diff = [0] * 1001
        for num_passengers, start, end in trips:
            diff[start] += num_passengers
            diff[end] -= num_passengers
        passengers = 0
        for i in range(1001):
            passengers += diff[i]
            if passengers > capacity:
                return False
        return True
`

const show = (a) => `[${a.join(',')}]`
const triples = (q) => {
  if (!Array.isArray(q)) return []
  if (q.length && Array.isArray(q[0])) return q
  const out = []
  for (let i = 0; i + 2 < q.length; i += 3) out.push([q[i], q[i + 1], q[i + 2]])
  return out
}

export function trace({ trips = [], capacity = 0 } = {}) {
  const ts = triples(trips).slice(0, 4)
  if (!ts.length) return only([], 'Please enter trips, three numbers per trip: passengers, pickup station, drop-off station, e.g. 2,1,5,3,3,7.')
  if (ts.some(([p, a, b]) => !(p >= 1 && a >= 0 && b > a && b <= 12))) return only([], 'Each trip needs: passengers ≥ 1 and 0 ≤ pickup < drop-off ≤ 12.')
  const m = Math.max(...ts.map((t) => t[2]))
  const diff = Array(m + 1).fill(0)
  const cellsOf = () => diff.map(String)
  const { steps, snap } = makeRecorder(cellsOf())
  let passengers = 0
  const V = () => [{ name: 'capacity', value: capacity }, { name: 'passengers', value: passengers }]
  const S = (o) => snap({ cells: cellsOf(), vars: V(), ...o })

  S({ line: 3, say: `Setup: the bus holds at most ${capacity} people. The cells below are diff; the index is the station (station 0 to station ${m}), all 0 for now.` })
  for (const [p, a, b] of ts) {
    diff[a] += p
    diff[b] -= p
    S({
      line: [4, 5, 6], marks: { [a]: 'add', [b]: 'drop' }, speaker: 'R',
      say: `Trip: ${p} people get on at station ${a} and get off at station ${b}. Write +${p} at station ${a} and −${p} at station ${b}.`,
    })
  }
  S({ line: 7, speaker: 'N', say: `All trips recorded: diff = ${show(diff)}. Now add up from start to end; the running total at each station is the number of people on the bus there.` })
  const marks = {}
  for (let i = 0; i <= m; i++) {
    passengers += diff[i]
    const over = passengers > capacity
    marks[i] = over ? 'conflict' : 'probe'
    S({
      line: over ? [8, 9, 10, 11] : [8, 9, 10], right: i, marks: { ...marks }, speaker: over ? 'N' : 'R', mood: over ? 'surprised' : 'calm', moodR: 'calm',
      say: `Station ${i}: ${passengers} people on the bus. ` + (over ? `That is over the capacity ${capacity}, no room! Answer = false.` : `Not over the capacity ${capacity}.`),
    })
    marks[i] = 'drop'
    if (over) return steps
  }
  S({ line: 12, marks, say: 'No station is overloaded (later stations have diff 0, so the count no longer changes). Answer = true.' })
  return steps
}
