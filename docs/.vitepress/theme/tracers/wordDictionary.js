// Leetcode 211 · 添加与搜索单词
// 故事：字母树上找单词，遇到点号「.」就每条岔路都走一遍。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class WordDictionary:
    def __init__(self):
        self.root = {}
    def addWord(self, word: str) -> None:
        node = self.root
        for c in word:
            node = node.setdefault(c, {})
        node['#'] = True
    def search(self, word: str) -> bool:
        def dfs(node, i):
            if i == len(word):
                return '#' in node
            if word[i] == '.':
                return any(dfs(nxt, i + 1) for k, nxt in node.items() if k != '#')
            return word[i] in node and dfs(node[word[i]], i + 1)
        return dfs(self.root, 0)
`

export function trace({ ops = [] } = {}) {
  const raw = Array.isArray(ops) ? ops : String(ops).split(/[;；\n]/).map((s) => s.trim().split(/[\s,，]+/)).filter((p) => p[0])
  const list = raw.map(([m, a]) => [{ addword: 'addWord', add: 'addWord', search: 'search' }[String(m).toLowerCase()], String(a ?? '').toLowerCase()])
  if (!list.length || list.length > 8 || list.some(([m, a]) => !m || a.length > 5 || !(m === 'search' ? /^[a-z.]+$/ : /^[a-z]+$/).test(a))) return only([], T('最多 8 个操作，分号分开，如 addWord bad;search .ad。单词最多 5 个字符，只有 search 可以带点号。', 'At most 8 operations, semicolon separated, e.g. addWord bad;search .ad. Words have at most 5 characters; only search may use dots.'))
  const nodes = [{ v: T('根', 'root'), c: [], end: false, ch: '' }]
  const { steps, snap } = makeRecorder([])
  const results = []
  const S = (marks, o) => snap({ cells: [], tree: { nodes: nodes.map((n) => ({ v: n.v, c: [...n.c] })), root: 0, marks, notes: Object.fromEntries(nodes.map((n, i) => [i, n.end ? '★' : '']).filter((e) => e[1])) }, ...o })
  const child = (id, ch) => nodes[id].c.find((k) => nodes[k].ch === ch)
  S({}, { line: [2, 3], speaker: 'K', say: T('一开始只有根。单词结束的节点插一面小旗 ★。', 'Start with just the root. A node where a word ends gets a flag ★.') })
  for (const [m, w] of list) {
    if (m === 'addWord') {
      let cur = 0
      const path = { 0: 'warn' }
      for (const ch of w) {
        let nxt = child(cur, ch)
        if (nxt === undefined) {
          nxt = nodes.length
          nodes.push({ v: ch, c: [], end: false, ch })
          nodes[cur].c.push(nxt)
        }
        cur = nxt
        path[cur] = 'warn'
      }
      nodes[cur].end = true
      results.push(null)
      S({ ...path, [cur]: 'add' }, { line: [6, 7, 8], speaker: 'K', mood: 'happy', say: T(`addWord ${w}：沿字母往下走，缺的节点补上，末尾插旗。`, `addWord ${w}: walk down letter by letter, add missing nodes and flag the end.`) })
      continue
    }
    let visits = 0
    const dfs = (id, i) => {
      if (i === w.length) {
        const ok = nodes[id].end
        S({ [id]: ok ? 'add' : 'conflict' }, { line: [11, 12], speaker: 'K', mood: ok ? 'happy' : 'surprised', say: ok ? T(`search ${w}：字母用完，这里有旗。`, `search ${w}: letters used up and there is a flag.`) : T(`search ${w}：字母用完，可这里没有旗。`, `search ${w}: letters used up but no flag here.`) })
        return ok
      }
      if (w[i] === '.') {
        if (visits++ < 6) S({ [id]: 'probe' }, { line: [13, 14], speaker: 'K', say: T(`search ${w}：第 ${i + 1} 个是点号，${nodes[id].c.length} 条岔路挨个试。`, `search ${w}: position ${i + 1} is a dot, so try each of the ${nodes[id].c.length} branches.`) })
        return nodes[id].c.some((k) => dfs(k, i + 1))
      }
      const nxt = child(id, w[i])
      if (nxt === undefined) {
        S({ [id]: 'conflict' }, { line: [15], speaker: 'K', mood: 'surprised', say: T(`search ${w}：这里没有 ${w[i]} 这条路。`, `search ${w}: there is no ${w[i]} branch here.`) })
        return false
      }
      if (visits++ < 6) S({ [nxt]: 'probe' }, { line: [15], speaker: 'K', say: T(`search ${w}：走到 ${w[i]}。`, `search ${w}: move to ${w[i]}.`) })
      return dfs(nxt, i + 1)
    }
    const found = dfs(0, 0)
    results.push(found)
    S({}, { line: [16], speaker: 'K', mood: found ? 'happy' : 'surprised', say: T(`search ${w} 返回 ${found}。`, `search ${w} returns ${found}.`) })
  }
  S({}, { line: [], speaker: 'K', mood: 'happy', say: T(`所有操作做完（addWord 没有返回值）。答案 = ${JSON.stringify(results)}。`, `All operations are done (addWord returns nothing). Answer = ${JSON.stringify(results)}.`) })
  return steps
}
