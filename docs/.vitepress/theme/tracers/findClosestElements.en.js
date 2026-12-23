// (English narration)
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

  S({ line: 3, say: `Setup: keep the ${k} numbers closest to x = ${x} out of ${arr.length}. L and R stand at the two ends; the window now holds ${right - left + 1} numbers.` })

  while (right - left >= k) {
    const dl = Math.abs(arr[left] - x)
    const dr = Math.abs(arr[right] - x)
    if (dl > dr) {
      S({
        line: [4, 5, 6], marks: { ...outside(), [left]: 'conflict' }, speaker: 'L', mood: 'surprised', moodL: 'surprised',
        say: `L holds ${arr[left]}, ${dl} from x; R holds ${arr[right]}, ${dr} away. L is farther, so drop it and step right.`,
      })
      left++
    } else {
      S({
        line: [4, 5, 7, 8], marks: { ...outside(), [right]: 'conflict' }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `L holds ${arr[left]}, ${dl} from x; R holds ${arr[right]}, ${dr} away. ${dl === dr ? 'Equally far; the smaller one is preferred, so drop the larger, R' : 'R is farther, drop it'}, and step left.`,
      })
      right--
    }
  }

  const ans = arr.slice(left, right + 1)
  S({ line: 9, say: `Exactly ${k} numbers remain in the window: that is the result. Answer = ${JSON.stringify(ans)}.` })
  return steps
}
