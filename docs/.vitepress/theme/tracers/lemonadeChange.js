// Leetcode 860 · 柠檬水找零
// 故事：收银台里只记 5 元和 10 元各有几张，找 15 元时优先用 10 元。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def lemonadeChange(self, bills: List[int]) -> bool:
        five = ten = 0
        for b in bills:
            if b == 5:
                five += 1
            elif b == 10:
                five -= 1
                ten += 1
            elif ten:
                ten -= 1
                five -= 1
            else:
                five -= 3
            if five < 0:
                return False
        return True
`

export function trace({ bills = [] } = {}) {
  const a = (Array.isArray(bills) ? bills : String(bills).split(',')).map(Number)
  if (!a.length || a.length > 12 || a.some((v) => ![5, 10, 20].includes(v))) return only([], T('请输入 1 到 12 张钞票，只能是 5、10、20。', 'Enter 1 to 12 bills, each 5, 10 or 20.'))
  const { steps, snap } = makeRecorder(a)
  let five = 0
  let ten = 0
  const marks = {}
  const S = (o) => snap({ cells: a, marks: { ...marks }, vars: [{ name: 'five', value: five }, { name: 'ten', value: ten }], ...o })
  S({ line: 3, speaker: 'K', say: T('柠檬水 5 元一杯，开始时没有零钱。', 'Lemonade costs 5 and you start with no change.') })
  for (let i = 0; i < a.length; i++) {
    const b = a[i]
    let say
    let line
    if (b === 5) { five++; line = [5, 6]; say = T('收 5 元，不用找。', 'Take a 5, no change needed.') }
    else if (b === 10) { five--; ten++; line = [7, 8, 9]; say = T('收 10 元，要找一张 5 元。', 'Take a 10 and give back one 5.') }
    else if (ten) { ten--; five--; line = [10, 11, 12]; say = T('收 20 元，找一张 10 和一张 5，把 5 元留着。', 'Take a 20 and give back a 10 and a 5, saving fives.') }
    else { five -= 3; line = [13, 14]; say = T('收 20 元，没有 10 元，只能找三张 5 元。', 'Take a 20; with no 10, give back three 5s.') }
    const fail = five < 0
    marks[i] = fail ? 'conflict' : 'add'
    if (fail) {
      S({ line: [15, 16], speaker: 'K', mood: 'surprised', say: T(`第 ${i + 1} 位顾客的 ${b} 元找不开（5 元不够）。答案 = false。`, `Customer ${i + 1} paying ${b} cannot get change (not enough 5s). Answer = false.`) })
      return steps
    }
    S({ line, speaker: 'K', say })
  }
  S({ line: 17, speaker: 'K', mood: 'happy', say: T('每个人都找开了。答案 = true。', 'Everyone got correct change. Answer = true.') })
  return steps
}
