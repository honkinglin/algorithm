// Leetcode 1208 · 尽可能使字符串相等
// 故事：每颗珠子都要改色，改色价钱 = |s[i] - t[i]|，格子里的数字就是价钱。
// 手链上所有珠子的改色总价不能超过预算 maxCost。
import { makeRecorder, win, only, recordText } from './_kit.js'

export const code = `class Solution:
    def equalSubstring(self, s: str, t: str, maxCost: int) -> int:
        left = cost = ans = 0
        for right in range(len(s)):
            cost += abs(ord(s[right]) - ord(t[right]))
            while cost > maxCost:
                cost -= abs(ord(s[left]) - ord(t[left]))
                left += 1
            ans = max(ans, right - left + 1)
        return ans
`

export function trace({ s = '', t = '', maxCost = 0 } = {}) {
  const n = Math.min(s.length, t.length)
  const price = Array.from({ length: n }, (_, i) => Math.abs(s.charCodeAt(i) - t.charCodeAt(i)))
  const cells = price.map(String)
  if (!n) return only(cells, 's 和 t 都要至少有一个字符。')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let cost = 0
  let ans = 0
  let best = null
  const pair = (i) => `${s[i]}→${t[i]}`

  const S = (o) =>
    snap({
      left,
      best,
      vars: [
        { name: 'cost', value: `${cost} / maxCost=${maxCost}` },
        { name: 'left', value: left },
        { name: 'right', value: o.right ?? '—' },
        { name: 'ans', value: ans },
      ],
      ...o,
    })

  S({
    line: 3,
    say:
      `准备：格子里的数字是每颗珠子的改色价钱（例如第 0 颗 ${pair(0)} 要花 ${price[0]}）。预算 ${maxCost}，手链总价不能超过它。` +
      (s.length !== t.length ? `（s 和 t 长度不同，只看前 ${n} 位）` : ''),
  })

  for (let right = 0; right < n; right++) {
    cost += price[right]
    const head = `小R 串上第 ${right} 颗：${pair(right)} 要花 ${price[right]}，手链总价 ${cost}。`

    if (cost > maxCost) {
      S({
        right, line: [4, 5, 6], window: win(left, right), marks: { [right]: 'conflict' },
        speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `${head}超出预算 ${maxCost} 了！小L 从尾巴拆，拆一颗退一颗的钱。`,
      })
      while (cost > maxCost) {
        const back = price[left]
        cost -= back
        left++
        const ok = cost <= maxCost
        S({
          right, line: [7, 8], window: win(left, right), marks: { [left - 1]: 'drop' },
          speaker: 'L', mood: ok ? 'happy' : 'calm', moodL: ok ? 'happy' : 'calm',
          say: `小L 拆下第 ${left - 1} 颗，退回 ${back}，手链总价 ${cost}。${ok ? '在预算内了！' : '还是超预算，继续拆。'}`,
        })
      }
    }

    const len = right - left + 1
    const rec = len > ans
    const conflicted = steps.at(-1).speaker === 'L'
    if (rec) {
      ans = len
      best = [left, right]
    }
    S({
      right, line: conflicted ? [9] : [4, 5, 9], window: win(left, right),
      marks: len > 0 ? { [right]: 'add' } : {},
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: len > 0
        ? `${conflicted ? '' : `${head}没超预算。`}${recordText(len, rec, ans)}`
        : `连第 ${right} 颗自己都超预算，手链只能是空的，长度 0。`,
    })
  }

  S({
    line: 10,
    say: best
      ? `走完了！最长的手链是第 ${best[0]}～${best[1]} 颗（绿色虚线），答案 = ${ans}。`
      : '走完了！每一颗都超预算，答案 = 0。',
  })
  return steps
}
