// Leetcode 658 · 找到 K 个最接近的元素
// 故事：有序数组里选一个长度 k 的"窗口"。小L、小R 站在两头，谁离 x 更远就淘汰谁，直到只剩 k 个。
import { makeRecorder, win } from './_kit.js'

export const code = `class Solution:
    def findClosestElements(self, arr: List[int], k: int, x: int) -> List[int]:
        left, right = 0, len(arr) - 1
        while right - left >= k:
            if abs(arr[left] - x) > abs(arr[right] - x):
                left += 1
            else:
                right -= 1
        return arr[left:right + 1]
`

export function trace({ arr = [], k = 1, x = 0 } = {}) {
  const cells = arr.map(String)
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = arr.length - 1
  const outside = () => {
    const m = {}
    for (let i = 0; i < left; i++) m[i] = 'drop'
    for (let i = right + 1; i < arr.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      left, right, window: win(left, right), marks: outside(),
      vars: [{ name: 'k', value: k }, { name: 'x', value: x }, { name: 'left', value: left }, { name: 'right', value: right }],
      ...o,
    })

  S({ line: 3, say: `准备：要从 ${arr.length} 个数里留下 ${k} 个最接近 x = ${x} 的。小L、小R 站在两头，窗口里现在有 ${right - left + 1} 个数。` })

  while (right - left >= k) {
    const dl = Math.abs(arr[left] - x)
    const dr = Math.abs(arr[right] - x)
    if (dl > dr) {
      S({
        line: [4, 5, 6], marks: { ...outside(), [left]: 'conflict' }, speaker: 'L', mood: 'surprised', moodL: 'surprised',
        say: `小L 的 ${arr[left]} 离 x 差 ${dl}，小R 的 ${arr[right]} 差 ${dr}。小L 更远，淘汰小L，往右一步。`,
      })
      left++
    } else {
      S({
        line: [4, 5, 7, 8], marks: { ...outside(), [right]: 'conflict' }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `小L 的 ${arr[left]} 离 x 差 ${dl}，小R 的 ${arr[right]} 差 ${dr}。${dl === dr ? '一样远，题目要小的优先，所以淘汰较大的小R' : '小R 更远，淘汰小R'}，往左一步。`,
      })
      right--
    }
  }

  const ans = arr.slice(left, right + 1)
  S({ line: 9, say: `窗口里正好剩 ${k} 个，就是答案 = ${JSON.stringify(ans)}。` })
  return steps
}
