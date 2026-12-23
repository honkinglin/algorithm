// Leetcode 763 · 划分字母区间
// 故事：这一段里出现过的字母，它们最后一次露面之前都不能收工。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { win } from './_kit.js'

export const code = `class Solution:
    def partitionLabels(self, s: str) -> List[int]:
        last = {c: i for i, c in enumerate(s)}
        res = []
        start = end = 0
        for i, c in enumerate(s):
            end = max(end, last[c])
            if i == end:
                res.append(end - start + 1)
                start = i + 1
        return res
`

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!s || s.length > 24) return only(cells.slice(0, 24), T('请输入 1 到 24 个字母。', 'Enter 1 to 24 letters.'))
  const { steps, snap } = makeRecorder(cells)
  const last = {}
  cells.forEach((c, i) => { last[c] = i })
  const res = []
  let start = 0
  let end = 0
  const vars = () => [{ name: 'start', value: start }, { name: 'end', value: end }, { name: 'res', value: JSON.stringify(res) }]
  const done = () => Object.fromEntries(Array.from({ length: start }, (_, i) => [i, 'drop']))
  snap({ vars: vars(), line: [3, 4, 5], speaker: 'K', say: T('同一个字母只能待在一段里，段数越多越好。先记下每个字母最后出现的位置。', 'Each letter must stay within one part, and we want as many parts as possible. First note where every letter appears last.') })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    const grew = last[c] > end
    end = Math.max(end, last[c])
    snap({ window: win(start, end), marks: { ...done(), [i]: 'probe', ...(last[c] !== i ? { [last[c]]: 'warn' } : {}) }, right: i, vars: vars(), line: [6, 7], speaker: 'K', say: T(`${c} 最后出现在下标 ${last[c]}，${grew ? `这一段的终点推到 ${end}` : `终点还是 ${end}`}。`, `${c} last appears at index ${last[c]}, ${grew ? `so this part now ends at ${end}` : `so the end stays at ${end}`}.`) })
    if (i === end) {
      const len = end - start + 1
      res.push(len)
      snap({ window: win(start, end), marks: { ...done(), ...Object.fromEntries(Array.from({ length: len }, (_, k) => [start + k, 'add'])) }, right: i, vars: vars(), line: [8, 9, 10], speaker: 'K', mood: 'happy', say: T(`走到终点了，这段里的字母以后都不会再出现。切一刀，长度 ${len}。`, `We reached the end: none of these letters shows up again. Cut here, length ${len}.`) })
      start = i + 1
    }
  }
  snap({ marks: done(), vars: vars(), line: 11, speaker: 'K', mood: 'happy', say: T(`切完了。答案 = ${JSON.stringify(res)}。`, `All cut. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
