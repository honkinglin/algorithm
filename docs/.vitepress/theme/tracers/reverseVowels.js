// Leetcode 345 · 反转字符串中的元音字母
// 故事：小L、小R 从两头往中间走，各自跳过辅音，两边都踩到元音时互换，再各走一步。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def reverseVowels(self, s: str) -> str:
        vowels = set('aeiouAEIOU')
        l, r = 0, len(s) - 1
        ans = list(s)
        while l < r:
            while l < r and s[l] not in vowels:
                l += 1
            while l < r and s[r] not in vowels:
                r -= 1
            ans[l], ans[r] = ans[r], ans[l]
            l += 1
            r -= 1
        return ''.join(ans)
`

export function trace({ s = '' } = {}) {
  const src = [...String(s)]
  if (!src.length) return only([], '请输入至少一个字母。')
  if (src.length > 20) return only([], '最多 20 个字符。')
  const vow = new Set('aeiouAEIOU')
  const a = [...src]
  const { steps, snap } = makeRecorder(a)
  let l = 0
  let r = a.length - 1
  const done = {}
  const S = (o) => {
    const marks = {}
    Object.keys(done).forEach((k) => { marks[k] = 'drop' })
    return snap({ cells: a, marks: { ...marks, ...(o.marks || {}) }, left: l <= r ? l : null, right: l <= r ? r : null, vars: [{ name: 'l', value: l }, { name: 'r', value: r }], ...o, ...(o.marks ? { marks: { ...marks, ...o.marks } } : {}) })
  }
  S({ line: [3, 4, 5], speaker: 'K', say: `元音是 a e i o u（大小写都算）。小L 在最左边，小R 在最右边，各自往中间走，跳过辅音，踩到元音就停。两边都停下时，互换两个元音。` })
  while (l < r) {
    while (l < r && !vow.has(src[l])) {
      S({ line: [7, 8], marks: { [l]: 'conflict' }, speaker: 'L', mood: 'calm', say: `小L 脚下是「${src[l]}」，不是元音，往右走一步。` })
      l++
    }
    while (l < r && !vow.has(src[r])) {
      S({ line: [9, 10], marks: { [r]: 'conflict' }, speaker: 'R', mood: 'calm', say: `小R 脚下是「${src[r]}」，不是元音，往左走一步。` })
      r--
    }
    if (l >= r) {
      S({ line: [6], speaker: 'K', say: l === r ? `两人走到了同一格（「${a[l]}」），中间没有成对的元音了。` : '两人碰头了，没有成对的元音了。' })
      break
    }
    const x = a[l]
    const y = a[r]
    ;[a[l], a[r]] = [a[r], a[l]]
    S({ line: [11, 12, 13], marks: { [l]: 'add', [r]: 'add' }, speaker: 'L', mood: 'happy', say: `小L 脚下是元音「${x}」，小R 脚下是元音「${y}」，互换！第 ${l} 格变成「${y}」，第 ${r} 格变成「${x}」。` })
    done[l] = true
    done[r] = true
    l++
    r--
  }
  S({ line: [14], marks: {}, speaker: 'K', mood: 'happy', say: `所有元音都反转好了，辅音一个都没动。答案 = ${a.join('')}。` })
  return steps
}
