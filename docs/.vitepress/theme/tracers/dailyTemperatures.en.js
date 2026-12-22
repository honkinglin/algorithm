// (English narration)
import { makeRecorder, only } from './_kit.js'
import { K } from './_stack.js'

export const code = `class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        n = len(temperatures)
        stack = []
        res = [0] * n
        for i in range(n - 1, -1, -1):
            current_temp = temperatures[i]
            while stack and temperatures[stack[-1]] <= current_temp:
                stack.pop()
            if stack:
                res[i] = stack[-1] - i
            stack.append(i)
        return res
`

export function trace({ temperatures = [] } = {}) {
  const cells = temperatures.map(String)
  if (!temperatures.length) return only(cells, 'Please enter at least one temperature.')
  if (temperatures.length > 10) return only(cells, 'At most 10 days.')
  const n = temperatures.length
  const { steps, snap } = makeRecorder(cells)
  const st = [] // 下标
  const res = Array(n).fill(0)
  const V = () => [{ name: 'stack (indices)', value: `[${st.join(' ')}]` }, { name: 'res', value: `[${res.join(',')}]` }]
  const mk = (i) => { const m = {}; st.forEach((j) => { m[j] = 'add' }); m[i] = 'probe'; return m }
  const items = () => st.map((j) => temperatures[j])
  snap({ pointers: [], marks: {}, stack: { items: [], marks: {}, label: 'stack (temperatures)' }, vars: V(), line: [3, 4, 5], speaker: 'K', say: 'We want “the first warmer day after each day”, so walk from the last day backwards. The stack holds later days (indices), the top being the nearest; the green dashed circles in the picture are the days in the stack.' })
  for (let i = n - 1; i >= 0; i--) {
    const t = temperatures[i]
    const popped = []
    const keep = [...st]
    while (st.length && temperatures[st[st.length - 1]] <= t) popped.push(st.pop())
    if (popped.length) {
      const marks = {}
      popped.forEach((_, k) => { marks[keep.length - 1 - k] = 'drop' })
      snap({ pointers: K(i), marks: { ...Object.fromEntries(keep.map((j) => [j, 'add'])), ...Object.fromEntries(popped.map((j) => [j, 'drop'])), [i]: 'probe' }, stack: { items: keep.map((j) => temperatures[j]), marks, label: 'stack (temperatures)' }, vars: V(), line: [6, 7, 8, 9], speaker: 'K', mood: 'surprised', say: `Today is ${t} degrees. The ${popped.map((j) => temperatures[j]).join(', ')} degrees on top are not warmer than today; for today and earlier days they can never matter (today is closer), so pop them all.` })
    }
    let say
    if (st.length) {
      res[i] = st[st.length - 1] - i
      say = `The top is day ${st[st.length - 1]} (${temperatures[st[st.length - 1]]} degrees), warmer than today. The distance ${st[st.length - 1]} - ${i} = ${res[i]} days, so res[${i}] = ${res[i]}.`
    } else say = 'The stack is empty: no later day is warmer than today, so res stays 0.'
    st.push(i)
    snap({ pointers: K(i), marks: mk(i), stack: { items: items(), marks: { [st.length - 1]: 'add' }, label: 'stack (temperatures)' }, vars: V(), line: st.length > 1 ? [6, 7, 8, 10, 11, 12] : [6, 7, 8, 10, 12], speaker: 'K', mood: res[i] ? 'happy' : 'calm', say: `${say} Then push today.` })
  }
  snap({ pointers: [], marks: {}, stack: { items: items(), marks: {}, label: 'stack (temperatures)' }, vars: V(), line: 13, speaker: 'K', mood: 'happy', say: `Done walking backwards. Answer = [${res.join(',')}].` })
  return steps
}
