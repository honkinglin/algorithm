// Leetcode 496 · 下一个更大元素 I
// 故事：排队看身高：个子高的一来，前面比 TA 矮、还在等的人全都等到了答案。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def nextGreaterElement(self, nums1: List[int], nums2: List[int]) -> List[int]:
        greater = {}
        stack = []
        for x in nums2:
            while stack and stack[-1] < x:
                greater[stack.pop()] = x
            stack.append(x)
        return [greater.get(x, -1) for x in nums1]
`

export function trace({ nums1 = [], nums2 = [] } = {}) {
  if (!nums2.length || nums2.length > 10 || new Set(nums2).size !== nums2.length || nums1.some((x) => !nums2.includes(x)) || nums1.length > 8) return only(nums2, T('nums2 是最多 10 个不同的数，nums1 里的数都要出现在 nums2 里。', 'nums2 holds at most 10 distinct numbers, and every number of nums1 must appear in it.'))
  const { steps, snap } = makeRecorder(nums2)
  const greater = {}
  const st = []
  const S = (i, o) => snap({ right: i, stack: { items: [...st], label: T('等待中', 'waiting') }, vars: [{ name: 'greater', value: Object.entries(greater).map(([k, v]) => `${k}→${v}`).join(' ') || '-' }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('先在 nums2 里给每个数找「右边第一个更大的数」。还没等到的数放在栈里。', 'First find, for every number in nums2, the first larger number to its right. Those still waiting sit on a stack.') })
  nums2.forEach((x, i) => {
    while (st.length && st[st.length - 1] < x) {
      const y = st.pop()
      greater[y] = x
      S(i, { line: [6, 7], speaker: 'K', mood: 'happy', say: T(`${x} 比栈顶 ${y} 大：${y} 等到了，它的下一个更大元素是 ${x}。`, `${x} beats the top ${y}: the wait is over, and the next greater of ${y} is ${x}.`) })
    }
    st.push(x)
    S(i, { line: 8, speaker: 'K', say: T(`${x} 进栈，等更高的人。`, `Push ${x} to wait for someone taller.`) })
  })
  const out = JSON.stringify(nums1.map((x) => greater[x] ?? -1))
  S(null, { line: 9, speaker: 'K', mood: 'happy', say: T(`还留在栈里的数没有更大元素，记 -1。按 nums1 的顺序查表。答案 = ${out}。`, `Whatever remains has no greater element, so -1. Look each number of nums1 up. Answer = ${out}.`) })
  return steps
}
