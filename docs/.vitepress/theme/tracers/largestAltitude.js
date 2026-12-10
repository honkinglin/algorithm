// Leetcode 1732 · 找到最高海拔
// 故事：骑行。gain 是每段路的升降，海拔 = 走到这里为止所有升降的累计（前缀和）。边骑边记最高点。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def largestAltitude(self, gain: List[int]) -> int:
        highest = 0
        curr = 0
        for g in gain:
            curr += g
            highest = max(highest, curr)
        return highest
`

export function trace({ gain = [] } = {}) {
  const cells = gain.map(String)
  if (!gain.length) return only(cells, '请输入至少一个数字。')
  const { steps, snap } = makeRecorder(cells)
  let curr = 0
  let highest = 0
  const alt = [0]
  const S = (o) => snap({ vars: [{ name: 'curr 当前海拔', value: curr }, { name: 'highest', value: highest }, { name: '走过的海拔', value: `[${alt.join(',')}]` }], ...o })
  S({ line: [3, 4], say: '出发点海拔是 0，它也算一个海拔，所以 highest 从 0 开始。' })
  const done = {}
  gain.forEach((g, i) => {
    curr += g
    alt.push(curr)
    const rec = curr > highest
    highest = Math.max(highest, curr)
    S({
      line: [5, 6, 7], right: i, marks: { ...done, [i]: rec ? 'add' : 'probe' }, speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `这一段${g >= 0 ? '上升' : '下降'} ${Math.abs(g)}，海拔变成 ${curr}。` + (rec ? `新的最高点 ${highest} 🎉` : `没超过最高点 ${highest}。`),
    })
    done[i] = 'drop'
  })
  S({ line: 8, marks: done, say: `骑完了，最高海拔是 ${highest}，答案 = ${highest}。` })
  return steps
}
