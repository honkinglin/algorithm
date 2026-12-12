// Leetcode 71 · 简化路径
// 故事：在文件夹里探险。普通名字 = 走进这个文件夹（入栈），.. = 退回上一层（出栈），. 和空 = 原地不动。
import { makeRecorder, only } from './_kit.js'
import { sv, K, show } from './_stack.js'

export const code = `class Solution:
    def simplifyPath(self, path: str) -> str:
        stack = []
        for part in path.split('/'):
            if part == "" or part == ".":
                continue
            if part == "..":
                if stack:
                    stack.pop()
            else:
                stack.append(part)
        return "/" + "/".join(stack)
`

export function trace({ path = '' } = {}) {
  if (!path.startsWith('/')) return only([], '路径要以 / 开头，例如 /home/../a/。')
  if (path.length > 24) return only([], '路径最多 24 个字符。')
  if (!/^[a-z./]+$/.test(path)) return only([], '只能输入小写字母、. 和 /。')
  const parts = path.split('/')
  if (parts.length > 12) return only([], '斜杠太多了，最多切成 12 段。')
  const cells = parts.map((p) => (p === '' ? '""' : p))
  const { steps, snap } = makeRecorder(cells)
  const st = []
  const done = new Set()
  const S = (i, o) => snap({ pointers: K(i), vars: [{ name: 'stack', value: show(st.map((j) => parts[j])) }], ...o })
  S(null, { ...sv(cells, st, done), line: [3, 4], speaker: 'K', say: `把路径按 / 切成一段一段：${cells.join('  ')}。栈里装的是「现在走到了哪一层」，从底到顶就是路径。` })
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i]
    if (p === '' || p === '.') {
      done.add(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }), line: [4, 5, 6], speaker: 'K', say: p === '' ? '空片段（连续斜杠或首尾的斜杠切出来的），忽略。' : '. 是当前目录，原地不动，忽略。' })
    } else if (p === '..') {
      if (st.length) {
        const top = st[st.length - 1]
        S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'drop' }), line: [4, 5, 7, 8, 9], speaker: 'K', mood: 'surprised', say: `.. 是退回上一层：从 ${parts[top]} 退出来（弹出栈顶）。` })
        st.pop()
        done.add(top)
        done.add(i)
      } else {
        done.add(i)
        S(i, { ...sv(cells, st, done, { [i]: 'warn' }), line: [4, 5, 7, 8], speaker: 'K', mood: 'surprised', say: '.. 想退回上一层，可是已经在根目录了，退无可退，什么也不做。' })
      }
    } else {
      st.push(i)
      S(i, { ...sv(cells, st, done, { [i]: 'probe' }, { [st.length - 1]: 'add' }), line: [4, 5, 7, 10, 11], speaker: 'K', say: `${p} 是普通名字，走进这个文件夹（压入栈顶）。` })
    }
  }
  const res = '/' + st.map((j) => parts[j]).join('/')
  S(null, { ...sv(cells, st, done), line: 12, speaker: 'K', mood: 'happy', say: `走完了。栈里从底到顶用 / 连起来，前面补一个根目录 /。答案 = ${res}。` })
  return steps
}
