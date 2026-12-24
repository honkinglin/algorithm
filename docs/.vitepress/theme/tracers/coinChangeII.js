// Leetcode 518 · 零钱兑换 II
// 故事：凑钱有几种凑法：硬币一种一种地放进来，避免同一种组合换个顺序又数一次。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def change(self, amount: int, coins: List[int]) -> int:
        dp = [1] + [0] * amount
        for coin in coins:
            for x in range(coin, amount + 1):
                dp[x] += dp[x - coin]
        return dp[amount]
`

export function trace({ amount = 0, coins = [] } = {}) {
  if (amount < 0 || amount > 10 || !coins.length || coins.length > 4 || coins.some((c) => c < 1) || new Set(coins).size !== coins.length) return only([], T('amount 取 0 到 10，coins 是 1 到 4 个不同的正整数。', 'amount is 0 to 10 and coins holds 1 to 4 distinct positive values.'))
  const { steps, snap } = makeRecorder([])
  const dp = [1, ...Array(amount).fill(0)]
  const cols = dp.map((_, i) => i)
  const S = (hot, from, o) => snap({ cells: [], table: { cols, rows: [{ label: 'dp', cells: dp.map(String), marks: { ...(from === null ? {} : { [from]: 'warn' }), ...(hot === null ? {} : { [hot]: 'probe' }) } }] }, ...o })
  S(0, null, { line: 3, speaker: 'K', say: T('dp[x] 是凑出金额 x 的组合数。凑 0 元只有一种：什么都不拿。', 'dp[x] counts the combinations making amount x. There is one way to make 0: take nothing.') })
  for (const coin of coins) {
    S(null, null, { line: 4, speaker: 'K', say: T(`现在允许使用面值 ${coin} 的硬币。`, `Coins of value ${coin} are now allowed.`) })
    for (let x = coin; x <= amount; x++) {
      const add = dp[x - coin]
      dp[x] += add
      if (add) S(x, x - coin, { line: [5, 6], speaker: 'K', say: T(`凑 ${x}：最后放一枚 ${coin}，前面凑 ${x - coin} 有 ${add} 种，dp[${x}] = ${dp[x]}。`, `Make ${x} ending with a ${coin}: there are ${add} way${add === 1 ? '' : 's'} to make ${x - coin}, so dp[${x}] = ${dp[x]}.`) })
    }
  }
  S(amount, null, { line: 7, speaker: 'K', mood: 'happy', say: T(`所有硬币都放进来了。答案 = ${dp[amount]}。`, `All coins are in. Answer = ${dp[amount]}.`) })
  return steps
}
