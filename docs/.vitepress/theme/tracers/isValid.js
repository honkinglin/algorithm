// Leetcode 20 · 有效的括号
// 故事：叠盘子。左括号 = 往盘子堆顶上放一个，右括号 = 看最上面那个盘子配不配对。
// 栈舞台：stack = { items, marks }，下标 0 在栈底。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {')': '(', ']': '[', '}': '{'}

        for c in s:
            if c in mapping.values():
                stack.append(c)
            else:
                if not stack or stack[-1] != mapping[c]:
                    return False
                stack.pop()

        return not stack
`

const PAIR = { ')': '(', ']': '[', '}': '{' }

export function trace({ s = '' } = {}) {
  const cells = [...s]
  if (!cells.length) return only(cells, '请输入至少一个括号，例如 ([])。')
  if (cells.length > 12) return only(cells, '最多 12 个括号。')
  if (cells.some((c) => !'()[]{}'.includes(c))) return only(cells, '只能输入 ( ) [ ] { } 这六种括号。')
  const { steps, snap } = makeRecorder(cells)
  const stack = [] // 栈里存的是下标
  const done = new Set() // 已经配对完的下标
  const base = (extra = {}) => {
    const m = {}
    done.forEach((i) => { m[i] = 'drop' })
    stack.forEach((i) => { m[i] = 'add' })
    return { ...m, ...extra }
  }
  const view = (marksStack = {}) => ({ items: stack.map((i) => cells[i]), marks: marksStack })
  const S = (i, o) => snap({ left: null, right: null, pointers: i === null ? [] : [{ name: 'K', index: i }], vars: [{ name: 'stack', value: `[${stack.map((j) => cells[j]).join(' ')}]` }], ...o })

  S(null, { marks: {}, stack: view(), line: [3, 4], speaker: 'K', say: '准备一个空的栈（盘子堆）。左括号来了就放上去，右括号来了就看最上面那个配不配对。' })
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i]
    if (!PAIR[c]) {
      stack.push(i)
      S(i, { marks: base({ [i]: 'probe' }), stack: view({ [stack.length - 1]: 'add' }), line: [6, 7, 8], speaker: 'K', say: `${c} 是左括号，先放到栈顶，等着它的右括号。` })
      continue
    }
    if (!stack.length) {
      S(i, { marks: base({ [i]: 'conflict' }), stack: view(), line: [6, 9, 10, 11], speaker: 'K', mood: 'surprised', say: `${c} 是右括号，可是栈是空的，前面没有任何左括号在等它。不合法。答案 = false。` })
      return steps
    }
    const top = stack[stack.length - 1]
    if (cells[top] !== PAIR[c]) {
      S(i, { marks: base({ [i]: 'conflict', [top]: 'conflict' }), stack: view({ [stack.length - 1]: 'conflict' }), line: [6, 9, 10, 11], speaker: 'K', mood: 'surprised', say: `${c} 是右括号，需要的左括号是 ${PAIR[c]}，可是栈顶是 ${cells[top]}，配不上。不合法。答案 = false。` })
      return steps
    }
    S(i, { marks: base({ [i]: 'probe', [top]: 'probe' }), stack: view({ [stack.length - 1]: 'drop' }), line: [6, 9, 10, 12], speaker: 'K', mood: 'happy', say: `${c} 是右括号，需要 ${PAIR[c]}，栈顶正好是 ${cells[top]}：配对成功，把栈顶拿走。` })
    stack.pop()
    done.add(top)
    done.add(i)
  }
  const ok = stack.length === 0
  S(null, {
    marks: base(), stack: view(ok ? {} : Object.fromEntries(stack.map((_, k) => [k, 'conflict']))), line: 14, speaker: 'K', mood: ok ? 'happy' : 'surprised',
    say: ok ? '所有括号都扫完了，栈是空的：每个左括号都找到了自己的右括号。答案 = true。' : `所有括号都扫完了，栈里还剩 ${stack.length} 个左括号没有人来配。答案 = false。`,
  })
  return steps
}
