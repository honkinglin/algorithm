// Leetcode 605 · Can Place Flowers (English narration)
// Story: look at plots from left to right; if a plot is empty and has no flower next to it (or is at an edge), plant one. Planting whenever possible is optimal.
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def canPlaceFlowers(self, flowerbed: List[int], n: int) -> bool:
        for i, flower in enumerate(flowerbed):
            if flower == 0 and (i == 0 or flowerbed[i - 1] == 0) and (i == len(flowerbed) - 1 or flowerbed[i + 1] == 0):
                flowerbed[i] = 1
                n -= 1
            if n <= 0:
                return True
        return False
`

export function trace({ flowerbed = [], n = 0 } = {}) {
  if (!flowerbed.length) return only([], 'Please enter at least one plot (0 is empty, 1 has a flower).')
  const a = flowerbed.map(Number)
  const planted = {}
  const { steps, snap } = makeRecorder(a.map(String))
  const S = (i, o) => {
    const marks = {}
    Object.keys(planted).forEach((k) => { marks[k] = 'add' })
    if (i !== null && marks[i] === undefined) marks[i] = 'probe'
    return snap({ cells: a.map(String), marks, right: i, vars: [{ name: 'n (left to plant)', value: n }], ...o })
  }
  S(null, { line: [3], speaker: 'K', say: `In the flowerbed, 1 means a flower is already there and 0 is empty. Flowers cannot be planted in adjacent plots. ${n} left to plant. Go left to right and plant whenever possible.` })
  if (n <= 0) {
    S(0, { line: [7, 8], speaker: 'K', mood: 'happy', say: '0 left to plant, that is already enough. Answer = true.' })
    return steps
  }
  for (let i = 0; i < a.length; i++) {
    const leftOk = i === 0 || a[i - 1] === 0
    const rightOk = i === a.length - 1 || a[i + 1] === 0
    if (a[i] === 0 && leftOk && rightOk) {
      a[i] = 1
      planted[i] = true
      n--
      S(i, { line: [4, 5, 6], speaker: 'K', mood: 'happy', say: `Plot ${i} is empty, ${i === 0 ? 'the left side is the edge of the bed' : 'no flower on the left'}, ${i === a.length - 1 ? 'the right side is the edge of the bed' : 'no flower on the right'}, so plant one! ${n} left to plant.` })
    } else {
      const why = a[i] === 1 ? 'there is already a flower here' : !leftOk ? 'a flower on the left is adjacent' : 'a flower on the right is adjacent'
      S(i, { line: [4], speaker: 'K', say: `Plot ${i}: ${why}, so we cannot plant.` })
    }
    if (n <= 0) {
      S(i, { line: [7, 8], speaker: 'K', mood: 'happy', say: 'We have planted enough, no need to look further. Answer = true.' })
      return steps
    }
  }
  S(null, { line: [9], speaker: 'K', mood: 'surprised', say: `Checked the whole bed, still ${n} left to plant. Answer = false.` })
  return steps
}
