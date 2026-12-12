// Leetcode 394 · 字符串解码
// 故事：拆包裹。遇到 ] 就往回翻：先找到 [ 里面的字，再找前面的数字，复印那么多份，放回栈顶。
import { makeRecorder, only } from './_kit.js'
import { K } from './_stack.js'

export const code = `class Solution:
    def decodeString(self, s: str) -> str:
        stack = []
        for char in s:
            if char != ']':
                stack.append(char)
            else:
                decoded_str = ''
                while stack and stack[-1] != '[':
                    decoded_str = stack.pop() + decoded_str
                stack.pop()
                k = ''
                while stack and stack[-1].isdigit():
                    k = stack.pop() + k
                stack.append(int(k) * decoded_str)
        return ''.join(stack)
`

// 检查是否是合法的编码串：k[...]，k 是正整数，里面至少有一个字母
function valid(s) {
  let i = 0
  const seq = (depth) => {
    let n = 0
    while (i < s.length && s[i] !== ']') {
      if (/[a-z]/.test(s[i])) { i++; n++ } else if (/\d/.test(s[i])) {
        let d = ''
        while (/\d/.test(s[i] || '')) d += s[i++]
        if (Number(d) < 1 || s[i] !== '[') return false
        i++
        if (!seq(depth + 1) || s[i] !== ']') return false
        i++
        n++
      } else return false
    }
    return n > 0
  }
  return seq(0) && i === s.length
}
const decode = (s) => {
  const st = []
  for (const ch of s) {
    if (ch !== ']') { st.push(ch); continue }
    let t = ''
    while (st[st.length - 1] !== '[') t = st.pop() + t
    st.pop()
    let k = ''
    while (st.length && /^\d+$/.test(st[st.length - 1])) k = st.pop() + k
    st.push(t.repeat(Number(k)))
  }
  return st.join('')
}

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入编码串，例如 3[a2[c]]。')
  if (cells.length > 14) return only(cells, "最多 14 个字符。")
  if (!/^[a-z0-9[\]]+$/.test(s) || !valid(s)) return only(cells, '要写成 数字[字母] 的形式，例如 2[abc]3[cd]ef；数字后面必须跟 [，括号里至少有一个字母。')
  if (decode(s).length > 40) return only(cells, '展开后太长了，换个短一点的。')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: `[${st.map((x) => `'${x}'`).join(' ')}]` }, ...(o.extra || [])], ...o })
  const mk = (i) => ({ [i]: 'probe' })
  S(null, { marks: {}, stack: { items: [], marks: {} }, line: 3, speaker: 'K', say: '准备一个空栈。除了 ] 以外，什么都先放进栈里；遇到 ] 才开始拆包裹。' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (c !== ']') {
      st.push(c)
      S(i, { marks: mk(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: [4, 5, 6], speaker: 'K', say: `${c} 不是 ]，直接放到栈顶。` })
      continue
    }
    // 1. 取出括号里的字
    let j = st.length - 1
    let inner = ''
    while (st[j] !== '[') { inner = st[j] + inner; j-- }
    const open = j
    const m1 = {}
    for (let t = open; t < st.length; t++) m1[t] = 'probe'
    S(i, { marks: mk(i), stack: { items: [...st], marks: m1 }, line: [4, 5, 7, 8, 9, 10, 11], speaker: 'K', mood: 'surprised', extra: [{ name: 'decoded_str', value: `'${inner}'` }], say: `遇到 ]！往回翻：从栈顶一直取到 [，拼出括号里的字 decoded_str = ${inner}，再把 [ 也丢掉。` })
    st.length = open
    // 2. 取出前面的数字
    let k = ''
    let p = st.length - 1
    while (p >= 0 && /^\d+$/.test(st[p])) { k = st[p] + k; p-- }
    const m2 = {}
    for (let t = p + 1; t < st.length; t++) m2[t] = 'probe'
    S(i, { marks: mk(i), stack: { items: [...st], marks: m2 }, line: [12, 13, 14], speaker: 'K', extra: [{ name: 'decoded_str', value: `'${inner}'` }, { name: 'k', value: `'${k}'` }], say: `接着往前取数字：k = ${k}，就是括号里的字要重复的次数。` })
    st.length = p + 1
    const rep = inner.repeat(Number(k))
    st.push(rep)
    S(i, { marks: mk(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: 15, speaker: 'K', mood: 'happy', extra: [{ name: 'decoded_str', value: `'${inner}'` }, { name: 'k', value: `'${k}'` }], say: `把 ${inner} 重复 ${k} 次得到 ${rep}，整个放回栈顶。${rep} 已经是展开好的一块了，外层括号再来拆时它就是普通的字。` })
  }
  S(null, { marks: {}, stack: { items: [...st], marks: {} }, line: 16, speaker: 'K', mood: 'happy', say: `扫完了，栈里从底到顶拼起来。答案 = ${st.join('')}。` })
  return steps
}
