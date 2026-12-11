// Leetcode 2848 · 与车相交的点
// 故事：停车场登记簿。每辆车停在 [start, end] 这一段，只在 start 记 +1，在 end 的下一格记 −1，
// 最后从头累加，累加值 > 0 的位置就是有车压着的点。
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
  if (!cars.length) return only([], '请输入车的位置，每两个数是一辆车：起点, 终点，例如 3,6,1,5,4,7。')
  if (cars.some(([a, b]) => !(a >= 1 && b >= a && b <= 12))) return only([], '每辆车要满足：1 ≤ 起点 ≤ 终点 ≤ 12。')
  const m = Math.max(...cars.map((c) => c[1]))
  const diff = Array(m + 2).fill(0)
  const cellsOf = () => diff.map(String)
  const { steps, snap } = makeRecorder(cellsOf())
  let count = 0
  let coverage = 0
  const V = () => [{ name: 'coverage', value: coverage }, { name: 'count', value: count }]
  const S = (o) => snap({ cells: cellsOf(), vars: V(), ...o })

  S({ line: 3, say: `准备：下面的格子是 diff，下标就是数轴上的位置（0 到 ${m + 1}），先全是 0。` })
  for (const [a, b] of cars) {
    diff[a] += 1
    diff[b + 1] -= 1
    S({
      line: [4, 5, 6], marks: { [a]: 'add', [b + 1]: 'drop' }, speaker: 'R',
      say: `一辆车停在 ${a} 到 ${b}：在位置 ${a} 记 +1，在位置 ${b} + 1 = ${b + 1} 记 −1（过了 ${b} 就没有车压着了）。`,
    })
  }
  S({ line: 7, speaker: 'N', say: `登记完了：diff = ${show(diff)}。现在从头累加，累加值 > 0 的位置，就是被车压着的点。` })
  const marks = {}
  for (let i = 0; i <= m + 1; i++) {
    coverage += diff[i]
    const hit = coverage > 0
    if (hit) count += 1
    marks[i] = hit ? 'ext' : 'drop'
    S({
      line: hit ? [9, 10, 11, 12] : [9, 10, 11], right: i, marks: { ...marks }, speaker: 'R',
      say: `位置 ${i}：累加得 ${coverage}，` + (hit ? `有车压着，count = ${count}。` : '没有车压着。'),
    })
  }
  S({ line: 13, marks, speaker: 'N', mood: 'happy', say: `数完了，被压着的点一共 ${count} 个。答案 = ${count}。` })
  return steps
}
