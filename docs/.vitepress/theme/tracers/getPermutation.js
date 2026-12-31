// Leetcode 60 · 排列序列
// 故事：座位表按字典序排成很多本册子，按页码直接翻到第 k 页。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def getPermutation(self, n: int, k: int) -> str:
        nums = [str(i) for i in range(1, n + 1)]
        k -= 1
        res = []
        for i in range(n, 0, -1):
            block = math.factorial(i - 1)
            idx, k = divmod(k, block)
            res.append(nums.pop(idx))
        return ''.join(res)
`

const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1))

export function trace({ n = 3, k = 1 } = {}) {
  n = Number(n); k = Number(k)
  if (!Number.isInteger(n) || n < 1 || n > 9 || !Number.isInteger(k) || k < 1 || k > fact(n)) return only([], T('n 取 1 到 9，k 取 1 到 n!。', 'Use n from 1 to 9 and k from 1 to n!.'))
  const nums = Array.from({ length: n }, (_, i) => String(i + 1))
  const { steps, snap } = makeRecorder(nums)
  const res = []
  const S = (o) => snap({ cells: [...nums], stack: { items: [...res], type: 'queue', label: T('已选', 'chosen') }, ...o, vars: [{ name: 'k', value: k }, ...(o.vars || [])] })
  S({ line: 3, speaker: 'K', say: T(`要在 ${n} 个数字的全部排列里找第 ${k} 个。`, `We want permutation number ${k} of ${n} digits.`) })
  k -= 1
  S({ line: [4, 5], speaker: 'K', say: T(`改成从 0 数起：k = ${k}。`, `Count from 0: k = ${k}.`) })
  for (let i = n; i > 0; i--) {
    const block = fact(i - 1)
    const idx = Math.floor(k / block)
    const rest = k % block
    S({ line: [7, 8], marks: { [idx]: 'probe' }, speaker: 'K', vars: [{ name: 'block', value: block }, { name: 'idx', value: idx }], say: T(`开头相同的排列每组 ${block} 个，k = ${k} 落在第 ${idx} 组（从 0 数），选 ${nums[idx]}。`, `Each leading digit covers ${block} permutations. k = ${k} falls in group ${idx}, so take ${nums[idx]}.`) })
    k = rest
    const d = nums.splice(idx, 1)[0]
    res.push(d)
    S({ line: 9, speaker: 'K', say: T(`${d} 放进答案，组内还要走 k = ${k}。`, `${d} goes into the answer. Offset inside the group: k = ${k}.`) })
  }
  S({ line: 10, speaker: 'K', mood: 'happy', say: T(`数字用完了。答案 = ${res.join('')}。`, `All digits used. Answer = ${res.join('')}.`) })
  return steps
}
