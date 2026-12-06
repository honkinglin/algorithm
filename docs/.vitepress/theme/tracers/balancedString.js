// Leetcode 1234 · 替换子串得到平衡字符串
// 故事：珠子有 Q W E R 四种颜色。手链 = 要重新染色的那一段，染成什么都行。
// 手链外面的珠子不能动，所以只要外面每种颜色都 ≤ n/4，就一定能补成平衡。
// cnt 记的是"窗口外"每种颜色的数量。
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def balancedString(self, s: str) -> int:
        m = len(s) // 4
        cnt = Counter(s)
        if all(cnt[c] == m for c in 'QWER'):
            return 0
        ans = len(s)
        left = 0
        for right, c in enumerate(s):
            cnt[c] -= 1
            while all(cnt[x] <= m for x in 'QWER'):
                ans = min(ans, right - left + 1)
                cnt[s[left]] += 1
                left += 1
        return ans
`

const COLORS = ['Q', 'W', 'E', 'R']

export function trace({ s = '' } = {}) {
  s = s.toUpperCase()
  const cells = [...s]
  if (!cells.length || cells.length % 4 || cells.some((c) => !COLORS.includes(c))) {
    return only(cells, '字符串只能包含 Q W E R，且长度要是 4 的倍数。')
  }
  const { steps, snap } = makeRecorder(cells)
  const n = cells.length
  const m = n / 4
  const cnt = { Q: 0, W: 0, E: 0, R: 0 }
  for (const c of cells) cnt[c]++
  let left = 0
  let ans = n
  let best = null

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'm', value: m },
        { name: '窗口外 cnt', kind: 'map', value: { ...cnt } },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })
  const ok = () => COLORS.every((c) => cnt[c] <= m)
  const excess = () =>
    COLORS.filter((c) => cnt[c] > m)
      .map((c) => `${c} 有 ${cnt[c]} 颗`)
      .join('、')

  if (COLORS.every((c) => cnt[c] === m)) {
    S({ line: [3, 4, 5, 6], say: `每种颜色正好 ${m} 颗，本来就平衡，不用染色，答案 = 0。` })
    return steps
  }
  S({
    line: [3, 4, 7, 8],
    say: `准备：每种颜色应该是 ${m} 颗，现在 ${excess()}，超了。要找最短的一段拿去重新染色，使得剩下的每种都 ≤ ${m}。`,
  })

  for (let right = 0; right < n; right++) {
    const c = cells[right]
    cnt[c]--
    const good = ok()
    S({
      right, line: good ? [9, 10, 11] : [9, 10], window: win(left, right), marks: { [right]: 'add' },
      speaker: 'R', mood: good ? 'happy' : 'calm', moodR: good ? 'happy' : 'calm',
      say:
        `小R 把「${c}」圈进手链，窗口外的 ${c} 剩 ${cnt[c]} 颗。` +
        (good ? `外面每种都 ≤ ${m} 了，合格！` : `外面 ${excess()}，还超 ${m}，继续往前。`),
    })

    while (ok()) {
      const len = right - left + 1
      const rec = len < ans
      if (rec) {
        ans = len
        best = [left, right]
      }
      const out = cells[left]
      cnt[out]++
      left++
      const still = ok()
      S({
        right, line: [12, 13, 14], window: win(left, right), marks: { [left - 1]: 'drop' },
        speaker: 'L', mood: rec ? 'happy' : 'calm', moodL: rec ? 'happy' : 'calm',
        say:
          `合格手链「${s.slice(left - 1, right + 1)}」长 ${len}${rec ? '，刷新最短纪录 🎉' : `，没比纪录 ${ans} 短`}。` +
          `小L 把「${out}」放回外面试试更短的：` +
          (still ? '还合格！' : `外面的 ${out} 变成 ${cnt[out]} 颗，超了，换小R 继续。`),
      })
    }
  }

  S({
    line: 15,
    say: `走完了！最短要重新染色的是「${s.slice(best[0], best[1] + 1)}」（绿色虚线），答案 = ${ans}。`,
  })
  return steps
}
