// Leetcode 605 · 种花问题
// 故事：从左到右一格一格看，只要这格是空地、左右邻居也没花（或到边了），就种一朵——能种就种，这是最划算的。
import { makeRecorder, only } from './_kit.js'

export const code = `class Solution:
    def canPlaceFlowers(self, flowerbed: List[int], n: int) -> bool:
        for i, flower in enumerate(flowerbed):
            if flower == 0 and (i == 0 or flowerbed[i - 1] == 0) and (i == len(flowerbed) - 1 or flowerbed[i + 1] == 0):
                flowerbed[i] = 1
                n -= 1
            if n <= 0:
                return True
        return False
`

export function trace({ flowerbed = [], n = 0 } = {}) {
  if (!flowerbed.length) return only([], '请输入至少一格花坛（0 是空地，1 是已有花）。')
  const a = flowerbed.map(Number)
  const planted = {}
  const { steps, snap } = makeRecorder(a.map(String))
  const S = (i, o) => {
    const marks = {}
    Object.keys(planted).forEach((k) => { marks[k] = 'add' })
    if (i !== null && marks[i] === undefined) marks[i] = 'probe'
    return snap({ cells: a.map(String), marks, right: i, vars: [{ name: 'n（还要种）', value: n }], ...o })
  }
  S(null, { line: [3], speaker: 'K', say: `花坛里 1 是已经有花，0 是空地，花不能种在相邻的格子。还要种 ${n} 朵。从左往右一格一格看，能种就种。` })
  if (n <= 0) {
    S(0, { line: [7, 8], speaker: 'K', mood: 'happy', say: '还要种的是 0 朵，已经够了。答案 = true。' })
    return steps
  }
  for (let i = 0; i < a.length; i++) {
    const leftOk = i === 0 || a[i - 1] === 0
    const rightOk = i === a.length - 1 || a[i + 1] === 0
    if (a[i] === 0 && leftOk && rightOk) {
      a[i] = 1
      planted[i] = true
      n--
      S(i, { line: [4, 5, 6], speaker: 'K', mood: 'happy', say: `第 ${i} 格是空地，${i === 0 ? '左边是花坛边界' : '左边没有花'}，${i === a.length - 1 ? '右边是花坛边界' : '右边没有花'}，种下一朵！还要种 ${n} 朵。` })
    } else {
      const why = a[i] === 1 ? '这里本来就有花' : !leftOk ? '左边有花，挨着了' : '右边有花，挨着了'
      S(i, { line: [4], speaker: 'K', say: `第 ${i} 格：${why}，不能种。` })
    }
    if (n <= 0) {
      S(i, { line: [7, 8], speaker: 'K', mood: 'happy', say: '需要种的花已经种够了，不用再看了。答案 = true。' })
      return steps
    }
  }
  S(null, { line: [9], speaker: 'K', mood: 'surprised', say: `整个花坛看完了，还差 ${n} 朵没种下。答案 = false。` })
  return steps
}
