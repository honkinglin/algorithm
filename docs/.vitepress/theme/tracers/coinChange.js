// Leetcode 322 · 零钱兑换
// 故事：凑出金额 i 的最少硬币数 = 试每种硬币：先凑出 i - 硬币面值，再加 1 枚这种硬币，取最少的。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        f = [inf] * (amount + 1)
        f[0] = 0
        for c in range(1, amount + 1):
            for x in coins:
                if c >= x:
                    f[c] = min(f[c], f[c - x] + 1)
        return f[amount] if f[amount] < inf else -1
`

export function trace({ coins = [], amount = 0 } = {}) {
  const cs = [...new Set(coins)].filter((x) => x > 0)
  if (!cs.length) return only([], '请输入至少一种面额大于 0 的硬币。')
  if (!Number.isInteger(amount) || amount < 0) return only([], '总金额 amount 要大于等于 0。')
  if (amount > 14) return only([], 'amount 最多 14。')
  const INF = Infinity
  const f = Array(amount + 1).fill('')
  f[0] = 0
  const show = () => f.map((v) => (v === INF ? '∞' : v))
  const { steps, snap } = makeRecorder([])
  const T = (marks, notes) => ({ cols: Array.from({ length: amount + 1 }, (_, i) => i), rows: [{ label: 'f', cells: show(), marks, notes }] })
  const done = { 0: 'add' }
  snap({ cells: [], table: T(done, {}), vars: [{ name: 'coins', value: cs.join(',') }], line: [3, 4], speaker: 'K', say: `f[c] 表示「凑出金额 c 最少要几枚硬币」。凑出 0 元不需要硬币：f[0] = 0。其余先当作「凑不出」（∞），一格一格往后算。` })
  for (let c = 1; c <= amount; c++) {
    let best = INF
    const parts = []
    const marks = { ...done, [c]: 'probe' }
    const notes = {}
    for (const x of cs) {
      if (c < x) { parts.push(`${x} 元太大放不下`); continue }
      const prev = f[c - x]
      marks[c - x] = 'warn'
      if (prev === INF) { parts.push(`用 ${x} 元：f[${c - x}] 凑不出`); notes[c - x] = '凑不出'; continue }
      parts.push(`用 ${x} 元：f[${c - x}] + 1 = ${prev + 1}`)
      notes[c - x] = `+1(${x}元)`
      best = Math.min(best, prev + 1)
    }
    f[c] = best
    snap({ cells: [], table: T(marks, notes), vars: [{ name: 'c', value: c }], line: [5, 6, 7, 8], speaker: 'K', mood: best === INF ? 'surprised' : 'happy', say: `凑 ${c} 元：${parts.join('；')}。${best === INF ? '每种硬币都走不通，f[' + c + '] 仍然是 ∞。' : `取最少的：f[${c}] = ${best}。`}` })
    done[c] = best === INF ? 'drop' : 'add'
  }
  const r = f[amount] === INF ? -1 : f[amount]
  snap({ cells: [], table: T({ ...done, [amount]: r === -1 ? 'conflict' : 'add' }, {}), vars: [], line: [9], speaker: 'K', mood: r === -1 ? 'surprised' : 'happy', say: r === -1 ? `f[${amount}] 还是 ∞，凑不出。答案 = -1。` : `f[${amount}] = ${r}，就是答案。答案 = ${r}。` })
  return steps
}
