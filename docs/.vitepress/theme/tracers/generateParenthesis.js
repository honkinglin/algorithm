// Leetcode 22 · 括号生成
// 故事：一个位置一个位置地放括号。左括号最多 n 个；右括号不能比左括号多。
import { makeRecorder, only } from './_kit.js'
import { makeSearch, J } from './_backtrack.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def generateParenthesis(self, n: int) -> List[str]:
        ans = []
        path = []
        def dfs(i: int, open_count: int):
            if i == 2 * n:
                ans.append(''.join(path))
                return
            if open_count < n:
                path.append('(')
                dfs(i + 1, open_count + 1)
                path.pop()
            close_count = i - open_count
            if close_count < open_count:
                path.append(')')
                dfs(i + 1, open_count)
                path.pop()
        dfs(0, 0)
        return ans
`

export function trace({ n = 0 } = {}) {
  if (!Number.isInteger(n) || n < 1) return only([], T('n 要大于等于 1。', 'n must be at least 1.'))
  if (n > 3) return only([], T('n 最多 3。', 'n is at most 3.'))
  const { steps, snap } = makeRecorder([])
  const S = makeSearch()
  const path = []
  snap({ ...S.view(), vars: [{ name: 'n', value: n }], line: [3, 4, 18], speaker: 'K', say: T(`要生成 ${n} 对括号，一共 ${2 * n} 个位置。每个位置放 ( 或 )，但要保证有效：左括号最多 ${n} 个；右括号的个数不能超过左括号（否则前面有个 ) 没有人配对）。不满足规则的选择直接不走，这就是剪枝。`, `We need ${n} pair${n > 1 ? 's' : ''} of parentheses, ${2 * n} positions in all. Each position gets ( or ), but the result must be valid: at most ${n} left parentheses, and never more right parentheses than left ones (otherwise some ) has nothing to match). Choices that break the rules are simply not taken. That is pruning.`) })
  const hint = (i2, o2) => {
    const a = o2 < n ? T('可以放 (', 'we can place (') : T(`左括号已经用满 ${n} 个，不能再放 (`, `all ${n} left parentheses are used, so we cannot place ( anymore`)
    const b = i2 - o2 < o2 ? T('可以放 )', 'we can place )') : T('右括号已经和左括号一样多，不能放 )', 'right parentheses already equal left ones, so we cannot place )')
    return T(`下一个位置：${a}；${b}。`, `Next position: ${a}; ${b}.`)
  }
  function dfs(i, open) {
    const close = i - open
    if (open < n) {
      path.push('(')
      const back = S.enter('(')
      const s = path.join('')
      const done = i + 1 === 2 * n
      if (done) S.record(s)
      snap({ ...S.view(), vars: [{ name: 'path', value: s }, { name: 'open', value: open + 1 }], line: [9, 10, 11, ...(done ? [6, 7, 8] : [])], speaker: 'K', mood: done ? 'happy' : 'calm', say: T(`${back}放左括号 (：左括号 ${open + 1} 个（最多 ${n} 个），路径 ${s}。${done ? `放满了 ${2 * n} 个，是有效的括号，记录答案。` : hint(i + 1, open + 1)}`, `${back}Place a left parenthesis (: ${open + 1} left (at most ${n}), path ${s}. ${done ? `All ${2 * n} positions are filled and the parentheses are valid: record the answer.` : hint(i + 1, open + 1)}`) })
      if (!done) dfs(i + 1, open + 1)
      S.leave()
      path.pop()
    }
    if (close < open) {
      path.push(')')
      const back = S.enter(')')
      const s = path.join('')
      const done = i + 1 === 2 * n
      if (done) S.record(s)
      snap({ ...S.view(), vars: [{ name: 'path', value: s }, { name: 'open', value: open }], line: [13, 14, 15, 16, ...(done ? [6, 7, 8] : [])], speaker: 'K', mood: done ? 'happy' : 'calm', say: T(`${back}放右括号 )：右括号 ${close + 1} 个，不超过左括号 ${open} 个，路径 ${s}。${done ? `放满了 ${2 * n} 个，是有效的括号，记录答案。` : hint(i + 1, open)}`, `${back}Place a right parenthesis ): ${close + 1} right, no more than the ${open} left, path ${s}. ${done ? `All ${2 * n} positions are filled and the parentheses are valid: record the answer.` : hint(i + 1, open)}`) })
      if (!done) dfs(i + 1, open)
      S.leave()
      path.pop()
    }
  }
  dfs(0, 0)
  snap({ ...S.view('add'), vars: [], line: [19], speaker: 'K', mood: 'happy', say: T(`所有有效的括号都找到了，一共 ${S.answers.length} 个。答案 = ${J(S.answers)}。`, `All valid parentheses are found: ${S.answers.length} in total. Answer = ${J(S.answers)}.`) })
  return steps
}
