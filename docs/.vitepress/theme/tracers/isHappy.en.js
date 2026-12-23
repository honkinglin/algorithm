// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def isHappy(self, n: int) -> bool:
        def next(num):
            s = 0
            while num > 0:
                s += (num % 10) ** 2
                num //= 10
            return s
        slow, fast = n, next(n)
        while fast != 1 and slow != fast:
            slow = next(slow)
            fast = next(next(fast))
        return fast == 1
`

const next = (x) => {
  let s = 0
  while (x > 0) { const d = x % 10; s += d * d; x = Math.floor(x / 10) }
  return s
}

export function trace({ n = 1 } = {}) {
  if (!(n >= 1)) return only([String(n)], 'n must be a positive integer.')
  const seq = [n]
  const at = (i) => {
    while (seq.length <= i) seq.push(next(seq[seq.length - 1]))
    return seq[i]
  }
  let si = 0
  let fi = 1
  const { steps, snap } = makeRecorder([String(n)])
  const S = (o) => {
    const upto = Math.max(si, fi)
    at(upto)
    snap({
      cells: seq.slice(0, upto + 1).map(String),
      pointers: [{ name: 'L', index: si, mood: o.moodL }, { name: 'R', index: fi, mood: o.moodR }],
      vars: [{ name: 'slow', value: seq[si] }, { name: 'fast', value: seq[fi] }],
      ...o,
    })
  }
  const digits = (x) => String(x).split('').map((d) => `${d}²`).join(' + ')

  S({
    line: 9, marks: {},
    say: `Setup: the number chain starts at ${n} (${n} → ${at(1)} → ...). L (slow) stands on cell 0, ${n}; R (fast) has already taken one step and stands on cell 1, ${at(1)}. ${at(1)} is the sum of the squared digits of ${n} (${digits(n)}).`,
  })

  while (at(fi) !== 1 && at(si) !== at(fi)) {
    const a = at(si)
    const f0 = at(fi)
    si += 1
    fi += 2
    const f1 = at(fi - 1)
    const f2 = at(fi)
    const happy = f2 === 1
    const meet = at(si) === f2
    S({
      line: [10, 11, 12],
      marks: happy ? { [fi]: 'add' } : meet ? { [si]: 'conflict', [fi]: 'conflict' } : {},
      speaker: 'R', mood: happy ? 'happy' : meet ? 'surprised' : 'calm', moodL: meet ? 'surprised' : 'calm', moodR: happy ? 'happy' : meet ? 'surprised' : 'calm',
      say:
        `L takes one step: ${a} → ${at(si)}; R takes two: ${f0} → ${f1} → ${f2}.` +
        (happy ? 'R reached 1 first!' : meet ? `Both stand on the same number ${f2}: R has caught up with L inside a loop.` : 'Not at 1 yet and not met, carry on.'),
    })
  }

  const ok = at(fi) === 1
  S({
    line: 13, marks: ok ? { [fi]: 'add' } : { [si]: 'conflict', [fi]: 'conflict' },
    say: ok
      ? `The chain reaches 1 (and stays 1 forever), so ${n} is a happy number. Answer = true.`
      : `The slow and fast pointers meet at ${at(fi)}, so the chain goes round in circles and never reaches 1: ${n} is not a happy number. Answer = false.`,
  })
  return steps
}
