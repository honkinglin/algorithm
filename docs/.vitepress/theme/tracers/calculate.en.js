// (English narration)
import { makeRecorder, only } from './_kit.js'
import { K, show } from './_stack.js'

export const code = `class Solution:
    def calculate(self, s: str) -> int:
        num = 0
        stack = []
        prev_op = '+'
        for i in range(len(s)):
            c = s[i]
            if c.isdigit():
                num = num * 10 + int(c)
            if (not c.isdigit() and c != ' ') or i == len(s) - 1:
                if prev_op == '+':
                    stack.append(num)
                elif prev_op == '-':
                    stack.append(-num)
                elif prev_op == '*':
                    stack.append(stack.pop() * num)
                elif prev_op == '/':
                    stack.append(int(stack.pop() / num))
                prev_op = c
                num = 0
        return sum(stack)
`

const BR = { '+': [11, 12], '-': [11, 13, 14], '*': [11, 13, 15, 16], '/': [11, 13, 15, 17, 18] }

export function trace({ s = '' } = {}) {
  if (!s.trim()) return only([], 'Please enter an expression, e.g. 3+2*2.')
  if (s.length > 13) return only([], 'At most 13 characters.')
  if (!/^\s*\d+(\s*[+\-*/]\s*\d+)*\s*$/.test(s)) return only([...s].map((c) => (c === ' ' ? '␣' : c)), 'Only non-negative integers, + - * / and spaces are allowed, and it must be a complete expression.')
  const cells = [...s].map((c) => (c === ' ' ? '␣' : c))
  const { steps, snap } = makeRecorder(cells)
  const st = []
  let num = 0
  let prev = '+'
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'num', value: num }, { name: 'prev_op', value: prev }, { name: 'stack', value: show(st) }], ...o })
  const mk = (i) => { const m = {}; for (let j = 0; j < i; j++) m[j] = 'drop'; m[i] = 'probe'; return m }
  S(null, { marks: {}, stack: { items: [], marks: {} }, line: [3, 4, 5], speaker: 'K', say: 'num is the number being read, prev_op remembers “the operator before this number” (initially +), and the stack is the ledger.' })
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    const digit = /\d/.test(c)
    const last = i === s.length - 1
    const lines = [6, 7]
    if (digit) {
      num = num * 10 + Number(c)
      lines.push(8, 9)
    }
    if (!((!digit && c !== ' ') || last)) {
      S(i, { marks: mk(i), stack: { items: [...st], marks: {} }, line: lines, speaker: 'K', say: `Read digit ${c}: num = num × 10 + ${c} = ${num} (a number can have several digits).` })
      continue
    }
    lines.push(10)
    const before = num
    let say
    let top = null
    if (prev === '+') { st.push(num); say = `Time to settle: the previous operator is +, so record ${before} as +${before} in the ledger.`; top = st.length - 1 }
    else if (prev === '-') { st.push(-num); say = `The previous operator is -, so record ${before} as the negative ${-before}. Subtracting is adding a negative.`; top = st.length - 1 }
    else if (prev === '*') { const a = st.pop(); st.push(a * num); say = `The previous operator is *, and multiplication comes first: take the top entry ${a}, multiply by ${before} to get ${a * num}, and put it back.`; top = st.length - 1 }
    else { const a = st.pop(); st.push(Math.trunc(a / num)); say = `The previous operator is /, and division comes first: take the top entry ${a}, divide by ${before}, truncate toward zero to get ${Math.trunc(a / num)}, and put it back.`; top = st.length - 1 }
    lines.push(...BR[prev], 19, 20)
    S(i, { marks: mk(i), stack: { items: [...st], marks: { [top]: 'add' } }, line: lines, speaker: 'K', mood: 'happy', say })
    prev = c
    num = 0
  }
  const total = st.reduce((x, y) => x + y, 0)
  S(null, { marks: {}, stack: { items: [...st], marks: {} }, line: 21, speaker: 'K', mood: 'happy', say: `Everything is read. Add up the ledger: ${st.join(' + ').replace(/\+ -/g, '- ')} = ${total}. Answer = ${total}.` })
  return steps
}
