// Leetcode 402 · 移掉 K 位数字
// 故事：高个子让位：新来的数字更小，就把前面更大的请走（只要还有名额）。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def removeKdigits(self, num: str, k: int) -> str:
        stack = []
        for d in num:
            while k and stack and stack[-1] > d:
                stack.pop()
                k -= 1
            stack.append(d)
        if k:
            stack = stack[:-k]
        return ''.join(stack).lstrip('0') or '0'
`

export function trace({ num = '', k = 0 } = {}) {
  const cells = String(num).split('')
  if (!/^\d{1,12}$/.test(String(num)) || k < 0 || k > cells.length) return only(cells, T('num 是最多 12 位数字，k 不能超过位数。', 'num is at most 12 digits, and k cannot exceed its length.'))
  const { steps, snap } = makeRecorder(cells)
  let left = k
  const st = []
  const S = (i, o) => snap({ right: i, stack: { items: st.map((j) => cells[j]), label: T('结果栈', 'result') }, vars: [{ name: 'k', value: left }], marks: Object.fromEntries(st.map((j) => [j, 'add'])), ...o })
  S(null, { line: 3, speaker: 'K', say: T(`要删掉 ${k} 位让数字最小。越靠前的位越重要，所以让小数字尽量往前站。`, `Remove ${k} digit${k === 1 ? '' : 's'} to make the smallest number. Earlier places matter most, so small digits should move forward.`) })
  cells.forEach((d, i) => {
    while (left && st.length && cells[st[st.length - 1]] > d) {
      const j = st.pop()
      left--
      S(i, { line: [5, 6, 7], speaker: 'K', mood: 'surprised', say: T(`${d} 比栈顶 ${cells[j]} 小，删掉 ${cells[j]}，还能删 ${left} 位。`, `${d} is smaller than the top ${cells[j]}: remove ${cells[j]}, ${left} removal${left === 1 ? '' : 's'} left.`) })
    }
    st.push(i)
    S(i, { line: 8, speaker: 'K', say: T(`${d} 进栈。`, `Push ${d}.`) })
  })
  if (left) {
    const gone = st.splice(st.length - left).map((j) => cells[j])
    S(null, { line: [9, 10], speaker: 'K', say: T(`名额还剩 ${left} 个，栈里是从小到大的，删末尾的 ${gone.join('、')}。`, `${left} removal${left === 1 ? '' : 's'} remain; the stack is non-decreasing, so drop ${gone.join(', ')} from the end.`) })
  }
  const out = st.map((j) => cells[j]).join('').replace(/^0+/, '') || '0'
  S(null, { line: 11, speaker: 'K', mood: 'happy', say: T(`去掉开头多余的 0（空了就写 0）。答案 = ${out}。`, `Strip leading zeros, writing 0 if nothing is left. Answer = ${out}.`) })
  return steps
}
