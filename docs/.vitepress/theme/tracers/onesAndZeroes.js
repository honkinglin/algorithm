// Leetcode 474 · 一和零
// 故事：背包有两个限额，能装 0 的个数和能装 1 的个数。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findMaxForm(self, strs: List[str], m: int, n: int) -> int:
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for s in strs:
            z = s.count('0')
            o = len(s) - z
            for i in range(m, z - 1, -1):
                for j in range(n, o - 1, -1):
                    dp[i][j] = max(dp[i][j], dp[i-z][j-o] + 1)
        return dp[m][n]
`

export function trace({ strs = '', m = 0, n = 0 } = {}) {
  const list = (Array.isArray(strs) ? strs : String(strs).split(',')).map((x) => String(x).trim())
  m = Number(m)
  n = Number(n)
  if (!list.length || list.length > 6 || list.some((s) => !/^[01]{1,6}$/.test(s)) || ![m, n].every((v) => Number.isInteger(v) && v >= 0 && v <= 5)) return only([], T('请输入 1 到 6 个 0/1 串（每个最多 6 位），m、n 为 0 到 5。', 'Enter 1 to 6 binary strings of up to 6 characters, with m and n from 0 to 5.'))
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const { steps, snap } = makeRecorder([])
  const table = (marks) => ({ cols: Array.from({ length: n + 1 }, (_, j) => j), rows: dp.map((r, i) => ({ label: `0≤${i}`, cells: [...r], marks: marks[i] || {} })) })
  const S = (marks, o) => snap({ cells: [], table: table(marks), ...o })
  S({}, { line: 3, speaker: 'K', say: T('dp[i][j]：最多 i 个 0、j 个 1 时最多能选几个串。行是 0 的限额，列是 1 的限额。', 'dp[i][j] is the most strings that fit within i zeros and j ones. Rows limit zeros, columns limit ones.') })
  for (const s of list) {
    const z = [...s].filter((c) => c === '0').length
    const o = s.length - z
    const marks = {}
    let changed = 0
    for (let i = m; i >= z; i--) {
      for (let j = n; j >= o; j--) {
        if (dp[i - z][j - o] + 1 > dp[i][j]) {
          dp[i][j] = dp[i - z][j - o] + 1
          ;(marks[i] ||= {})[j] = 'add'
          changed++
        }
      }
    }
    S(marks, { line: [5, 6, 7, 8, 9], speaker: 'K', say: T(`放入候选 "${s}"（${z} 个 0，${o} 个 1）：从右下往左上更新，${changed ? `${changed} 格变大了` : '没有格子变大'}。`, `Consider "${s}" (${z} zeros, ${o} ones): update from bottom right, ${changed ? `${changed} cell(s) grew` : 'no cell grew'}.`) })
  }
  S({ [m]: { [n]: 'add' } }, { line: 10, speaker: 'K', mood: 'happy', say: T(`右下角就是两个限额都用上时的结果。答案 = ${dp[m][n]}。`, `The bottom-right cell uses both limits. Answer = ${dp[m][n]}.`) })
  return steps
}
