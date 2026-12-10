// Leetcode 1750 · 删除字符串两端相同字符后的最短长度
// 故事：小L、小R 站在两头，两边是同一个字符，就把这一整排相同字符从两头一起剪掉。
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def minimumLength(self, s: str) -> int:
        left, right = 0, len(s) - 1
        while left < right and s[left] == s[right]:
            char = s[left]
            while left <= right and s[left] == char:
                left += 1
            while left <= right and s[right] == char:
                right -= 1
        return right - left + 1
`

export function trace({ s = '' } = {}) {
  const c = [...s]
  if (!c.length) return only([], '请输入至少一个字符。')
  const { steps, snap } = makeRecorder(c)
  let l = 0
  let r = c.length - 1
  const out = () => {
    const m = {}
    for (let i = 0; i < l; i++) m[i] = 'drop'
    for (let i = r + 1; i < c.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      left: l <= r ? l : null, right: l <= r ? r : null, window: win(l, r), marks: out(),
      vars: [{ name: 'left', value: l }, { name: 'right', value: r }, { name: '剩余长度', value: Math.max(0, r - l + 1) }],
      ...o,
    })

  S({ line: 3, say: '准备：小L 站最左，小R 站最右。两头是同一个字符，就可以把两头这一整排相同的字符一起剪掉。' })

  while (l < r && c[l] === c[r]) {
    const ch = c[l]
    const l0 = l
    const r0 = r
    while (l <= r && c[l] === ch) l++
    while (l <= r && c[r] === ch) r--
    const cut = {}
    for (let i = l0; i < l; i++) cut[i] = 'conflict'
    for (let i = r + 1; i <= r0; i++) cut[i] = 'conflict'
    const all = l > r
    S({
      line: [4, 5, 6, 7, 8, 9], marks: { ...out(), ...cut }, speaker: 'L', mood: all ? 'happy' : 'calm', moodL: all ? 'happy' : 'calm', moodR: all ? 'happy' : 'calm',
      say: all
        ? `两头都是「${ch}」，而且整串都是「${ch}」，全部剪掉，一个不剩。`
        : `两头都是「${ch}」。小L 跳过左边连续的 ${l - l0} 个「${ch}」，小R 跳过右边连续的 ${r0 - r} 个「${ch}」，两头一起剪掉。`,
    })
  }

  const len = r - l + 1
  S({
    line: 10,
    say:
      l > r
        ? '字符串被剪光了，答案 = 0。'
        : l === r
          ? `只剩一个字符「${c[l]}」。前缀和后缀不能相交，没法再剪了，答案 = ${len}。`
          : `两头不一样（左「${c[l]}」，右「${c[r]}」），没法再剪了。剩下 ${len} 个字符，答案 = ${len}。`,
  })
  return steps
}
