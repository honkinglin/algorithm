// (English narration)
import { makeRecorder, win, only, recordText } from './_kit.js'
import { withLang } from './_lang.js'

export const code = `class Solution:
    def equalSubstring(self, s: str, t: str, maxCost: int) -> int:
        left = cost = ans = 0
        for right in range(len(s)):
            cost += abs(ord(s[right]) - ord(t[right]))
            while cost > maxCost:
                cost -= abs(ord(s[left]) - ord(t[left]))
                left += 1
            ans = max(ans, right - left + 1)
        return ans
`

function run({ s = '', t = '', maxCost = 0 } = {}) {
  const n = Math.min(s.length, t.length)
  const price = Array.from({ length: n }, (_, i) => Math.abs(s.charCodeAt(i) - t.charCodeAt(i)))
  const cells = price.map(String)
  if (!n) return only(cells, 's and t each need at least one character.')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let cost = 0
  let ans = 0
  let best = null
  const pair = (i) => `${s[i]}→${t[i]}`

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'cost', value: `${cost} / maxCost=${maxCost}` },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  S({
    line: 3,
    say:
      `Setup: each cell holds the price of recoloring that bead (e.g. bead 0, ${pair(0)}, costs ${price[0]}). The budget is ${maxCost}, and the bracelet total may not exceed it.` +
      (s.length !== t.length ? ` (s and t differ in length, only the first ${n} positions count)` : ''),
  })

  for (let right = 0; right < n; right++) {
    cost += price[right]
    const head = `R threads bead ${right}: ${pair(right)} costs ${price[right]}, bracelet total ${cost}.`

    if (cost > maxCost) {
      S({
        right, line: [4, 5, 6], window: win(left, right), marks: { [right]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `${head}Over the budget of ${maxCost}! L removes from the tail, refunding one bead at a time.`,
      })
      while (cost > maxCost) {
        const back = price[left]
        cost -= back
        left++
        const ok = cost <= maxCost
        S({
          right, line: [7, 8], window: win(left, right), marks: { [left - 1]: 'drop' },
          speaker: 'L', mood: ok ? 'happy' : 'calm', moodL: ok ? 'happy' : 'calm',
          say: `L removes bead ${left - 1}, refund ${back}, bracelet total ${cost}. ${ok ? 'Within budget now!' : 'Still over budget, keep removing.'}`,
        })
      }
    }

    const len = right - left + 1
    const rec = len > ans
    const conflicted = steps.at(-1).speaker === 'L'
    if (rec) {
      ans = len
      best = [left, right]
    }
    S({
      right, line: conflicted ? [9] : [4, 5, 9], window: win(left, right),
      marks: len > 0 ? { [right]: 'add' } : {},
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: len > 0
        ? `${conflicted ? '' : `${head}Within budget. `}${recordText(len, rec, ans)}`
        : `Bead ${right} alone is over budget, so the bracelet can only be empty, length 0.`,
    })
  }

  S({
    line: 10,
    say: best
      ? `Done! The longest bracelet is beads ${best[0]} to ${best[1]} (green dashed line). Answer = ${ans}.`
      : 'Done! Every single bead is over budget. Answer = 0.',
  })
  return steps
}

export const trace = withLang('en', run)
