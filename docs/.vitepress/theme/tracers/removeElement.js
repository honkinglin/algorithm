// Leetcode 27 · 移除元素
// 故事：小R 往前扫，找"好珠子"（不等于 val）；小L 守在"成品区"的下一个空位，
// 小R 每递来一颗好珠子，小L 就放进去并往前一步。只覆盖，不真的删除。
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
  if (!nums.length) return only(raw, '请输入至少一个数字。')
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
    say: `准备：要删掉所有的 ${val}。小L 站在"成品区"的第一个空位（k = 0），小R 从头开始扫。`,
  })

  for (let i = 0; i < a.length; i++) {
    const v = a[i]
    if (v === val) {
      S({
        i, line: [4, 5], marks: { ...stale(k, i - 1), [i]: 'conflict' },
        speaker: 'R', mood: 'surprised',
        say: `小R 看到第 ${i} 格是 ${v}，正是要删的，直接跳过。小L 原地不动。`,
      })
    } else {
      a[k] = v
      k++
      S({
        i, line: [4, 5, 6, 7], marks: { ...stale(k, i), [k - 1]: 'add' },
        speaker: 'R', mood: 'happy',
        say:
          k - 1 === i
            ? `小R 看到第 ${i} 格是 ${v}，不是 ${val}，是好珠子！小L 正好站在这一格，不用挪，往前一步。`
            : `小R 看到第 ${i} 格是 ${v}，不是 ${val}，是好珠子！递给小L，放进成品区第 ${k - 1} 格（nums[k] = nums[i]），小L 往前一步。`,
      })
    }
  }

  S({
    i: null, line: 8, marks: stale(k, a.length - 1),
    say: `扫完了！前 ${k} 格（亮着的区域）就是剩下的元素，后面是什么都无所谓（灰色）。返回 k，答案 = ${k}。`,
  })
  return steps
}
