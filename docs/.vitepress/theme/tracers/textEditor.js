// Leetcode 2296 · 设计一个文本编辑器
// 故事：光标两边各一摞字：左摞的顶紧挨光标左边，右摞的顶紧挨光标右边；移动光标就是把字从一摞搬到另一摞。
import { makeRecorder, only } from './_kit.js'
import { parseOps } from './_ops.js'
import { T } from './_lang.js'

export const code = `class TextEditor:
    def __init__(self):
        self.left = []
        self.right = []
    def addText(self, text):
        self.left.extend(text)
    def deleteText(self, k):
        k = min(k, len(self.left))
        del self.left[len(self.left) - k:]
        return k
    def cursorLeft(self, k):
        while k and self.left:
            self.right.append(self.left.pop())
            k -= 1
        return ''.join(self.left[-10:])
    def cursorRight(self, k):
        while k and self.right:
            self.left.append(self.right.pop())
            k -= 1
        return ''.join(self.left[-10:])
`

export function trace({ ops = [] } = {}) {
  const list = parseOps(ops, { a: 'addText', d: 'deleteText', l: 'cursorLeft', r: 'cursorRight' }, 'a')
  const bad = list.some(([f, a]) => !f || a === '' || a === undefined || (f === 'addText' ? String(a).length > 10 : a < 1))
  if (!list.length || list.length > 10 || bad) return only([], T('操作写成 aabc;d2;l1;r1（添加文字、删除、光标左移、右移），最多 10 个，每次最多加 10 个字母。', 'Write operations like aabc;d2;l1;r1 (add text, delete, cursor left, cursor right), at most 10, adding at most 10 letters at a time.'))
  const { steps, snap } = makeRecorder([])
  const left = []
  const right = []
  const got = []
  const S = (o) => steps.push({ cells: [...left, '|', ...[...right].reverse()], marks: { [left.length]: 'probe' }, window: left.length ? [0, left.length - 1] : null, best: null, pointers: [], vars: [{ name: 'left', value: `"${left.join('')}"` }, { name: 'right', value: `"${[...right].reverse().join('')}"` }], ...o })
  S({ line: [3, 4], speaker: 'K', say: T('竖线是光标。高亮部分在 left 栈里，光标右边的在 right 栈里。', 'The bar is the cursor. The highlighted letters are on the left stack; those after it are on the right stack.') })
  for (const [f, a] of list) {
    if (f === 'addText') {
      left.push(...a)
      got.push(null)
      S({ line: [6], speaker: 'K', say: T(`addText("${a}")：字母依次压到 left 顶上，光标跟着右移。`, `addText("${a}"): push the letters onto left, and the cursor moves along.`) })
    } else if (f === 'deleteText') {
      const k = Math.min(a, left.length)
      left.length -= k
      got.push(k)
      S({ line: [8, 9, 10], speaker: 'K', say: T(`deleteText(${a})：从 left 顶上删掉 ${k} 个。`, `deleteText(${a}): remove ${k} letter${k === 1 ? '' : 's'} from the top of left.`) })
    } else {
      const from = f === 'cursorLeft' ? left : right
      const to = f === 'cursorLeft' ? right : left
      let k = 0
      while (k < a && from.length) { to.push(from.pop()); k++ }
      const shown = left.slice(-10).join('')
      got.push(shown)
      S({ line: f === 'cursorLeft' ? [12, 13, 14, 15] : [17, 18, 19, 20], speaker: 'K', say: T(`${f}(${a})：搬 ${k} 个字母到另一摞。返回光标左边最多 10 个字母："${shown}"。`, `${f}(${a}): move ${k} letter${k === 1 ? '' : 's'} across. Return up to 10 letters left of the cursor: "${shown}".`) })
    }
  }
  const out = JSON.stringify(got)
  S({ line: 20, speaker: 'K', mood: 'happy', say: T(`操作做完了，按顺序列出返回值（没有返回值的操作留空位）。答案 = ${out}。`, `All operations are done; here are the return values in order (a blank when there is none). Answer = ${out}.`) })
  return steps
}
