// Leetcode 767 · 重构字符串
// 故事：人数最多的字母先隔一个坐一个，剩下的接着往空位坐。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def reorganizeString(self, s: str) -> str:
        cnt = Counter(s).most_common()
        if cnt[0][1] > (len(s) + 1) // 2:
            return ''
        res = [''] * len(s)
        i = 0
        for c, n in cnt:
            for _ in range(n):
                res[i] = c
                i += 2
                if i >= len(s):
                    i = 1
        return ''.join(res)
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^[a-z]{1,12}$/.test(s)) return only([], T('请输入 1 到 12 个小写字母。', 'Enter 1 to 12 lowercase letters.'))
  const m = new Map()
  for (const c of s) m.set(c, (m.get(c) || 0) + 1)
  // 与 Counter.most_common 一致：按次数降序，同次数保持首次出现顺序
  const cnt = [...m].sort((x, y) => y[1] - x[1])
  const res = Array(s.length).fill('·')
  const { steps, snap } = makeRecorder(res)
  const S = (marks, o) => snap({ cells: [...res], marks, vars: [{ name: 'cnt', kind: 'map', value: cnt }], ...o })
  S({}, { line: 3, speaker: 'K', say: T('先统计次数，从多到少排好。', 'Count the letters and sort by frequency.') })
  const limit = Math.floor((s.length + 1) / 2)
  if (cnt[0][1] > limit) {
    S({}, { line: [4, 5], speaker: 'K', mood: 'surprised', say: T(`${cnt[0][0]} 有 ${cnt[0][1]} 个，超过 ${limit}，怎么排都会相邻。答案 = ""。`, `${cnt[0][0]} occurs ${cnt[0][1]} times, above ${limit}; two must touch. Answer = "".`) })
    return steps
  }
  let i = 0
  for (const [c, n] of cnt) {
    for (let k = 0; k < n; k++) {
      const at = i
      res[i] = c
      i += 2
      const wrap = i >= s.length
      if (wrap) i = 1
      S({ [at]: 'add' }, { line: wrap ? [10, 11, 12, 13] : [10, 11], speaker: 'K', say: T(`把 ${c} 放到下标 ${at}，跳两格${wrap && at % 2 === 0 ? '；偶数位坐满了，改从下标 1 开始' : ''}。`, `Put ${c} at index ${at} and jump two${wrap && at % 2 === 0 ? '; even seats are full, continue from index 1' : ''}.`) })
    }
  }
  S({}, { line: 14, speaker: 'K', mood: 'happy', say: T(`相邻位置字母都不同。答案 = ${res.join('')}。`, `No two neighbors match. Answer = ${res.join('')}.`) })
  return steps
}
