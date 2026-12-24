// Leetcode 691 · 贴纸拼词
// 故事：还差哪些字母，就挑一张能补上「第一个缺的字母」的贴纸。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def minStickers(self, stickers: List[str], target: str) -> int:
        counts = [Counter(s) for s in stickers]
        @cache
        def dfs(rest):
            if not rest:
                return 0
            best = inf
            for c in counts:
                if c[rest[0]]:
                    left = ''.join((Counter(rest) - c).elements())
                    best = min(best, 1 + dfs(''.join(sorted(left))))
            return best
        ans = dfs(''.join(sorted(target)))
        return ans if ans < inf else -1
`

const parse = (v) => (Array.isArray(v) ? v : String(v ?? '').split(/[,;，；\s]+/).filter(Boolean))
const minus = (rest, s) => {
  const have = {}
  for (const ch of s) have[ch] = (have[ch] || 0) + 1
  return [...rest].filter((ch) => (have[ch] ? (have[ch]--, false) : true)).join('')
}

export function trace({ stickers = [], target = '' } = {}) {
  const list = parse(stickers)
  if (!list.length || list.length > 4 || list.some((s) => !/^[a-z]{1,8}$/.test(s)) || !/^[a-z]{1,7}$/.test(target)) return only([], T('stickers 是 1 到 4 个小写单词（最长 8），target 是 1 到 7 个小写字母。', 'stickers holds 1 to 4 lowercase words (up to 8 letters) and target has 1 to 7 lowercase letters.'))
  const { steps, snap } = makeRecorder([])
  const memo = new Map([['', 0]])
  const sorted = [...target].sort().join('')
  const table = () => ({ cols: [T('还缺', 'missing'), T('最少张数', 'fewest')], rows: [...memo].filter(([k]) => k).slice(-6).map(([k, v]) => ({ label: '', cells: [k, v === Infinity ? '∞' : String(v)], marks: {} })) })
  const S = (o) => { if (steps.length < 40) snap({ cells: [], table: table(), ...o }) }
  S({ line: [3, 14], speaker: 'K', say: T(`把目标排序成 "${sorted}"。每张贴纸可以用无数次，问最少几张。`, `Sort the target into "${sorted}". Each sticker may be used any number of times; find the fewest.`) })
  const dfs = (rest) => {
    if (memo.has(rest)) return memo.get(rest)
    let best = Infinity
    let use = null
    for (const s of list) {
      if (!s.includes(rest[0])) continue
      const v = 1 + dfs(minus(rest, s))
      if (v < best) { best = v; use = s }
    }
    memo.set(rest, best)
    S({ line: [9, 10, 11, 12, 13], speaker: 'K', say: use ? T(`还缺 "${rest}"：先用一张 "${use}" 最省，共 ${best} 张。`, `Missing "${rest}": starting with "${use}" is cheapest, ${best} in total.`) : T(`还缺 "${rest}"：没有贴纸带字母 ${rest[0]}，拼不出来。`, `Missing "${rest}": no sticker has the letter ${rest[0]}, so it cannot be done.`) })
    return best
  }
  const ans = dfs(sorted)
  const out = ans === Infinity ? -1 : ans
  snap({ cells: [], table: table(), line: 15, speaker: 'K', mood: out < 0 ? 'surprised' : 'happy', say: T(`整个目标需要的最少张数。答案 = ${out}。`, `That is the fewest for the whole target. Answer = ${out}.`) })
  return steps
}
