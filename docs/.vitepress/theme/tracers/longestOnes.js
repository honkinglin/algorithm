// Leetcode 1004 · 最大连续 1 的个数 III（以及 1493 共用的引擎）
// 故事：1 是亮珠子，0 是暗珠子。暗珠子要贴一张"点亮贴纸"才能串，贴纸只有 k 张。
import { makeRecorder, win, only, markWhere, recordText, arr } from './_kit.js'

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
  if (!cells.length) return only(cells, '请输入至少一个数字。')
  if (nums.some((x) => x !== 0 && x !== 1)) return only(cells, 'nums 只能包含 0 和 1。')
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
      ? '准备：手链是空的。规则是最后必须扔掉一颗珠子，所以手链里最多只能留 1 颗暗珠子 0（到时候扔掉它）。'
      : `准备：手链是空的，手里有 ${k} 张贴纸，每张可以把一颗暗珠子 0 点亮。`,
  })

  for (let right = 0; right < nums.length; right++) {
    const x = nums[right]
    if (x === 0) zeros++

    if (zeros > (mustDelete ? 1 : k)) {
      S({
        right, line: [4, 5, 6, 7], window: win(left, right), marks: darkMarks(left, right, { [right]: 'conflict' }),
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: mustDelete
          ? '小R 又碰到一颗暗珠子 0——手链里有 2 颗暗珠子了，扔一颗也不够！小L 从尾巴拆，直到拆掉一颗暗珠子。'
          : `小R 碰到暗珠子 0，可贴纸只有 ${k} 张，不够用了！小L 从尾巴拆，直到拆下一颗暗珠子、收回一张贴纸。`,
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
              ? '小L 拆下一颗暗珠子 0，手链里只剩 1 颗暗珠子了，合法！'
              : `小L 拆下暗珠子 0，收回一张贴纸（已用 ${zeros}/${k}）。${ok ? '够用了！' : '还是不够，继续拆。'}`
            : '小L 拆下亮珠子 1，暗珠子数量没变，继续拆。',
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
      ? `手链 ${piece} 有 ${right - left + 1} 颗，扔掉一颗后剩 ${len}，`
      : `手链 ${piece}，`
    S({
      right, line: conflicted ? [11] : x === 0 ? [4, 5, 6, 11] : [4, 11], window: win(left, right),
      marks: darkMarks(left, right, x === 1 ? { [right]: 'add' } : {}),
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say:
        (conflicted
          ? ''
          : x === 1
            ? '小R 串上一颗亮珠子 1。'
            : mustDelete
              ? '小R 串上一颗暗珠子 0（这是要扔掉的那颗）。'
              : `小R 碰到暗珠子 0，贴上一张贴纸（已用 ${zeros}/${k}）。`) +
        tail +
        recordText(len, rec, ans).replace('长度', mustDelete ? '有效长度' : '长度'),
    })
  }

  S({
    line: 12,
    say: best
      ? `走完了！最长的手链在绿色虚线处 ${arr(nums.slice(best[0], best[1] + 1))}，答案 = ${ans}。`
      : `走完了！一条合法手链都没有，答案 = 0。`,
  })
  return steps
}

export function trace({ nums = [], k = 0 } = {}) {
  return zerosWindow(nums, k)
}
