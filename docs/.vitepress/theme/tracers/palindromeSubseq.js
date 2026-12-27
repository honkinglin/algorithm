// Leetcode 516 · 最长回文子序列
// 故事：两个人从区间两头往里走，字母相同就一起收下。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def longestPalindromeSubseq(self, s: str) -> int:
        n = len(s)
        dp = [[0] * n for _ in range(n)]
        for i in range(n - 1, -1, -1):
            dp[i][i] = 1
            for j in range(i + 1, n):
                if s[i] == s[j]:
                    dp[i][j] = dp[i+1][j-1] + 2
                else:
                    dp[i][j] = max(dp[i+1][j], dp[i][j-1])
        return dp[0][n-1]
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^[a-z]{1,7}$/.test(s)) return only([], T('请输入 1 到 7 个小写字母。', 'Enter 1 to 7 lowercase letters.'))
  const n = s.length
  const dp = Array.from({ length: n }, () => Array(n).fill(0))
  const shown = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (j < i ? '·' : '')))
  const { steps, snap } = makeRecorder([])
  const table = (marks = {}) => ({ cols: s.split(''), rows: shown.map((r, i) => ({ label: `${i} ${s[i]}`, cells: [...r], marks: marks[i] || {} })) })
  const S = (marks, o) => snap({ cells: [], table: table(marks), ...o })
  S({}, { line: 4, speaker: 'K', say: T('dp[i][j] 是子串 i..j 里最长回文子序列的长度。行是 i，列是 j，从下往上填。', 'dp[i][j] is the longest palindromic subsequence inside s[i..j]. Rows are i, columns j, filled bottom up.') })
  const add = (marks, i, j, kind) => { (marks[i] ||= {})[j] = kind }
  for (let i = n - 1; i >= 0; i--) {
    dp[i][i] = 1
    shown[i][i] = '1'
    S({ [i]: { [i]: 'add' } }, { line: 6, speaker: 'K', say: T(`单个字母 ${s[i]} 本身就是回文，长度 1。`, `The single letter ${s[i]} is a palindrome of length 1.`) })
    for (let j = i + 1; j < n; j++) {
      const marks = {}
      add(marks, i, j, 'add')
      if (s[i] === s[j]) {
        dp[i][j] = (j - 1 >= i + 1 ? dp[i + 1][j - 1] : 0) + 2
        if (j - 1 >= i + 1) add(marks, i + 1, j - 1, 'probe')
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1])
        add(marks, i + 1, j, 'probe')
        add(marks, i, j - 1, 'probe')
      }
      shown[i][j] = String(dp[i][j])
      const sub = s.slice(i, j + 1)
      S(marks, { line: s[i] === s[j] ? [8, 9] : [10, 11], speaker: 'K', mood: s[i] === s[j] ? 'happy' : 'calm', say: s[i] === s[j] ? T(`${sub}：两头都是 ${s[i]}，内层长度加 2，得 ${dp[i][j]}。`, `${sub}: both ends are ${s[i]}, inner length plus 2 gives ${dp[i][j]}.`) : T(`${sub}：两头不同，扔掉左边或右边，取较大的 ${dp[i][j]}。`, `${sub}: ends differ, drop the left or right one and keep the larger, ${dp[i][j]}.`) })
    }
  }
  S({ 0: { [n - 1]: 'add' } }, { line: 12, speaker: 'K', mood: 'happy', say: T(`整个字符串在右上角。答案 = ${dp[0][n - 1]}。`, `The whole string is the top-right cell. Answer = ${dp[0][n - 1]}.`) })
  return steps
}
