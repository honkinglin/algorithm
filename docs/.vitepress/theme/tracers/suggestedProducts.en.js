// Leetcode 1268 · Search Suggestions System (English narration)
// Story: sort the products, insert them into a trie, and let every node keep only the first 3 products passing through it. Each typed letter is one step down; read the suggestions right off the node.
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
  if (!list.length) return only([], 'Please enter products separated by commas, e.g. mobile,mouse,moneypot.')
  if (!searchWord) return only([], 'Please enter the searchWord.')
  if (list.length > 6) return only([], 'At most 6 products.')
  if (list.some((w) => w.length > 8) || searchWord.length > 8) return only([], 'Words have at most 8 letters.')
  const sorted = [...list].sort()
  const nodes = [{ v: 'root', c: [], ch: '', sug: [] }]
  const { steps, snap } = makeRecorder([])
  const view = (marks, path) => {
    const mk = { ...marks }
    path.forEach((id) => { if (!mk[id]) mk[id] = 'warn' })
    return { tree: { nodes: nodes.map((n) => ({ v: n.v, c: [...n.c] })), root: 0, marks: mk, notes: Object.fromEntries(nodes.map((n, i) => [i, n.sug.length ? String(n.sug.length) : undefined]).filter(([, v]) => v)) } }
  }
  snap({ cells: [], ...view({}, []), vars: [], line: [28, 29], speaker: 'K', say: `Products sorted lexicographically: ${sorted.join(', ')}. We insert them into a trie, and every node (one prefix) remembers "the first 3 products that pass through me". Because we insert in lexicographic order, the earliest ones are the smallest, so once 3 are stored we stop. The small number next to a node is how many products it has stored so far.` })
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
    snap({ cells: [], ...view({ [cur]: 'probe' }, path), vars: [{ name: 'word', value: w }], line: [9, 10, 11, 12, 13, 14, 15, 30, 31], speaker: 'K', mood: 'happy', say: `Insert ${w}: walk along its letters (yellow) and create missing nodes. Every node passed records ${w} in its suggestions. ${full.length ? `The prefixes ${full.join(', ')} already hold 3, so nothing is added there.` : 'None of these prefixes is full yet, so all of them record it.'}` })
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
        say = `Typed "${pre}": step down to "${ch}"; the suggestions stored at this node are the answer: ${sug.length ? sug.join(', ') : '(none)'}.`
      } else {
        node = false
        mk = { [cur]: 'conflict' }
        say = `Typed "${pre}": the current node has no child "${ch}", so no product starts with it and the suggestions are empty. Whatever is typed next stays empty.`
      }
    } else say = `Typed "${pre}": the path was already blocked earlier, so the suggestions stay empty.`
    out.push([...sug])
    table.push({ label: pre, cells: [0, 1, 2].map((k) => sug[k] ?? '—'), marks: {} })
    const rows = table.map((r, k) => ({ ...r, marks: k === table.length - 1 ? { 0: 'add', 1: 'add', 2: 'add' } : {} }))
    snap({ cells: [], ...view(mk, node ? path : []), table: { cols: ['Suggestion 1', 'Suggestion 2', 'Suggestion 3'], rows }, vars: [{ name: 'prefix', value: pre }], line: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 32], speaker: 'K', mood: sug.length ? 'happy' : 'surprised', say })
  }
  const rows = table.map((r) => ({ ...r, marks: {} }))
  snap({ cells: [], ...view({}, []), table: { cols: ['Suggestion 1', 'Suggestion 2', 'Suggestion 3'], rows }, vars: [], line: [32], speaker: 'K', mood: 'happy', say: `Every typed letter gives one list of suggestions. Answer = ${JSON.stringify(out)}.` })
  return steps
}
