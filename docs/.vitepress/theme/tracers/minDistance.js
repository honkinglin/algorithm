// Leetcode 72 · 编辑距离
// 故事：把一个词改成另一个词，一格一格记「改到这里最少几步」。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minDistance(self, word1: str, word2: str) -> int:
        m, n = len(word1), len(word2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]
        for i in range(m + 1):
            dp[i][0] = i
        for j in range(n + 1):
            dp[0][j] = j
        for i in range(1, m + 1):
            for j in range(1, n + 1):
                if word1[i - 1] == word2[j - 1]:
                    dp[i][j] = dp[i - 1][j - 1]
                else:
                    dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
        return dp[m][n]
`

export function trace({ word1 = '', word2 = '' } = {}) {
  const m = word1.length
  const n = word2.length
  if (m > 6 || n > 6) return only([], T('每个单词最多 6 个字母。', 'Each word may have at most 6 letters.'))
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : '')))
  const view = (marks = {}) => ({ cols: ['∅', ...word2], rows: dp.map((r, i) => ({ label: i ? word1[i - 1] : '∅', cells: [...r], marks: marks[i] || {} })) })
  const S = (marks, o) => snap({ cells: [], table: view(marks), vars: [], ...o })
  S({}, { line: [4, 5, 6, 7, 8], speaker: 'K', say: T(`dp 表的格子 = 把左边单词的前几个字母改成上面单词的前几个字母，最少几步。第一行全靠插入，第一列全靠删除。`, `Each cell = the fewest edits turning a prefix of the row word into a prefix of the column word. The first row is all insertions, the first column all deletions.`) })
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const a = word1[i - 1]
    const b = word2[j - 1]
    const mark = {}
    ;(mark[i] ||= {})[j] = 'probe'
    ;(mark[i - 1] ||= {})[j - 1] = 'warn'
    if (a === b) {
      dp[i][j] = dp[i - 1][j - 1]
      S(mark, { line: [9, 10, 11, 12], speaker: 'K', mood: 'happy', say: T(`${a} 和 ${b} 相同，不用改，照抄左上角的 ${dp[i][j]}。`, `${a} equals ${b}, no edit needed: copy ${dp[i][j]} from the upper left.`) })
    } else {
      ;(mark[i - 1] ||= {})[j] = 'warn'
      ;(mark[i] ||= {})[j - 1] = 'warn'
      const del = dp[i - 1][j]
      const ins = dp[i][j - 1]
      const rep = dp[i - 1][j - 1]
      dp[i][j] = 1 + Math.min(del, ins, rep)
      S(mark, { line: [9, 10, 11, 14], speaker: 'K', say: T(`${a} 和 ${b} 不同。删除 ${del}、插入 ${ins}、替换 ${rep}，取最小再加 1，得 ${dp[i][j]}。`, `${a} differs from ${b}. Delete ${del}, insert ${ins}, replace ${rep}: take the smallest plus 1, giving ${dp[i][j]}.`) })
    }
  }
  S({ [m]: { [n]: 'add' } }, { line: 15, speaker: 'K', mood: 'happy', say: T(`右下角就是整个单词的结果。答案 = ${dp[m][n]}。`, `The bottom-right cell covers both whole words. Answer = ${dp[m][n]}.`) })
  return steps
}
