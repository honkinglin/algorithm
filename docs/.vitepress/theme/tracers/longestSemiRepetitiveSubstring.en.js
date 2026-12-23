// (English narration)
import { makeRecorder, win, only, recordText } from './_kit.js'
import { withLang } from './_lang.js'

export const code = `class Solution:
    def longestSemiRepetitiveSubstring(self, s: str) -> int:
        left = pairs = 0
        ans = 1
        for right in range(1, len(s)):
            if s[right] == s[right - 1]:
                pairs += 1
            while pairs > 1:
                if s[left] == s[left + 1]:
                    pairs -= 1
                left += 1
            ans = max(ans, right - left + 1)
        return ans
`

function run({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, 'Enter at least one character.')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let pairs = 0
  let ans = 1
  let best = [0, 0]

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'pairs', value: pairs },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })
  // 窗口里所有撞色的位置标黄；newest 指定最新那一处标红
  const pairMarks = (l, r, newest = -1) => {
    const m = {}
    for (let i = l + 1; i <= r; i++) {
      if (cells[i] === cells[i - 1]) m[i - 1] = m[i] = i === newest ? 'conflict' : 'warn'
    }
    return m
  }

  S({
    right: 0, line: [3, 4], window: [0, 0],
    say: 'Setup: thread the first bead, bracelet length 1, clashes pairs = 0, ans = 1. R walks on from bead 1.',
  })

  for (let right = 1; right < cells.length; right++) {
    const c = cells[right]
    const same = c === cells[right - 1]
    if (same) pairs++

    if (pairs > 1) {
      S({
        right, line: [5, 6, 7, 8], window: win(left, right), marks: pairMarks(left, right, right),
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `R threads "${c}", clashing with the previous bead again! There are 2 clashes on the bracelet, so L removes from the tail until the old one is broken up.`,
      })
      while (pairs > 1) {
        const broke = cells[left] === cells[left + 1]
        if (broke) pairs--
        left++
        S({
          right, line: broke ? [9, 10, 11] : [9, 11], window: win(left, right),
          marks: { ...pairMarks(left, right), [left - 1]: 'drop' },
          speaker: 'L', mood: broke ? 'happy' : 'calm', moodL: broke ? 'happy' : 'calm',
          say: broke
            ? `L removes "${cells[left - 1]}": the old clash "${cells[left - 1]}${cells[left]}" is broken, only 1 left, valid!`
            : `L removes "${cells[left - 1]}": the old clash is still there, keep removing.`,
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
      right, line: conflicted ? [12] : same ? [5, 6, 7, 12] : [5, 6, 12], window: [left, right],
      marks: { [right]: 'add', ...pairMarks(left, right) },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say:
        (conflicted
          ? ''
          : same
            ? `R threads "${c}", same as the previous bead: clash number 1, still allowed.`
            : `R threads "${c}", no clash.`) +
        `Bracelet "${s.slice(left, right + 1)}", ${recordText(len, rec, ans)}`,
    })
  }

  S({
    line: 13,
    say: `Done! The longest bracelet is "${s.slice(best[0], best[1] + 1)}" (green dashed line). Answer = ${ans}.`,
  })
  return steps
}

export const trace = withLang('en', run)
