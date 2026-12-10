// Leetcode 1207 · 独一无二的出现次数
// 故事：第一轮，数每个数出现几次；第二轮，把"出现次数"一个个放进集合，放不进去（已经有了）就说明撞车了。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def uniqueOccurrences(self, arr: List[int]) -> bool:
        count = Counter(arr)
        occurrences = set()
        for freq in count.values():
            if freq in occurrences:
                return False
            occurrences.add(freq)
        return True
`

export function trace({ arr = [] } = {}) {
  if (!arr.length) return only([], '请输入至少一个数字。')
  const { steps, snap } = makeRecorder(arr.map(String))
  const count = new Map()
  const tally = () => [...count].map(([k, v]) => `${k}×${v}`)

  snap({ line: 3, marks: {}, vars: [{ name: '计数 count', kind: 'set', value: [] }], say: '准备：第一轮，先数每个数出现了几次，记在计数本 count 里。' })
  const m1 = {}
  arr.forEach((x, i) => {
    count.set(x, (count.get(x) ?? 0) + 1)
    m1[i] = 'add'
    snap({
      right: i, line: 3, marks: { ...m1 }, speaker: 'R',
      vars: [{ name: '计数 count', kind: 'set', value: tally() }],
      say: `看到第 ${i} 格的 ${x}，计数本里「${x}」记成 ${count.get(x)} 次。`,
    })
  })

  const pairs = [...count]
  const cells = pairs.map(([k, v]) => `${k}×${v}`)
  const seen = new Set()
  const m2 = {}
  const S = ({ i = null, ...o }) =>
    snap({
      cells, right: i,
      vars: [{ name: '已出现的次数 occurrences', kind: 'set', value: [...seen] }],
      ...o,
    })
  S({ line: 4, say: `数完了：${tally().join('、')}（数字×次数）。第二轮，把每个数的「次数」依次放进集合，看有没有重复。` })

  for (let i = 0; i < pairs.length; i++) {
    const [k, f] = pairs[i]
    if (seen.has(f)) {
      m2[i] = 'conflict'
      S({
        i, line: [5, 6, 7], marks: { ...m2 }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: `${k} 出现 ${f} 次，可是集合里已经有「${f}」了——有两个数出现次数相同，答案 = false。`,
      })
      return steps
    }
    seen.add(f)
    m2[i] = 'add'
    S({ i, line: [5, 6, 8], marks: { ...m2 }, speaker: 'R', mood: 'happy', moodR: 'happy', say: `${k} 出现 ${f} 次，集合里还没有「${f}」，放进去。` })
  }

  S({ line: 9, marks: { ...m2 }, say: '所有的次数都放进去了，没有重复，答案 = true。' })
  return steps
}
