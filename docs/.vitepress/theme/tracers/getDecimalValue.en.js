// (English narration)
import { makeRecorder, only } from './_kit.js'
import { chain, ptr, view } from './_list.js'

export const code = `class Solution:
    def getDecimalValue(self, head: Optional[ListNode]) -> int:
        result = 0
        curr = head
        while curr:
            result = (result << 1) | curr.val
            curr = curr.next
        return result
`

export function trace({ head = [] } = {}) {
  if (!head.length) return only([], 'Please enter at least one 0 or 1.')
  if (head.length > 15) return only([], 'At most 15 nodes.')
  if (head.some((v) => v !== 0 && v !== 1)) return only([], 'Nodes can only be 0 or 1.')
  const nodes = head.map(String)
  const n = nodes.length
  const nx = chain(n)
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: [], ...o })
  let result = 0
  const V = () => [{ name: 'result', value: result }, { name: 'result (binary)', value: result.toString(2) }]
  const done = (c) => { const m = {}; for (let i = 0; i < c; i++) m[i] = 'add'; return m }
  S({ ...view(nodes, nx, { pointers: [ptr('curr', 0)] }), vars: V(), line: [3, 4], speaker: 'K', say: 'The list runs from the highest binary digit to the lowest. result starts at 0, and for each digit the number read so far is “shifted left” (times 2) and the new digit is appended.' })
  for (let i = 0; i < n; i++) {
    const before = result
    result = (result << 1) | head[i]
    const m = done(i)
    m[i] = 'probe'
    S({ ...view(nodes, nx, { marks: m, pointers: [ptr('curr', i)] }), vars: V(), line: [5, 6, 7], speaker: 'K', mood: head[i] ? 'happy' : 'calm', say: `Read ${head[i]}: ${before} shifted left is ${before * 2}; append the digit ${head[i]}, so result = ${result} (binary ${result.toString(2)}).` })
  }
  S({ ...view(nodes, nx, { marks: done(n) }), vars: V(), line: 8, speaker: 'K', mood: 'happy', say: `curr reached None; the whole binary number ${head.join('')} has been read. Answer = ${result}.` })
  return steps
}
