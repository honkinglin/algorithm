// Leetcode 443 · 压缩字符串
// 故事：小R 一组一组地数连续相同的字符，小L 守着「压缩成品」的下一个空位，把「字符 + 次数」写到前面。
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
  if (!a.length) return only([], '请输入至少一个字符。')
  if (a.length > 60) return only([], '最多 60 个字符。')
  const { steps, snap } = makeRecorder(a)
  let i = 0
  let j = 0
  const S = (o) => {
    const marks = {}
    for (let k = 0; k < i; k++) marks[k] = 'add'
    return snap({ cells: [...a], marks: { ...marks, ...(o.marks || {}) }, left: i < a.length ? i : null, right: j < a.length ? j : null, vars: [{ name: 'i（写）', value: i }, { name: 'j（读）', value: j }], ...o, marks: { ...marks, ...(o.marks || {}) } })
  }
  S({ line: [3, 4], speaker: 'K', say: '把连续重复的字符压缩成「字符 + 次数」（次数是 1 就不写次数），而且要直接写回原数组。小R（j）往后数每一组有多长，小L（i）守着成品区的下一个空位，写下结果。成品永远不会超过已经读过的部分，所以不会覆盖还没读的字符。' })
  while (j < a.length) {
    const start = j
    const curr = a[j]
    while (j < a.length && a[j] === curr) j++
    const count = j - start
    S({ line: [6, 7, 8, 9, 10], marks: Object.fromEntries(Array.from({ length: count }, (_, k) => [start + k, 'probe'])), window: win(start, j - 1), speaker: 'R', mood: 'happy', say: `小R 从第 ${start} 格出发，一路数到第 ${j - 1} 格：「${curr}」连续出现了 ${count} 次。` })
    a[i] = curr
    i++
    S({ line: [11, 12], marks: { [i - 1]: 'add' }, speaker: 'L', say: `小L 把字符「${curr}」写到第 ${i - 1} 格，往后走一步。` })
    if (count > 1) {
      const ds = String(count)
      const from = i
      for (const d of ds) { a[i] = d; i++ }
      S({ line: [13, 14, 15, 16], marks: Object.fromEntries(Array.from({ length: ds.length }, (_, k) => [from + k, 'add'])), speaker: 'L', mood: 'happy', say: `次数 ${count} 大于 1，要写出来。数字要一位一位写：${[...ds].map((d) => `「${d}」`).join('、')}，写到第 ${from}${ds.length > 1 ? ` 到第 ${i - 1}` : ''} 格。` })
    } else {
      S({ line: [13], marks: { [i - 1]: 'add' }, speaker: 'L', say: `只出现了 1 次，不用写次数。` })
    }
  }
  S({ line: [17], speaker: 'K', mood: 'happy', say: `全部压缩完了。前 ${i} 格是「${a.slice(0, i).join('')}」，后面的内容不重要。答案 = ${i}。`, marks: {}, window: win(0, i - 1) })
  return steps
}
