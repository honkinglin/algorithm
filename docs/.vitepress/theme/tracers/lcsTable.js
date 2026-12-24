// Leetcode 1143 · 最长公共子序列
// 故事：两个人对暗号：字母对上就接上一格，对不上就各让一步取最好的。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        m, n = len(text1), len(text2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if text1[i - 1] == text2[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1] + 1
                else:
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
        return dp[m][n]
`

export function trace({ text1 = '', text2 = '' } = {}) {
  if (!/^[a-z]{1,6}$/.test(text1) || !/^[a-z]{1,6}$/.test(text2)) return only([], T('两个字符串各 1 到 6 个小写字母。', 'Both strings have 1 to 6 lowercase letters.'))
  const m = text1.length
  const n = text2.length
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 || j === 0 ? 0 : null)))
  const cols = ['∅', ...text2]
  const S = (ci, cj, marks, o) => snap({ cells: [], table: { cols, rows: dp.map((r, i) => ({ label: i ? text1[i - 1] : '∅', cells: r.map((v) => (v === null ? '' : String(v))), marks: marks[i] || {} })) }, ...o })
  S(0, 0, {}, { line: [3, 4], speaker: 'K', say: T('dp[i][j]：第一个串的前 i 个字母和第二个串的前 j 个字母，最长公共子序列有多长。空串时是 0。', 'dp[i][j] is the longest common subsequence of the first i letters of one string and the first j of the other. With an empty string it is 0.') })
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const same = text1[i - 1] === text2[j - 1]
      dp[i][j] = same ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
      const marks = { [i]: { [j]: same ? 'add' : 'probe' } }
      S(i, j, marks, { line: same ? [7, 8] : [9, 10], speaker: 'K', mood: same ? 'happy' : 'calm', say: same ? T(`${text1[i - 1]} = ${text2[j - 1]}，对上了：左上角 + 1 = ${dp[i][j]}。`, `${text1[i - 1]} = ${text2[j - 1]}, a match: the diagonal plus 1 is ${dp[i][j]}.`) : T(`${text1[i - 1]} ≠ ${text2[j - 1]}：取上面和左面里大的，${dp[i][j]}。`, `${text1[i - 1]} ≠ ${text2[j - 1]}: take the larger of above and left, ${dp[i][j]}.`) })
    }
  }
  S(m, n, { [m]: { [n]: 'add' } }, { line: 11, speaker: 'K', mood: 'happy', say: T(`右下角就是结果。答案 = ${dp[m][n]}。`, `The bottom-right cell is the result. Answer = ${dp[m][n]}.`) })
  return steps
}
