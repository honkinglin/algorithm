// Leetcode 933 · 最近的请求次数
// 故事：排队的请求。新请求排到队尾；队首的请求如果已经超过 3000 毫秒，就出队。队里剩几个，就是答案。
// 队列舞台：stack = { type: 'queue', items }，items[0] 在队首。
import { makeRecorder, only } from './_kit.js'
import { K } from './_stack.js'

export const code = `class RecentCounter:

    def __init__(self):
        self.records = []

    def ping(self, t: int) -> int:
        self.records.append(t)

        while self.records[0] < t - 3000:
            self.records.pop(0)

        return len(self.records)
`

export function trace({ pings = [] } = {}) {
  const cells = pings.map(String)
  if (!pings.length) return only(cells, '请输入至少一个时间，例如 1,100,3001,3002。')
  if (pings.length > 8) return only(cells, '最多 8 次 ping。')
  if (pings.some((v, i) => v < 1 || (i && v <= pings[i - 1]))) return only(cells, '时间要是正整数，而且一次比一次大。')
  const { steps, snap } = makeRecorder(cells)
  const q = []
  const out = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'records', value: `[${q.join(', ')}]` }, { name: 'ans', value: `[${out.join(',')}]` }], ...o })
  const mk = (i) => { const m = {}; done.forEach((j) => { m[j] = 'ext' }); if (i !== null) m[i] = 'probe'; return m }
  const Q = (marks = {}) => ({ type: 'queue', items: [...q], marks, label: 'records' })
  S(null, { marks: {}, stack: Q(), line: [3, 4], speaker: 'K', say: 'records 是一条队伍：新请求从队尾加入，队首是最早的请求。每次 ping(t) 只关心最近 3000 毫秒，也就是 [t-3000, t]。' })
  for (let i = 0; i < pings.length; i++) {
    const t = pings[i]
    q.push(t)
    S(i, { marks: mk(i), stack: Q({ [q.length - 1]: 'add' }), line: [6, 7], speaker: 'K', say: `ping(${t})：先把 ${t} 排到队尾。有效范围是 [${t - 3000}, ${t}]。` })
    const old = q.filter((v) => v < t - 3000)
    if (old.length) {
      const m = {}
      old.forEach((_, k) => { m[k] = 'drop' })
      S(i, { marks: mk(i), stack: Q(m), line: [9, 10], speaker: 'K', mood: 'surprised', say: `队首的 ${old.join('、')} 比 ${t - 3000} 还早，已经过期了：从队首依次出队。` })
      q.splice(0, old.length)
    }
    out.push(q.length)
    done.add(i)
    S(i, { marks: mk(i), stack: Q(), line: [9, 12], speaker: 'K', mood: 'happy', say: `队首 ${q[0]} 已经在范围里，不用再出队了。队里还有 ${q.length} 个，返回 ${q.length}。` })
  }
  S(null, { marks: mk(null), stack: Q(), line: 12, speaker: 'K', mood: 'happy', say: `所有 ping 都处理完了，每次返回的数依次是：答案 = [${out.join(',')}]。` })
  return steps
}
