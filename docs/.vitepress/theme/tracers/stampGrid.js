// Leetcode 2132 · 用邮票贴满网格图
// 故事：能盖章的地方全都盖一遍（章可以重叠），最后看有没有空格漏掉。
import { makeRecorder, only } from './_kit.js'
import { toBits, rect, gridTable } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def possibleToStamp(self, grid: List[List[int]], stampHeight: int, stampWidth: int) -> bool:
        m, n, h, w = len(grid), len(grid[0]), stampHeight, stampWidth
        s = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m):
            for j in range(n):
                s[i + 1][j + 1] = s[i][j + 1] + s[i + 1][j] - s[i][j] + grid[i][j]
        d = [[0] * (n + 2) for _ in range(m + 2)]
        for i in range(m - h + 1):
            for j in range(n - w + 1):
                if s[i + h][j + w] - s[i][j + w] - s[i + h][j] + s[i][j] == 0:
                    d[i + 1][j + 1] += 1
                    d[i + 1][j + w + 1] -= 1
                    d[i + h + 1][j + 1] -= 1
                    d[i + h + 1][j + w + 1] += 1
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                d[i][j] += d[i - 1][j] + d[i][j - 1] - d[i - 1][j - 1]
                if grid[i - 1][j - 1] == 0 and d[i][j] == 0:
                    return False
        return True
`

export function trace({ grid = [], stampHeight: h = 1, stampWidth: w = 1 } = {}) {
  const g = toBits(grid)
  if (!rect(g, 5, 5) || !(h >= 1 && w >= 1 && h <= 6 && w <= 6)) return only([], T('grid 是最多 5×5 的 0/1 矩阵（行用分号分开），邮票高宽 1 到 6。', 'grid is a 0/1 matrix up to 5 by 5 (rows separated by semicolons); stamp sides are 1 to 6.'))
  const m = g.length
  const n = g[0].length
  const { steps, snap } = makeRecorder([])
  const cover = g.map((r) => r.map(() => 0))
  const board = (hot) => gridTable(g, (i, j) => (hot?.(i, j) ? 'probe' : g[i][j] ? 'conflict' : cover[i][j] ? 'add' : null), (v, i, j) => (v ? '■' : String(cover[i][j])))
  const S = (hot, o) => snap({ cells: [], table: board(hot), ...o })
  S(null, { line: [3, 4, 5, 6, 7], speaker: 'K', say: T(`■ 是占用格，数字是这个空格被几张邮票盖住。邮票是 ${h}×${w}。`, `■ is occupied; a number counts the stamps covering that empty cell. The stamp is ${h}×${w}.`) })
  let placed = 0
  for (let i = 0; i + h <= m; i++) {
    for (let j = 0; j + w <= n; j++) {
      let used = 0
      for (let a = i; a < i + h; a++) for (let b = j; b < j + w; b++) used += g[a][b]
      if (used) continue
      for (let a = i; a < i + h; a++) for (let b = j; b < j + w; b++) cover[a][b]++
      placed++
      S((a, b) => a >= i && a < i + h && b >= j && b < j + w, { line: [11, 12, 13, 14, 15], speaker: 'K', say: T(`左上角 (${i},${j}) 能盖，在差分矩阵里记四个角。`, `A stamp fits at (${i},${j}); record four corners in the difference matrix.`) })
    }
  }
  const miss = []
  g.forEach((r, i) => r.forEach((v, j) => { if (!v && !cover[i][j]) miss.push([i, j]) }))
  const ok = !miss.length
  S((a, b) => miss.some(([i, j]) => i === a && j === b), { line: ok ? [18, 21] : [19, 20], speaker: 'K', mood: ok ? 'happy' : 'surprised', say: ok ? T(`共盖了 ${placed} 张，每个空格都被盖到。答案 = true。`, `${placed} stamp${placed === 1 ? '' : 's'} placed and every empty cell is covered. Answer = true.`) : T(`还有 ${miss.length} 个空格盖不到。答案 = false。`, `${miss.length} empty cell${miss.length === 1 ? '' : 's'} cannot be covered. Answer = false.`) })
  return steps
}
