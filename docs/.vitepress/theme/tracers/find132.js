// Leetcode 456 · 132 模式
// 故事：从右往左走，栈里挑大的当「3」，被它挤出来的就是最好的「2」。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def find132pattern(self, nums: List[int]) -> bool:
        st = []
        two = -inf
        for x in reversed(nums):
            if x < two:
                return True
            while st and st[-1] < x:
                two = st.pop()
            st.append(x)
        return False
`

export function trace({ nums = [] } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a.length || a.length > 10 || a.some((v) => !Number.isInteger(v))) return only([], T('请输入 1 到 10 个整数。', 'Enter 1 to 10 integers.'))
  const { steps, snap } = makeRecorder(a)
  const st = []
  let two = -Infinity
  const S = (marks, o) => snap({ cells: a, marks, stack: { items: [...st], marks: st.length ? { [st.length - 1]: 'probe' } : {}, label: T('候选的 3', 'candidates for 3') }, vars: [{ name: T('two（中间值）', 'two (the 2)'), value: two === -Infinity ? '-∞' : two }], ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('要找 i<j<k 且 nums[i] < nums[k] < nums[j]。从右往左扫，two 记录能当「2」的最大值。', 'We need i<j<k with nums[i] < nums[k] < nums[j]. Scan right to left; two is the best value usable as the 2.') })
  for (let i = a.length - 1; i >= 0; i--) {
    const x = a[i]
    if (x < two) {
      S({ [i]: 'add' }, { line: [6, 7], speaker: 'K', mood: 'happy', say: T(`${x} 小于 two = ${two}：它就是「1」，132 模式成立。答案 = true。`, `${x} is below two = ${two}: it is the 1, so the pattern exists. Answer = true.`) })
      return steps
    }
    const popped = []
    while (st.length && st[st.length - 1] < x) { two = st.pop(); popped.push(two) }
    st.push(x)
    S({ [i]: 'probe' }, { line: popped.length ? [8, 9, 10] : [8, 10], speaker: 'K', say: popped.length ? T(`${x} 比栈顶大，弹出 ${popped.join('、')}，two = ${two}；${x} 当「3」入栈。`, `${x} beats the top: pop ${popped.join(', ')}, two = ${two}; push ${x} as the 3.`) : T(`${x} 弹不出任何数，直接入栈。`, `${x} pops nothing; just push it.`) })
  }
  S({}, { line: 11, speaker: 'K', say: T('扫完也没找到「1」。答案 = false。', 'No 1 was ever found. Answer = false.') })
  return steps
}
