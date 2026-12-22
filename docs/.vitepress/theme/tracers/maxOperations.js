// Leetcode 1679 · K 和数对的最大数目
// 故事：先把数排成从小到大的一队。小L 站最小的，小R 站最大的：
// 两人的和太大就让小R 退场，太小就让小L 退场，正好是 k 就凑成一对，两人一起退场。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def maxOperations(self, nums: List[int], k: int) -> int:
        nums.sort()
        l, r = 0, len(nums) - 1
        ans = 0
        while l < r:
            if nums[l] + nums[r] > k:
                r -= 1
            elif nums[l] + nums[r] < k:
                l += 1
            else:
                ans += 1
                l += 1
                r -= 1
        return ans
`

export function trace({ nums = [], k = 0 } = {}) {
  if (!nums.length) return only([], '请输入至少一个数字。')
  if (nums.length > 12) return only([], '最多 12 个数字。')
  const sorted = [...nums].sort((a, b) => a - b)
  const cells = sorted.map(String)
  const n = sorted.length
  const { steps, snap } = makeRecorder(cells)
  let l = 0
  let r = n - 1
  let ans = 0
  const done = []
  const outside = () => {
    const m = {}
    for (let i = 0; i < l; i++) m[i] = 'drop'
    for (let i = r + 1; i < n; i++) m[i] = 'drop'
    done.forEach((i) => { m[i] = 'add' })
    return m
  }
  const S = (o) =>
    snap({
      left: l < n ? l : null, right: r >= 0 ? r : null, window: l <= r ? [l, r] : null,
      vars: [{ name: 'k', value: k }, { name: 'l', value: l }, { name: 'r', value: r }, { name: 'ans', value: ans }],
      ...o,
      marks: { ...outside(), ...(o.marks ?? {}) },
    })
  S({ line: [3, 4, 5], speaker: 'K', say: `先排序${nums.some((v, i) => v !== sorted[i]) ? `，数组变成 [${sorted.join(',')}]` : '（本来就是有序的）'}。每一步要拿走和为 ${k} 的两个数。小L 站最小的，小R 站最大的，一共拿走 0 对。` })
  while (l < r) {
    const s = sorted[l] + sorted[r]
    const expr = `${sorted[l]} + ${sorted[r]} = ${s}`
    if (s > k) {
      S({ line: [6, 7, 8], marks: { [r]: 'conflict' }, speaker: 'R', mood: 'surprised', moodR: 'surprised', say: `${expr}，比 ${k} 大。小L 再往右只会更大，所以最右边这个 ${sorted[r]} 配谁都太大，让小R 退场（r 往左走）。` })
      r--
    } else if (s < k) {
      S({ line: [6, 9, 10], marks: { [l]: 'conflict' }, speaker: 'L', mood: 'surprised', moodL: 'surprised', say: `${expr}，比 ${k} 小。小R 再往左只会更小，所以最左边这个 ${sorted[l]} 配谁都太小，让小L 退场（l 往右走）。` })
      l++
    } else {
      ans++
      done.push(l, r)
      S({ line: [6, 11, 12, 13, 14], marks: { [l]: 'add', [r]: 'add' }, speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy', say: `${expr}，正好是 ${k}！凑成一对，拿走它们，操作数加 1，现在一共 ${ans} 对。两人一起往中间走一步。` })
      l++
      r--
    }
  }
  snap({ marks: outside(), vars: [{ name: 'k', value: k }, { name: 'ans', value: ans }], line: [15], speaker: 'N', mood: 'happy', say: `两人碰头了，没有更多的数对了。答案 = ${ans}。` })
  return steps
}
