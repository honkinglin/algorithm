// Leetcode 85 · 最大矩形
// 故事：一层层盖楼，每一层都变成一张柱状图，再找图里最大的广告牌。
import { makeRecorder, only } from './_kit.js'
import { toBits, rect } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def maximalRectangle(self, matrix: List[List[str]]) -> int:
        n = len(matrix[0])
        h = [0] * (n + 1)
        best = 0
        for row in matrix:
            for j in range(n):
                h[j] = h[j] + 1 if row[j] == '1' else 0
            stack = [-1]
            for j in range(n + 1):
                while stack[-1] >= 0 and h[stack[-1]] >= h[j]:
                    top = stack.pop()
                    best = max(best, h[top] * (j - stack[-1] - 1))
                stack.append(j)
        return best
`

export function trace({ matrix = [] } = {}) {
  const g = toBits(matrix)
  if (!rect(g, 4, 5)) return only([], T('请输入 0/1 网格，分号分行，最多 4 行 5 列。', 'Enter a 0/1 grid, rows separated by semicolons, at most 4 by 5.'))
  const { steps, snap } = makeRecorder([])
  const n = g[0].length
  const h = Array(n + 1).fill(0)
  let best = 0
  let stack = [-1]
  const S = (row, hot, o) => snap({ cells: [], table: { cols: h.map((_, j) => j), rows: [...g.map((r, i) => ({ label: String(i), cells: [...r.map(String), '·'], marks: i === row ? Object.fromEntries(r.map((_, j) => [j, 'probe'])) : {} })), { label: 'h', cells: h.map(String), marks: hot }] }, stack: { items: stack.map(String), label: 'stack' }, vars: [{ name: 'best', value: String(best) }], ...o })
  S(-1, {}, { line: [4, 5], speaker: 'K', say: T('h[j] 是第 j 列向上连续的 1 的高度。末尾多放一根高度 0 的柱子，用来清空栈。', 'h[j] counts the 1s stacked upward in column j. An extra bar of height 0 at the end empties the stack.') })
  g.forEach((r, i) => {
    for (let j = 0; j < n; j++) h[j] = r[j] ? h[j] + 1 : 0
    stack = [-1]
    S(i, {}, { line: [7, 8, 9], speaker: 'K', say: T(`读第 ${i} 行，更新每列高度。`, `Read row ${i} and update the column heights.`) })
    for (let j = 0; j <= n; j++) {
      while (stack[stack.length - 1] >= 0 && h[stack[stack.length - 1]] >= h[j]) {
        const top = stack.pop()
        const left = stack[stack.length - 1]
        const area = h[top] * (j - left - 1)
        const better = area > best
        best = Math.max(best, area)
        if (area > 0) {
          const hot = {}
          for (let k = left + 1; k < j; k++) hot[k] = 'add'
          hot[top] = 'warn'
          S(i, hot, { line: [11, 12, 13], speaker: 'K', mood: better ? 'happy' : 'calm', say: T(`弹出柱子 ${top}：高 ${h[top]}、宽 ${j - left - 1}，面积 ${area}${better ? '，刷新纪录' : ''}。`, `Pop bar ${top}: height ${h[top]}, width ${j - left - 1}, area ${area}${better ? ', a new record' : ''}.`) })
        }
      }
      stack.push(j)
    }
  })
  S(-1, {}, { line: 15, speaker: 'K', mood: 'happy', say: T(`所有行都看完了。答案 = ${best}。`, `All rows are done. Answer = ${best}.`) })
  return steps
}
