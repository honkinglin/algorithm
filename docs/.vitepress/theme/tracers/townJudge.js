// Leetcode 997 · 找到小镇的法官
// 故事：给每个人记分，信别人扣一分，被信任加一分。
import { makeRecorder, only } from './_kit.js'
import { toGrid } from './_cells.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def findJudge(self, n: int, trust: List[List[int]]) -> int:
        score = [0] * (n + 1)
        for a, b in trust:
            score[a] -= 1
            score[b] += 1
        for p in range(1, n + 1):
            if score[p] == n - 1:
                return p
        return -1
`

export function trace({ n = 0, trust = '' } = {}) {
  n = Number(n)
  const pairs = toGrid(trust)
  const ok = Number.isInteger(n) && n >= 1 && n <= 8 && pairs.length <= 14 && pairs.every((p) => p.length === 2 && p[0] !== p[1] && p.every((v) => v >= 1 && v <= n)) && new Set(pairs.map(String)).size === pairs.length
  if (!ok) return only([], T('n 为 1 到 8；trust 最多 14 对，如 1,3;2,3，不重复、不自己信自己。', 'n from 1 to 8; up to 14 distinct trust pairs such as 1,3;2,3, nobody trusting themself.'))
  const score = Array(n).fill(0)
  const { steps, snap } = makeRecorder([])
  const S = (marks, o) => snap({ cells: [], table: { cols: Array.from({ length: n }, (_, i) => i + 1), rows: [{ label: 'score', cells: [...score], marks }] }, ...o })
  S({}, { line: 3, speaker: 'K', say: T('列号是居民编号。法官不信任任何人，其他所有人都信任法官，所以法官得分正好是 n-1。', 'Columns are people. The judge trusts nobody and everyone else trusts the judge, so the judge scores exactly n-1.') })
  for (const [a, b] of pairs) {
    score[a - 1]--
    score[b - 1]++
    S({ [a - 1]: 'drop', [b - 1]: 'add' }, { line: [5, 6], speaker: 'K', say: T(`${a} 信任 ${b}：${a} 减 1，${b} 加 1。`, `${a} trusts ${b}: ${a} loses 1, ${b} gains 1.`) })
  }
  const p = score.findIndex((v) => v === n - 1)
  const ans = p < 0 ? -1 : p + 1
  S(p < 0 ? {} : { [p]: 'add' }, { line: p < 0 ? 10 : [8, 9], speaker: 'K', mood: p < 0 ? 'calm' : 'happy', say: T(`${p < 0 ? `没有人得到 ${n - 1} 分。` : `${ans} 号得了 ${n - 1} 分，就是法官。`}答案 = ${ans}。`, `${p < 0 ? `Nobody scores ${n - 1}.` : `Person ${ans} scores ${n - 1}: the judge.`} Answer = ${ans}.`) })
  return steps
}
