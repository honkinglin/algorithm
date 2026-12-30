// Leetcode 680 · 验证回文串 II
// 故事：两头往中间对，第一次对不上时有一次机会：扔左边或扔右边。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def validPalindrome(self, s: str) -> bool:
        def pal(l, r):
            while l < r:
                if s[l] != s[r]:
                    return False
                l, r = l + 1, r - 1
            return True
        l, r = 0, len(s) - 1
        while l < r:
            if s[l] != s[r]:
                return pal(l + 1, r) or pal(l, r - 1)
            l, r = l + 1, r - 1
        return True
`

export function trace({ s = '' } = {}) {
  s = String(s)
  if (!/^[a-z]{1,14}$/.test(s)) return only([], T('请输入 1 到 14 个小写字母。', 'Enter 1 to 14 lowercase letters.'))
  const cells = s.split('')
  const { steps, snap } = makeRecorder(cells)
  const S = (l, r, o) => snap({ cells, left: l, right: r, window: win(l, r), ...o })
  const pal = (l, r, name) => {
    while (l < r) {
      const same = s[l] === s[r]
      S(l, r, { marks: { [l]: same ? 'add' : 'conflict', [r]: same ? 'add' : 'conflict' }, line: same ? [5, 7] : [5, 6], speaker: 'K', say: same ? T(`${name}：${s[l]} 和 ${s[r]} 相同，往里走。`, `${name}: ${s[l]} matches ${s[r]}, move inward.`) : T(`${name}：${s[l]} 和 ${s[r]} 不同，这条路不行。`, `${name}: ${s[l]} differs from ${s[r]}; this option fails.`) })
      if (!same) return false
      l++
      r--
    }
    return true
  }
  let l = 0
  let r = s.length - 1
  let ans = true
  S(l, r, { line: 9, speaker: 'K', say: T('左右指针从两端开始。最多可以删掉一个字符。', 'Start pointers at both ends. At most one character may be deleted.') })
  while (l < r) {
    if (s[l] !== s[r]) {
      S(l, r, { marks: { [l]: 'conflict', [r]: 'conflict' }, line: [11, 12], speaker: 'K', mood: 'surprised', say: T(`${s[l]} 和 ${s[r]} 对不上，只能删其中一个，两种都试。`, `${s[l]} and ${s[r]} clash, so one must go; try both.`) })
      ans = pal(l + 1, r, T('删左边', 'drop left')) || pal(l, r - 1, T('删右边', 'drop right'))
      break
    }
    S(l, r, { marks: { [l]: 'add', [r]: 'add' }, line: [11, 13], speaker: 'K', say: T(`${s[l]} 和 ${s[r]} 相同，往里走。`, `${s[l]} matches ${s[r]}, move inward.`) })
    l++
    r--
  }
  snap({ cells, line: ans ? 14 : 12, speaker: 'K', mood: ans ? 'happy' : 'calm', say: T(`${ans ? '能做到回文。' : '删一个也不行。'}答案 = ${ans}。`, `${ans ? 'It can be made a palindrome.' : 'One deletion is not enough.'} Answer = ${ans}.`) })
  return steps
}
