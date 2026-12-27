// Leetcode 424 · 替换后的最长重复字符
// 故事：窗口里保留最多的那个字母，其余的用油漆刷掉，油漆最多刷 k 次。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        cnt = Counter()
        l = maxf = 0
        for r, c in enumerate(s):
            cnt[c] += 1
            maxf = max(maxf, cnt[c])
            if r - l + 1 - maxf > k:
                cnt[s[l]] -= 1
                l += 1
        return len(s) - l
`

export function trace({ s = '', k = 0 } = {}) {
  s = String(s).toUpperCase()
  k = Number(k)
  if (!/^[A-Z]{1,12}$/.test(s) || !Number.isInteger(k) || k < 0 || k > 12) return only([], T('请输入 1 到 12 个大写字母，k 为 0 到 12。', 'Enter 1 to 12 uppercase letters and k from 0 to 12.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const cnt = {}
  let l = 0
  let maxf = 0
  const table = () => Object.entries(cnt).filter((e) => e[1]).map(([c, v]) => `${c}:${v}`).join(' ') || '-'
  const S = (r, o) => snap({ cells, window: win(l, r), left: l, right: r, vars: [{ name: 'cnt', value: table() }, { name: 'maxf', value: maxf }, { name: 'k', value: k }], ...o })
  snap({ cells, vars: [{ name: 'k', value: k }], line: [3, 4], speaker: 'K', say: T('窗口长度减去最多字母的个数 = 要刷的次数，不能超过 k。', 'Window length minus the top letter count = repaints needed, which must not exceed k.') })
  for (let r = 0; r < s.length; r++) {
    const c = s[r]
    cnt[c] = (cnt[c] || 0) + 1
    maxf = Math.max(maxf, cnt[c])
    const need = r - l + 1 - maxf
    S(r, { marks: { [r]: 'add' }, line: [6, 7], speaker: 'K', say: T(`纳入 ${c}。窗口长 ${r - l + 1}，maxf = ${maxf}，要刷 ${need} 次。`, `Take in ${c}. Length ${r - l + 1}, maxf = ${maxf}, repaints ${need}.`) })
    if (need > k) {
      const out = s[l]
      cnt[out]--
      l++
      S(r, { marks: { [l - 1]: 'drop' }, line: [8, 9, 10], speaker: 'K', say: T(`超过 ${k} 次了，左边的 ${out} 出去。窗口整体平移，长度不缩小。`, `More than ${k}: drop ${out} on the left. The window slides and keeps its size.`) })
    }
  }
  snap({ cells, window: win(l, s.length - 1), line: 11, speaker: 'K', mood: 'happy', say: T(`窗口只增不减，最后的长度就是最大值。答案 = ${s.length - l}。`, `The window never shrinks, so its final length is the maximum. Answer = ${s.length - l}.`) })
  return steps
}
