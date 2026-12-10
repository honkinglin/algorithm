// Leetcode 49 · 字母异位词分组
// 故事：每个单词把字母排好序，得到一张"标签"。同一个标签的单词，放进同一个抽屉。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = defaultdict(list)
        for word in strs:
            key = ''.join(sorted(word))
            groups[key].append(word)
        return list(groups.values())
`

const show = (w) => (w === '' ? '∅' : w)

export function trace({ strs = [] } = {}) {
  const words = Array.isArray(strs) ? strs : String(strs).split(',').map((x) => x.trim()).filter((x) => x !== '')
  if (!words.length) return only([], '请输入至少一个单词。')
  const cells = words.map(show)
  const { steps, snap } = makeRecorder(cells)
  const groups = new Map()
  const drawers = () => [...groups].map(([k, g]) => `${k === '' ? '∅' : k} → ${g.map(show).join('、')}`)
  const marks = {}

  const S = ({ i = null, ...o }) =>
    snap({
      right: i, marks: { ...marks },
      vars: [{ name: '抽屉 groups', kind: 'set', value: drawers() }],
      ...o,
    })

  S({ line: 3, say: '准备：一排抽屉（哈希表 groups），一开始是空的。小R 从头开始，一个个单词看。字母排好序后的结果，就是抽屉上的标签。' })

  words.forEach((w, i) => {
    const key = [...w].sort().join('')
    const had = groups.has(key)
    if (!had) groups.set(key, [])
    groups.get(key).push(w)
    marks[i] = 'add'
    S({
      i, line: [4, 5, 6], marks: { ...marks, [i]: 'probe' }, speaker: 'R', mood: had ? 'happy' : 'calm', moodR: had ? 'happy' : 'calm',
      say: `看到「${show(w)}」，字母排好序是「${key === '' ? '空' : key}」。` +
        (had ? `抽屉「${key}」已经有了，把它放进去，现在抽屉里有 ${groups.get(key).length} 个。` : `没有「${key === '' ? '空' : key}」这个标签的抽屉，新开一个，把它放进去。`),
    })
  })

  const ans = [...groups.values()]
  S({ line: 7, say: `全部放完了，一个抽屉就是一组，共 ${ans.length} 组，答案 = ${JSON.stringify(ans)}。` })
  return steps
}
