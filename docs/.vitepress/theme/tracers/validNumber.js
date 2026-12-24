// Leetcode 65 · 有效数字
// 故事：逐个字符检查身份：见过数字没有、见过小数点没有、见过 e 没有。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isNumber(self, s: str) -> bool:
        digit = dot = exp = False
        for i, c in enumerate(s):
            if c.isdigit():
                digit = True
            elif c in '+-':
                if i and s[i - 1] not in 'eE':
                    return False
            elif c == '.':
                if dot or exp:
                    return False
                dot = True
            elif c in 'eE':
                if exp or not digit:
                    return False
                exp, digit = True, False
            else:
                return False
        return digit
`

export function trace({ s = '' } = {}) {
  if (!s.length || s.length > 12 || !/^[0-9a-zA-Z+.-]+$/.test(s)) return only([], T('请输入 1 到 12 个字符（字母、数字、+ - .）。', 'Enter 1 to 12 characters (letters, digits, + - .).'))
  const { steps, snap } = makeRecorder(s.split(''))
  let digit = false
  let dot = false
  let exp = false
  const S = (i, o) => snap({ right: i, vars: [{ name: 'digit', value: digit ? '✓' : '✗' }, { name: 'dot', value: dot ? '✓' : '✗' }, { name: 'exp', value: exp ? '✓' : '✗' }], ...o })
  S(null, { line: 3, speaker: 'K', say: T('三面小旗：见过数字、见过小数点、见过指数 e。开始都没见过。', 'Three flags: seen a digit, a dot, an exponent e. None yet.') })
  const fail = (i, line, say) => S(i, { marks: { [i]: 'conflict' }, line, speaker: 'K', mood: 'surprised', say })
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (/\d/.test(c)) {
      digit = true
      S(i, { line: [5, 6], speaker: 'K', say: T(`${c} 是数字，digit 打勾。`, `${c} is a digit, so tick digit.`) })
    } else if (c === '+' || c === '-') {
      if (i && !'eE'.includes(s[i - 1])) { fail(i, [8, 9], T(`符号 ${c} 只能在开头或紧跟 e。答案 = false。`, `A sign ${c} may only lead or follow e. Answer = false.`)); return steps }
      S(i, { line: [7, 8], speaker: 'K', say: T(`符号 ${c} 的位置合法。`, `The sign ${c} is in a legal place.`) })
    } else if (c === '.') {
      if (dot || exp) { fail(i, [11, 12], T('第二个小数点，或者指数里的小数点，都不行。答案 = false。', 'A second dot, or a dot in the exponent, is not allowed. Answer = false.')); return steps }
      dot = true
      S(i, { line: [10, 13], speaker: 'K', say: T('小数点记下来。', 'Note the dot.') })
    } else if (c === 'e' || c === 'E') {
      if (exp || !digit) { fail(i, [15, 16], T('e 只能出现一次，而且前面要有数字。答案 = false。', 'e may appear once and needs a digit before it. Answer = false.')); return steps }
      exp = true
      digit = false
      S(i, { line: [14, 17], speaker: 'K', say: T('进入指数部分，digit 清掉：后面必须再出现数字。', 'Enter the exponent and clear digit: another digit must follow.') })
    } else {
      fail(i, [18, 19], T(`${c} 不该出现在数字里。答案 = false。`, `${c} cannot appear in a number. Answer = false.`))
      return steps
    }
  }
  S(null, { line: 20, speaker: 'K', mood: digit ? 'happy' : 'surprised', say: T(`结尾检查：最后一段有数字吗？答案 = ${digit}。`, `Final check: does the last part have a digit? Answer = ${digit}.`) })
  return steps
}
