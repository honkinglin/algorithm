// Leetcode 44 · 通配符匹配
// 故事：? 顶一个字母，* 顶任意一串（可以为空）。
import { makeRecorder, only } from './_kit.js'
import { matrix } from './_strtab.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        m, n = len(s), len(p)
        dp = [[False] * (n + 1) for _ in range(m + 1)]
        dp[0][0] = True
        for i in range(m + 1):
            for j in range(1, n + 1):
                if p[j - 1] == '*':
                    dp[i][j] = dp[i][j - 1] or (i > 0 and dp[i - 1][j])
                elif i and p[j - 1] in (s[i - 1], '?'):
                    dp[i][j] = dp[i - 1][j - 1]
        return dp[m][n]
`

export function trace({ s = '', p = '' } = {}) {
  if (!/^[a-z]{1,5}$/.test(s) || !/^[a-z?*]{1,6}$/.test(p)) return only([], T('s 是 1 到 5 个小写字母；p 由字母、? 和 * 组成（最长 6）。', 's has 1 to 5 lowercase letters and p uses letters, ? and * (at most 6).'))
  const m = s.length
  const n = p.length
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null))
  dp[0][0] = true
  const S = (marks, o) => snap({ cells: [], table: matrix(p, s, dp, marks), ...o })
  S({ 0: { 0: 'add' } }, { line: [4, 5], speaker: 'K', say: T('dp[i][j]：s 的前 i 个字母能不能配上模板的前 j 个字符。', 'dp[i][j] says whether the first i letters of s match the first j characters of p.') })
  for (let i = 0; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const c = p[j - 1]
      if (c === '*') {
        const empty = dp[i][j - 1] === true
        const eat = i > 0 && dp[i - 1][j] === true
        dp[i][j] = empty || eat
        S({ [i]: { [j]: dp[i][j] ? 'add' : 'probe' } }, { line: [8, 9], speaker: 'K', say: empty ? T('* 当空串用：抄左边，T。', '* stands for nothing: copy the left cell, T.') : eat ? T(`* 再多吞一个 ${s[i - 1]}：抄上面，T。`, `* swallows one more ${s[i - 1]}: copy the cell above, T.`) : T('左边和上面都不行：F。', 'Neither left nor above works: F.') })
      } else {
        const ok = i > 0 && (c === s[i - 1] || c === '?')
        dp[i][j] = ok && dp[i - 1][j - 1] === true
        if (ok) S({ [i]: { [j]: dp[i][j] ? 'add' : 'probe' } }, { line: [10, 11], speaker: 'K', say: T(`${c} 能配 ${s[i - 1]}：抄左上角，${dp[i][j] ? 'T' : 'F'}。`, `${c} matches ${s[i - 1]}: copy the diagonal, ${dp[i][j] ? 'T' : 'F'}.`) })
      }
    }
  }
  const out = dp[m][n] === true
  S({ [m]: { [n]: out ? 'add' : 'conflict' } }, { line: 12, speaker: 'K', mood: out ? 'happy' : 'surprised', say: T(`右下角就是结果。答案 = ${out}。`, `The bottom-right cell is the result. Answer = ${out}.`) })
  return steps
}
