// Leetcode 925 · 长按键入
// 故事：对照着名单看打字：对得上就一起往后走；对不上，只允许是上一个键按久了。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def isLongPressedName(self, name: str, typed: str) -> bool:
        i = 0
        for j, c in enumerate(typed):
            if i < len(name) and name[i] == c:
                i += 1
            elif j == 0 or c != typed[j - 1]:
                return False
        return i == len(name)
`

export function trace({ name = '', typed = '' } = {}) {
  if (!name || !typed || name.length > 14 || typed.length > 14) return only([], T('name 和 typed 都要是 1 到 14 个字符。', 'name and typed must each have 1 to 14 characters.'))
  const { steps, snap } = makeRecorder([])
  let i = 0
  const cols = Array.from({ length: Math.max(name.length, typed.length) }, (_, k) => k)
  const S = (j, kind, o) => snap({
    cells: [],
    table: { cols, rows: [
      { label: 'name', cells: cols.map((k) => name[k] ?? '-'), marks: Object.fromEntries(cols.filter((k) => k < i || k === i).map((k) => [k, k < i ? 'add' : 'probe'])) },
      { label: 'typed', cells: cols.map((k) => typed[k] ?? '-'), marks: j === null ? {} : { [j]: kind } },
    ] },
    vars: [{ name: 'i', value: i }],
    ...o,
  })
  S(null, null, { line: 3, speaker: 'K', say: T('i 指着 name 里下一个该打出来的字母。一个一个看 typed。', 'i points at the next letter of name that must appear. Read typed one key at a time.') })
  for (let j = 0; j < typed.length; j++) {
    const c = typed[j]
    if (i < name.length && name[i] === c) {
      i++
      S(j, 'add', { line: [4, 5, 6], speaker: 'K', say: T(`${c} 正是名单上要的字母，i 往后走。`, `${c} is exactly the wanted letter, so i advances.`) })
    } else if (j === 0 || c !== typed[j - 1]) {
      S(j, 'conflict', { line: [7, 8], speaker: 'K', mood: 'surprised', say: T(`${c} 对不上，也不是上一个键按久了。答案 = false。`, `${c} does not match and is not a held key either. Answer = false.`) })
      return steps
    } else {
      S(j, 'warn', { line: [5, 7], speaker: 'K', say: T(`${c} 和前一个键一样，是按久了，忽略。`, `${c} repeats the previous key: it was held, so ignore it.`) })
    }
  }
  const ok = i === name.length
  S(null, null, { line: 9, speaker: 'K', mood: ok ? 'happy' : 'surprised', say: ok ? T(`名字的每个字母都对上了。答案 = true。`, `Every letter of the name was matched. Answer = true.`) : T(`打完了，名字还差 ${name.length - i} 个字母。答案 = false。`, `typed ran out with ${name.length - i} letter${name.length - i === 1 ? '' : 's'} of the name missing. Answer = false.`) })
  return steps
}
