// Leetcode 84 · 柱状图中最大的矩形
// 故事：柱子排队进栈，来了更矮的，高个子就得结算自己能撑多宽。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { win } from './_kit.js'

export const code = `class Solution:
    def largestRectangleArea(self, heights: List[int]) -> int:
        heights = heights + [0]
        stack = []
        best = 0
        for i, h in enumerate(heights):
            while stack and heights[stack[-1]] >= h:
                top = stack.pop()
                left = stack[-1] if stack else -1
                best = max(best, heights[top] * (i - left - 1))
            stack.append(i)
        return best
`

export function trace({ heights = [] } = {}) {
  const cells = heights.map(String)
  if (!heights.length || heights.length > 10) return only(cells.slice(0, 10), T('请输入 1 到 10 根柱子的高度。', 'Enter 1 to 10 bar heights.'))
  if (heights.some((v) => v < 0)) return only(cells, T('高度不能是负数。', 'Heights cannot be negative.'))
  const h = [...heights, 0]
  const all = [...cells, '0']
  const { steps, snap } = makeRecorder(all)
  const st = []
  let best = 0
  const n = heights.length
  const view = () => ({ items: st.map((i) => String(h[i])), label: T('单调栈（高度）', 'monotonic stack (heights)') })
  const S = (o) => snap({ stack: view(), vars: [{ name: 'best', value: best }], ...o })
  S({ marks: { [n]: 'ext' }, line: [3, 4, 5], speaker: 'K', say: T('在末尾补一根高度 0 的柱子（虚线），保证最后所有柱子都会结算。栈里的高度从下到上递增。', 'Append a bar of height 0 (dashed) so that every bar gets settled at the end. Heights in the stack increase upward.') })
  for (let i = 0; i <= n; i++) {
    while (st.length && h[st[st.length - 1]] >= h[i]) {
      const top = st.pop()
      const left = st.length ? st[st.length - 1] : -1
      const w = i - left - 1
      const area = h[top] * w
      const rec = area > best
      best = Math.max(best, area)
      S({ window: win(left + 1, i - 1), marks: { [top]: 'probe', [i]: 'conflict' }, right: i, line: [7, 8, 9, 10], speaker: 'K', mood: rec ? 'happy' : 'calm', say: T(`${h[i]} 不比 ${h[top]} 高，高度 ${h[top]} 的柱子结算：能从下标 ${left + 1} 撑到 ${i - 1}，面积 ${h[top]} × ${w} = ${area}${rec ? '，刷新纪录 🎉' : ''}。`, `${h[i]} is not taller than ${h[top]}, so settle height ${h[top]}: it spans index ${left + 1} to ${i - 1}, area ${h[top]} × ${w} = ${area}${rec ? ', a new record 🎉' : ''}.`) })
    }
    st.push(i)
    S({ marks: { [i]: 'add' }, right: i, line: [6, 11], speaker: 'K', say: T(`高度 ${h[i]}（下标 ${i}）入栈。`, `Push height ${h[i]} (index ${i}).`) })
  }
  S({ line: 12, speaker: 'K', mood: 'happy', say: T(`每根柱子都结算过了。答案 = ${best}。`, `Every bar has been settled. Answer = ${best}.`) })
  return steps
}
