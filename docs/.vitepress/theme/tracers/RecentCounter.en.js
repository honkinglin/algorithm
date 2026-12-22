// Leetcode 933 · Number of Recent Calls (English narration)
// Story: requests in a queue. A new request joins the back; requests at the front older than 3000 ms leave. Whatever remains is the answer.
// Queue stage: stack = { type: 'queue', items }, items[0] is the front.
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
  if (!pings.length) return only(cells, 'Please enter at least one time, e.g. 1,100,3001,3002.')
  if (pings.length > 8) return only(cells, 'At most 8 pings.')
  if (pings.some((v, i) => v < 1 || (i && v <= pings[i - 1]))) return only(cells, 'Times must be positive integers and strictly increasing.')
  const { steps, snap } = makeRecorder(cells)
  const q = []
  const out = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'records', value: `[${q.join(', ')}]` }, { name: 'ans', value: `[${out.join(',')}]` }], ...o })
  const mk = (i) => { const m = {}; done.forEach((j) => { m[j] = 'ext' }); if (i !== null) m[i] = 'probe'; return m }
  const Q = (marks = {}) => ({ type: 'queue', items: [...q], marks, label: 'records' })
  S(null, { marks: {}, stack: Q(), line: [3, 4], speaker: 'K', say: 'records is a queue: new requests join at the back, and the front is the earliest request. Each ping(t) only cares about the last 3000 milliseconds, that is [t-3000, t].' })
  for (let i = 0; i < pings.length; i++) {
    const t = pings[i]
    q.push(t)
    S(i, { marks: mk(i), stack: Q({ [q.length - 1]: 'add' }), line: [6, 7], speaker: 'K', say: `ping(${t}): first add ${t} to the back of the queue. The valid range is [${t - 3000}, ${t}].` })
    const old = q.filter((v) => v < t - 3000)
    if (old.length) {
      const m = {}
      old.forEach((_, k) => { m[k] = 'drop' })
      S(i, { marks: mk(i), stack: Q(m), line: [9, 10], speaker: 'K', mood: 'surprised', say: `${old.join(', ')} at the front ${old.length > 1 ? 'are' : 'is'} earlier than ${t - 3000}, so ${old.length > 1 ? 'they have' : 'it has'} expired: dequeue from the front one by one.` })
      q.splice(0, old.length)
    }
    out.push(q.length)
    done.add(i)
    S(i, { marks: mk(i), stack: Q(), line: [9, 12], speaker: 'K', mood: 'happy', say: `The front ${q[0]} is inside the range, so stop dequeuing. ${q.length} left in the queue, return ${q.length}.` })
  }
  S(null, { marks: mk(null), stack: Q(), line: 12, speaker: 'K', mood: 'happy', say: `All pings are handled. The returned values in order: Answer = [${out.join(',')}].` })
  return steps
}
