// Leetcode 438 · 找到字符串中所有字母异位词
// 故事：拿着一张配料清单，用同样宽的框在字符串上一格格挪，看框里的配料对不对得上。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'
import { win } from './_kit.js'

export const code = `class Solution:
    def findAnagrams(self, s: str, p: str) -> List[int]:
        need, window = Counter(p), Counter()
        res = []
        for i, c in enumerate(s):
            window[c] += 1
            if i >= len(p):
                left = s[i - len(p)]
                window[left] -= 1
                if window[left] == 0:
                    del window[left]
            if window == need:
                res.append(i - len(p) + 1)
        return res
`

export function trace({ s = '', p = '' } = {}) {
  const cells = [...s]
  if (!s || s.length > 14 || !p || p.length > 6) return only(cells.slice(0, 14), T('s 要有 1 到 14 个字母，p 要有 1 到 6 个字母。', 's needs 1 to 14 letters and p 1 to 6.'))
  const { steps, snap } = makeRecorder(cells)
  const count = (str) => { const m = {}; for (const c of str) m[c] = (m[c] || 0) + 1; return m }
  const show = (m) => Object.keys(m).sort().map((c) => `${c}×${m[c]}`).join(' ') || '—'
  const need = count(p)
  const res = []
  const vars = (w) => [{ name: 'need', value: show(need) }, { name: 'window', value: show(w) }, { name: 'res', value: JSON.stringify(res) }]
  snap({ vars: vars({}), line: [3, 4], speaker: 'K', say: T(`要找和 "${p}" 字母完全一样（顺序不限）的子串。框宽固定为 ${p.length}。`, `Find substrings with exactly the letters of "${p}", in any order. The frame is ${p.length} wide.`) })
  for (let i = 0; i < s.length; i++) {
    const a = Math.max(0, i - p.length + 1)
    const w = count(s.slice(a, i + 1))
    const full = i >= p.length - 1
    const hit = full && show(w) === show(need)
    if (hit) res.push(a)
    const gone = i >= p.length ? s[i - p.length] : null
    const head = gone ? T(`${s[i]} 进框，${gone} 出框。`, `${s[i]} enters and ${gone} leaves. `) : T(`${s[i]} 进框。`, `${s[i]} enters. `)
    const tail = !full ? T('框还没装满。', 'The frame is not full yet.') : hit ? T(`配料对上了，记下起点 ${a} 🎉`, `The letters match: record start ${a} 🎉`) : T('配料对不上。', 'The letters do not match.')
    snap({ window: win(a, i), marks: hit ? Object.fromEntries(Array.from({ length: p.length }, (_, k) => [a + k, 'add'])) : {}, right: i, vars: vars(w), line: hit ? [6, 12, 13] : gone ? [6, 7, 8, 9, 12] : [6, 12], speaker: 'K', mood: hit ? 'happy' : 'calm', say: head + tail })
  }
  snap({ vars: vars(count(s.slice(-p.length))), line: 14, speaker: 'K', mood: 'happy', say: T(`扫完了。答案 = ${JSON.stringify(res)}。`, `Scan complete. Answer = ${JSON.stringify(res)}.`) })
  return steps
}
