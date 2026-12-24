// Leetcode 1626 · 无矛盾的最佳球队
// 故事：先按年龄排队，问题就变成：挑一串分数不下降的人，总分最大。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def bestTeamScore(self, scores: List[int], ages: List[int]) -> int:
        players = sorted(zip(ages, scores))
        dp = []
        for i, (age, score) in enumerate(players):
            best = max((dp[j] for j in range(i) if players[j][1] <= score), default=0)
            dp.append(best + score)
        return max(dp)
`

export function trace({ scores = [], ages = [] } = {}) {
  const n = scores.length
  if (!n || n > 8 || ages.length !== n || scores.some((x) => x < 1) || ages.some((x) => x < 1)) return only([], T('scores 和 ages 个数相同（1 到 8 个正整数）。', 'scores and ages have the same length (1 to 8 positive integers).'))
  const P = ages.map((a, i) => [a, scores[i]]).sort((x, y) => x[0] - y[0] || x[1] - y[1])
  const { steps, snap } = makeRecorder([])
  const dp = []
  const S = (i, from, o) => snap({ cells: [], table: { cols: P.map((_, k) => k), rows: [[T('年龄', 'age'), P.map((p) => p[0])], [T('分数', 'score'), P.map((p) => p[1])], ['dp', P.map((_, k) => (dp[k] === undefined ? '' : dp[k]))]].map(([label, a]) => ({ label, cells: a.map(String), marks: { ...(from === null ? {} : { [from]: 'add' }), ...(i === null ? {} : { [i]: 'probe' }) } })) }, ...o })
  S(null, null, { line: [3, 4], speaker: 'K', say: T('按年龄（同龄按分数）排好。之后只要分数不下降就不会有矛盾。', 'Sort by age, then score. From now on any non-decreasing run of scores has no conflict.') })
  P.forEach(([, score], i) => {
    let best = 0
    let from = null
    for (let j = 0; j < i; j++) if (P[j][1] <= score && dp[j] > best) { best = dp[j]; from = j }
    dp.push(best + score)
    S(i, from, { line: [6, 7], speaker: 'K', say: from === null ? T(`前面没有分数 ≤ ${score} 的人，dp = ${score}。`, `No earlier player scores at most ${score}, so dp = ${score}.`) : T(`接在第 ${from} 个人后面最好：${best} + ${score} = ${dp[i]}。`, `Best to follow player ${from}: ${best} + ${score} = ${dp[i]}.`) })
  })
  const out = Math.max(...dp)
  S(dp.indexOf(out), null, { line: 8, speaker: 'K', mood: 'happy', say: T(`dp 里最大的值。答案 = ${out}。`, `The largest dp value. Answer = ${out}.`) })
  return steps
}
