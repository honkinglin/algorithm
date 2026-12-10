// Leetcode 611 · 有效三角形的个数
// 故事：排好序后，固定最长边 K（队长），小L、小R 在它左边夹逼：
// 两条短边之和 > 最长边，就能围成三角形。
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

  snap({ cells: raw, line: 3, vars: [{ name: 'count', value: 0 }], say: '准备：先把木棍按长度排序。排好序后，只要两条短边之和大于最长边，就能围成三角形。' })
  snap({ cells, line: 4, vars: [{ name: 'count', value: 0 }], say: '排好序了。接下来从最右边开始，依次固定每一根做"最长边"（队长 K）。' })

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
      say: `固定队长 K = 第 ${k} 格（长 ${a[k]}）。小L 站最左，小R 站队长左边一格，在 [0, ${k - 1}] 里夹逼。`,
    })
    while (i < j) {
      const sum = a[i] + a[j]
      if (sum > a[k]) {
        const add = j - i
        count += add
        S({
          line: [7, 8, 9, 10], marks: { ...out(), [k]: 'ext', [j]: 'add', ...Object.fromEntries(Array.from({ length: add }, (_, d) => [i + d, 'add'])) },
          speaker: 'R', mood: 'happy', moodL: 'happy', moodR: 'happy',
          say: `${a[i]} + ${a[j]} = ${sum} > ${a[k]}。小L 右边的数（到第 ${j - 1} 格）都不比 ${a[i]} 小，和它们配 ${a[j]} 也都够长。一口气得到 ${add} 个三角形，累计 ${count}。小R 往左一步。`,
        })
        j--
      } else {
        S({
          line: [7, 8, 11, 12], marks: { ...out(), [k]: 'ext', [i]: 'conflict' },
          speaker: 'L', mood: 'surprised', moodL: 'surprised', moodR: 'surprised',
          say: `${a[i]} + ${a[j]} = ${sum}，不大于 ${a[k]}。小R 再往左只会更短，所以是小L 这条太短，换个长的：小L 往右一步。`,
        })
        i++
      }
    }
  }

  snap({
    cells, line: 13, vars: [{ name: 'count', value: count }],
    say: `所有"最长边"都试过了，一共 ${count} 个，答案 = ${count}。`,
  })
  return steps
}
