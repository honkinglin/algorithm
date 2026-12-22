// (English narration)
import { makeRecorder, only } from './_kit.js'
import { K } from './_stack.js'

export const code = `class Solution:
    def buildArray(self, target: List[int], n: int) -> List[str]:
        curr = 1
        res = []
        for num in target:
            while curr < num:
                res.append('Push')
                res.append('Pop')
                curr += 1
            res.append('Push')
            curr += 1
        return res
`

export function trace({ target = [], n = 0 } = {}) {
  if (!target.length) return only([], 'Please enter at least one number (increasing, no repeats).')
  if (n > 12 || n < 1) return only([], 'n must be between 1 and 12.')
  if (target.some((v, i) => v < 1 || (i && v <= target[i - 1]))) return only([], 'target must be strictly increasing positive integers.')
  if (target[target.length - 1] > n) return only([], 'Numbers in target cannot exceed n.')
  const cells = Array.from({ length: n }, (_, i) => String(i + 1))
  const want = new Set(target)
  const { steps, snap } = makeRecorder(cells)
  const res = []
  const built = []
  const marksBase = (extra = {}) => {
    const m = {}
    for (const v of want) m[v - 1] = 'ext'
    return { ...m, ...extra }
  }
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'curr', value: i === null ? 1 : i + 1 }, { name: 'res', value: res.join(',') || '(empty)' }], ...o })
  const kept = []
  const dropped = []
  const mk = (cur) => {
    const m = marksBase()
    kept.forEach((v) => { m[v - 1] = 'add' })
    dropped.forEach((v) => { m[v - 1] = 'drop' })
    return cur === null ? m : { ...m, [cur - 1]: 'probe' }
  }
  S(null, { marks: mk(null), stack: { items: [...built], marks: {} }, line: [3, 4], speaker: 'K', say: `The conveyor delivers 1 to ${n} in order. The dashed circles mark the numbers target wants. To build [${target.join(',')}], each step is Push (catch the new number onto the stack) or Pop (remove the top).` })
  let curr = 1
  for (const num of target) {
    while (curr < num) {
      res.push('Push', 'Pop')
      dropped.push(curr)
      S(curr - 1, { marks: mk(curr), stack: { items: [...built, curr], marks: { [built.length]: 'drop' } }, line: [5, 6, 7, 8, 9], speaker: 'K', mood: 'surprised', say: `${curr} is not wanted by target: Push to catch it, then Pop to throw it away; the stack is unchanged.` })
      curr++
    }
    res.push('Push')
    built.push(curr)
    kept.push(curr)
    S(curr - 1, { marks: mk(curr), stack: { items: [...built], marks: { [built.length - 1]: 'add' } }, line: [5, 10, 11], speaker: 'K', mood: 'happy', say: `${curr} is wanted: Push it and leave it in the stack.` })
    curr++
  }
  snap({
    pointers: [], marks: mk(null), stack: { items: [...built], marks: {} }, vars: [{ name: 'res', value: res.join(',') }], line: 12, speaker: 'K', mood: 'happy',
    say: `The stack already holds [${target.join(',')}], so no more numbers need reading. Answer = [${res.map((x) => `"${x}"`).join(',')}].`,
  })
  return steps
}
