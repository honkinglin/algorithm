// (English narration)
// Leetcode 1732 · Find the Highest Altitude
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def largestAltitude(self, gain: List[int]) -> int:
        highest = 0
        curr = 0
        for g in gain:
            curr += g
            highest = max(highest, curr)
        return highest
`

export function trace({ gain = [] } = {}) {
  const cells = gain.map(String)
  if (!gain.length) return only(cells, 'Please enter at least one number.')
  const { steps, snap } = makeRecorder(cells)
  let curr = 0
  let highest = 0
  const alt = [0]
  const S = (o) => snap({ vars: [{ name: 'curr (altitude now)', value: curr }, { name: 'highest', value: highest }, { name: 'altitudes so far', value: `[${alt.join(',')}]` }], ...o })
  S({ line: [3, 4], say: 'The start is at altitude 0, which counts too, so highest starts at 0.' })
  const done = {}
  gain.forEach((g, i) => {
    curr += g
    alt.push(curr)
    const rec = curr > highest
    highest = Math.max(highest, curr)
    S({
      line: [5, 6, 7], right: i, marks: { ...done, [i]: rec ? 'add' : 'probe' }, speaker: 'R', mood: rec ? 'happy' : 'calm', moodR: rec ? 'happy' : 'calm',
      say: `This stretch goes ${g >= 0 ? 'up' : 'down'} ${Math.abs(g)}, so the altitude becomes ${curr}. ` + (rec ? `New highest point ${highest} 🎉` : `It does not beat the highest point ${highest}.`),
    })
    done[i] = 'drop'
  })
  S({ line: 8, marks: done, say: `The ride is over; the highest altitude is ${highest}. Answer = ${highest}.` })
  return steps
}
