// Leetcode 503 · 下一个更大元素 II
// 故事：围成一圈找比自己高的人，队伍走两圈就够了。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def nextGreaterElements(self, nums: List[int]) -> List[int]:
        n = len(nums)
        ans = [-1] * n
        st = []
        for i in range(2 * n):
            x = nums[i % n]
            while st and nums[st[-1]] < x:
                ans[st.pop()] = x
            if i < n:
                st.append(i)
        return ans
`

export function trace({ nums = [] } = {}) {
  const a = (Array.isArray(nums) ? nums : String(nums).split(',')).map(Number)
  if (!a.length || a.length > 8 || a.some((v) => !Number.isInteger(v))) return only([], T('请输入 1 到 8 个整数。', 'Enter 1 to 8 integers.'))
  const n = a.length
  const { steps, snap } = makeRecorder(a)
  const ans = Array(n).fill(-1)
  const st = []
  const S = (o) => snap({ cells: a, stack: { items: st.map((i) => a[i]), marks: st.length ? { [st.length - 1]: 'probe' } : {}, label: T('还在等的人', 'still waiting') }, vars: [{ name: 'ans', value: ans.join(' ') }], ...o })
  S({ line: [4, 5], speaker: 'K', say: T('栈里放还没找到更大值的下标（图里显示对应的数）。答案先全填 -1。', 'The stack holds indexes still waiting (shown as their values). Answers start at -1.') })
  for (let i = 0; i < 2 * n; i++) {
    const j = i % n
    const x = a[j]
    const got = []
    while (st.length && a[st[st.length - 1]] < x) { const k = st.pop(); ans[k] = x; got.push(k) }
    if (i < n) st.push(i)
    const marks = { [j]: 'probe' }
    got.forEach((k) => { marks[k] = 'add' })
    const lap = i < n ? T('第一圈', 'Lap 1') : T('第二圈', 'Lap 2')
    S({ marks, line: got.length ? [8, 9] : i < n ? [10, 11] : 8, speaker: 'K', mood: got.length ? 'happy' : 'calm', say: T(`${lap}看到 ${x}：${got.length ? `下标 ${got.join('、')} 找到了更大的数。` : '没人能从它这里得到答案。'}${i < n ? '它自己入栈等待。' : '第二圈不再入栈。'}`, `${lap}, at ${x}: ${got.length ? `index ${got.join(', ')} found a greater value.` : 'nobody is answered by it.'} ${i < n ? 'It joins the stack.' : 'No pushes on lap 2.'}`) })
  }
  S({ line: 12, speaker: 'K', mood: 'happy', say: T(`还留在栈里的保持 -1。答案 = [${ans.join(',')}]。`, `Those left in the stack keep -1. Answer = [${ans.join(',')}].`) })
  return steps
}
