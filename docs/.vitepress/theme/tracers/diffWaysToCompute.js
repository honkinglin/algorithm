// Leetcode 241 · 为运算表达式设计优先级
// 故事：挑一个运算符最后算，左右两边各自列出所有结果，再两两组合。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def diffWaysToCompute(self, expression: str) -> List[int]:
        @cache
        def solve(s):
            res = []
            for i, c in enumerate(s):
                if c in '+-*':
                    for a in solve(s[:i]):
                        for b in solve(s[i + 1:]):
                            res.append(a + b if c == '+' else a - b if c == '-' else a * b)
            return res or [int(s)]

        return solve(expression)
`

export function trace({ expression = '' } = {}) {
  const s = String(expression).trim()
  const tok = s.match(/\d+|[-+*]/g) || []
  if (!/^\d{1,2}([-+*]\d{1,2}){0,4}$/.test(s)) return only([], T('请输入最多 5 个两位以内数字的算式，只用 + - *。', 'Enter up to 5 numbers of at most two digits, using only + - *.'))
  const { steps, snap } = makeRecorder(tok)
  const memo = new Map()
  const S = (i, j, o) => snap({ cells: tok, window: [i, j], ...o })
  const solve = (i, j) => {
    const key = tok.slice(i, j + 1).join('')
    if (memo.has(key)) return memo.get(key)
    const res = []
    for (let m = i + 1; m < j; m += 2) {
      const a = solve(i, m - 1)
      const b = solve(m + 1, j)
      const c = tok[m]
      const got = []
      for (const x of a) for (const y of b) got.push(c === '+' ? x + y : c === '-' ? x - y : x * y)
      res.push(...got)
      S(i, j, { line: [6, 7, 8, 9, 10], marks: { [m]: 'probe' }, speaker: 'K', vars: [{ name: T('左', 'left'), value: `[${a}]` }, { name: T('右', 'right'), value: `[${b}]` }, { name: 'res', value: `[${res}]` }], say: T(`${key}：让这个 ${c} 最后算，组合出 [${got}]。`, `${key}: apply this ${c} last, giving [${got}].`) })
    }
    if (!res.length) res.push(Number(tok[i]))
    memo.set(key, res)
    return res
  }
  S(0, tok.length - 1, { line: 13, speaker: 'K', say: T('任何加括号的方式，都有一个「最后执行」的运算符。', 'Every bracketing has one operator that runs last.') })
  const ans = solve(0, tok.length - 1)
  S(0, tok.length - 1, { line: 13, speaker: 'K', mood: 'happy', say: T(`所有分法都试过了。答案 = ${JSON.stringify(ans)}。`, `Every split is tried. Answer = ${JSON.stringify(ans)}.`) })
  return steps
}
