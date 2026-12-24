// Leetcode 649 · Dota2 参议院
// 故事：两队轮流发言：谁号码靠前，谁先把对面下一个人禁言，自己排到下一轮。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def predictPartyVictory(self, senate: str) -> str:
        n = len(senate)
        r = deque(i for i, c in enumerate(senate) if c == 'R')
        d = deque(i for i, c in enumerate(senate) if c == 'D')
        while r and d:
            a, b = r.popleft(), d.popleft()
            if a < b:
                r.append(a + n)
            else:
                d.append(b + n)
        return 'Radiant' if r else 'Dire'
`

export function trace({ senate = '' } = {}) {
  const s = String(senate).toUpperCase()
  if (!/^[RD]{1,10}$/.test(s)) return only([], T('senate 由 R 和 D 组成，长度 1 到 10。', 'senate consists of R and D, length 1 to 10.'))
  const n = s.length
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const r = []
  const d = []
  cells.forEach((c, i) => (c === 'R' ? r : d).push(i))
  const banned = {}
  const S = (o) => snap({ marks: { ...banned }, stack: { type: 'queue', items: r.map((x) => `R${x}`), label: 'r' }, vars: [{ name: 'd', value: d.join(' ') || '-' }], ...o })
  S({ line: [3, 4, 5], speaker: 'K', say: T('两个队列分别按发言顺序记下 R 和 D 的号码。号码小的先行动。', 'Two queues hold the speaking positions of R and D. The smaller number acts first.') })
  while (r.length && d.length) {
    const a = r.shift()
    const b = d.shift()
    const rw = a < b
    if (rw) r.push(a + n)
    else d.push(b + n)
    banned[(rw ? b : a) % n] = 'drop'
    S({ line: rw ? [6, 7, 8, 9] : [6, 7, 10, 11], speaker: 'K', say: T(`${rw ? 'R' : 'D'}${rw ? a : b} 排在前面，禁掉 ${rw ? 'D' : 'R'}${rw ? b : a}，自己加 ${n} 排到下一轮。`, `${rw ? 'R' : 'D'}${rw ? a : b} comes first: ban ${rw ? 'D' : 'R'}${rw ? b : a}, then rejoin next round with ${n} added.`) })
  }
  const out = r.length ? 'Radiant' : 'Dire'
  S({ line: 12, speaker: 'K', mood: 'happy', say: T(`只剩一个阵营了。答案 = ${out}。`, `Only one party remains. Answer = ${out}.`) })
  return steps
}
