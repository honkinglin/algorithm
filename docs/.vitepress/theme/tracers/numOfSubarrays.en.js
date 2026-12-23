// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def numOfSubarrays(self, arr: List[int], k: int, threshold: int) -> int:
        window_sum = sum(arr[:k])
        count = 1 if window_sum >= k * threshold else 0
        for i in range(k, len(arr)):
            window_sum += arr[i] - arr[i - k]
            if window_sum >= k * threshold:
                count += 1
        return count
`

export function trace({ arr = [], k = 1, threshold = 0 } = {}) {
  const cells = arr.map(String)
  if (!arr.length) return only(cells, 'Enter at least one number.')
  if (!(k >= 1 && k <= arr.length)) return only(cells, `k must be between 1 and ${arr.length}.`)
  const { steps, snap } = makeRecorder(cells)
  const need = k * threshold
  let sum = arr.slice(0, k).reduce((a, b) => a + b, 0)
  let count = 0
  const S = (o) =>
    snap({ vars: [{ name: 'window_sum', value: sum }, { name: `k×threshold`, value: need }, { name: 'count', value: count }], ...o })

  snap({ line: 3, say: `Setup: the bracelet has a fixed length ${k}. Average ≥ ${threshold} means total ≥ ${k} × ${threshold} = ${need}, no decimals needed.` })
  const first = sum >= need
  if (first) count++
  S({
    line: [3, 4], window: [0, k - 1], left: 0, right: k - 1, marks: Object.fromEntries(arr.slice(0, k).map((_, i) => [i, first ? 'add' : 'drop'])),
    speaker: 'R', mood: first ? 'happy' : 'calm', moodR: first ? 'happy' : 'calm',
    say: `The first bracelet totals ${sum}, ${first ? `≥ ${need}, valid, count = 1` : `< ${need}, not valid`}.`,
  })

  for (let i = k; i < arr.length; i++) {
    const out = arr[i - k]
    const inn = arr[i]
    sum += inn - out
    const ok = sum >= need
    if (ok) count++
    S({
      line: ok ? [5, 6, 7, 8] : [5, 6, 7], window: [i - k + 1, i], left: i - k + 1, right: i, marks: { [i]: ok ? 'add' : 'drop', [i - k]: 'drop' },
      speaker: 'R', mood: ok ? 'happy' : 'calm', moodR: ok ? 'happy' : 'calm',
      say: `R threads ${inn}, L takes off ${out}, total = ${sum}.` + (ok ? `≥ ${need}, valid, count = ${count}.` : `< ${need}, not valid.`),
    })
  }

  S({ line: 9, say: `Every bracelet has been checked. Answer = ${count}.` })
  return steps
}
