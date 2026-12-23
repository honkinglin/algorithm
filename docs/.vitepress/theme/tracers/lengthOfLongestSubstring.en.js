// (English narration)

export const code = `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        seen = set()
        left = 0
        max_len = 0
        for right in range(len(s)):
            while s[right] in seen:
                seen.remove(s[left])
                left += 1
            seen.add(s[right])
            max_len = max(max_len, right - left + 1)
        return max_len
`

export function trace({ s = "" } = {}) {
  const cells = [...s]
  const steps = []
  const seen = new Set()
  let left = 0
  let maxLen = 0
  let best = null

  const win = (l, r) => (r >= l ? [l, r] : null)
  const snap = ({ right = null, moodL = 'calm', moodR = 'calm', ...rest }) => {
    const pointers = cells.length ? [{ name: 'L', index: left, mood: moodL }] : []
    if (right !== null) pointers.push({ name: 'R', index: right, mood: moodR })
    steps.push({
      cells,
      best: best && [...best],
      pointers,
      marks: {},
      vars: [
        { name: 'seen', kind: 'set', value: [...seen] },
        { name: 'left', value: left },
        { name: 'right', value: right ?? '—' },
        { name: 'max_len', value: maxLen },
      ],
      ...rest,
    })
  }

  snap({
    line: [3, 4, 5],
    window: null,
    say: 'Ready: the bracelet is empty (seen is empty), L stands at the start, longest record max_len = 0.',
  })

  for (let right = 0; right < cells.length; right++) {
    const c = cells[right]

    if (!seen.has(c)) {
      snap({
        right, line: [6, 7], window: win(left, right - 1), marks: { [right]: 'probe' },
        speaker: 'R',
        say: `R reaches bead ${right}, "${c}". Is "${c}" on the bracelet? No, thread it!`,
      })
    } else {
      const old = cells.indexOf(c, left)
      snap({
        right, line: 7, window: win(left, right - 1),
        marks: { [right]: 'conflict', [old]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `R reaches bead ${right}, "${c}". Oh no, bead ${old} on the bracelet is already "${c}"! L has to remove from the tail.`,
      })
      while (seen.has(c)) {
        const out = cells[left]
        seen.delete(out)
        left++
        const solved = out === c
        snap({
          right, line: [8, 9], window: win(left, right - 1),
          marks: { [left - 1]: 'drop', [right]: solved ? 'probe' : 'conflict' },
          speaker: 'L', mood: solved ? 'happy' : 'calm', moodL: solved ? 'happy' : 'calm',
          say: solved
            ? `L removes "${out}" from the tail and steps forward. The old "${c}" is off, clash resolved!`
            : `L removes "${out}" from the tail and steps forward. The old "${c}" is still on the bracelet, keep removing.`,
        })
      }
    }

    seen.add(c)
    const len = right - left + 1
    const record = len > maxLen
    if (record) {
      maxLen = len
      best = [left, right]
    }
    snap({
      right, line: [10, 11], window: [left, right], marks: { [right]: 'add' },
      speaker: 'R', mood: record ? 'happy' : 'calm', moodR: record ? 'happy' : 'calm',
      say: record
        ? `Thread "${c}"! The bracelet is now "${s.slice(left, right + 1)}", length ${len}, a new record 🎉`
        : `Thread "${c}". The bracelet is now "${s.slice(left, right + 1)}", length ${len}, not above the record ${maxLen}.`,
    })
  }

  snap({
    line: 12, window: null,
    say: cells.length
      ? `Done! Neither helper ever turned back. The longest bracelet without repeats is "${s.slice(best[0], best[1] + 1)}" (green dashed line). Answer = ${maxLen}.`
      : 'There is not a single bead on the table. Answer = 0.',
  })
  return steps
}
