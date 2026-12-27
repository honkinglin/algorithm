// Leetcode 96 · 不同的二叉搜索树
// 故事：每个数轮流当队长，左边的人和右边的人各自排队，两边的排法相乘。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def numTrees(self, n: int) -> int:
        dp = [0] * (n + 1)
        dp[0] = 1
        for size in range(1, n + 1):
            for root in range(1, size + 1):
                dp[size] += dp[root - 1] * dp[size - root]
        return dp[n]
`

export function trace({ n = 0 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 1 || n > 7) return only([], T('n 在 1 到 7 之间。', 'n must be between 1 and 7.'))
  const { steps, snap } = makeRecorder([])
  const dp = [1, ...Array(n).fill(null)]
  const S = (marks, o) => snap({ cells: [], table: { cols: dp.map((_, j) => j), rows: [{ label: 'dp', cells: dp.map((v) => (v === null ? '' : String(v))), marks }] }, ...o })
  S({ 0: 'add' }, { line: [3, 4], speaker: 'K', say: T('dp[k] 是 k 个节点能组成几种搜索树。空树算 1 种。', 'dp[k] is the number of search trees with k nodes. The empty tree counts as 1.') })
  for (let size = 1; size <= n; size++) {
    dp[size] = 0
    for (let root = 1; root <= size; root++) {
      const l = root - 1
      const r = size - root
      const add = dp[l] * dp[r]
      dp[size] += add
      const marks = { [size]: 'probe' }
      marks[l] = 'warn'
      marks[r] = 'warn'
      S(marks, { line: [6, 7], speaker: 'K', say: T(`${size} 个节点，选第 ${root} 小的当根：左边 ${l} 个有 ${dp[l]} 种，右边 ${r} 个有 ${dp[r]} 种，相乘得 ${add}，累计 ${dp[size]}。`, `${size} nodes with the ${root}th smallest as root: ${dp[l]} left trees (${l} nodes) times ${dp[r]} right trees (${r} nodes) is ${add}; total ${dp[size]}.`) })
    }
  }
  S({ [n]: 'add' }, { line: 8, speaker: 'K', mood: 'happy', say: T(`答案 = ${dp[n]}。`, `Answer = ${dp[n]}.`) })
  return steps
}
