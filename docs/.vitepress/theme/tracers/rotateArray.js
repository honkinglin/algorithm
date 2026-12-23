// Leetcode 189 · 轮转数组
// 故事：整队先向后转，再让前后两个小队各自向后转，后面的人就到了前面。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def rotate(self, nums: List[int], k: int) -> None:
        def flip(l, r):
            while l < r:
                nums[l], nums[r] = nums[r], nums[l]
                l += 1
                r -= 1
        n = len(nums)
        k %= n
        flip(0, n - 1)
        flip(0, k - 1)
        flip(k, n - 1)
`

export function trace({ nums = [], k = 0 } = {}) {
  if (!nums.length || nums.length > 10 || k < 0) return only([], T('请输入 1 到 10 个数字，k 不能为负。', 'Enter 1 to 10 numbers and a non-negative k.'))
  const a = [...nums]
  const n = a.length
  const m = k % n
  const { steps, snap } = makeRecorder([])
  const S = (o) => snap({ cells: a.map(String), vars: [{ name: 'k', value: m }], ...o })
  S({ line: [8, 9], speaker: 'K', say: T(`向右轮转 ${k} 步，等于轮转 ${k} % ${n} = ${m} 步：最后 ${m} 个要搬到最前面。`, `Rotating right by ${k} is the same as by ${k} % ${n} = ${m}: the last ${m} must move to the front.`) })
  const flip = (l, r, line, name) => {
    if (l >= r) {
      S({ line, speaker: 'K', say: T(`${name}不到两个元素，不用翻。`, `${name} has fewer than two elements, nothing to flip.`) })
      return
    }
    S({ line, speaker: 'K', window: [l, r], say: T(`翻转${name}（下标 ${l} 到 ${r}）。`, `Reverse ${name} (index ${l} to ${r}).`) })
    for (let i = l, j = r; i < j; i++, j--) {
      ;[a[i], a[j]] = [a[j], a[i]]
      S({ line: [4, 5, 6, 7], speaker: 'K', window: [l, r], marks: { [i]: 'add', [j]: 'add' }, pointers: [{ name: 'L', index: i }, { name: 'R', index: j }], say: T(`交换两端：下标 ${i} 和 ${j}。`, `Swap the two ends: index ${i} and ${j}.`) })
    }
  }
  flip(0, n - 1, 10, T('整个数组', 'the whole array'))
  flip(0, m - 1, 11, T('前一段', 'the front part'))
  flip(m, n - 1, 12, T('后一段', 'the back part'))
  S({ line: 12, speaker: 'K', mood: 'happy', say: T(`三次翻转完成。答案 = [${a.join(',')}]。`, `Three reversals and we are done. Answer = [${a.join(',')}].`) })
  return steps
}
