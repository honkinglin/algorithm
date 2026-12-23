// (English narration)
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def minimumRecolors(self, blocks: str, k: int) -> int:
        white = 0
        for i in range(k):
            if blocks[i] == 'W':
                white += 1
        ans = white
        for i in range(k, len(blocks)):
            if blocks[i - k] == 'W':
                white -= 1
            if blocks[i] == 'W':
                white += 1
            ans = min(ans, white)
        return ans
`

export function trace({ blocks = '', k = 1 } = {}) {
  const cells = [...blocks.toUpperCase()].filter((c) => c === 'W' || c === 'B')
  if (!cells.length) return only(cells, 'Enter a string made of W and B.')
  if (!(k >= 1 && k <= cells.length)) return only(cells, `k must be between 1 and ${cells.length}.`)
  const { steps, snap } = makeRecorder(cells)
  let white = 0
  let ans = 0
  const paint = (l, r) => {
    const m = {}
    for (let i = l; i <= r; i++) m[i] = cells[i] === 'W' ? 'warn' : 'add'
    return m
  }
  const S = (o) => snap({ vars: [{ name: 'white', value: white }, { name: 'ans', value: ans }], ...o })

  snap({ line: 3, say: `Setup: find a consecutive stretch of ${k} and make it all black. The number of white blocks (W) in the window is the number of recolors.` })
  for (let i = 0; i < k; i++) if (cells[i] === 'W') white++
  ans = white
  S({
    line: [4, 5, 6, 7], window: [0, k - 1], left: 0, right: k - 1, marks: paint(0, k - 1),
    speaker: 'R', say: `First look at the first ${k} blocks: ${white} white, ${white} recolor(s) make it all black. ans = ${ans}.`,
  })
  for (let i = k; i < cells.length; i++) {
    const out = cells[i - k]
    const inn = cells[i]
    if (out === 'W') white--
    if (inn === 'W') white++
    const rec = white < ans
    ans = Math.min(ans, white)
    S({
      line: [8, 9, 10, 11, 12, 13], window: [i - k + 1, i], left: i - k + 1, right: i, marks: { ...paint(i - k + 1, i), [i - k]: 'drop' },
      speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `L lets go of ${out}, R takes in ${inn}, ${white} white block(s) in the window.` + (rec ? `Fewer, a new record ${ans} 🎉` : `Not fewer than the record ${ans}.`),
    })
  }
  S({ line: 14, say: `Every window has been checked, the minimum is ${ans} recolor(s). Answer = ${ans}.` })
  return steps
}
