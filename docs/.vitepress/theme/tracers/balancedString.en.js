// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def balancedString(self, s: str) -> int:
        m = len(s) // 4
        cnt = Counter(s)
        if all(cnt[c] == m for c in 'QWER'):
            return 0
        ans = len(s)
        left = 0
        for right, c in enumerate(s):
            cnt[c] -= 1
            while all(cnt[x] <= m for x in 'QWER'):
                ans = min(ans, right - left + 1)
                cnt[s[left]] += 1
                left += 1
        return ans
`

const COLORS = ['Q', 'W', 'E', 'R']

export function trace({ s = '' } = {}) {
  s = s.toUpperCase()
  const cells = [...s]
  if (!cells.length || cells.length % 4 || cells.some((c) => !COLORS.includes(c))) {
    return only(cells, 'The string may only contain Q W E R, and its length must be a multiple of 4.')
  }
  const { steps, snap } = makeRecorder(cells)
  const n = cells.length
  const m = n / 4
  const cnt = { Q: 0, W: 0, E: 0, R: 0 }
  for (const c of cells) cnt[c]++
  let left = 0
  let ans = n
  let best = null

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'm', value: m },
        { name: 'cnt outside window', kind: 'map', value: { ...cnt } },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })
  const ok = () => COLORS.every((c) => cnt[c] <= m)
  const excess = () =>
    COLORS.filter((c) => cnt[c] > m)
      .map((c) => `${cnt[c]} of ${c}`)
      .join(', ')

  if (COLORS.every((c) => cnt[c] === m)) {
    S({ line: [3, 4, 5, 6], say: `Exactly ${m} of each color, already balanced, nothing to recolor. Answer = 0.` })
    return steps
  }
  S({
    line: [3, 4, 7, 8],
    say: `Setup: each color should appear ${m} times; now there is an excess: ${excess()}. Find the shortest stretch to recolor so that every color left outside is ≤ ${m}.`,
  })

  for (let right = 0; right < n; right++) {
    const c = cells[right]
    cnt[c]--
    const good = ok()
    S({
      right, line: good ? [9, 10, 11] : [9, 10], window: win(left, right), marks: { [right]: 'add' },
      speaker: 'R', mood: good ? 'happy' : 'calm', moodR: good ? 'happy' : 'calm',
      say:
        `R pulls "${c}" into the bracelet, ${cnt[c]} of ${c} left outside.` +
        (good ? `Every color outside is ≤ ${m} now, valid!` : `Outside: ${excess()}, still over ${m}, keep going.`),
    })

    while (ok()) {
      const len = right - left + 1
      const rec = len < ans
      if (rec) {
        ans = len
        best = [left, right]
      }
      const out = cells[left]
      cnt[out]++
      left++
      const still = ok()
      S({
        right, line: [12, 13, 14], window: win(left, right), marks: { [left - 1]: 'drop' },
        speaker: 'L', mood: rec ? 'happy' : 'calm', moodL: rec ? 'happy' : 'calm',
        say:
          `Valid bracelet "${s.slice(left - 1, right + 1)}" has length ${len}${rec ? ', a new shortest record 🎉' : `, not shorter than the record ${ans}`}.` +
          `L puts "${out}" back outside to try a shorter one: ` +
          (still ? 'still valid!' : `${cnt[out]} of ${out} outside now, too many, back to R.`),
      })
    }
  }

  S({
    line: 15,
    say: `Done! The shortest stretch to recolor is "${s.slice(best[0], best[1] + 1)}" (green dashed line). Answer = ${ans}.`,
  })
  return steps
}
