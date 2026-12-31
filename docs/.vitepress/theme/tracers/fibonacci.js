// Leetcode 509 · 斐波那契数
// 故事：手里只拿最近两个数，往前走一步就换一次。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def fib(self, n: int) -> int:
        a, b = 0, 1
        for _ in range(n):
            a, b = b, a + b
        return a
`

export function trace({ n = 6 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 0 || n > 12) return only([], T('请输入 0 到 12 的整数。', 'Enter an integer from 0 to 12.'))
  const f = [0, 1]
  for (let i = 2; i <= n + 1; i++) f.push(f[i - 1] + f[i - 2])
  const cells = f.map(String)
  const { steps, snap } = makeRecorder(cells)
  const S = (k, o) => snap({ cells: cells.map((v, i) => (i <= k + 1 ? v : '?')), marks: { [k]: 'add', [k + 1]: 'probe' }, vars: [{ name: 'a', value: f[k] }, { name: 'b', value: f[k + 1] }], ...o })
  S(0, { line: 3, speaker: 'K', say: T('一开始 a=0，b=1。', 'Start with a=0 and b=1.') })
  for (let k = 1; k <= n; k++) S(k, { line: [4, 5], speaker: 'K', say: T(`第 ${k} 步：a 变成 ${f[k]}，b 变成 ${f[k - 1]} + ${f[k]} = ${f[k + 1]}。`, `Step ${k}: a becomes ${f[k]}, b becomes ${f[k - 1]} + ${f[k]} = ${f[k + 1]}.`) })
  S(n, { line: 6, speaker: 'K', mood: 'happy', say: T(`走了 ${n} 步。答案 = ${f[n]}。`, `After ${n} steps. Answer = ${f[n]}.`) })
  return steps
}
