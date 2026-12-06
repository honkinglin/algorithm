// Leetcode 1658 · 将 x 减到 0 的最小操作数
// 故事：从两头拿走珠子，重量正好凑成 x ⇔ 中间留下的手链重量正好是 total - x。
// 留下的手链越长，拿走的就越少。
import { makeRecorder, win, only, arr } from './_kit.js'

export const code = `class Solution:
    def minOperations(self, nums: List[int], x: int) -> int:
        target = sum(nums) - x
        if target < 0:
            return -1
        left = s = 0
        best = -1
        for right, v in enumerate(nums):
            s += v
            while s > target:
                s -= nums[left]
                left += 1
            if s == target:
                best = max(best, right - left + 1)
        return -1 if best < 0 else len(nums) - best
`

export function trace({ nums = [], x = 0 } = {}) {
  const cells = nums.map(String)
  if (!cells.length) return only(cells, '请输入至少一个数字。')
  if (nums.some((v) => v <= 0)) return only(cells, '这题的 nums 都是正整数。')
  const { steps, snap } = makeRecorder(cells)
  const n = nums.length
  const total = nums.reduce((a, b) => a + b, 0)
  const target = total - x
  let left = 0
  let s = 0
  let best = -1
  let bestRange = null

  const S = (o) =>
    snap({
      left,
      best: bestRange,
      vars: [
        { name: 'target', value: target },
        { name: 's', value: s },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'best', value: best },
      ],
      ...o,
    })

  S({
    line: 3,
    say: `换个角度：总重 ${total}，要从两头拿走 ${x} → 中间要留下一条重量正好 ${target} 的手链，越长越好。`,
  })
  if (target < 0) {
    S({ line: [4, 5], say: `x 比总重还大，怎么拿都凑不够，答案 = -1。` })
    return steps
  }

  for (let right = 0; right < n; right++) {
    const v = nums[right]
    s += v
    let shrunk = false

    if (s > target) {
      shrunk = true
      S({
        right, line: [8, 9, 10], window: win(left, right), marks: { [right]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `小R 串上 ${v}，手链重 ${s}，超过 ${target} 了！小L 从尾巴拆。`,
      })
      while (s > target) {
        const out = nums[left]
        s -= out
        left++
        S({
          right, line: [11, 12], window: win(left, right), marks: { [left - 1]: 'drop' },
          speaker: 'L',
          say: `小L 拆下 ${out}，手链重 ${s}。` +
            (s > target ? '还是太重，继续拆。' : s < target ? '轻了，让小R 继续往前。' : ''),
        })
      }
    }

    if (s === target) {
      const len = right - left + 1
      const rec = len > best
      if (rec) {
        best = len
        bestRange = win(left, right)
      }
      S({
        right, line: shrunk ? [13, 14] : [8, 9, 13, 14], window: win(left, right),
        marks: len ? { [right]: 'add' } : {},
        speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
        say: `${shrunk ? '' : `小R 串上 ${v}，`}手链重量正好 ${target}！长度 ${len}${rec ? '，刷新纪录 🎉' : `，没超过纪录 ${best}。`}`,
      })
    } else if (!shrunk) {
      S({
        right, line: [8, 9, 13], window: win(left, right), marks: { [right]: 'add' },
        speaker: 'R',
        say: `小R 串上 ${v}，手链重 ${s}，还不到 ${target}，继续往前。`,
      })
    }
  }

  const marks = {}
  if (best >= 0) for (let i = 0; i < n; i++) if (!bestRange || i < bestRange[0] || i > bestRange[1]) marks[i] = 'drop'
  S({
    line: 15, window: bestRange, marks,
    say: best < 0
      ? `走完了！没有一段中间手链重量正好是 ${target}，答案 = -1。`
      : `走完了！中间留下 ${bestRange ? arr(nums.slice(bestRange[0], bestRange[1] + 1)) : '空手链'}，两头一共拿走 ${n - best} 颗（划掉的），答案 = ${n - best}。`,
  })
  return steps
}
