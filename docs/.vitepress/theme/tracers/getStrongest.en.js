// (English narration)
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def getStrongest(self, arr: List[int], k: int) -> List[int]:
        arr.sort()
        median = arr[(len(arr) - 1) // 2]
        ans = []
        left, right = 0, len(arr) - 1
        while k > 0:
            if abs(arr[left] - median) > abs(arr[right] - median):
                ans.append(arr[left])
                left += 1
            else:
                ans.append(arr[right])
                right -= 1
            k -= 1
        return ans
`

export function trace({ arr = [], k = 1 } = {}) {
  const raw = arr.map(String)
  if (!arr.length) return only(raw, 'Enter at least one number.')
  if (!(k >= 1 && k <= arr.length)) return only(raw, `k must be between 1 and ${arr.length}.`)
  const a = [...arr].sort((x, y) => x - y)
  const cells = a.map(String)
  const mid = (a.length - 1) >> 1
  const med = a[mid]
  const { steps, snap } = makeRecorder(raw)
  let left = 0
  let right = a.length - 1
  let rest = k
  const ans = []
  const picked = {}
  const S = (o) =>
    snap({
      cells, left: left <= right ? left : null, right: left <= right ? right : null,
      window: win(left, right), marks: { [mid]: 'ext', ...picked },
      vars: [{ name: 'median', value: med }, { name: 'k', value: rest }, { name: 'ans', value: `[${ans.join(',')}]` }],
      ...o,
    })

  snap({ cells: raw, line: 3, say: `Setup: sort first. Once sorted, the numbers farthest from the median are always at the two ends.` })
  snap({
    cells, marks: { [mid]: 'ext' }, line: [4, 5, 6], window: [0, a.length - 1],
    vars: [{ name: 'median', value: med }, { name: 'k', value: rest }],
    say: `Sorted. The median is ${med} at index (n−1)//2 = ${mid} (yellow). L and R stand at the two ends and pick the ${k} strongest.`,
  })

  while (rest > 0) {
    const dl = Math.abs(a[left] - med)
    const dr = Math.abs(a[right] - med)
    if (dl > dr) {
      ans.push(a[left])
      picked[left] = 'add'
      S({
        line: [7, 8, 9, 10, 13], marks: { [mid]: 'ext', ...picked }, speaker: 'L', mood: 'happy', moodL: 'happy',
        say: `L holds ${a[left]}, ${dl} from the median; R holds ${a[right]}, ${dr} away. L is stronger: take it and step right.`,
      })
      left++
    } else {
      ans.push(a[right])
      picked[right] = 'add'
      S({
        line: [7, 8, 11, 12, 13], marks: { [mid]: 'ext', ...picked }, speaker: 'R', mood: 'happy', moodR: 'happy',
        say: `L holds ${a[left]}, ${dl} from the median; R holds ${a[right]}, ${dr} away. ${dl === dr ? 'Equally far; the larger value counts as stronger, so take R on the right' : 'R is stronger, take it'}, and step left.`,
      })
      right--
    }
    rest--
  }

  S({ line: 14, say: `Picked ${k}. Answer = [${ans.join(",")}].` })
  return steps
}
