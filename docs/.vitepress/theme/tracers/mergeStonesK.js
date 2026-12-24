// Leetcode 1000 · 合并石头的最低成本
// 故事：每次只能把相邻的 k 堆并成一堆，付的钱是这些石头的总数。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def mergeStones(self, stones: List[int], k: int) -> int:
        n = len(stones)
        if (n - 1) % (k - 1):
            return -1
        pre = [0]
        for x in stones:
            pre.append(pre[-1] + x)
        dp = [[0] * n for _ in range(n)]
        for length in range(k, n + 1):
            for i in range(n - length + 1):
                j = i + length - 1
                dp[i][j] = min(dp[i][m] + dp[m + 1][j] for m in range(i, j, k - 1))
                if (length - 1) % (k - 1) == 0:
                    dp[i][j] += pre[j + 1] - pre[i]
        return dp[0][n - 1]
`

export function trace({ stones = [], k = 2 } = {}) {
  const n = stones.length
  if (!n || n > 6 || k < 2 || k > 6 || stones.some((x) => x < 1)) return only([], T('stones 是 1 到 6 个正整数，k 在 2 到 6 之间。', 'stones holds 1 to 6 positive integers and k is between 2 and 6.'))
  const { steps, snap } = makeRecorder(stones)
  if ((n - 1) % (k - 1)) {
    snap({ line: [4, 5], speaker: 'K', mood: 'surprised', say: T(`每合并一次少 ${k - 1} 堆，从 ${n} 堆没法正好减到 1 堆。答案 = -1。`, `Each merge removes ${k - 1} pile${k === 2 ? '' : 's'}, so ${n} piles can never become exactly one. Answer = -1.`) })
    return steps
  }
  const pre = [0]
  stones.forEach((x) => pre.push(pre[pre.length - 1] + x))
  const dp = Array.from({ length: n }, () => Array(n).fill(null))
  const S = (ci, cj, o) => snap({ window: ci === null ? null : [ci, cj], table: { cols: stones.map((_, j) => j), rows: dp.map((r, i) => ({ label: String(i), cells: r.map((v, j) => (j < i ? '-' : j - i < k - 1 ? '0' : v === null ? '' : String(v))), marks: ci === i ? { [cj]: 'probe' } : {} })) }, ...o })
  S(null, null, { line: [6, 7, 8, 9], speaker: 'K', say: T(`dp[i][j]：把第 i 到 j 堆尽量合并的最少花费。不足 ${k} 堆时什么都做不了，花费 0。`, `dp[i][j] is the least cost to merge piles i..j as far as possible. With fewer than ${k} piles nothing can be done, cost 0.`) })
  for (let len = k; len <= n; len++) {
    for (let i = 0; i + len <= n; i++) {
      const j = i + len - 1
      let best = Infinity
      for (let m = i; m < j; m += k - 1) best = Math.min(best, (dp[i][m] ?? 0) + (dp[m + 1][j] ?? 0))
      const full = (len - 1) % (k - 1) === 0
      dp[i][j] = best + (full ? pre[j + 1] - pre[i] : 0)
      S(i, j, { line: full ? [13, 14, 15] : [13], speaker: 'K', say: full ? T(`区间 ${i}..${j}：左右两部分最省 ${best}，这段能并成一堆，再付总数 ${pre[j + 1] - pre[i]}，共 ${dp[i][j]}。`, `Range ${i}..${j}: the best split costs ${best}; this range can become one pile, so add its total ${pre[j + 1] - pre[i]} for ${dp[i][j]}.`) : T(`区间 ${i}..${j}：暂时并不成一堆，只记最省的拆分 ${best}。`, `Range ${i}..${j}: it cannot yet be one pile, so just keep the best split, ${best}.`) })
    }
  }
  const out = dp[0][n - 1] ?? 0
  S(n === 1 ? null : 0, n - 1, { line: 16, speaker: 'K', mood: 'happy', say: T(`整个区间的值就是结果。答案 = ${out}。`, `The value for the whole range is the result. Answer = ${out}.`) })
  return steps
}
