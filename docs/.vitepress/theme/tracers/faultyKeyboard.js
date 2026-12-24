// Leetcode 2810 · 故障键盘
// 故事：按 i 会把整句话反过来：与其真的翻，不如记住现在是正着还是反着。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def finalString(self, s: str) -> str:
        q = deque()
        flipped = False
        for c in s:
            if c == 'i':
                flipped = not flipped
            elif flipped:
                q.appendleft(c)
            else:
                q.append(c)
        if flipped:
            q.reverse()
        return ''.join(q)
`

export function trace({ s = '' } = {}) {
  if (!/^[a-z]{1,14}$/.test(s)) return only([], T('s 是 1 到 14 个小写字母。', 's has 1 to 14 lowercase letters.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const q = []
  let flipped = false
  const S = (i, o) => snap({ right: i, stack: { type: 'queue', items: [...q], label: 'q' }, vars: [{ name: 'flipped', value: String(flipped) }], ...o })
  S(null, { line: [3, 4], speaker: 'K', say: T('每按一次 i 就把已经打出的内容反转。不真的反转，只记一个开关。', 'Each i reverses what has been typed. Rather than reversing, keep a switch.') })
  cells.forEach((c, i) => {
    if (c === 'i') {
      flipped = !flipped
      S(i, { marks: { [i]: 'warn' }, line: [6, 7], speaker: 'K', mood: 'surprised', say: T(`按到 i：开关翻一下，现在 ${flipped ? '从左边加' : '从右边加'}。`, `An i flips the switch: letters now go to the ${flipped ? 'left' : 'right'} end.`) })
      return
    }
    if (flipped) q.unshift(c)
    else q.push(c)
    S(i, { line: flipped ? [8, 9] : [10, 11], speaker: 'K', say: flipped ? T(`${c} 加到队首。`, `${c} goes to the front.`) : T(`${c} 加到队尾。`, `${c} goes to the back.`) })
  })
  if (flipped) q.reverse()
  const out = q.join('')
  S(null, { line: flipped ? [12, 13, 14] : [12, 14], speaker: 'K', mood: 'happy', say: T(`${flipped ? '开关是开的，最后整体反转一次。' : '开关是关的，直接拼起来。'}答案 = "${out}"。`, `${flipped ? 'The switch is on, so reverse once at the end. ' : 'The switch is off, so just join. '}Answer = "${out}".`) })
  return steps
}
