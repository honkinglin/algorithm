// Leetcode 2848 · Points That Intersect With Cars (English narration)
// Story: a parking log. A car parked on [start, end] writes +1 at start and −1 right after end; add up from the left, and positions with a total > 0 are covered.
import { makeRecorder, only } from './_kit.js'
import { pairUp } from './rangeSum.js'

export const code = `class Solution:
    def numberOfPoints(self, nums: List[List[int]]) -> int:
        diff = [0] * 102
        for start, end in nums:
            diff[start] += 1
            diff[end + 1] -= 1
        count = 0
        coverage = 0
        for i in range(102):
            coverage += diff[i]
            if coverage > 0:
                count += 1
        return count
`

const show = (a) => `[${a.join(',')}]`

export function trace({ nums = [] } = {}) {
  const cars = pairUp(nums).slice(0, 4)
  if (!cars.length) return only([], 'Please enter car positions, two numbers per car: start, end, e.g. 3,6,1,5,4,7.')
  if (cars.some(([a, b]) => !(a >= 1 && b >= a && b <= 12))) return only([], 'Each car needs: 1 ≤ start ≤ end ≤ 12.')
  const m = Math.max(...cars.map((c) => c[1]))
  const diff = Array(m + 2).fill(0)
  const cellsOf = () => diff.map(String)
  const { steps, snap } = makeRecorder(cellsOf())
  let count = 0
  let coverage = 0
  const V = () => [{ name: 'coverage', value: coverage }, { name: 'count', value: count }]
  const S = (o) => snap({ cells: cellsOf(), vars: V(), ...o })

  S({ line: 3, say: `Setup: the cells below are diff; the index is the position on the number line (0 to ${m + 1}), all 0 for now.` })
  for (const [a, b] of cars) {
    diff[a] += 1
    diff[b + 1] -= 1
    S({
      line: [4, 5, 6], marks: { [a]: 'add', [b + 1]: 'drop' }, speaker: 'R',
      say: `A car covers ${a} to ${b}: write +1 at position ${a} and −1 at position ${b} + 1 = ${b + 1} (after ${b} the car no longer covers anything).`,
    })
  }
  S({ line: 7, speaker: 'N', say: `All cars recorded: diff = ${show(diff)}. Now add up from the start; positions where the running total is > 0 are covered by a car.` })
  const marks = {}
  for (let i = 0; i <= m + 1; i++) {
    coverage += diff[i]
    const hit = coverage > 0
    if (hit) count += 1
    marks[i] = hit ? 'ext' : 'drop'
    S({
      line: hit ? [9, 10, 11, 12] : [9, 10, 11], right: i, marks: { ...marks }, speaker: 'R',
      say: `Position ${i}: running total ${coverage}, ` + (hit ? `covered by a car, count = ${count}.` : 'not covered.'),
    })
  }
  S({ line: 13, marks, speaker: 'N', mood: 'happy', say: `Done counting: ${count} covered points in total. Answer = ${count}.` })
  return steps
}
