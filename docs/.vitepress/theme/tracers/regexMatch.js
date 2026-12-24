// Leetcode 10 · 正则表达式匹配
// 故事：拿着一张模板一个字一个字对：. 能当任何字，* 能让前一个字出现任意次。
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
                    dp[i][j] = dp[i][j - 2]
                    if i and p[j - 2] in (s[i - 1], '.'):
                        dp[i][j] = dp[i][j] or dp[i - 1][j]
                elif i and p[j - 1] in (s[i - 1], '.'):
                    dp[i][j] = dp[i - 1][j - 1]
        return dp[m][n]
`

export function trace({ s = '', p = '' } = {}) {
  if (!/^[a-z]{1,5}$/.test(s) || !/^([a-z.]\*?){1,5}$/.test(p) || p.length > 7) return only([], T('s 是 1 到 5 个小写字母；p 由字母、. 和 * 组成（最长 7），* 前面必须有字符。', 's has 1 to 5 lowercase letters; p uses letters, . and * (at most 7) and every * follows a character.'))
  const m = s.length
  const n = p.length
  const { steps, snap } = makeRecorder([])
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(null))
  dp[0][0] = true
  const S = (marks, o) => snap({ cells: [], table: matrix(p, s, dp, marks), ...o })
  S({ 0: { 0: 'add' } }, { line: [4, 5], speaker: 'K', say: T('dp[i][j]：s 的前 i 个字母能不能配上模板的前 j 个字符。空对空是 T。', 'dp[i][j] says whether the first i letters of s match the first j characters of p. Empty matches empty (T).') })
  for (let i = 0; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const c = p[j - 1]
      let say
      let line
      if (c === '*') {
        const skip = dp[i][j - 2] === true
        const eat = i > 0 && (p[j - 2] === s[i - 1] || p[j - 2] === '.') && dp[i - 1][j] === true
        dp[i][j] = skip || eat
        line = [8, 9, 10, 11]
        say = skip ? T(`${p[j - 2]}* 出现 0 次就行：看左边两格，T。`, `${p[j - 2]}* used zero times works: look two cells left, T.`) : eat ? T(`${p[j - 2]}* 再吃掉一个 ${s[i - 1]}：看正上方，T。`, `${p[j - 2]}* swallows one more ${s[i - 1]}: look straight up, T.`) : T(`${p[j - 2]}* 不管出现几次都接不上：F。`, `${p[j - 2]}* cannot work with any count: F.`)
      } else {
        const ok = i > 0 && (c === s[i - 1] || c === '.')
        dp[i][j] = ok && dp[i - 1][j - 1] === true
        line = [12, 13]
        say = ok ? T(`${c} 能配 ${s[i - 1]}：抄左上角，${dp[i][j] ? 'T' : 'F'}。`, `${c} matches ${s[i - 1]}: copy the diagonal, ${dp[i][j] ? 'T' : 'F'}.`) : null
      }
      if (say) S({ [i]: { [j]: dp[i][j] ? 'add' : 'probe' } }, { line, speaker: 'K', say })
    }
  }
  const out = dp[m][n] === true
  S({ [m]: { [n]: out ? 'add' : 'conflict' } }, { line: 14, speaker: 'K', mood: out ? 'happy' : 'surprised', say: T(`右下角就是整串对整个模板。答案 = ${out}。`, `The bottom-right cell is the whole string against the whole pattern. Answer = ${out}.`) })
  return steps
}
