// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        k = 0
        for i in range(len(nums)):
            if nums[i] != val:
                nums[k] = nums[i]
                k += 1
        return k
`

export function trace({ nums = [], val = 0 } = {}) {
  const raw = nums.map(String)
  if (!nums.length) return only(raw, 'Enter at least one number.')
  const a = [...nums]
  const { steps, snap } = makeRecorder(raw)
  let k = 0

  // k..i 之间是被跳过 / 已经用过的"旧位置"，灰掉
  const stale = (from, to) => {
    const m = {}
    for (let x = from; x <= to; x++) m[x] = 'drop'
    return m
  }
  const S = ({ i = null, ...o }) =>
    snap({
      cells: a.map(String),
      left: k,
      right: i,
      window: win(0, k - 1),
      vars: [
        { name: 'val', value: val },
        { name: 'k', value: k },
        { name: 'i', value: i ?? '—' },
      ],
      ...o,
    })

  S({
    line: 3,
    say: `Setup: remove every ${val}. L stands on the first free spot of the "finished area" (k = 0), R scans from the start.`,
  })

  for (let i = 0; i < a.length; i++) {
    const v = a[i]
    if (v === val) {
      S({
        i, line: [4, 5], marks: { ...stale(k, i - 1), [i]: 'conflict' },
        speaker: 'R', mood: 'surprised',
        say: `R sees ${v} at index ${i}, exactly the value to remove, so skip it. L stays put.`,
      })
    } else {
      a[k] = v
      k++
      S({
        i, line: [4, 5, 6, 7], marks: { ...stale(k, i), [k - 1]: 'add' },
        speaker: 'R', mood: 'happy',
        say:
          k - 1 === i
            ? `R sees ${v} at index ${i}, not ${val}, a good bead! L is standing right on this cell, so nothing moves; L steps forward.`
            : `R sees ${v} at index ${i}, not ${val}, a good bead! Pass it to L, into index ${k - 1} of the finished area (nums[k] = nums[i]); L steps forward.`,
      })
    }
  }

  S({
    i: null, line: 8, marks: stale(k, a.length - 1),
    say: `Scan complete! The first ${k} cells (highlighted) are what remains; whatever follows does not matter (grey). Return k. Answer = ${k}.`,
  })
  return steps
}
