// Leetcode 451 · 根据字符出现频率排序
// 故事：按人数给各个字母排座次，人多的整队先走。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def frequencySort(self, s: str) -> str:
        cnt = Counter(s)
        res = []
        for c, n in cnt.most_common():
            res.append(c * n)
        return ''.join(res)
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^[a-zA-Z0-9]{1,14}$/.test(s)) return only([], T('请输入 1 到 14 个字母或数字。', 'Enter 1 to 14 letters or digits.'))
  const m = new Map()
  for (const c of s) m.set(c, (m.get(c) || 0) + 1)
  const order = [...m].sort((x, y) => y[1] - x[1])
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  let res = ''
  const S = (marks, o) => snap({ cells, marks, vars: [{ name: 'cnt', kind: 'map', value: order }, { name: 'res', value: res || '-' }], ...o })
  S({}, { line: 3, speaker: 'K', say: T('统计每个字符出现几次，按次数从多到少排。', 'Count each character and order by frequency.') })
  for (const [c, n] of order) {
    res += c.repeat(n)
    S(Object.fromEntries(cells.map((x, i) => [i, x === c ? 'add' : null]).filter((e) => e[1])), { line: [5, 6], speaker: 'K', say: T(`${c} 出现 ${n} 次，整组接到结果后面。`, `${c} appears ${n} time(s): append the whole group.`) })
  }
  S({}, { line: 7, speaker: 'K', mood: 'happy', say: T(`所有组都接完了。答案 = ${res}。`, `All groups appended. Answer = ${res}.`) })
  return steps
}
