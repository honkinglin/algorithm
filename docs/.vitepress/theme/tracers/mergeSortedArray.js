// Leetcode 88 · 合并两个有序数组
// 故事：停车场后面留了空位，从最大的车开始往最后面停，谁也不会被挤掉。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def merge(self, nums1: List[int], m: int, nums2: List[int], n: int) -> None:
        i, j, k = m - 1, n - 1, m + n - 1
        while j >= 0:
            if i >= 0 and nums1[i] > nums2[j]:
                nums1[k] = nums1[i]
                i -= 1
            else:
                nums1[k] = nums2[j]
                j -= 1
            k -= 1
`

export function trace({ nums1 = [], m = 0, nums2 = [], n = 0 } = {}) {
  const sorted = (a) => a.every((v, i) => !i || a[i - 1] <= v)
  if (m < 0 || n < 0 || nums1.length !== m + n || nums2.length !== n || m + n > 10 || m + n < 1 || !sorted(nums1.slice(0, m)) || !sorted(nums2)) return only([], T('nums1 长度要是 m+n（后面补 0），两段都要有序，总长最多 10。', 'nums1 needs length m+n (padded with 0), both parts sorted, at most 10 in total.'))
  const a = [...nums1]
  const { steps, snap } = makeRecorder([])
  let i = m - 1
  let j = n - 1
  let k = m + n - 1
  const S = (o) => snap({ cells: a.map(String), pointers: [...(i >= 0 ? [{ name: 'i', index: i }] : []), ...(k >= 0 ? [{ name: 'k', index: k }] : [])], vars: [{ name: 'nums2', value: `[${nums2.join(',')}]` }, { name: 'j', value: j }], ...o })
  S({ line: 3, speaker: 'K', say: T('nums1 后面是空位。从后往前填，每次填两边剩下的里面最大的那个。', 'The back of nums1 is free. Fill from the end, always with the largest value left on either side.') })
  while (j >= 0) {
    if (i >= 0 && a[i] > nums2[j]) {
      const v = a[i]
      a[k] = v
      S({ line: [5, 6, 7], speaker: 'K', marks: { [k]: 'add', [i]: 'probe' }, say: T(`nums1 的 ${v} 比 nums2 的 ${nums2[j]} 大，把它搬到下标 ${k}。`, `${v} from nums1 beats ${nums2[j]} from nums2, so move it to index ${k}.`) })
      i--
    } else {
      a[k] = nums2[j]
      S({ line: [8, 9, 10], speaker: 'K', marks: { [k]: 'add' }, say: T(`放 nums2 的 ${nums2[j]} 到下标 ${k}。`, `Put ${nums2[j]} from nums2 at index ${k}.`) })
      j--
    }
    k--
  }
  S({ line: 4, speaker: 'K', mood: 'happy', say: T(`nums2 放完了，nums1 剩下的本来就在原位。答案 = [${a.join(',')}]。`, `nums2 is used up and the rest of nums1 is already in place. Answer = [${a.join(',')}].`) })
  return steps
}
