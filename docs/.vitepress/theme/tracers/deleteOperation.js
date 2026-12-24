// Leetcode 583 · 两个字符串的删除操作
// 故事：保留最长的共同部分，其余的全删掉。
import { makeRecorder, only } from './_kit.js'
import { matrix } from './_strtab.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if word1[i - 1] == word2[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1] + 1
                else:
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
        return m + n - 2 * dp[m][n]
`

export function trace({ word1 = '', word2 = '' } = {}) {
  if (!/^[a-z]{1,6}$/.test(word1) || !/^[a-z]{1,6}$/.test(word2)) return only([], T('两个单词各 1 到 6 个小写字母。', 'Both words have 1 to 6 lowercase letters.'))
  const m = word1.length
  const n = word2.length
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i && j ? null : 0)))
  const S = (marks, o) => snap({ cells: [], table: matrix(word2, word1, dp, marks), ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('要删得最少，就要留得最多。dp[i][j] 是两个前缀的最长公共子序列长度。', 'Deleting least means keeping most. dp[i][j] is the longest common subsequence of the two prefixes.') })
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const same = word1[i - 1] === word2[j - 1]
      dp[i][j] = same ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
      S({ [i]: { [j]: same ? 'add' : 'probe' } }, { line: same ? [7, 8] : [9, 10], speaker: 'K', say: same ? T(`${word1[i - 1]} 对上了：左上角 + 1 = ${dp[i][j]}。`, `${word1[i - 1]} matches: diagonal plus 1 is ${dp[i][j]}.`) : T(`${word1[i - 1]} 和 ${word2[j - 1]} 不同：取上、左较大者 ${dp[i][j]}。`, `${word1[i - 1]} and ${word2[j - 1]} differ: take the larger neighbour, ${dp[i][j]}.`) })
    }
  }
  const out = m + n - 2 * dp[m][n]
  S({ [m]: { [n]: 'add' } }, { line: 11, speaker: 'K', mood: 'happy', say: T(`最长公共部分 ${dp[m][n]} 个字母，删除 ${m} + ${n} - 2×${dp[m][n]} 次。答案 = ${out}。`, `The common part has ${dp[m][n]} letter${dp[m][n] === 1 ? '' : 's'}, so delete ${m} + ${n} - 2×${dp[m][n]}. Answer = ${out}.`) })
  return steps
}
