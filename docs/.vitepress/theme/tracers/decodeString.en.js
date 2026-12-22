// (English narration)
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
  if (!cells.length) return only(cells, 'Please enter an encoded string, e.g. 3[a2[c]].')
  if (cells.length > 14) return only(cells, 'At most 14 characters.')
  if (!/^[a-z0-9[\]]+$/.test(s) || !valid(s)) return only(cells, 'Use the form number[letters], e.g. 2[abc]3[cd]ef; a number must be followed by [, with at least one letter inside.')
  if (decode(s).length > 40) return only(cells, 'The expanded string is too long; try a shorter one.')
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: `[${st.map((x) => `'${x}'`).join(' ')}]` }, ...(o.extra || [])], ...o })
  const mk = (i) => ({ [i]: 'probe' })
  S(null, { marks: {}, stack: { items: [], marks: {} }, line: 3, speaker: 'K', say: 'Start with an empty stack. Push everything except ]; only on ] do we unpack.' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (c !== ']') {
      st.push(c)
      S(i, { marks: mk(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: [4, 5, 6], speaker: 'K', say: `${c} is not ], so push it.` })
      continue
    }
    // 1. 取出括号里的字
    let j = st.length - 1
    let inner = ''
    while (st[j] !== '[') { inner = st[j] + inner; j-- }
    const open = j
    const m1 = {}
    for (let t = open; t < st.length; t++) m1[t] = 'probe'
    S(i, { marks: mk(i), stack: { items: [...st], marks: m1 }, line: [4, 5, 7, 8, 9, 10, 11], speaker: 'K', mood: 'surprised', extra: [{ name: 'decoded_str', value: `'${inner}'` }], say: `Found ]! Go back: pop down to [ to build the text inside the brackets, decoded_str = ${inner}, and discard the [ too.` })
    st.length = open
    // 2. 取出前面的数字
    let k = ''
    let p = st.length - 1
    while (p >= 0 && /^\d+$/.test(st[p])) { k = st[p] + k; p-- }
    const m2 = {}
    for (let t = p + 1; t < st.length; t++) m2[t] = 'probe'
    S(i, { marks: mk(i), stack: { items: [...st], marks: m2 }, line: [12, 13, 14], speaker: 'K', extra: [{ name: 'decoded_str', value: `'${inner}'` }, { name: 'k', value: `'${k}'` }], say: `Then take the digits before it: k = ${k}, the number of repetitions.` })
    st.length = p + 1
    const rep = inner.repeat(Number(k))
    st.push(rep)
    S(i, { marks: mk(i), stack: { items: [...st], marks: { [st.length - 1]: 'add' } }, line: 15, speaker: 'K', mood: 'happy', extra: [{ name: 'decoded_str', value: `'${inner}'` }, { name: 'k', value: `'${k}'` }], say: `Repeat ${inner} ${k} times to get ${rep} and push it back as one piece. ${rep} is already expanded, so when the outer bracket is unpacked it is just ordinary text.` })
  }
  S(null, { marks: {}, stack: { items: [...st], marks: {} }, line: 16, speaker: 'K', mood: 'happy', say: `Scan done; join the stack from bottom to top. Answer = ${st.join('')}.` })
  return steps
}
