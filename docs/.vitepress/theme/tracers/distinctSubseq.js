// Leetcode 115 · 不同的子序列
// 故事：从长队里按顺序挑人，拼出目标口号，有多少种挑法。
import { makeRecorder, only } from './_kit.js'
import { matrix } from './_strtab.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def numDistinct(self, s: str, t: str) -> int:
        m, n = len(s), len(t)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m + 1):
            dp[i][0] = 1
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                dp[i][j] = dp[i - 1][j]
                if s[i - 1] == t[j - 1]:
                    dp[i][j] += dp[i - 1][j - 1]
        return dp[m][n]
`

export function trace({ s = '', t = '' } = {}) {
  s = String(s); t = String(t)
  if (s.length > 7 || t.length > 4) return only([], T('s 最多 7 个字符，t 最多 4 个。', 's has at most 7 characters and t at most 4.'))
  const { steps, snap } = makeRecorder([])
  const m = s.length
  const n = t.length
  const dp = Array.from({ length: m + 1 }, () => [1, ...Array(n).fill(null)])
  for (let j = 1; j <= n; j++) dp[0][j] = 0
  const S = (marks, o) => snap({ cells: [], table: matrix(t, s, dp, marks), ...o })
  S({}, { line: [5, 6], speaker: 'K', say: T('dp[i][j]：s 的前 i 个字符里，挑出 t 的前 j 个有几种。挑空串永远是 1 种。', 'dp[i][j]: ways to pick the first j of t from the first i of s. Picking nothing is always 1 way.') })
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const hit = s[i - 1] === t[j - 1]
      dp[i][j] = dp[i - 1][j] + (hit ? dp[i - 1][j - 1] : 0)
      const marks = { [i]: { [j]: 'probe' } }
      marks[i - 1] = hit ? { [j]: 'warn', [j - 1]: 'warn' } : { [j]: 'warn' }
      S(marks, { line: hit ? [9, 10, 11] : [9], speaker: 'K', say: hit ? T(`${s[i - 1]} 对上了：不用它有 ${dp[i - 1][j]} 种，用它有 ${dp[i - 1][j - 1]} 种，共 ${dp[i][j]} 种。`, `${s[i - 1]} matches: ${dp[i - 1][j]} ways without it plus ${dp[i - 1][j - 1]} with it, ${dp[i][j]} in all.`) : T(`${s[i - 1]} 不是 ${t[j - 1]}，只能不用它：${dp[i][j]} 种。`, `${s[i - 1]} is not ${t[j - 1]}, so skip it: ${dp[i][j]} ways.`) })
    }
  }
  S({ [m]: { [n]: 'add' } }, { line: 12, speaker: 'K', mood: 'happy', say: T(`看右下角。答案 = ${dp[m][n]}。`, `Read the bottom-right cell. Answer = ${dp[m][n]}.`) })
  return steps
}
