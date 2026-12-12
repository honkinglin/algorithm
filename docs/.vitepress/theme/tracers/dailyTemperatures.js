// Leetcode 739 · 每日温度
// 故事：从最后一天往前看。栈里放着「后面还可能当答案的天」，比今天不热的天挡不了路，全部弹掉；栈顶就是下一个更热的天。
import { makeRecorder, only } from './_kit.js'
import { K } from './_stack.js'

export const code = `class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        n = len(temperatures)
        stack = []
        res = [0] * n
        for i in range(n - 1, -1, -1):
            current_temp = temperatures[i]
            while stack and temperatures[stack[-1]] <= current_temp:
                stack.pop()
            if stack:
                res[i] = stack[-1] - i
            stack.append(i)
        return res
`

export function trace({ temperatures = [] } = {}) {
  const cells = temperatures.map(String)
  if (!temperatures.length) return only(cells, '请输入至少一个温度。')
  if (temperatures.length > 10) return only(cells, '最多 10 天。')
  const n = temperatures.length
  const { steps, snap } = makeRecorder(cells)
  const st = [] // 下标
  const res = Array(n).fill(0)
  const V = () => [{ name: 'stack(下标)', value: `[${st.join(' ')}]` }, { name: 'res', value: `[${res.join(',')}]` }]
  const mk = (i) => { const m = {}; st.forEach((j) => { m[j] = 'add' }); m[i] = 'probe'; return m }
  const items = () => st.map((j) => temperatures[j])
  snap({ pointers: [], marks: {}, stack: { items: [], marks: {}, label: '栈（温度）' }, vars: V(), line: [3, 4, 5], speaker: 'K', say: '要找「每天之后第一个更热的天」，所以从最后一天往前看。栈里放着后面的天（下标），栈顶是最近的一天；图里绿色虚线圈出的就是栈里的天。' })
  for (let i = n - 1; i >= 0; i--) {
    const t = temperatures[i]
    const popped = []
    const keep = [...st]
    while (st.length && temperatures[st[st.length - 1]] <= t) popped.push(st.pop())
    if (popped.length) {
      const marks = {}
      popped.forEach((_, k) => { marks[keep.length - 1 - k] = 'drop' })
      snap({ pointers: K(i), marks: { ...Object.fromEntries(keep.map((j) => [j, 'add'])), ...Object.fromEntries(popped.map((j) => [j, 'drop'])), [i]: 'probe' }, stack: { items: keep.map((j) => temperatures[j]), marks, label: '栈（温度）' }, vars: V(), line: [6, 7, 8, 9], speaker: 'K', mood: 'surprised', say: `今天 ${t} 度。栈顶的 ${popped.map((j) => temperatures[j]).join('、')} 度都不比今天热，对今天以及更早的天来说，它们挡不了路（今天更近），全部弹掉。` })
    }
    let say
    if (st.length) {
      res[i] = st[st.length - 1] - i
      say = `栈顶是第 ${st[st.length - 1]} 天（${temperatures[st[st.length - 1]]} 度），比今天热。距离 ${st[st.length - 1]} - ${i} = ${res[i]} 天，res[${i}] = ${res[i]}。`
    } else say = '栈空了，后面再也没有比今天更热的天，res 保持 0。'
    st.push(i)
    snap({ pointers: K(i), marks: mk(i), stack: { items: items(), marks: { [st.length - 1]: 'add' }, label: '栈（温度）' }, vars: V(), line: st.length > 1 ? [6, 7, 8, 10, 11, 12] : [6, 7, 8, 10, 12], speaker: 'K', mood: res[i] ? 'happy' : 'calm', say: `${say}然后今天入栈。` })
  }
  snap({ pointers: [], marks: {}, stack: { items: items(), marks: {}, label: '栈（温度）' }, vars: V(), line: 13, speaker: 'K', mood: 'happy', say: `从后往前看完了。答案 = [${res.join(',')}]。` })
  return steps
}
