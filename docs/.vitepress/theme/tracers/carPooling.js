// Leetcode 1094 · 拼车
// 故事：公交车。不用每站都数一遍车上有几个人，只在「上车站」记 +人数、在「下车站」记 −人数（差分），
// 最后从头到尾累加一遍，每站累加出来的就是车上的人数。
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
  if (!ts.length) return only([], '请输入行程，每三个数是一组：人数, 上车站, 下车站，例如 2,1,5,3,3,7。')
  if (ts.some(([p, a, b]) => !(p >= 1 && a >= 0 && b > a && b <= 12))) return only([], '每组行程要满足：人数 ≥ 1，0 ≤ 上车站 < 下车站 ≤ 12。')
  const m = Math.max(...ts.map((t) => t[2]))
  const diff = Array(m + 1).fill(0)
  const cellsOf = () => diff.map(String)
  const { steps, snap } = makeRecorder(cellsOf())
  let passengers = 0
  const V = () => [{ name: 'capacity', value: capacity }, { name: 'passengers', value: passengers }]
  const S = (o) => snap({ cells: cellsOf(), vars: V(), ...o })

  S({ line: 3, say: `准备：车上最多 ${capacity} 人。下面的格子是 diff，下标就是第几站（站 0 到站 ${m}），先全是 0。` })
  for (const [p, a, b] of ts) {
    diff[a] += p
    diff[b] -= p
    S({
      line: [4, 5, 6], marks: { [a]: 'add', [b]: 'drop' }, speaker: 'R',
      say: `行程：${p} 个人，站 ${a} 上车，站 ${b} 下车。在站 ${a} 记 +${p}，在站 ${b} 记 −${p}。`,
    })
  }
  S({ line: 7, speaker: 'N', say: `登记完了：diff = ${show(diff)}。现在从头到尾累加，累加到每一站的数字，就是那一站车上的人数。` })
  const marks = {}
  for (let i = 0; i <= m; i++) {
    passengers += diff[i]
    const over = passengers > capacity
    marks[i] = over ? 'conflict' : 'probe'
    S({
      line: over ? [8, 9, 10, 11] : [8, 9, 10], right: i, marks: { ...marks }, speaker: over ? 'N' : 'R', mood: over ? 'surprised' : 'calm', moodR: 'calm',
      say: `到站 ${i}：车上 ${passengers} 人。` + (over ? `超过了容量 ${capacity}，坐不下！答案 = false。` : `没超过容量 ${capacity}。`),
    })
    marks[i] = 'drop'
    if (over) return steps
  }
  S({ line: 12, marks, say: '每一站都没超载（后面的站 diff 都是 0，人数不会再变），答案 = true。' })
  return steps
}
