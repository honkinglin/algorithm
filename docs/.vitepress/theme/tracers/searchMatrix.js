// Leetcode 74 · 搜索二维矩阵
// 故事：书架一层接一层编号，当成一整排书来二分。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def searchMatrix(self, matrix: List[List[int]], target: int) -> bool:
        m, n = len(matrix), len(matrix[0])
        lo, hi = 0, m * n - 1
        while lo <= hi:
            mid = (lo + hi) // 2
            x = matrix[mid // n][mid % n]
            if x == target:
                return True
            if x < target:
                lo = mid + 1
            else:
                hi = mid - 1
        return False
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(';').map((r) => (r.match(/-?\d+/g) || []).map(Number)))

export function trace({ matrix = [], target = 0 } = {}) {
  const g = parse(matrix)
  const m = g.length
  const n = g[0]?.length ?? 0
  const flat = g.flat()
  if (!n || m > 5 || n > 6 || g.some((r) => r.length !== n) || flat.some((v, i) => i && v <= flat[i - 1])) return only([], T('请输入行列整齐、整体递增的矩阵，最多 5 行 6 列。用分号换行。', 'Enter a rectangular matrix that increases overall, at most 5 by 6. Separate rows with semicolons.'))
  const { steps, snap } = makeRecorder([])
  let lo = 0
  let hi = m * n - 1
  const S = (mid, o, kind = 'probe') => snap({
    cells: [],
    table: { cols: Array.from({ length: n }, (_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: [...r], marks: Object.fromEntries(r.map((_, j) => { const k = i * n + j; return [j, k === mid ? kind : k < lo || k > hi ? 'drop' : null] }).filter((e) => e[1])) })) },
    vars: [{ name: 'lo', value: lo }, { name: 'hi', value: hi }, ...(mid === null ? [] : [{ name: 'mid', value: mid }])],
    ...o,
  })
  S(null, { line: [3, 4], speaker: 'K', say: T(`每行的开头都比上一行结尾大，所以可以把它当成长度 ${m * n} 的有序数组。`, `Every row starts above where the previous one ends, so treat it as one sorted array of length ${m * n}.`) })
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    const r = Math.floor(mid / n)
    const c = mid % n
    const x = g[r][c]
    S(mid, { line: [6, 7], speaker: 'K', say: T(`第 ${mid} 个位置在第 ${r} 行第 ${c} 列，值是 ${x}。`, `Position ${mid} is row ${r}, column ${c}, holding ${x}.`) })
    if (x === target) {
      S(mid, { line: [8, 9], speaker: 'K', mood: 'happy', say: T(`正好是目标 ${target}。答案 = true。`, `That is the target ${target}. Answer = true.`) }, 'add')
      return steps
    }
    if (x < target) lo = mid + 1
    else hi = mid - 1
    S(null, { line: x < target ? [10, 11] : [12, 13], speaker: 'K', say: x < target ? T(`${x} 比 ${target} 小，左半边全部排除。`, `${x} is below ${target}, so discard the left half.`) : T(`${x} 比 ${target} 大，右半边全部排除。`, `${x} is above ${target}, so discard the right half.`) })
  }
  S(null, { line: 14, speaker: 'K', say: T(`范围空了，${target} 不在矩阵里。答案 = false。`, `The range is empty, so ${target} is not in the matrix. Answer = false.`) })
  return steps
}
