// (English narration)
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
  if (numbers.length < 2) return only(cells, 'At least two numbers are needed.')
  if (numbers.some((v, i) => i && v < numbers[i - 1])) return only(cells, 'numbers must be sorted in ascending order (the premise of this problem).')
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

  S({ line: 3, say: `Setup: the array is already sorted. L stands on the smallest number, R on the largest, and they need to make ${target}.` })

  while (left < right) {
    const s = numbers[left] + numbers[right]
    const expr = `${p(numbers[left])} + ${p(numbers[right])} = ${s}`
    if (s > target) {
      S({
        line: [4, 5, 6, 7], marks: { ...outside(), [right]: 'conflict' }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `${expr}, more than ${target}. Moving L right only makes it bigger, so R's number is too big with any partner: R steps left (to a smaller one).`,
      })
      right--
    } else if (s < target) {
      S({
        line: [4, 5, 8, 9], marks: { ...outside(), [left]: 'conflict' }, speaker: 'L', mood: 'surprised', moodL: 'surprised',
        say: `${expr}, less than ${target}. Moving R left only makes it smaller, so L's number is too small with any partner: L steps right (to a bigger one).`,
      })
      left++
    } else {
      S({
        line: [4, 5, 10, 11], marks: { ...outside(), [left]: 'add', [right]: 'add' }, speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
        say: `${expr}, exactly ${target}! The problem counts indices from 1, so return [${left + 1},${right + 1}]. Answer = [${left + 1},${right + 1}].`,
      })
      return steps
    }
  }

  snap({
    marks: {}, line: [4], say: 'The two met without finding it (the problem guarantees a solution, so your own input has none). Answer = [].',
    vars: [{ name: 'target', value: target }],
  })
  return steps
}
