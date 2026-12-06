// Leetcode 209 · 长度最小的子数组
// 故事：格子里的数字是珠子的重量。手链总重 ≥ target 才合格，求最短的合格手链。
// 和"求最长"反过来：合格时让小L 拆，看看还能不能更短。
import { makeRecorder, win, only, arr } from './_kit.js'

export const code = `class Solution:
    def minSubArrayLen(self, target: int, nums: List[int]) -> int:
        left = s = 0
        ans = inf
        for right, x in enumerate(nums):
            s += x
            while s >= target:
                ans = min(ans, right - left + 1)
                s -= nums[left]
                left += 1
        return 0 if ans == inf else ans
`

export function trace({ target = 0, nums = [] } = {}) {
  const cells = nums.map(String)
  if (!cells.length) return only(cells, '请输入至少一个数字。')
  if (nums.some((v) => v <= 0) || target <= 0) return only(cells, '这题的 nums 和 target 都是正整数。')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let s = 0
  let ans = Infinity
  let best = null
  const show = (v) => (v === Infinity ? '∞' : v)

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 's', value: `${s} / target=${target}` },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: show(ans) },
      ],
      ...o,
    })

  S({ line: [3, 4], say: `准备：手链是空的，要凑够重量 ${target}。最短纪录先记成 ∞。` })

  for (let right = 0; right < nums.length; right++) {
    const x = nums[right]
    s += x
    const ok = s >= target
    S({
      right, line: ok ? [5, 6, 7] : [5, 6], window: win(left, right), marks: { [right]: 'add' },
      speaker: 'R', mood: ok ? 'happy' : 'calm', moodR: ok ? 'happy' : 'calm',
      say: `小R 串上 ${x}，手链重 ${s}` + (ok ? `，够 ${target} 了，合格！` : `，还不够 ${target}，继续往前。`),
    })

    while (s >= target) {
      const len = right - left + 1
      const rec = len < ans
      if (rec) {
        ans = len
        best = [left, right]
      }
      const piece = arr(nums.slice(left, right + 1))
      const out = nums[left]
      s -= out
      left++
      const still = s >= target
      S({
        right, line: [8, 9, 10], window: win(left, right), marks: { [left - 1]: 'drop' },
        speaker: 'L', mood: rec ? 'happy' : 'calm', moodL: rec ? 'happy' : 'calm',
        say:
          `合格手链 ${piece} 长 ${len}${rec ? '，刷新最短纪录 🎉' : `，没比纪录 ${ans} 短`}。` +
          `小L 拆下 ${out} 试试更短的：手链重 ${s}，` +
          (still ? '还合格！' : '不够了，换小R 继续。'),
      })
    }
  }

  S({
    line: 11,
    say: best
      ? `走完了！最短的合格手链是 ${arr(nums.slice(best[0], best[1] + 1))}（绿色虚线），答案 = ${ans}。`
      : `走完了！整串加起来都不够 ${target}，答案 = 0。`,
  })
  return steps
}
