// Leetcode 208 · Implement Trie (Prefix Tree) (English narration)
// Story: a "letter tree". Every path from the root is a prefix; the node where a word ends gets a little flag ★.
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
  if (!list.length) return only([], 'Please enter operations separated by semicolons, e.g. insert apple;search apple;startsWith app.')
  if (list.some(([m, a]) => !m || !a || !/^[a-z]+$/i.test(a))) return only([], 'Write each operation as "method word", where method is insert / search / startsWith and the word has only letters.')
  if (list.length > 8) return only([], 'At most 8 operations.')
  if (list.some(([, a]) => a.length > 7) || list.reduce((n, [, a]) => n + a.length, 0) > 32) return only([], 'Each word has at most 7 letters, and all words together at most 32 letters.')
  const nodes = [{ v: 'root', c: [], end: false, ch: '' }]
  const { steps, snap } = makeRecorder([])
  const results = []
  const view = (marks, path) => {
    const mk = { ...marks }
    path.forEach((id) => { if (!mk[id]) mk[id] = 'warn' })
    return { tree: { nodes: nodes.map((n) => ({ v: n.v, c: [...n.c] })), root: 0, marks: mk, notes: Object.fromEntries(nodes.map((n, i) => [i, n.end ? '★' : undefined]).filter(([, v]) => v)) } }
  }
  snap({ cells: [], ...view({}, []), vars: [], line: [2, 3], speaker: 'K', say: 'We start with just an empty root. Each node is a letter, and a path read from the root downward is a prefix. The node where a word ends gets a little flag ★ (the \'#\' in the code).' })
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
        snap({ cells: [], ...view({ [cur]: 'probe' }, path), vars, line: [...L.chk, ...L.mv], speaker: 'K', say: `${m} ${word}: look at letter ${i + 1}, "${ch}". The current node already has a child "${ch}", so follow it.` })
      } else if (m === 'insert') {
        nodes.push({ v: ch, c: [], end: false, ch })
        const id = nodes.length - 1
        nodes[cur].c.push(id)
        cur = id
        path.push(cur)
        snap({ cells: [], ...view({ [cur]: 'add' }, path), vars, line: [...L.chk, ...L.mk, ...L.mv], speaker: 'K', mood: 'happy', say: `insert ${word}: look at letter ${i + 1}, "${ch}". The current node has no such child, so create a node and step onto it.` })
      } else {
        snap({ cells: [], ...view({ [cur]: 'conflict' }, path), vars, line: L.chk, speaker: 'K', mood: 'surprised', say: `${m} ${word}: look at letter ${i + 1}, "${ch}". The current node has no such child, so the path is blocked. ${m === 'search' ? 'The word is not in the tree' : 'No word starts with it'}, return false.` })
        failed = true
        break
      }
    }
    if (m === 'insert') {
      nodes[cur].end = true
      results.push(null)
      snap({ cells: [], ...view({ [cur]: 'add' }, path), vars, line: L.end, speaker: 'K', mood: 'happy', say: `insert ${word}: all letters are in place. Put a flag ★ on the last node, meaning "a complete word ends here". (insert returns nothing)` })
    } else if (failed) {
      results.push(false)
    } else if (m === 'search') {
      const ok = nodes[cur].end
      results.push(ok)
      snap({ cells: [], ...view({ [cur]: ok ? 'add' : 'conflict' }, path), vars, line: L.end, speaker: 'K', mood: ok ? 'happy' : 'surprised', say: `search ${word}: the path works. The last node ${ok ? 'has a flag ★, so it is a complete word' : 'has no flag: it is only a prefix of some word, not a complete word'}, return ${ok}.` })
    } else {
      results.push(true)
      snap({ cells: [], ...view({ [cur]: 'add' }, path), vars, line: L.end, speaker: 'K', mood: 'happy', say: `startsWith ${word}: the path works. We only ask "does any word start with it", so no need to check the flag. Return true.` })
    }
  }
  snap({ cells: [], ...view({}, []), vars: [], line: [], speaker: 'K', mood: 'happy', say: `All operations are done. The return values in order (insert returns nothing): Answer = ${JSON.stringify(results)}.` })
  return steps
}
