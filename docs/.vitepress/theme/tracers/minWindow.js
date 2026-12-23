// Leetcode 76 · 最小覆盖子串
// 故事：串手链。手链要集齐 t 里的所有珠子；集齐了小L 就从尾巴拆，看能不能更短。
import { makeRecorder, win, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minWindow(self, s: str, t: str) -> str:
        need = Counter(t)
        missing = len(t)
        left = start = 0
        size = inf
        for right, c in enumerate(s):
            if need[c] > 0:
                missing -= 1
            need[c] -= 1
            while missing == 0:
                if right - left + 1 < size:
                    start, size = left, right - left + 1
                need[s[left]] += 1
                if need[s[left]] > 0:
                    missing += 1
                left += 1
        return "" if size == inf else s[start:start + size]
`

export function trace({ s = '', t = '' } = {}) {
  const cells = [...s]
  if (!s.length || !t.length) return only(cells, T('s 和 t 都不能为空。', 's and t must not be empty.'))
  const { steps, snap } = makeRecorder(cells)
  const need = {}
  for (const c of t) need[c] = (need[c] || 0) + 1
  const wanted = Object.keys(need)
  let missing = t.length
  let left = 0
  let best = null
  const vars = () => [
    { name: T('need（还差几颗）', 'need (still wanted)'), kind: 'map', value: Object.fromEntries(wanted.map((c) => [c, need[c]])) },
    { name: 'missing', value: missing },
    { name: T('最短', 'shortest'), value: best ? s.slice(best[0], best[1] + 1) : '—' },
  ]
  snap({ vars: vars(), line: [3, 4, 5, 6], say: T(`手链要集齐 "${t}" 里的每一颗珠子（重复的要够个数）。missing = 还差几颗。`, `The bracelet must collect every bead of "${t}" (with multiplicity). missing = how many are still lacking.`) })
  for (let right = 0; right < s.length; right++) {
    const c = s[right]
    const useful = (need[c] || 0) > 0
    if (useful) missing--
    need[c] = (need[c] || 0) - 1
    snap({
      left, best, right, window: win(left, right), marks: { [right]: 'add' }, moodR: useful ? 'happy' : 'calm',
      vars: vars(), line: [7, 8, 9, 10], speaker: 'R', mood: useful ? 'happy' : 'calm',
      say: (useful ? T(`串上 ${c}，正是缺的那种，还差 ${missing} 颗。`, `Thread ${c}, one we were lacking; ${missing} still missing.`) : T(`串上 ${c}，现在用不上。`, `Thread ${c}, not needed right now.`)) + (missing === 0 ? T(' 集齐了！', ' The set is complete!') : ''),
    })
    while (missing === 0) {
      const len = right - left + 1
      const rec = !best || len < best[1] - best[0] + 1
      if (rec) best = [left, right]
      const piece = s.slice(left, right + 1)
      const out = s[left]
      need[out]++
      const broke = need[out] > 0
      if (broke) missing++
      left++
      snap({
        left, best, right, window: win(left, right), marks: { [left - 1]: 'drop' }, moodL: rec ? 'happy' : 'calm',
        vars: vars(), line: [11, 12, 13, 14, 15, 16, 17], speaker: 'L', mood: rec ? 'happy' : 'calm',
        say: T(`"${piece}" 长 ${len}${rec ? '，是目前最短 🎉' : '，不比纪录短'}。拆下 ${out}：` + (broke ? '缺了一颗，换小R 继续。' : '它是多余的，照样集齐！'), `"${piece}" has length ${len}${rec ? ', the shortest so far 🎉' : ', not shorter than the record'}. Take off ${out}: ` + (broke ? 'now one is missing, R continues.' : 'it was spare, still complete!')),
      })
    }
  }
  const ans = best ? s.slice(best[0], best[1] + 1) : ''
  snap({ best, vars: vars(), line: 18, mood: 'happy', say: best ? T(`走完了！最短的覆盖子串是绿色虚线那一段。答案 = ${ans}。`, `Done! The shortest covering substring is the part with green dashes. Answer = ${ans}.`) : T('走完了也没集齐过。答案 = ""。', 'Done, the set was never complete. Answer = "".') })
  return steps
}
