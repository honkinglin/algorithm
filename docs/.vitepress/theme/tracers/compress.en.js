// Leetcode 443 · String Compression (English narration)
// Story: R counts runs of equal characters; L guards the next free slot of the output area and writes "character + count" at the front.
import { makeRecorder, win, only } from './_kit.js'

export const code = `class Solution:
    def compress(self, chars: List[str]) -> int:
        i = 0
        j = 0
        while j < len(chars):
            count = 0
            curr = chars[j]
            while j < len(chars) and chars[j] == curr:
                j += 1
                count += 1
            chars[i] = curr
            i += 1
            if count > 1:
                for digit in str(count):
                    chars[i] = digit
                    i += 1
        return i
`

export function trace({ chars = '' } = {}) {
  const a = [...(Array.isArray(chars) ? chars : String(chars))]
  if (!a.length) return only([], 'Please enter at least one character.')
  if (a.length > 60) return only([], 'At most 60 characters.')
  const { steps, snap } = makeRecorder(a)
  let i = 0
  let j = 0
  const S = (o) => {
    const marks = {}
    for (let k = 0; k < i; k++) marks[k] = 'add'
    return snap({ cells: [...a], marks: { ...marks, ...(o.marks || {}) }, left: i < a.length ? i : null, right: j < a.length ? j : null, vars: [{ name: 'i (write)', value: i }, { name: 'j (read)', value: j }], ...o, marks: { ...marks, ...(o.marks || {}) } })
  }
  S({ line: [3, 4], speaker: 'K', say: 'Compress runs of repeated characters into "character + count" (no count when it is 1), written straight back into the original array. R (j) counts how long each run is, and L (i) guards the next free slot of the output area and writes the result. The output never gets ahead of what has been read, so it never overwrites characters not yet read.' })
  while (j < a.length) {
    const start = j
    const curr = a[j]
    while (j < a.length && a[j] === curr) j++
    const count = j - start
    S({ line: [6, 7, 8, 9, 10], marks: Object.fromEntries(Array.from({ length: count }, (_, k) => [start + k, 'probe'])), window: win(start, j - 1), speaker: 'R', mood: 'happy', say: `R starts at cell ${start} and counts up to cell ${j - 1}: "${curr}" appears ${count} time${count > 1 ? 's' : ''} in a row.` })
    a[i] = curr
    i++
    S({ line: [11, 12], marks: { [i - 1]: 'add' }, speaker: 'L', say: `L writes the character "${curr}" to cell ${i - 1} and steps forward.` })
    if (count > 1) {
      const ds = String(count)
      const from = i
      for (const d of ds) { a[i] = d; i++ }
      S({ line: [13, 14, 15, 16], marks: Object.fromEntries(Array.from({ length: ds.length }, (_, k) => [from + k, 'add'])), speaker: 'L', mood: 'happy', say: `The count ${count} is greater than 1, so we write it, one digit at a time: ${[...ds].map((d) => `"${d}"`).join(', ')}, into cell ${from}${ds.length > 1 ? ` through cell ${i - 1}` : ''}.` })
    } else {
      S({ line: [13], marks: { [i - 1]: 'add' }, speaker: 'L', say: `It appears only once, so no count is written.` })
    }
  }
  S({ line: [17], speaker: 'K', mood: 'happy', say: `Everything is compressed. The first ${i} cells are "${a.slice(0, i).join('')}" and the rest does not matter. Answer = ${i}.`, marks: {}, window: win(0, i - 1) })
  return steps
}
