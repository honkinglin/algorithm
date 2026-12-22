// 同构字符串 / 单词规律 共用的引擎：
// 两本"对照表"，key→val 和 val→key，同一个 key 只能配同一个 val，不同的 key 不能配同一个 val。
import { makeRecorder } from './_kit.js'
import { T } from './_lang.js'

export function bijection({ keys, vals, kName, vName, LN, ok, cellOf, extra = [] }) {
  const n = Math.min(keys.length, vals.length)
  const cells = keys.map((k, i) => cellOf(k, i))
  const { steps, snap } = makeRecorder(cells)
  const kv = new Map()
  const vk = new Map()
  const marks = {}
  const S = ({ i = null, ...o }) =>
    snap({
      right: i, marks: { ...marks },
      vars: [
        ...extra,
        { name: `${kName}→${vName}`, kind: 'set', value: [...kv].map(([a, b]) => `${a}→${b}`) },
        { name: `${vName}→${kName}`, kind: 'set', value: [...vk].map(([a, b]) => `${a}→${b}`) },
      ],
      ...o,
    })

  if (keys.length !== vals.length) {
    S({ line: LN.len, say: T(`两边长度不一样（${keys.length} 对 ${vals.length}），根本没法一一对应，答案 = false。`, `The two sides have different lengths (${keys.length} vs ${vals.length}), so they cannot correspond one to one. Answer = false.`) })
    return steps
  }

  S({ line: LN.setup, say: T(`准备：两本对照表，一本记「${kName}→${vName}」，一本记「${vName}→${kName}」。小R 一格格往前走，每一格都有一对（${kName}，${vName}）要配。`, `Setup: two lookup tables, one for “${kName}→${vName}” and one for “${vName}→${kName}”. R walks cell by cell, and every cell has a (${kName}, ${vName}) pair to match.`) })

  for (let i = 0; i < n; i++) {
    const key = keys[i]
    const val = vals[i]
    const head = T(`第 ${i} 格：${kName}「${key}」要配${vName}「${val}」。`, `Cell ${i}: ${kName} “${key}” must match ${vName} “${val}”. `)
    if (kv.has(key) && kv.get(key) !== val) {
      marks[i] = 'conflict'
      S({
        i, line: LN.c1, marks: { ...marks }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: T(`${head}可是表里写着${kName}「${key}」之前配的是「${kv.get(key)}」，同一个只能配同一个，冲突，答案 = false。`, `${head}But the table says ${kName} “${key}” was matched with “${kv.get(key)}” before. The same one must always match the same one, so this is a conflict. Answer = false.`),
      })
      return steps
    }
    if (vk.has(val) && vk.get(val) !== key) {
      marks[i] = 'conflict'
      S({
        i, line: LN.c2, marks: { ...marks }, speaker: 'R', mood: 'surprised', moodR: 'surprised',
        say: T(`${head}可是${vName}「${val}」已经被${kName}「${vk.get(val)}」占了，不同的${kName}不能配同一个，冲突，答案 = false。`, `${head}But ${vName} “${val}” is already taken by ${kName} “${vk.get(val)}”. Different ${kName} values cannot match the same one, so this is a conflict. Answer = false.`),
      })
      return steps
    }
    const isNew = !kv.has(key)
    kv.set(key, val)
    vk.set(val, key)
    marks[i] = 'add'
    S({
      i, line: LN.upd, marks: { ...marks }, speaker: 'R', mood: 'happy', moodR: 'happy',
      say: T(`${head}${isNew ? '两边都是新面孔，登记进两本表。' : '表里早就是这样配的，一致。'}`, `${head}${isNew ? 'Both are new, so record them in both tables.' : 'The tables already pair them this way. Consistent.'}`),
    })
  }

  S({ line: LN.ret, say: T(`全部配完没有冲突，${ok}，答案 = true。`, `All pairs matched without conflict: ${ok}. Answer = true.`) })
  return steps
}
