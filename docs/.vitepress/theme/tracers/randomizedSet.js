// Leetcode 380 · O(1) 时间插入、删除和获取随机元素
// 故事：衣帽架一字排开，再配一本座位簿。有人离开，就让最后一位补到空位上。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class RandomizedSet:
    def __init__(self):
        self.a = []
        self.pos = {}
    def insert(self, val: int) -> bool:
        if val in self.pos:
            return False
        self.pos[val] = len(self.a)
        self.a.append(val)
        return True
    def remove(self, val: int) -> bool:
        if val not in self.pos:
            return False
        i, last = self.pos[val], self.a[-1]
        self.a[i] = last
        self.pos[last] = i
        self.a.pop()
        del self.pos[val]
        return True
    def getRandom(self) -> int:
        return random.choice(self.a)
`

export function trace({ ops = [] } = {}) {
  const raw = Array.isArray(ops) ? ops : String(ops).split(/[;；\n]/).map((s) => s.trim().split(/[\s,，]+/)).filter((p) => p[0])
  const list = raw.map(([m, v]) => [{ insert: 'insert', remove: 'remove', getrandom: 'getRandom' }[String(m).toLowerCase()], v === undefined ? undefined : Number(v)])
  const bad = () => only([], T('最多 10 个操作，分号分开，如 insert 1;remove 2;getRandom。集合为空时不能 getRandom。', 'At most 10 operations, semicolon separated, e.g. insert 1;remove 2;getRandom. getRandom needs a non-empty set.'))
  if (!list.length || list.length > 10 || list.some(([m, v]) => !m || (m !== 'getRandom' && !Number.isInteger(v)))) return bad()
  const a = []
  const { steps, snap } = makeRecorder([])
  const results = []
  const S = (marks, o) => snap({ cells: [...a], marks, vars: [{ name: 'pos', value: a.map((v, i) => `${v}→${i}`).join('  ') || '-' }], ...o })
  S({}, { line: [3, 4], speaker: 'K', say: T('a 放元素，pos 记每个元素在 a 里的下标。', 'a holds the elements; pos records where each one sits in a.') })
  let picks = 0
  for (const [m, v] of list) {
    const i = a.indexOf(v)
    if (m === 'insert') {
      if (i >= 0) {
        results.push(false)
        S({ [i]: 'conflict' }, { line: [6, 7], speaker: 'K', mood: 'surprised', say: T(`insert ${v}：已经在了，返回 false。`, `insert ${v}: already present, return false.`) })
      } else {
        a.push(v)
        results.push(true)
        S({ [a.length - 1]: 'add' }, { line: [8, 9, 10], speaker: 'K', say: T(`insert ${v}：放到末尾，登记下标 ${a.length - 1}。`, `insert ${v}: append it and record index ${a.length - 1}.`) })
      }
    } else if (m === 'remove') {
      if (i < 0) {
        results.push(false)
        S({}, { line: [12, 13], speaker: 'K', mood: 'surprised', say: T(`remove ${v}：本来就没有，返回 false。`, `remove ${v}: not present, return false.`) })
      } else {
        const last = a[a.length - 1]
        S({ [i]: 'conflict', [a.length - 1]: 'probe' }, { line: [14], speaker: 'K', say: T(`remove ${v}：它在下标 ${i}，最后一个是 ${last}。`, `remove ${v}: it sits at index ${i} and the last element is ${last}.`) })
        a[i] = last
        a.pop()
        results.push(true)
        S(i < a.length ? { [i]: 'add' } : {}, { line: [15, 16, 17, 18, 19], speaker: 'K', say: i < a.length ? T(`让 ${last} 补到下标 ${i}，再删掉末尾。`, `Move ${last} into index ${i}, then drop the tail.`) : T('要删的正好在末尾，直接弹掉。', 'It is the last one, so just pop it.') })
      }
    } else {
      if (!a.length) return bad()
      const k = picks++ % a.length
      results.push(a[k])
      S({ [k]: 'probe' }, { line: [21], speaker: 'K', say: T(`getRandom：每个下标机会相同，这次假设抽到下标 ${k}，返回 ${a[k]}。`, `getRandom: every index is equally likely; say index ${k} comes up, returning ${a[k]}.`) })
    }
  }
  S({}, { line: [], speaker: 'K', mood: 'happy', say: T(`所有操作做完。答案 = ${JSON.stringify(results)}。`, `All operations are done. Answer = ${JSON.stringify(results)}.`) })
  return steps
}
