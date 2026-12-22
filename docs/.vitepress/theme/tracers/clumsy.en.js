// (English narration)
import { makeRecorder, only } from './_kit.js'
import { K, show } from './_stack.js'

export const code = `class Solution:
    def clumsy(self, n: int) -> int:
        stack = [n]
        n -= 1
        index = 0
        while n > 0:
            if index % 4 == 0:
                stack[-1] *= n
            elif index % 4 == 1:
                stack[-1] = int(stack[-1] / n)
            elif index % 4 == 2:
                stack.append(n)
            else:
                stack.append(-n)
            n -= 1
            index += 1
        return sum(stack)
`

export function trace({ n = 0 } = {}) {
  if (n < 1 || n > 14) return only([], 'n must be between 1 and 14.')
  const N = n
  const cells = Array.from({ length: N }, (_, i) => String(N - i))
  const { steps, snap } = makeRecorder(cells)
  const st = [N]
  let cur = N - 1
  let index = 0
  const OP = ['*', '/', '+', '-']
  const mk = (i) => { const m = {}; for (let j = 0; j < i; j++) m[j] = 'drop'; m[i] = 'probe'; return m }
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'n', value: cur }, { name: 'index', value: index }, { name: 'stack', value: show(st) }], ...o })
  S(0, { marks: mk(0), stack: { items: [...st], marks: { 0: 'add' } }, line: 3, speaker: 'K', say: `The expression is ${cells.map((c, i) => (i ? `${OP[(i - 1) % 4]} ${c}` : c)).join(' ')}. The first number ${N} goes into the ledger.` })
  while (cur > 0) {
    const k = index % 4
    const i = N - cur
    let say
    let lines
    if (k === 0) { const a = st[st.length - 1]; st[st.length - 1] = a * cur; say = `Operator *: merge with the last ledger entry: ${a} × ${cur} = ${a * cur}.`; lines = [6, 7, 8] }
    else if (k === 1) { const a = st[st.length - 1]; st[st.length - 1] = Math.trunc(a / cur); say = `Operator /: ${a} ÷ ${cur} = ${Math.trunc(a / cur)} (truncated toward zero).`; lines = [6, 7, 9, 10] }
    else if (k === 2) { st.push(cur); say = `Operator +: record ${cur} as its own entry.`; lines = [6, 7, 9, 11, 12] }
    else { st.push(-cur); say = `Operator -: record -${cur} as an entry (subtracting is adding a negative).`; lines = [6, 7, 9, 11, 13, 14] }
    S(i, { marks: mk(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: [...lines, 15, 16], speaker: 'K', say })
    cur--
    index++
  }
  const total = st.reduce((a, b) => a + b, 0)
  S(null, { marks: {}, stack: { items: [...st], marks: {} }, line: 17, speaker: 'K', mood: 'happy', say: `All processed; add up the ledger: ${st.join(' + ').replace(/\+ -/g, '- ')} = ${total}. Answer = ${total}.` })
  return steps
}
