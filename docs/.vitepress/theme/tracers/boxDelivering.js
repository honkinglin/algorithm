// Leetcode 1687 · 从仓库到码头运输箱子
// 故事：一车拉连续的几个箱子：换一次码头多跑一趟，再加出发和返回两趟。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def boxDelivering(self, boxes: List[List[int]], portsCount: int, maxBoxes: int, maxWeight: int) -> int:
        n = len(boxes)
        dp = [0] * (n + 1)
        j = diff = weight = 0
        for i in range(1, n + 1):
            weight += boxes[i - 1][1]
            if i > 1 and boxes[i - 1][0] != boxes[i - 2][0]:
                diff += 1
            while i - j > maxBoxes or weight > maxWeight or (i - j > 1 and dp[j] == dp[j + 1]):
                weight -= boxes[j][1]
                if boxes[j][0] != boxes[j + 1][0]:
                    diff -= 1
                j += 1
            dp[i] = dp[j] + diff + 2
        return dp[n]
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[;；]/).map((r) => (r.match(/\d+/g) || []).map(Number)).filter((r) => r.length))

export function trace({ boxes = [], portsCount = 1, maxBoxes = 1, maxWeight = 1 } = {}) {
  const B = parse(boxes)
  if (!B.length || B.length > 8 || maxBoxes < 1 || B.some((b) => b.length !== 2 || b[0] < 1 || b[1] < 1 || b[1] > maxWeight || b[0] > portsCount)) return only([], T('boxes 写成 码头,重量;码头,重量（最多 8 个），码头不超过 portsCount，单个重量不超过 maxWeight。', 'Write boxes as port,weight;port,weight (at most 8), ports within portsCount and each weight within maxWeight.'))
  const n = B.length
  const { steps, snap } = makeRecorder([])
  const dp = [0]
  let j = 0
  let diff = 0
  let weight = 0
  const cols = Array.from({ length: n }, (_, i) => i + 1)
  const S = (i, o) => {
    const mk = i ? Object.fromEntries(cols.map((c, x) => [x, x >= j && x < i ? 'add' : null]).filter((e) => e[1])) : {}
    snap({ cells: [], table: { cols, rows: [{ label: T('码头', 'port'), cells: B.map((b) => String(b[0])), marks: mk }, { label: T('重量', 'weight'), cells: B.map((b) => String(b[1])), marks: mk }, { label: 'dp', cells: cols.map((c) => (dp[c] === undefined ? '' : String(dp[c]))), marks: i ? { [i - 1]: 'probe' } : {} }] }, vars: [{ name: 'diff', value: diff }, { name: 'weight', value: weight }], ...o })
  }
  S(0, { line: [3, 4, 5], speaker: 'K', say: T(`dp[i] 是运完前 i 个箱子最少的行程数。绿色是最后这一车装的箱子，最多 ${maxBoxes} 个、总重 ${maxWeight}。`, `dp[i] is the fewest trips for the first i boxes. Green marks the last load: at most ${maxBoxes} boxes and weight ${maxWeight}.`) })
  for (let i = 1; i <= n; i++) {
    weight += B[i - 1][1]
    if (i > 1 && B[i - 1][0] !== B[i - 2][0]) diff++
    const from = j
    while (i - j > maxBoxes || weight > maxWeight || (i - j > 1 && dp[j] === dp[j + 1])) {
      weight -= B[j][1]
      if (B[j][0] !== B[j + 1][0]) diff--
      j++
    }
    dp[i] = dp[j] + diff + 2
    S(i, { line: j > from ? [10, 11, 12, 13, 14, 15] : [6, 7, 8, 9, 15], speaker: 'K', say: T(`箱子 ${i}：最后一车装第 ${j + 1} 到 ${i} 个，换码头 ${diff} 次，dp = ${dp[j]} + ${diff} + 2 = ${dp[i]}。`, `Box ${i}: the last load is boxes ${j + 1} to ${i} with ${diff} port change${diff === 1 ? '' : 's'}: dp = ${dp[j]} + ${diff} + 2 = ${dp[i]}.`) })
  }
  S(n, { line: 16, speaker: 'K', mood: 'happy', say: T(`最后一格就是结果。答案 = ${dp[n]}。`, `The last cell is the result. Answer = ${dp[n]}.`) })
  return steps
}
