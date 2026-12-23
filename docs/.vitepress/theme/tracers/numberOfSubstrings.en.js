// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def numberOfSubstrings(self, s: str) -> int:
        cnt = defaultdict(int)
        left = ans = 0
        for right, c in enumerate(s):
            cnt[c] += 1
            while cnt['a'] and cnt['b'] and cnt['c']:
                ans += len(s) - right
                cnt[s[left]] -= 1
                left += 1
        return ans
`

export function trace({ s = '' } = {}) {
  s = s.toLowerCase()
  const cells = [...s]
  if (!cells.length || cells.some((c) => !'abc'.includes(c))) return only(cells, 'The string may only contain a, b, c.')
  const { steps, snap } = makeRecorder(cells)
  const n = cells.length
  const cnt = { a: 0, b: 0, c: 0 }
  let left = 0
  let ans = 0

  const S = (o) =>
    snap({
      left,
      vars: [
        { name: 'cnt', kind: 'map', value: { ...cnt } },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })
  const full = () => cnt.a > 0 && cnt.b > 0 && cnt.c > 0
  const missing = () => ['a', 'b', 'c'].filter((c) => !cnt[c]).join(', ')

  S({ line: [3, 4], say: 'Setup: the bracelet is empty, 0 of each of the three colors, ans = 0.' })

  for (let right = 0; right < n; right++) {
    const c = cells[right]
    cnt[c]++
    const ok = full()
    S({
      right, line: ok ? [5, 6, 7] : [5, 6], window: win(left, right), marks: { [right]: 'add' },
      speaker: 'R', mood: ok ? 'happy' : 'calm', moodR: ok ? 'happy' : 'calm',
      say: `R threads "${c}".` + (ok ? 'All three colors present, valid!' : `Not all three yet (missing ${missing()}), keep going.`),
    })

    while (full()) {
      const add = n - right
      ans += add
      const ext = {}
      for (let i = right + 1; i < n; i++) ext[i] = 'ext'
      S({
        right, line: 8, window: win(left, right), marks: ext,
        speaker: 'L', mood: 'happy', moodL: 'happy',
        say:
          `Starting at L (bead ${left}), every bracelet ending at R or further right (circled by the green dashed line) is valid: extending right only adds colors.` +
          `That is ${add} of them, ans = ${ans} so far.`,
      })
      const out = cells[left]
      cnt[out]--
      left++
      const still = full()
      S({
        right, line: [9, 10], window: win(left, right), marks: { [left - 1]: 'drop' },
        speaker: 'L',
        say: `L removes "${out}" to move to the next start: ` + (still ? 'still all three, keep counting!' : `${out} is missing now, R goes on to find one.`),
      })
    }
  }

  S({ line: 11, say: `Done! Each start is counted once. Answer = ${ans}.` })
  return steps
}
