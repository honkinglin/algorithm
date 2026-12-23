// (English narration)
import { makeRecorder, win, only, markWhere, recordText } from './_kit.js'
import { withLang } from './_lang.js'

export const code = `class Solution:
    def maximumLengthSubstring(self, s: str) -> int:
        cnt = defaultdict(int)
        left = max_len = 0
        for right, c in enumerate(s):
            cnt[c] += 1
            while cnt[c] > 2:
                cnt[s[left]] -= 1
                left += 1
            max_len = max(max_len, right - left + 1)
        return max_len
`

function run({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, 'Enter at least one character.')
  const { steps, snap } = makeRecorder(cells)
  const cnt = {}
  let left = 0
  let maxLen = 0
  let best = null

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'cnt', kind: 'map', value: { ...cnt } },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'max_len', value: maxLen },
      ],
      ...o,
    })

  S({ line: [3, 4], say: 'Setup: the bracelet and the counter cnt are empty, max_len = 0.' })

  for (let right = 0; right < cells.length; right++) {
    const c = cells[right]
    cnt[c] = (cnt[c] || 0) + 1

    if (cnt[c] > 2) {
      S({
        right, line: [5, 6, 7], window: win(left, right),
        marks: markWhere(cells, left, right, (x) => x === c, 'conflict'),
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `R threads "${c}": now there are 3 "${c}" on the bracelet, more than 2! L has to remove from the tail.`,
      })
      while (cnt[c] > 2) {
        const out = cells[left]
        if (--cnt[out] === 0) delete cnt[out]
        left++
        const ok = cnt[c] <= 2
        S({
          right, line: [8, 9], window: win(left, right), marks: { [left - 1]: 'drop' },
          speaker: 'L', mood: ok ? 'happy' : 'calm', moodL: ok ? 'happy' : 'calm',
          say: ok
            ? `L removes "${out}": only 2 "${c}" left, valid again!`
            : `L removes "${out}": still 3 "${c}", keep removing.`,
        })
      }
    }

    const len = right - left + 1
    const rec = len > maxLen
    const conflicted = steps.at(-1).speaker === 'L'
    if (rec) {
      maxLen = len
      best = [left, right]
    }
    S({
      right, line: conflicted ? [10] : [5, 6, 10], window: [left, right], marks: { [right]: 'add' },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: conflicted
        ? `The bracelet is now "${s.slice(left, right + 1)}", ${recordText(len, rec, maxLen)}`
        : `R threads "${c}" ("${c}" number ${cnt[c]}, not over 2). Bracelet "${s.slice(left, right + 1)}", ${recordText(len, rec, maxLen)}`,
    })
  }

  S({
    line: 11,
    say: `Done! The longest bracelet is "${s.slice(best[0], best[1] + 1)}" (green dashed line). Answer = ${maxLen}.`,
  })
  return steps
}

export const trace = withLang('en', run)
