// Leetcode 167 · 两数之和 II - 输入有序数组
// 故事：数组已经从小到大排好。小L 从最小的开始，小R 从最大的开始：
// 和太大动小R（换小的），和太小动小L（换大的）。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        left, right = 0, len(numbers) - 1
        while left < right:
            s = numbers[left] + numbers[right]
            if s > target:
                right -= 1
            elif s < target:
                left += 1
            else:
                return [left + 1, right + 1]
`

const p = (v) => (v < 0 ? `(${v})` : `${v}`)

export function trace({ numbers = [], target = 0 } = {}) {
  const cells = numbers.map(String)
  if (numbers.length < 2) return only(cells, '至少要有两个数字。')
  if (numbers.some((v, i) => i && v < numbers[i - 1])) return only(cells, 'numbers 要按从小到大排好序（这题的前提）。')
  const { steps, snap } = makeRecorder(cells)
  let left = 0
  let right = numbers.length - 1

  const outside = () => {
    const m = {}
    for (let i = 0; i < left; i++) m[i] = 'drop'
    for (let i = right + 1; i < numbers.length; i++) m[i] = 'drop'
    return m
  }
  const S = (o) =>
    snap({
      left, right, window: [left, right],
      vars: [{ name: 'target', value: target }, { name: 'left', value: left }, { name: 'right', value: right }],
      ...o,
    })

  S({ line: 3, say: `准备：数组已经排好序。小L 站在最小的数上，小R 站在最大的数上，要凑出和 ${target}。` })

  while (left < right) {
    const s = numbers[left] + numbers[right]
    const expr = `${p(numbers[left])} + ${p(numbers[right])} = ${s}`
    if (s > target) {
      S({
        line: [4, 5, 6, 7], marks: { ...outside(), [right]: 'conflict' }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `${expr}，比 ${target} 大。小L 再往右只会更大，所以小R 这个数配谁都太大了，让小R 往左走（换一个小的）。`,
      })
      right--
    } else if (s < target) {
      S({
        line: [4, 5, 8, 9], marks: { ...outside(), [left]: 'conflict' }, speaker: 'L', mood: 'surprised', moodL: 'surprised',
        say: `${expr}，比 ${target} 小。小R 再往左只会更小，所以小L 这个数配谁都太小了，让小L 往右走（换一个大的）。`,
      })
      left++
    } else {
      S({
        line: [4, 5, 10, 11], marks: { ...outside(), [left]: 'add', [right]: 'add' }, speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
        say: `${expr}，正好等于 ${target}！题目的下标从 1 开始，所以返回 [${left + 1},${right + 1}]，答案 = [${left + 1},${right + 1}]。`,
      })
      return steps
    }
  }

  snap({
    marks: {}, line: [4], say: '两人碰头了，没有找到（题目保证一定有解，所以是你自己的输入没有解）。答案 = []。',
    vars: [{ name: 'target', value: target }],
  })
  return steps
}
