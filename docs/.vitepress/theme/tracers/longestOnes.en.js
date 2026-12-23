// (English narration)
import { makeRecorder, win, only, markWhere, recordText, arr } from './_kit.js'
import { withLang } from './_lang.js'

export const code = `class Solution:
    def longestOnes(self, nums: List[int], k: int) -> int:
        left = zeros = ans = 0
        for right, x in enumerate(nums):
            if x == 0:
                zeros += 1
            while zeros > k:
                if nums[left] == 0:
                    zeros -= 1
                left += 1
            ans = max(ans, right - left + 1)
        return ans
`

// mustDelete = true 时就是 1493：必须扔掉一颗，长度按 right - left 算，贴纸固定 1 张
export function zerosWindow(nums, k, { mustDelete = false } = {}) {
  const cells = nums.map(String)
  if (!cells.length) return only(cells, 'Enter at least one number.')
  if (nums.some((x) => x !== 0 && x !== 1)) return only(cells, 'nums may contain only 0 and 1.')
  if (k < 0) k = 0

  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let zeros = 0
  let ans = 0
  let best = null

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'zeros', value: `${zeros}${mustDelete ? '' : ` / k=${k}`}` },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })
  const darkMarks = (l, r, extra = {}) => ({ ...markWhere(cells, l, r, (x) => x === '0', 'warn'), ...extra })
  const lenOf = (l, r) => (mustDelete ? r - l : r - l + 1)

  S({
    line: 3,
    say: mustDelete
      ? 'Setup: the bracelet is empty. The rule says one bead must be thrown away at the end, so the bracelet may keep at most 1 dark bead 0 (which gets thrown away).'
      : `Setup: the bracelet is empty and I hold ${k} sticker(s), each can light up one dark bead 0.`,
  })

  for (let right = 0; right < nums.length; right++) {
    const x = nums[right]
    if (x === 0) zeros++

    if (zeros > (mustDelete ? 1 : k)) {
      S({
        right, line: [4, 5, 6, 7], window: win(left, right), marks: darkMarks(left, right, { [right]: 'conflict' }),
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: mustDelete
          ? 'R hits another dark bead 0: now 2 dark beads in the bracelet, throwing one away is not enough! L removes from the tail until one dark bead comes off.'
          : `R hits a dark bead 0 but there are only ${k} sticker(s), not enough! L removes from the tail until a dark bead comes off and a sticker is freed.`,
      })
      while (zeros > (mustDelete ? 1 : k)) {
        const out = nums[left]
        if (out === 0) zeros--
        left++
        const ok = zeros <= (mustDelete ? 1 : k)
        S({
          right, line: out === 0 ? [8, 9, 10] : [8, 10], window: win(left, right),
          marks: darkMarks(left, right, { [left - 1]: 'drop' }),
          speaker: 'L', mood: ok ? 'happy' : 'calm', moodL: ok ? 'happy' : 'calm',
          say: out === 0
            ? mustDelete
              ? 'L removes a dark bead 0, only 1 dark bead left in the bracelet: valid!'
              : `L removes dark bead 0 and takes back a sticker (used ${zeros}/${k}). ${ok ? 'Enough now!' : 'Still not enough, keep removing.'}`
            : 'L removes lit bead 1; the number of dark beads is unchanged, keep removing.',
        })
      }
    }

    const len = lenOf(left, right)
    const rec = len > ans
    const conflicted = steps.at(-1).speaker === 'L'
    if (rec) {
      ans = len
      best = [left, right]
    }
    const piece = arr(nums.slice(left, right + 1))
    const tail = mustDelete
      ? `Bracelet ${piece} has ${right - left + 1} beads, ${len} after throwing one away, `
      : `Bracelet ${piece}, `
    S({
      right, line: conflicted ? [11] : x === 0 ? [4, 5, 6, 11] : [4, 11], window: win(left, right),
      marks: darkMarks(left, right, x === 1 ? { [right]: 'add' } : {}),
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say:
        (conflicted
          ? ''
          : x === 1
            ? 'R threads a lit bead 1.'
            : mustDelete
              ? 'R threads a dark bead 0 (the one to be thrown away).'
              : `R hits a dark bead 0 and puts a sticker on it (used ${zeros}/${k}).`) +
        tail +
        recordText(len, rec, ans).replace('length', mustDelete ? 'effective length' : 'length'),
    })
  }

  S({
    line: 12,
    say: best
      ? `Done! The longest bracelet is at the green dashed line, ${arr(nums.slice(best[0], best[1] + 1))}. Answer = ${ans}.`
      : `Done! There is no valid bracelet at all. Answer = 0.`,
  })
  return steps
}

function run({ nums = [], k = 0 } = {}) {
  return zerosWindow(nums, k)
}

export const trace = withLang('en', run)
