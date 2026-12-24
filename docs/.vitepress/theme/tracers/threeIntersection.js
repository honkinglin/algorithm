// Leetcode 1213 · 三个有序数组的交集
// 故事：三个人各翻一本排好号的书，页码小的人往后翻，三个人翻到同一页就记下。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def arraysIntersection(self, arr1: List[int], arr2: List[int], arr3: List[int]) -> List[int]:
        i = j = k = 0
        ans = []
        while i < len(arr1) and j < len(arr2) and k < len(arr3):
            a, b, c = arr1[i], arr2[j], arr3[k]
            if a == b == c:
                ans.append(a)
            top = max(a, b, c)
            i += a < top or a == b == c
            j += b < top or a == b == c
            k += c < top or a == b == c
        return ans
`

const rising = (a) => a.length <= 8 && a.every((v, i) => !i || v > a[i - 1])

export function trace({ arr1 = [], arr2 = [], arr3 = [] } = {}) {
  const lists = [arr1, arr2, arr3]
  if (!lists.every(rising)) return only([], T('三个数组都要严格递增，每个最多 8 个数。', 'All three arrays must be strictly increasing with at most 8 numbers each.'))
  const { steps, snap } = makeRecorder([])
  const n = Math.max(1, ...lists.map((a) => a.length))
  const cols = Array.from({ length: n }, (_, x) => x)
  const p = [0, 0, 0]
  const ans = []
  const S = (o) => snap({
    cells: [],
    table: { cols, rows: lists.map((a, r) => ({ label: `arr${r + 1}`, cells: cols.map((x) => (x < a.length ? String(a[x]) : '-')), marks: Object.fromEntries(cols.filter((x) => x <= p[r] && x < a.length).map((x) => [x, x === p[r] ? 'probe' : ans.includes(a[x]) ? 'add' : 'drop'])) })) },
    vars: [{ name: 'ans', value: JSON.stringify(ans) }],
    ...o,
  })
  S({ line: [3, 4], speaker: 'K', say: T('三个指针各指着一个数组的开头。只有比别人小的才需要往后走。', 'One pointer at the start of each array. Only a value smaller than the others needs to advance.') })
  while (p.every((x, r) => x < lists[r].length)) {
    const v = p.map((x, r) => lists[r][x])
    const same = v[0] === v[1] && v[1] === v[2]
    const top = Math.max(...v)
    if (same) {
      ans.push(v[0])
      S({ line: [6, 7, 8], speaker: 'K', mood: 'happy', say: T(`三个都是 ${v[0]}，记下，三个指针一起前进。`, `All three show ${v[0]}: record it and advance every pointer.`) })
      for (let r = 0; r < 3; r++) p[r]++
    } else {
      const moved = v.map((x, r) => (x < top ? `arr${r + 1}` : null)).filter(Boolean)
      S({ line: [9, 10, 11, 12], speaker: 'K', say: T(`现在是 ${v.join('、')}，最大的是 ${top}。比它小的（${moved.join('、')}）往后走。`, `We see ${v.join(', ')}; the largest is ${top}. The smaller ones (${moved.join(', ')}) advance.`) })
      v.forEach((x, r) => { if (x < top) p[r]++ })
    }
  }
  S({ line: 13, speaker: 'K', mood: 'happy', say: T(`有一个数组走完了，不会再有公共的数。答案 = ${JSON.stringify(ans)}。`, `One array is exhausted, so nothing more can be shared. Answer = ${JSON.stringify(ans)}.`) })
  return steps
}
