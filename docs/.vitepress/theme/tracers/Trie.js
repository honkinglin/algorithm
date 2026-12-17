// Leetcode 208 · 实现 Trie（前缀树）
// 故事：一棵「字母树」。每条从根出发的路径是一个前缀；单词结束的位置插一面小旗 ★。
import { makeRecorder, only } from './_kit.js'

export const code = `class Trie:
    def __init__(self):
        self.trie = {}
    def insert(self, word: str) -> None:
        node = self.trie
        for char in word:
            if char not in node:
                node[char] = {}
            node = node[char]
        node['#'] = True
    def search(self, word: str) -> bool:
        node = self.trie
        for char in word:
            if char not in node:
                return False
            node = node[char]
        return '#' in node
    def startsWith(self, prefix: str) -> bool:
        node = self.trie
        for char in prefix:
            if char not in node:
                return False
            node = node[char]
        return True
`

function parseOps(input) {
  if (Array.isArray(input)) return input.map((o) => [...o])
  return String(input ?? '').split(/[;；\n]/).map((s) => s.trim().split(/[\s,，]+/)).filter((p) => p[0])
}
const NAMES = { insert: 'insert', search: 'search', startswith: 'startsWith' }

export function trace({ ops = [] } = {}) {
  const list = parseOps(ops).map(([m, a]) => [NAMES[String(m).toLowerCase()], a])
  if (!list.length) return only([], '请输入操作，用分号隔开，如 insert apple;search apple;startsWith app。')
  if (list.some(([m, a]) => !m || !a || !/^[a-z]+$/i.test(a))) return only([], '每个操作写成「方法 单词」，方法是 insert / search / startsWith，单词只能是字母。')
  if (list.length > 8) return only([], '最多 8 个操作。')
  if (list.some(([, a]) => a.length > 7) || list.reduce((n, [, a]) => n + a.length, 0) > 32) return only([], '每个单词最多 7 个字母，所有单词加起来最多 32 个字母。')
  const nodes = [{ v: '根', c: [], end: false, ch: '' }]
  const { steps, snap } = makeRecorder([])
  const results = []
  const view = (marks, path) => {
    const mk = { ...marks }
    path.forEach((id) => { if (!mk[id]) mk[id] = 'warn' })
    return { tree: { nodes: nodes.map((n) => ({ v: n.v, c: [...n.c] })), root: 0, marks: mk, notes: Object.fromEntries(nodes.map((n, i) => [i, n.end ? '★' : undefined]).filter(([, v]) => v)) } }
  }
  snap({ cells: [], ...view({}, []), vars: [], line: [2, 3], speaker: 'K', say: '一开始只有一个空的根。每个节点是一个字母，从根往下读一条路径就是一个前缀；某个单词结束的节点上，会插一面小旗 ★（对应代码里的 \'#\'）。' })
  for (const [m, w] of list) {
    const word = w.toLowerCase()
    const vars = [{ name: m, value: word }]
    let cur = 0
    const path = [0]
    let failed = false
    const L = m === 'insert' ? { for: [5, 6], chk: [7], mk: [8], mv: [9], end: [10] } : m === 'search' ? { for: [12, 13], chk: [14, 15], mk: [], mv: [16], end: [17] } : { for: [19, 20], chk: [21, 22], mk: [], mv: [23], end: [24] }
    for (let i = 0; i < word.length; i++) {
      const ch = word[i]
      const hit = nodes[cur].c.find((id) => nodes[id].ch === ch)
      if (hit !== undefined) {
        cur = hit
        path.push(cur)
        snap({ cells: [], ...view({ [cur]: 'probe' }, path), vars, line: [...L.chk, ...L.mv], speaker: 'K', say: `${m} ${word}：看第 ${i + 1} 个字母「${ch}」，当前节点下已经有「${ch}」这个孩子，沿着它走下去。` })
      } else if (m === 'insert') {
        nodes.push({ v: ch, c: [], end: false, ch })
        const id = nodes.length - 1
        nodes[cur].c.push(id)
        cur = id
        path.push(cur)
        snap({ cells: [], ...view({ [cur]: 'add' }, path), vars, line: [...L.chk, ...L.mk, ...L.mv], speaker: 'K', mood: 'happy', say: `insert ${word}：看第 ${i + 1} 个字母「${ch}」，当前节点下没有这个孩子，新建一个节点，再走过去。` })
      } else {
        snap({ cells: [], ...view({ [cur]: 'conflict' }, path), vars, line: L.chk, speaker: 'K', mood: 'surprised', say: `${m} ${word}：看第 ${i + 1} 个字母「${ch}」，当前节点下没有这个孩子，路走不通。${m === 'search' ? '这个单词不在树里' : '没有任何单词以它开头'}，返回 false。` })
        failed = true
        break
      }
    }
    if (m === 'insert') {
      nodes[cur].end = true
      results.push(null)
      snap({ cells: [], ...view({ [cur]: 'add' }, path), vars, line: L.end, speaker: 'K', mood: 'happy', say: `insert ${word}：字母都放好了，在最后一个节点上插一面小旗 ★，表示「到这里是一个完整的单词」。（insert 没有返回值）` })
    } else if (failed) {
      results.push(false)
    } else if (m === 'search') {
      const ok = nodes[cur].end
      results.push(ok)
      snap({ cells: [], ...view({ [cur]: ok ? 'add' : 'conflict' }, path), vars, line: L.end, speaker: 'K', mood: ok ? 'happy' : 'surprised', say: `search ${word}：路走通了。最后一个节点${ok ? '上有小旗 ★，是完整的单词' : '上没有小旗：它只是某个单词的前缀，不是完整的单词'}，返回 ${ok}。` })
    } else {
      results.push(true)
      snap({ cells: [], ...view({ [cur]: 'add' }, path), vars, line: L.end, speaker: 'K', mood: 'happy', say: `startsWith ${word}：路走通了。只问「有没有以它开头的单词」，不用看小旗，返回 true。` })
    }
  }
  snap({ cells: [], ...view({}, []), vars: [], line: [], speaker: 'K', mood: 'happy', say: `所有操作做完，每个操作的返回值依次是（insert 没有返回值）：答案 = ${JSON.stringify(results)}。` })
  return steps
}
