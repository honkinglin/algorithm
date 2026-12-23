// (English narration)
import { makeRecorder } from './_kit.js'

export const code = `class Solution:
    def triangleNumber(self, nums: List[int]) -> int:
        nums.sort()
        count = 0
        for k in range(len(nums) - 1, 1, -1):
            i, j = 0, k - 1
            while i < j:
                if nums[i] + nums[j] > nums[k]:
                    count += j - i
                    j -= 1
                else:
                    i += 1
        return count
`

export function trace({ nums = [] } = {}) {
  const raw = nums.map(String)
  const a = [...nums].sort((x, y) => x - y)
  const cells = a.map(String)
  const { steps, snap } = makeRecorder(raw)
  let count = 0

  snap({ cells: raw, line: 3, vars: [{ name: 'count', value: 0 }], say: 'Setup: sort the sticks by length first. Once sorted, a triangle is possible whenever the two shorter sides add up to more than the longest.' })
  snap({ cells, line: 4, vars: [{ name: 'count', value: 0 }], say: 'Sorted. Now, from the far right, fix each stick in turn as the longest side (captain K).' })

  for (let k = a.length - 1; k >= 2; k--) {
    let i = 0
    let j = k - 1
    const out = () => {
      const m = {}
      for (let x = k + 1; x < a.length; x++) m[x] = 'drop'
      return m
    }
    const S = (o) =>
      snap({
        cells, window: [0, k - 1],
        pointers: [{ name: 'K', index: k }, ...(i < j ? [{ name: 'L', index: i, mood: o.moodL }, { name: 'R', index: j, mood: o.moodR }] : [])],
        vars: [{ name: 'k', value: k }, { name: 'i', value: i }, { name: 'j', value: j }, { name: 'count', value: count }],
        ...o,
      })
    S({
      line: [5, 6], marks: out(), speaker: 'K',
      say: `Fix captain K at index ${k} (length ${a[k]}). L stands at the far left, R just left of the captain, and they close in within [0, ${k - 1}].`,
    })
    while (i < j) {
      const sum = a[i] + a[j]
      if (sum > a[k]) {
        const add = j - i
        count += add
        S({
          line: [7, 8, 9, 10], marks: { ...out(), [k]: 'ext', [j]: 'add', ...Object.fromEntries(Array.from({ length: add }, (_, d) => [i + d, 'add'])) },
          speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
          say: `${a[i]} + ${a[j]} = ${sum} > ${a[k]}. The numbers right of L (up to index ${j - 1}) are no smaller than ${a[i]}, so with ${a[j]} they are long enough too. That gives ${add} triangles at once, total ${count}. R steps left.`,
        })
        j--
      } else {
        S({
          line: [7, 8, 11, 12], marks: { ...out(), [k]: 'ext', [i]: 'conflict' },
          speaker: 'L', mood: 'surprised', moodL: 'surprised', moodR: 'surprised',
          say: `${a[i]} + ${a[j]} = ${sum}, not more than ${a[k]}. Moving R left only makes it shorter, so L's stick is too short: take a longer one, L steps right.`,
        })
        i++
      }
    }
  }

  snap({
    cells, line: 13, vars: [{ name: 'count', value: count }],
    say: `Every longest side has been tried, ${count} in total. Answer = ${count}.`,
  })
  return steps
}
