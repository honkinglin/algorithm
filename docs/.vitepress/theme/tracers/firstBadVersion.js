// Leetcode 278 · 第一个错误的版本
// 故事：版本从某一个开始全坏了：每次问中间那个，一半的版本就不用看了。
import { makeRecorder, only, win } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def firstBadVersion(self, n: int) -> int:
        lo, hi = 1, n
        while lo < hi:
            mid = (lo + hi) // 2
            if isBadVersion(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo
`

export function trace({ n = 1, bad = 1 } = {}) {
  if (!Number.isInteger(n) || n < 1 || n > 20 || !Number.isInteger(bad) || bad < 1 || bad > n) return only([], T('n 取 1 到 20，bad 在 1 到 n 之间。', 'n is 1 to 20 and bad is between 1 and n.'))
  const { steps, snap } = makeRecorder(Array.from({ length: n }, (_, i) => i + 1))
  const known = {}
  let lo = 1
  let hi = n
  const S = (mid, o) => snap({ left: lo - 1, right: hi - 1, window: win(lo - 1, hi - 1), marks: { ...known, ...(mid ? { [mid - 1]: mid >= bad ? 'conflict' : 'add' } : {}) }, ...o })
  S(null, { line: [3], speaker: 'K', say: T(`第一个坏版本一定在 1 到 ${n} 之间。绿色是问过的好版本，红色是坏版本。`, `The first bad version lies in 1..${n}. Green marks versions found good, red found bad.`) })
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    const isBad = mid >= bad
    S(mid, { line: [4, 5, 6], speaker: 'K', mood: isBad ? 'surprised' : 'happy', say: isBad ? T(`版本 ${mid} 是坏的：第一个坏版本是它或更早。`, `Version ${mid} is bad: the first bad one is it or earlier.`) : T(`版本 ${mid} 是好的：坏版本在它后面。`, `Version ${mid} is good: the bad one comes later.`) })
    known[mid - 1] = isBad ? 'conflict' : 'add'
    if (isBad) hi = mid
    else lo = mid + 1
  }
  S(null, { line: 10, speaker: 'K', mood: 'happy', say: T(`范围缩到一个版本。答案 = ${lo}。`, `The range is down to one version. Answer = ${lo}.`) })
  return steps
}
