// Leetcode 303 · 区域和检索 - 数组不可变
// 故事：查账本。先花一次工夫算出「截至每一天的累计总额」pre_sum，以后任何一段的和 = 终点累计 − 起点前一天累计。
import { makeRecorder, only } from './_kit.js'

export const code = `class NumArray:
    def __init__(self, nums: List[int]):
        self.pre_sum = [0]
        for num in nums:
            self.pre_sum.append(self.pre_sum[-1] + num)

    def sumRange(self, left: int, right: int) -> int:
        return self.pre_sum[right + 1] - self.pre_sum[left]
`

const show = (a) => `[${a.join(',')}]`
export const pairUp = (q) => {
  if (!Array.isArray(q)) return []
  if (q.length && Array.isArray(q[0])) return q
  const out = []
  for (let i = 0; i + 1 < q.length; i += 2) out.push([q[i], q[i + 1]])
  return out
}

export function trace({ nums = [], queries = [] } = {}) {
  const cells = nums.map(String)
  if (!nums.length) return only(cells, '请输入至少一个数字。')
  const qs = pairUp(queries).slice(0, 4)
  if (!qs.length) return only(cells, '请输入查询，每两个数是一组 left, right，例如 0,2,2,5。')
  if (qs.some(([l, r]) => !(l >= 0 && l <= r && r < nums.length))) return only(cells, `每个查询要满足 0 ≤ left ≤ right ≤ ${nums.length - 1}。`)
  const { steps, snap } = makeRecorder(cells)
  const pre = [0]
  const S = (o) => snap({ vars: [{ name: 'pre_sum', value: show(pre) }], ...o })

  S({ line: 3, say: '准备：先建一本「累计账」pre_sum，第一项是 0，表示「一个数都没加」。' })
  const done = {}
  nums.forEach((x, i) => {
    const before = pre[pre.length - 1]
    pre.push(before + x)
    S({
      line: [4, 5], right: i, marks: { ...done, [i]: 'add' }, speaker: 'R',
      say: `走到 ${x}：累计 = ${before} + ${x} = ${before + x}，记到账本里。`,
    })
    done[i] = 'drop'
  })
  const ans = []
  for (const [l, r] of qs) {
    const v = pre[r + 1] - pre[l]
    ans.push(v)
    const m = {}
    for (let i = l; i <= r; i++) m[i] = 'add'
    S({
      line: 7, window: [l, r], left: l, right: r, marks: m, speaker: 'L', mood: 'happy', moodL: 'happy',
      say: `查询 [${l}, ${r}]：pre_sum[${r + 1}] − pre_sum[${l}] = ${pre[r + 1]} − ${pre[l]} = ${v}。不用再一个个加。`,
    })
  }
  S({ line: 7, say: `所有查询都答完了，答案 = ${show(ans)}。` })
  return steps
}
