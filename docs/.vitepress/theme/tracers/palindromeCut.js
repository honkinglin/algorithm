// Leetcode 132 · 分割回文串 II
// 故事：以每个位置为中心往两边照镜子，照出一段回文，就看看能不能少切几刀。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minCut(self, s: str) -> int:
        n = len(s)
        dp = list(range(-1, n))
        for c in range(n):
            for l, r in ((c, c), (c, c + 1)):
                while l >= 0 and r < n and s[l] == s[r]:
                    dp[r + 1] = min(dp[r + 1], dp[l] + 1)
                    l -= 1
                    r += 1
        return dp[n]
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^[a-z]{1,8}$/.test(s)) return only([], T('请输入 1 到 8 个小写字母。', 'Enter 1 to 8 lowercase letters.'))
  const n = s.length
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const dp = Array.from({ length: n + 1 }, (_, i) => i - 1)
  const S = (window, o) => snap({ cells, window, vars: [{ name: T('dp（下标 = 前缀长度）', 'dp (index = prefix length)'), value: dp.join(' ') }], ...o })
  S(null, { line: [4], speaker: 'K', say: T('dp[i] 是前 i 个字符最少切几刀。最差每个字符都切开，是 i-1 刀。', 'dp[i] is the fewest cuts for the first i characters; at worst i-1, cutting everywhere.') })
  for (let c = 0; c < n; c++) {
    for (let [l, r] of [[c, c], [c, c + 1]]) {
      while (l >= 0 && r < n && s[l] === s[r]) {
        const cand = dp[l] + 1
        const better = cand < dp[r + 1]
        dp[r + 1] = Math.min(dp[r + 1], cand)
        S(win(l, r), { line: [7, 8], speaker: 'K', mood: better ? 'happy' : 'calm', say: T(`${s.slice(l, r + 1)} 是回文：切在它前面要 ${cand} 刀，dp[${r + 1}] ${better ? '降到' : '仍是'} ${dp[r + 1]}。`, `${s.slice(l, r + 1)} is a palindrome: cutting before it costs ${cand}, so dp[${r + 1}] ${better ? 'drops to' : 'stays'} ${dp[r + 1]}.`) })
        l--
        r++
      }
    }
  }
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: T(`整个字符串最少切的刀数。答案 = ${dp[n]}。`, `The fewest cuts for the whole string. Answer = ${dp[n]}.`) })
  return steps
}
