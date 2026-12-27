// Leetcode 406 · 根据身高重建队列
// 故事：高个子先入场，后来的矮个子插到哪里都挡不住他们的视线。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def reconstructQueue(self, people: List[List[int]]) -> List[List[int]]:
        people.sort(key=lambda p: (-p[0], p[1]))
        queue = []
        for h, k in people:
            queue.insert(k, [h, k])
        return queue
`

export function trace({ people = [] } = {}) {
  const P = Array.isArray(people) ? people.map((p) => [...p]) : String(people).split(/[;；]/).filter((s) => s.trim()).map((s) => (s.match(/\d+/g) || []).map(Number))
  const bad = () => only([], T('给 1 到 6 个人「身高,k」，分号分开，并且要能排出合法队列。', 'Give 1 to 6 people as height,k, semicolon separated, forming a solvable queue.'))
  if (!P.length || P.length > 6 || P.some((p) => p.length !== 2 || p[0] > 99)) return bad()
  P.sort((a, b) => b[0] - a[0] || a[1] - b[1])
  // 合法性：按这个顺序插入后，每个人前面不矮于自己的人数必须正好是 k
  const q = []
  for (const p of P) { if (p[1] > q.length) return bad(); q.splice(p[1], 0, p) }
  if (q.some(([h, k], i) => q.slice(0, i).filter((p) => p[0] >= h).length !== k)) return bad()
  const { steps, snap } = makeRecorder([])
  const line = []
  const S = (marks, o) => snap({ cells: line.map((p) => p.join(',')), marks, vars: [{ name: 'people', value: P.map((p) => `(${p})`).join(' ') }], ...o })
  S({}, { line: 3, speaker: 'K', say: T('按身高从高到矮排，一样高的 k 小的在前。', 'Sort tallest first; among equal heights, smaller k first.') })
  for (const [h, k] of P) {
    line.splice(k, 0, [h, k])
    S({ [k]: 'add' }, { line: [5, 6], speaker: 'K', say: T(`身高 ${h}、k=${k}：队里的人都不比他矮，插到下标 ${k}，前面正好 ${k} 人。`, `Height ${h}, k=${k}: nobody in line is shorter, so insert at index ${k} with exactly ${k} ahead.`) })
  }
  S({}, { line: 7, speaker: 'K', mood: 'happy', say: T(`队伍排好了。答案 = ${JSON.stringify(line)}。`, `The queue is rebuilt. Answer = ${JSON.stringify(line)}.`) })
  return steps
}
