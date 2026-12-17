// Leetcode 1268 · 搜索推荐系统
// 故事：先把产品按字典序排好，插进前缀树；每个节点只记「经过我的前 3 个产品」。输入一个字母，就走一步，直接读出推荐。
import { makeRecorder, only } from './_kit.js'

export const code = `class TrieNode:
    def __init__(self):
        self.children = {}
        self.suggestions = []
class Trie:
    def __init__(self):
        self.root = TrieNode()
    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
            if len(node.suggestions) < 3:
                node.suggestions.append(word)
    def getSuggestions(self, prefix: str) -> List[List[str]]:
        node = self.root
        res = []
        for ch in prefix:
            if node and ch in node.children:
                node = node.children[ch]
                res.append(node.suggestions)
            else:
                node = None
                res.append([])
        return res
class Solution:
    def suggestedProducts(self, products: List[str], searchWord: str) -> List[List[str]]:
        products.sort()
        trie = Trie()
        for p in products:
            trie.insert(p)
        return trie.getSuggestions(searchWord)
`

export function trace({ products = [], searchWord = '' } = {}) {
  const list = (Array.isArray(products) ? products : String(products).split(/[\s,，;；]+/)).filter(Boolean)
  if (!list.length) return only([], '请输入产品，用逗号隔开，如 mobile,mouse,moneypot。')
  if (!searchWord) return only([], '请输入搜索词 searchWord。')
  if (list.length > 6) return only([], '最多 6 个产品。')
  if (list.some((w) => w.length > 8) || searchWord.length > 8) return only([], '单词最多 8 个字母。')
  const sorted = [...list].sort()
  const nodes = [{ v: '根', c: [], ch: '', sug: [] }]
  const { steps, snap } = makeRecorder([])
  const view = (marks, path) => {
    const mk = { ...marks }
    path.forEach((id) => { if (!mk[id]) mk[id] = 'warn' })
    return { tree: { nodes: nodes.map((n) => ({ v: n.v, c: [...n.c] })), root: 0, marks: mk, notes: Object.fromEntries(nodes.map((n, i) => [i, n.sug.length ? String(n.sug.length) : undefined]).filter(([, v]) => v)) } }
  }
  snap({ cells: [], ...view({}, []), vars: [], line: [28, 29], speaker: 'K', say: `产品按字典序排好：${sorted.join('、')}。要把它们插进前缀树，每个节点（代表一个前缀）记下「经过我的前 3 个产品」。因为是按字典序插入的，先到的就是字典序最小的，满 3 个以后就不用再记了。节点旁边的小数字是它目前记了几个产品。` })
  for (const w of sorted) {
    let cur = 0
    const path = [0]
    const added = []
    const full = []
    for (const ch of w) {
      let hit = nodes[cur].c.find((id) => nodes[id].ch === ch)
      if (hit === undefined) {
        nodes.push({ v: ch, c: [], ch, sug: [] })
        hit = nodes.length - 1
        nodes[cur].c.push(hit)
      }
      cur = hit
      path.push(cur)
      if (nodes[cur].sug.length < 3) { nodes[cur].sug.push(w); added.push(`${w.slice(0, path.length - 1)}`) } else full.push(w.slice(0, path.length - 1))
    }
    snap({ cells: [], ...view({ [cur]: 'probe' }, path), vars: [{ name: 'word', value: w }], line: [9, 10, 11, 12, 13, 14, 15, 30, 31], speaker: 'K', mood: 'happy', say: `插入 ${w}：沿着它的字母一路走（黄色），缺的节点新建。每经过一个节点，就把 ${w} 记在它的推荐里。${full.length ? `其中前缀 ${full.join('、')} 已经记满 3 个了，不再添加。` : '这些前缀的推荐都还没满，全部记上。'}` })
  }
  const table = []
  let cur = 0
  let node = true
  const path = [0]
  const out = []
  for (let i = 0; i < searchWord.length; i++) {
    const ch = searchWord[i]
    const pre = searchWord.slice(0, i + 1)
    let sug = []
    let say
    let mk = {}
    if (node) {
      const hit = nodes[cur].c.find((id) => nodes[id].ch === ch)
      if (hit !== undefined) {
        cur = hit
        path.push(cur)
        sug = nodes[cur].sug
        mk = { [cur]: 'add' }
        say = `输入「${pre}」：往下走到「${ch}」，这个节点记着的推荐就是答案：${sug.length ? sug.join('、') : '（无）'}。`
      } else {
        node = false
        mk = { [cur]: 'conflict' }
        say = `输入「${pre}」：当前节点下没有「${ch}」这个孩子，没有任何产品以它开头，推荐是空的。之后不管再输入什么，都是空的。`
      }
    } else say = `输入「${pre}」：前面已经走不通了，推荐一直是空的。`
    out.push([...sug])
    table.push({ label: pre, cells: [0, 1, 2].map((k) => sug[k] ?? '—'), marks: {} })
    const rows = table.map((r, k) => ({ ...r, marks: k === table.length - 1 ? { 0: 'add', 1: 'add', 2: 'add' } : {} }))
    snap({ cells: [], ...view(mk, node ? path : []), table: { cols: ['推荐 1', '推荐 2', '推荐 3'], rows }, vars: [{ name: 'prefix', value: pre }], line: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 32], speaker: 'K', mood: sug.length ? 'happy' : 'surprised', say })
  }
  const rows = table.map((r) => ({ ...r, marks: {} }))
  snap({ cells: [], ...view({}, []), table: { cols: ['推荐 1', '推荐 2', '推荐 3'], rows }, vars: [], line: [32], speaker: 'K', mood: 'happy', say: `每输入一个字母，就得到一组推荐。答案 = ${JSON.stringify(out)}。` })
  return steps
}
