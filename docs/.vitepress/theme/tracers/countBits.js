// Leetcode 338 · 比特位计数
// 故事：i 的二进制去掉最后一位就是 i>>1，它的 1 的个数早就数过了。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def countBits(self, n: int) -> List[int]:
        dp = [0] * (n + 1)
        for i in range(1, n + 1):
            dp[i] = dp[i >> 1] + (i & 1)
        return dp
`

export function trace({ n = 0 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 0 || n > 16) return only([], T('请输入 0 到 16 的整数。', 'Enter an integer from 0 to 16.'))
  const dp = Array(n + 1).fill(0)
  const shown = dp.map((_, i) => (i ? '?' : '0'))
  const { steps, snap } = makeRecorder(shown)
  const bin = (v) => v.toString(2)
  const S = (o) => snap({ cells: [...shown], ...o })
  S({ marks: { 0: 'add' }, line: 3, speaker: 'K', say: T('下标是数字，格子里填它二进制中 1 的个数。0 没有 1。', 'Each index is a number; its cell holds the count of 1 bits. 0 has none.') })
  for (let i = 1; i <= n; i++) {
    const h = i >> 1
    dp[i] = dp[h] + (i & 1)
    shown[i] = String(dp[i])
    S({ marks: { [h]: 'probe', [i]: 'add' }, vars: [{ name: T('二进制', 'binary'), value: `${i} = ${bin(i)}` }], line: 5, speaker: 'K', say: T(`${bin(i)} 去掉末位是 ${bin(h)}（即 ${h}，有 ${dp[h]} 个 1），末位是 ${i & 1}，所以 dp[${i}] = ${dp[i]}。`, `${bin(i)} without its last bit is ${bin(h)} (that is ${h}, with ${dp[h]} ones); the last bit is ${i & 1}, so dp[${i}] = ${dp[i]}.`) })
  }
  S({ line: 6, speaker: 'K', mood: 'happy', say: T(`每个数只算一次。答案 = [${dp.join(',')}]。`, `Each number is computed once. Answer = [${dp.join(',')}].`) })
  return steps
}
