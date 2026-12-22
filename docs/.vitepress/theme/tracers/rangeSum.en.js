// (English narration)
// Leetcode 303 · Range Sum Query - Immutable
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
  if (!nums.length) return only(cells, 'Please enter at least one number.')
  const qs = pairUp(queries).slice(0, 4)
  if (!qs.length) return only(cells, 'Please enter queries, two numbers per group (left, right), e.g. 0,2,2,5.')
  if (qs.some(([l, r]) => !(l >= 0 && l <= r && r < nums.length))) return only(cells, `Every query needs 0 ≤ left ≤ right ≤ ${nums.length - 1}.`)
  const { steps, snap } = makeRecorder(cells)
  const pre = [0]
  const S = (o) => snap({ vars: [{ name: 'pre_sum', value: show(pre) }], ...o })

  S({ line: 3, say: 'Setup: start a “running ledger” pre_sum whose first entry is 0, meaning “nothing added yet”.' })
  const done = {}
  nums.forEach((x, i) => {
    const before = pre[pre.length - 1]
    pre.push(before + x)
    S({
      line: [4, 5], right: i, marks: { ...done, [i]: 'add' }, speaker: 'R',
      say: `At ${x}: total = ${before} + ${x} = ${before + x}; write it in the ledger.`,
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
      say: `Query [${l}, ${r}]: pre_sum[${r + 1}] − pre_sum[${l}] = ${pre[r + 1]} − ${pre[l]} = ${v}. No need to add one by one.`,
    })
  }
  S({ line: 7, say: `All queries are answered. Answer = ${show(ans)}.` })
  return steps
}
