// Leetcode 300 · 最长递增子序列
// 故事：每个数问前面比自己小的数：「你那条队伍多长？我接在最长的那条后面」。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def lengthOfLIS(self, nums: List[int]) -> int:
        f = [1] * len(nums)
        for i in range(len(nums)):
            for j in range(i):
                if nums[j] < nums[i]:
                    f[i] = max(f[i], f[j] + 1)
        return max(f)
`

export function trace({ nums = [] } = {}) {
  if (!nums.length) return only([], T('请输入至少一个数字。', 'Enter at least one number.'))
  if (nums.length > 10) return only([], T('最多 10 个数字。', 'At most 10 numbers.'))
  const n = nums.length
  const { steps, snap } = makeRecorder([])
  const f = Array(n).fill('')
  const table = (nm = {}, fm = {}, notes) => ({ rows: [{ label: 'nums', cells: [...nums], marks: nm }, { label: 'f', cells: [...f], marks: fm, notes }] })
  const S = (o) => snap({ cells: [], vars: [], ...o })
  const done = {}
  S({ table: table(), line: 3, say: T('f[i] =「以 nums[i] 结尾的最长递增子序列有多长」。子序列可以跳着选，但要保持原来的先后顺序。', 'f[i] = the length of the longest increasing subsequence ending at nums[i]. A subsequence may skip elements but keeps their order.') })
  for (let i = 0; i < n; i++) {
    const smaller = []
    for (let j = 0; j < i; j++) if (nums[j] < nums[i]) smaller.push(j)
    f[i] = 1 + Math.max(0, ...smaller.map((j) => f[j]))
    const from = smaller.find((j) => f[j] + 1 === f[i])
    const nm = { [i]: 'probe' }
    const fm = { ...done, [i]: 'probe' }
    for (const j of smaller) nm[j] = 'warn'
    if (from !== undefined) fm[from] = 'warn'
    S({
      table: table(nm, fm, from !== undefined ? { [from]: '+1' } : undefined), vars: [{ name: 'i', value: i }], line: smaller.length ? [4, 5, 6, 7] : [4, 5, 6], speaker: 'K', mood: smaller.length ? 'happy' : 'calm',
      say: smaller.length
        ? T(`${nums[i]} 前面比它小的有 ${smaller.map((j) => nums[j]).join('、')}（黄色）。接在最长的那条后面：${nums[from]} 那条长 ${f[from]}，所以 f[${i}] = ${f[i]}。`, `Smaller numbers before ${nums[i]}: ${smaller.map((j) => nums[j]).join(', ')} (yellow). Append to the longest of their chains: the one ending at ${nums[from]} has length ${f[from]}, so f[${i}] = ${f[i]}.`)
        : T(`${nums[i]} 前面没有比它小的数，只能自己开一条队：f[${i}] = 1。`, `Nothing before ${nums[i]} is smaller, so it starts its own chain: f[${i}] = 1.`),
    })
    done[i] = 'add'
  }
  const ans = Math.max(...f)
  const chain = []
  let want = ans
  let upper = Infinity
  for (let i = n - 1; i >= 0 && want > 0; i--) if (f[i] === want && nums[i] < upper) { chain.unshift(i); upper = nums[i]; want-- }
  S({ table: table(Object.fromEntries(chain.map((i) => [i, 'add'])), { [f.indexOf(ans)]: 'add' }), line: 8, speaker: 'K', mood: 'happy', say: T(`最长的队伍不一定在最后，要在整个 f 里取最大值。比如 ${chain.map((i) => nums[i]).join(' → ')}。答案 = ${ans}。`, `The longest chain need not end at the last element, so take the maximum over all of f, for example ${chain.map((i) => nums[i]).join(' → ')}. Answer = ${ans}.`) })
  return steps
}
