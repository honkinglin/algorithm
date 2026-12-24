// Leetcode 887 · 鸡蛋掉落
// 故事：反过来问：有 k 个蛋、只能扔 m 次，最多能查清多少层楼？
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def superEggDrop(self, k: int, n: int) -> int:
        dp = [0] * (k + 1)
        moves = 0
        while dp[k] < n:
            moves += 1
            for e in range(k, 0, -1):
                dp[e] += dp[e - 1] + 1
        return moves
`

export function trace({ k = 1, n = 1 } = {}) {
  if (k < 1 || k > 5 || n < 1 || n > 100 || (k === 1 && n > 30)) return only([], T('k 取 1 到 5，n 取 1 到 100（只有 1 个蛋时 n 最多 30）。', 'k is 1 to 5 and n is 1 to 100 (at most 30 with a single egg).'))
  const { steps, snap } = makeRecorder([])
  const dp = Array(k + 1).fill(0)
  let moves = 0
  const S = (o) => snap({ cells: [], table: { cols: dp.map((_, e) => T(`${e}蛋`, `${e} egg`)), rows: [{ label: T('楼层数', 'floors'), cells: dp.map(String), marks: { [k]: 'probe' } }] }, vars: [{ name: 'moves', value: moves }, { name: 'n', value: n }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('dp[e] = 有 e 个蛋、当前次数下最多能确定多少层。0 次什么都查不了。', 'dp[e] is how many floors e eggs can settle with the current number of drops. With 0 drops, none.') })
  while (dp[k] < n) {
    moves++
    for (let e = k; e > 0; e--) dp[e] += dp[e - 1] + 1
    const brief = moves > 30
    if (!brief) S({ line: [6, 7, 8], speaker: 'K', say: T(`第 ${moves} 次：扔下去，碎了查下面（少一个蛋），没碎查上面，加上这一层。${k} 个蛋现在能覆盖 ${dp[k]} 层。`, `Drop ${moves}: if it breaks, check below with one egg fewer; if not, check above; plus this floor. ${k} egg${k === 1 ? '' : 's'} now cover ${dp[k]} floors.`) })
  }
  S({ line: 9, speaker: 'K', mood: 'happy', say: T(`覆盖到 ${dp[k]} 层，够 ${n} 层了。答案 = ${moves}。`, `We now cover ${dp[k]} floors, enough for ${n}. Answer = ${moves}.`) })
  return steps
}
