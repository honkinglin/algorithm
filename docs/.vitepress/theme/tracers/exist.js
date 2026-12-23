// Leetcode 79 · 单词搜索
// 故事：在字母格子里踩着走，踩过的格子暂时不能再踩，走不通就退回来。
import { makeRecorder, only } from './_kit.js'
import { T } from './_lang.js'

export const code = `class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        rows, cols = len(board), len(board[0])
        def dfs(r, c, i):
            if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[i]:
                return False
            if i == len(word) - 1:
                return True
            board[r][c] = '#'
            found = (dfs(r + 1, c, i + 1) or dfs(r - 1, c, i + 1)
                     or dfs(r, c + 1, i + 1) or dfs(r, c - 1, i + 1))
            board[r][c] = word[i]
            return found
        return any(dfs(r, c, 0) for r in range(rows) for c in range(cols))
`

const parse = (v) => (Array.isArray(v) ? v.map((r) => [...r]) : String(v).split(/[;；|\/,]/).map((r) => [...r.replace(/[^A-Za-z]/g, '')]).filter((r) => r.length))

export function trace({ board = [], word = '' } = {}) {
  const g = parse(board)
  if (!g.length || g.some((r) => r.length !== g[0].length) || g.length > 3 || g[0].length > 4) return only([], T('请输入最多 3 行 4 列的字母格子，行之间用分号隔开。', 'Enter a letter grid of at most 3 rows and 4 columns, rows separated by semicolons.'))
  if (!word || word.length > 8) return only([], T('单词要有 1 到 8 个字母。', 'The word needs 1 to 8 letters.'))
  const { steps, snap } = makeRecorder([])
  const path = []
  const view = (cur, kind) => {
    const marks = g.map(() => ({}))
    path.forEach(([r, c]) => { marks[r][c] = 'warn' })
    if (cur) marks[cur[0]][cur[1]] = kind
    return { cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: T(`行 ${i}`, `Row ${i}`), cells: [...r], marks: marks[i] })) }
  }
  const S = (cur, kind, o) => snap({ cells: [], table: view(cur, kind), vars: [{ name: 'word', value: word }, { name: 'matched', value: word.slice(0, path.length) || '""' }], ...o })
  S(null, null, { line: 14, speaker: 'K', say: T(`要在格子里沿上下左右走出单词 ${word}，同一格不能用两次。从每个等于 ${word[0]} 的格子出发试一遍。`, `Spell ${word} by stepping up, down, left or right, never reusing a cell. Try starting from every cell equal to ${word[0]}.`) })
  const used = new Set()
  const dfs = (r, c, i) => {
    if (r < 0 || r >= g.length || c < 0 || c >= g[0].length || used.has(`${r},${c}`) || g[r][c] !== word[i]) return false
    path.push([r, c])
    used.add(`${r},${c}`)
    const done = i === word.length - 1
    S([r, c], done ? 'add' : 'probe', { line: done ? [7, 8] : [9, 10, 11], speaker: 'K', mood: done ? 'happy' : 'calm', say: done ? T(`(${r},${c}) 是最后一个字母 ${word[i]}，拼完了！`, `(${r},${c}) is the last letter ${word[i]}: the word is complete!`) : T(`踩上 (${r},${c}) 的 ${word[i]}，接着在邻居里找 ${word[i + 1]}。`, `Step onto ${word[i]} at (${r},${c}), then look for ${word[i + 1]} among the neighbours.`) })
    if (done) return true
    const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1)
    if (!found) {
      path.pop()
      used.delete(`${r},${c}`)
      S([r, c], 'conflict', { line: [12, 13], speaker: 'K', mood: 'surprised', say: T(`(${r},${c}) 四周走不下去了，把它放开，退回上一步。`, `No way forward from (${r},${c}): free it and step back.`) })
    }
    return found
  }
  let ok = false
  for (let r = 0; r < g.length && !ok; r++) for (let c = 0; c < g[0].length && !ok; c++) ok = dfs(r, c, 0)
  S(null, null, { line: 14, speaker: 'K', mood: ok ? 'happy' : 'surprised', say: ok ? T('找到了一条路（黄色和绿色的格子）。答案 = true。', 'A path was found (the yellow and green cells). Answer = true.') : T('所有起点都试过了，拼不出来。答案 = false。', 'Every start has been tried and the word cannot be spelled. Answer = false.') })
  return steps
}
