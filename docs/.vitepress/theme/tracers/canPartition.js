// Leetcode 416 · 分割等和子集
// 故事：一袋金币分给两个人。只要能凑出总数的一半就行。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def canPartition(self, nums: List[int]) -> bool:
        total = sum(nums)
        if total % 2:
            return False
        target = total // 2
        dp = [True] + [False] * target
        for x in nums:
            for s in range(target, x - 1, -1):
                dp[s] = dp[s] or dp[s - x]
        return dp[target]
`

export function trace({ nums = [] } = {}) {
  const cells = nums.map(String)
  const total = nums.reduce((a, b) => a + b, 0)
  if (!nums.length || nums.length > 10 || nums.some((v) => v < 1) || total > 40) return only(cells.slice(0, 10), T('请输入最多 10 个正整数，总和不超过 40。', 'Enter up to 10 positive integers with a total of at most 40.'))
  const { steps, snap } = makeRecorder(cells)
  if (total % 2) {
    snap({ vars: [{ name: 'total', value: total }], line: [3, 4, 5], speaker: 'K', mood: 'surprised', say: T(`总和 ${total} 是奇数，分不成相等的两份。答案 = false。`, `The total ${total} is odd and cannot be split evenly. Answer = false.`) })
    return steps
  }
  const target = total / 2
  const dp = [true, ...Array(target).fill(false)]
  const table = (news = []) => ({ cols: dp.map((_, s) => s), rows: [{ label: 'dp', cells: dp.map((v) => (v ? '✓' : '·')), marks: Object.fromEntries(dp.map((v, s) => [s, news.includes(s) ? 'probe' : v ? 'add' : null]).filter((e) => e[1])) }] })
  const S = (news, o) => snap({ table: table(news), vars: [{ name: 'target', value: target }], ...o })
  S([], { line: [6, 7], speaker: 'K', say: T(`总和 ${total}，只要能挑出一些数凑成 ${target} 就行。dp 的第 s 格表示「能不能凑出 s」，一开始只有 0。`, `The total is ${total}, so we just need some numbers adding up to ${target}. Cell s of dp says whether s can be formed; at first only 0.`) })
  nums.forEach((x, i) => {
    const news = []
    for (let s = target; s >= x; s--) if (!dp[s] && dp[s - x]) { dp[s] = true; news.push(s) }
    news.reverse()
    S(news, { marks: { [i]: 'probe' }, right: i, line: [8, 9, 10], speaker: 'K', mood: news.length ? 'happy' : 'calm', say: news.length ? T(`考虑 ${x}：在原来能凑的数上加 ${x}，新增了 ${news.join('、')}。`, `Consider ${x}: adding it to earlier sums newly reaches ${news.join(', ')}.`) : T(`考虑 ${x}：没有新的和能凑出来。`, `Consider ${x}: no new sum appears.`) })
  })
  const ok = dp[target]
  S([], { line: 11, speaker: 'K', mood: ok ? 'happy' : 'surprised', say: ok ? T(`${target} 能凑出来，剩下的数自然也是 ${target}。答案 = true。`, `${target} can be formed, so the rest also sums to ${target}. Answer = true.`) : T(`${target} 凑不出来。答案 = false。`, `${target} cannot be formed. Answer = false.`) })
  return steps
}
