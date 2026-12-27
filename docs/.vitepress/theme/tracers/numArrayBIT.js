// Leetcode 307 · 区域和检索 - 数组可修改
// 故事：几层小组长各管一段的总和：改一个人只通知管到他的组长，求和只问几个组长。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { finalSay } from './_design.js'
import { T } from './_lang.js'

export const code = `class NumArray:
    def __init__(self, nums: List[int]):
        self.nums = [0] * len(nums)
        self.tree = [0] * (len(nums) + 1)
        for i, x in enumerate(nums):
            self.update(i, x)

    def update(self, index: int, val: int) -> None:
        delta = val - self.nums[index]
        self.nums[index] = val
        i = index + 1
        while i < len(self.tree):
            self.tree[i] += delta
            i += i & -i

    def prefix(self, i: int) -> int:
        s = 0
        while i:
            s += self.tree[i]
            i &= i - 1
        return s

    def sumRange(self, left: int, right: int) -> int:
        return self.prefix(right + 1) - self.prefix(left)
`

export function trace({ nums = [], ops = [] } = {}) {
  const Q = parseOps(ops, { u: 'update', s: 'sumRange' })
  const n = nums.length
  const bad = !n || n > 8 || !Q.length || Q.length > 6 || Q.some(([f, a, b]) => (f === 'update' ? !(a >= 0 && a < n && Number.isFinite(b)) : f === 'sumRange' ? !(a >= 0 && b >= a && b < n) : true))
  if (bad) return only(nums, T('nums 1 到 8 个数；操作写成 u下标,新值 或 s左,右（最多 6 个），如 s0,2;u1,2;s0,2。', 'nums has 1 to 8 numbers; write operations as uindex,value or sleft,right (at most 6), e.g. s0,2;u1,2;s0,2.'))
  const { steps, snap } = makeRecorder([])
  const a = [...nums]
  const tree = Array(n + 1).fill(0)
  const add = (i, d) => { const hit = []; for (let k = i + 1; k <= n; k += k & -k) { tree[k] += d; hit.push(k) } return hit }
  nums.forEach((x, i) => add(i, x))
  const table = (hot = [], at = null) => ({ cols: a.map((_, i) => i + 1), rows: [{ label: 'nums', cells: a.map(String), marks: at === null ? {} : { [at]: 'probe' } }, { label: 'tree', cells: tree.slice(1).map(String), marks: Object.fromEntries(hot.map((k) => [k - 1, 'add'])) }, { label: T('管几个', 'covers'), cells: a.map((_, i) => String((i + 1) & -(i + 1))), marks: {} }] })
  const S = (t, o) => snap({ cells: [], table: t, ...o })
  S(table(), { line: [3, 4, 5, 6], speaker: 'K', say: T('tree[i] 保存以第 i 个结尾、长度为 lowbit(i) 的一段之和（下标从 1 开始）。', 'tree[i] stores the sum of the lowbit(i) numbers ending at position i (1-based).') })
  const got = []
  const parts = (i) => { const ks = []; for (let k = i; k; k &= k - 1) ks.push(k); return ks }
  for (const [f, x, y] of Q) {
    if (f === 'update') {
      const d = y - a[x]
      a[x] = y
      const hit = add(x, d)
      got.push(null)
      S(table(hit, x), { line: [9, 10, 11, 12, 13, 14], speaker: 'K', say: T(`把下标 ${x} 改成 ${y}，差值 ${d}：只更新 tree 的第 ${hit.join('、')} 格。`, `Set index ${x} to ${y}, a change of ${d}: only tree cells ${hit.join(', ')} are updated.`) })
    } else {
      const hi = parts(y + 1)
      const lo = parts(x)
      const sum = (ks) => ks.reduce((s, k) => s + tree[k], 0)
      S(table(hi), { line: [18, 19, 20], speaker: 'K', say: T(`前 ${y + 1} 个的和：加 tree 第 ${hi.join('、')} 格，得 ${sum(hi)}。`, `Sum of the first ${y + 1}: add tree cells ${hi.join(', ')} to get ${sum(hi)}.`) })
      if (x) S(table(lo), { line: [18, 19, 20], speaker: 'K', say: T(`前 ${x} 个的和：加 tree 第 ${lo.join('、')} 格，得 ${sum(lo)}。`, `Sum of the first ${x}: add tree cells ${lo.join(', ')} to get ${sum(lo)}.`) })
      got.push(sum(hi) - sum(lo))
      S(table(), { line: 24, speaker: 'K', mood: 'happy', say: T(`区间 [${x}, ${y}] 的和 = ${sum(hi)} - ${sum(lo)} = ${sum(hi) - sum(lo)}。`, `Sum of [${x}, ${y}] = ${sum(hi)} - ${sum(lo)} = ${sum(hi) - sum(lo)}.`) })
    }
  }
  S(table(), { line: 24, speaker: 'K', mood: 'happy', say: finalSay(got) })
  return steps
}
