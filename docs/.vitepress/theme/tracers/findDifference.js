// Leetcode 2215 · 找出两数组的不同
// 故事：先把两个数组各自去重成"名册"（集合），再互相查：我的名册上有、对方名册上没有的，就是我独有的。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def findDifference(self, nums1: List[int], nums2: List[int]) -> List[List[int]]:
        s1, s2 = set(nums1), set(nums2)
        only1 = []
        for n1 in sorted(s1):
            if n1 not in s2:
                only1.append(n1)
        only2 = []
        for n2 in sorted(s2):
            if n2 not in s1:
                only2.append(n2)
        return [only1, only2]
`

const uniq = (a) => [...new Set(a)].sort((x, y) => x - y)

export function trace({ nums1 = [], nums2 = [] } = {}) {
  if (!nums1.length || !nums2.length) return only([], '两个数组都至少要有一个数字。')
  const s1 = uniq(nums1)
  const s2 = uniq(nums2)
  const { steps, snap } = makeRecorder(nums1.map(String))
  const only1 = []
  const only2 = []
  const V = () => [
    { name: 's1', kind: 'set', value: s1 },
    { name: 's2', kind: 'set', value: s2 },
    { name: 'only1', value: `[${only1.join(',')}]` },
    { name: 'only2', value: `[${only2.join(',')}]` },
  ]

  snap({ cells: nums1.map(String), line: 3, vars: [], say: '准备：先看 nums1。' })
  snap({
    cells: s1.map(String), line: 3, vars: V(),
    say: `把两个数组各自去重，变成两份名册：s1 = {${s1.join(',')}}，s2 = {${s2.join(',')}}。重复的数字只留一个。`,
  })

  const m1 = {}
  s1.forEach((x, i) => {
    const out = !s2.includes(x)
    if (out) only1.push(x)
    m1[i] = out ? 'add' : 'drop'
    snap({
      cells: s1.map(String), right: i, marks: { ...m1 }, line: out ? [5, 6, 7] : [5, 6], vars: V(), speaker: 'R', mood: out ? 'happy' : 'calm', moodR: out ? 'happy' : 'calm',
      say: out ? `s1 里的 ${x}，s2 名册上没有，是 nums1 独有的，记下。` : `s1 里的 ${x}，s2 名册上也有，不算独有，跳过。`,
    })
  })

  snap({ cells: s2.map(String), line: 8, vars: V(), say: 'nums1 的独有项找完了。反过来，找 nums2 独有的。' })

  const m2 = {}
  s2.forEach((x, i) => {
    const out = !s1.includes(x)
    if (out) only2.push(x)
    m2[i] = out ? 'add' : 'drop'
    snap({
      cells: s2.map(String), right: i, marks: { ...m2 }, line: out ? [9, 10, 11] : [9, 10], vars: V(), speaker: 'R', mood: out ? 'happy' : 'calm', moodR: out ? 'happy' : 'calm',
      say: out ? `s2 里的 ${x}，s1 名册上没有，是 nums2 独有的，记下。` : `s2 里的 ${x}，s1 名册上也有，跳过。`,
    })
  })

  snap({ cells: s2.map(String), marks: m2, line: 12, vars: V(), say: `两边都查完了，答案 = ${JSON.stringify([only1, only2])}。` })
  return steps
}
