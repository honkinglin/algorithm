// Leetcode 97 · 交错字符串
// 故事：两队人按原来的顺序并成一队，问给出的队伍能不能这样并出来。
import { makeRecorder, only } from './_kit.js'
import { matrix } from './_strtab.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:
        m, n = len(s1), len(s2)
        if m + n != len(s3):
            return False
        dp = [[False] * (n + 1) for _ in range(m + 1)]
        dp[0][0] = True
        for i in range(m + 1):
            for j in range(n + 1):
                if i and s1[i - 1] == s3[i + j - 1]:
                    dp[i][j] = dp[i][j] or dp[i - 1][j]
                if j and s2[j - 1] == s3[i + j - 1]:
                    dp[i][j] = dp[i][j] or dp[i][j - 1]
        return dp[m][n]
`

export function trace({ s1 = '', s2 = '', s3 = '' } = {}) {
  s1 = String(s1); s2 = String(s2); s3 = String(s3)
  if (s1.length > 4 || s2.length > 4 || s3.length > 10) return only([], T('s1、s2 最多 4 个字符，s3 最多 10 个。', 's1 and s2 have at most 4 characters and s3 at most 10.'))
  const { steps, snap } = makeRecorder([])
  const m = s1.length
  const n = s2.length
  if (m + n !== s3.length) {
    snap({ cells: s3.split(''), line: [4, 5], speaker: 'K', mood: 'surprised', say: T(`长度对不上：${m} + ${n} 不等于 ${s3.length}。答案 = false。`, `The lengths differ: ${m} + ${n} is not ${s3.length}. Answer = false.`) })
    return steps
  }
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null))
  dp[0][0] = true
  const S = (marks, o) => snap({ cells: [], table: matrix(s2, s1, dp, marks), vars: [{ name: 's3', value: s3 || '""' }], ...o })
  S({ 0: { 0: 'add' } }, { line: [6, 7], speaker: 'K', say: T('dp[i][j]：s1 的前 i 个和 s2 的前 j 个，能不能拼出 s3 的前 i+j 个。', 'dp[i][j]: can the first i of s1 and the first j of s2 form the first i+j of s3?') })
  for (let i = 0; i <= m; i++) {
    for (let j = 0; j <= n; j++) {
      if (!i && !j) continue
      const c = s3[i + j - 1]
      const up = i > 0 && s1[i - 1] === c && dp[i - 1][j] === true
      const left = j > 0 && s2[j - 1] === c && dp[i][j - 1] === true
      dp[i][j] = up || left
      const marks = { [i]: { [j]: 'probe' } }
      if (up) marks[i - 1] = { ...marks[i - 1], [j]: 'warn' }
      if (left) marks[i][j - 1] = 'warn'
      S(marks, { line: up ? [10, 11] : left ? [12, 13] : [10, 12], speaker: 'K', say: up ? T(`s3 第 ${i + j} 个字符 ${c} 来自 s1，上面那格是 T，所以是 T。`, `Character ${i + j} of s3, ${c}, comes from s1 and the cell above is T, so T.`) : left ? T(`${c} 来自 s2，左边那格是 T，所以是 T。`, `${c} comes from s2 and the cell to the left is T, so T.`) : T(`${c} 接不上任何一边，是 F。`, `${c} cannot extend either side, so F.`) })
    }
  }
  S({ [m]: { [n]: 'add' } }, { line: 14, speaker: 'K', mood: 'happy', say: T(`看右下角。答案 = ${dp[m][n]}。`, `Read the bottom-right cell. Answer = ${dp[m][n]}.`) })
  return steps
}
