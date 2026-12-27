// Leetcode 12 · 整数转罗马数字
// 故事：找零钱：面额从大到小，能用几张就用几张。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def intToRoman(self, num: int) -> str:
        table = [(1000, 'M'), (900, 'CM'), (500, 'D'), (400, 'CD'),
                 (100, 'C'), (90, 'XC'), (50, 'L'), (40, 'XL'),
                 (10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')]
        res = ''
        for v, r in table:
            while num >= v:
                res += r
                num -= v
        return res
`

const TABLE = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]

export function trace({ num = 0 } = {}) {
  let x = Number(num)
  if (!Number.isInteger(x) || x < 1 || x > 3999) return only([], T('num 在 1 到 3999 之间。', 'num must be between 1 and 3999.'))
  const cells = TABLE.map((t) => t[1])
  const { steps, snap } = makeRecorder(cells)
  let res = ''
  const S = (marks, o) => snap({ cells, marks, vars: [{ name: 'num', value: String(x) }, { name: 'res', value: res || '-' }], ...o })
  S({}, { line: [3, 4, 5, 6], speaker: 'K', say: T('面额表从大到小，把 900、400 这类组合也当成一种面额。', 'The price list runs from large to small and treats pairs like 900 and 400 as their own notes.') })
  TABLE.forEach(([v, r], i) => {
    if (x < v) return
    let count = 0
    while (x >= v) {
      res += r
      x -= v
      count++
    }
    S({ [i]: 'add' }, { line: [8, 9, 10], speaker: 'K', say: T(`${r}（${v}）用 ${count} 次，还剩 ${x}。`, `Use ${r} (${v}) ${count} time(s), leaving ${x}.`) })
  })
  S({}, { line: 11, speaker: 'K', mood: 'happy', say: T(`找完了。答案 = ${res}。`, `All paid out. Answer = ${res}.`) })
  return steps
}
