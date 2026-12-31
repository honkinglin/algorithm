// Leetcode 441 · 排列硬币
// 故事：第 k 级台阶要放 k 枚硬币，猜最多能铺几级。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def arrangeCoins(self, n: int) -> int:
        l, r = 0, n
        while l < r:
            mid = (l + r + 1) // 2
            if mid * (mid + 1) // 2 <= n:
                l = mid
            else:
                r = mid - 1
        return l
`

export function trace({ n = 8 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 1 || n > 20) return only([], T('请输入 1 到 20 的整数。', 'Enter an integer from 1 to 20.'))
  const cells = Array.from({ length: n + 1 }, (_, i) => String(i))
  const { steps, snap } = makeRecorder(cells)
  let l = 0
  let r = n
  const S = (o) => snap({ cells, left: l, right: r, window: [l, r], ...o })
  S({ line: 3, speaker: 'K', say: T(`${n} 枚硬币，完整台阶数在 0 到 ${n} 之间。`, `With ${n} coins, the number of full steps is between 0 and ${n}.`) })
  while (l < r) {
    const mid = (l + r + 1) >> 1
    const need = (mid * (mid + 1)) / 2
    const ok = need <= n
    S({ line: [5, 6], marks: { [mid]: ok ? 'add' : 'conflict' }, vars: [{ name: 'mid', value: mid }], speaker: 'K', say: T(`${mid} 级需要 ${need} 枚，${ok ? '够用' : '不够'}。`, `${mid} steps need ${need} coins: ${ok ? 'enough' : 'too many'}.`) })
    if (ok) l = mid
    else r = mid - 1
    S({ line: ok ? 7 : 9, speaker: ok ? 'L' : 'R', say: ok ? T(`至少能铺 ${mid} 级，小L 跳过来。`, `At least ${mid} steps fit: L jumps here.`) : T(`${mid} 级铺不满，小R 退到 ${r}。`, `${mid} steps do not fit: R moves to ${r}.`) })
  }
  S({ line: 10, marks: { [l]: 'add' }, speaker: 'K', mood: 'happy', say: T(`两人相遇。答案 = ${l}。`, `They meet. Answer = ${l}.`) })
  return steps
}
