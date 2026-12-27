// Leetcode 264 · 丑数 II
// 故事：三个售货员分别卖「旧数×2」「×3」「×5」，每次买最便宜的那个。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def nthUglyNumber(self, n: int) -> int:
        ugly = [1]
        i2 = i3 = i5 = 0
        while len(ugly) < n:
            x = min(ugly[i2] * 2, ugly[i3] * 3, ugly[i5] * 5)
            ugly.append(x)
            if x == ugly[i2] * 2:
                i2 += 1
            if x == ugly[i3] * 3:
                i3 += 1
            if x == ugly[i5] * 5:
                i5 += 1
        return ugly[-1]
`

export function trace({ n = 0 } = {}) {
  n = Number(n)
  if (!Number.isInteger(n) || n < 1 || n > 15) return only([], T('n 在 1 到 15 之间。', 'n must be between 1 and 15.'))
  const { steps, snap } = makeRecorder([])
  const ugly = [1]
  const idx = [0, 0, 0]
  const mul = [2, 3, 5]
  const S = (o) => {
    const cells = ugly.map(String)
    const row = (k) => ({ label: `i${mul[k]}`, cells: cells.map((_, j) => (j === idx[k] ? `×${mul[k]}` : '·')), marks: { [idx[k]]: 'warn' } })
    snap({ cells: [], table: { cols: cells.map((_, j) => j), rows: [{ label: 'ugly', cells, marks: { [cells.length - 1]: 'add' } }, row(0), row(1), row(2)] }, ...o })
  }
  S({ line: [3, 4], speaker: 'K', say: T('第一个丑数是 1。三个指针都指向它。', 'The first ugly number is 1, and all three pointers point at it.') })
  while (ugly.length < n) {
    const c = mul.map((m, k) => ugly[idx[k]] * m)
    const x = Math.min(...c)
    ugly.push(x)
    const used = []
    c.forEach((v, k) => { if (v === x) { idx[k]++; used.push(mul[k]) } })
    S({ line: [6, 7, 8, 10, 12], speaker: 'K', say: T(`三个候选是 ${c.join('、')}，最小的 ${x} 入队，×${used.join('、×')} 的指针前进。`, `The candidates are ${c.join(', ')}; append the smallest, ${x}, and advance the ×${used.join(', ×')} pointer.`) })
  }
  S({ line: 14, speaker: 'K', mood: 'happy', say: T(`第 ${n} 个丑数找到了。答案 = ${ugly[n - 1]}。`, `Found ugly number ${n}. Answer = ${ugly[n - 1]}.`) })
  return steps
}
