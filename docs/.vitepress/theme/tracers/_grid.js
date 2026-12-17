// 网格图（岛屿）题共用：解析网格，生成「DFS 淹岛」的动画步骤。
// 网格画成 TableStage：1 = 陆地，0 = 水，淹掉的陆地标上岛的字母（A、B、C…）。
import { callStack } from './_tree.js'

export function parseGrid(input) {
  let rows
  if (Array.isArray(input)) rows = input.map((r) => r.map(Number))
  else rows = String(input ?? '').split(/[;；|/]/).map((r) => (r.match(/[01]/g) || []).map(Number)).filter((r) => r.length)
  if (!rows.length) return { error: '请输入网格，行之间用分号隔开，如 110;010;001（1 是陆地，0 是水）。' }
  const n = rows[0].length
  if (rows.some((r) => r.length !== n)) return { error: '每一行的个数要一样。' }
  if (rows.length > 5 || n > 8) return { error: '最多 5 行 8 列。' }
  return { rows }
}

// mode: 'count'（200，数岛屿）| 'area'（695，求最大面积）
export function floodIslands(rows, mode, { makeRecorder }) {
  const m = rows.length
  const n = rows[0].length
  const g = rows.map((r) => [...r])
  const letter = (i) => String.fromCharCode(65 + (i % 26))
  const label = Array.from({ length: m }, () => Array(n).fill(null))
  const { steps, snap } = makeRecorder([])
  const dirs = mode === 'count' ? [[-1, 0, '上'], [1, 0, '下'], [0, -1, '左'], [0, 1, '右']] : [[1, 0, '下'], [-1, 0, '上'], [0, 1, '右'], [0, -1, '左']]
  const path = []
  let count = 0
  let best = 0
  let area = 0
  let last = null
  const L = mode === 'count' ? { sink: [7], dirs: [8, 9, 10, 11], scan: [13, 14, 15], found: [16, 17], ret: [18] } : { sink: [7, 8], dirs: [9, 10, 11, 12], scan: [15, 16, 17], found: [18], ret: [19] }
  const view = (cur) => {
    const marks = Array.from({ length: m }, () => ({}))
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (label[i][j] !== null) marks[i][j] = 'add'
    path.forEach(([r, c]) => { marks[r][c] = 'warn' })
    const notes = Array.from({ length: m }, () => undefined)
    if (cur) {
      marks[cur[0]][cur[1]] = 'probe'
      if (mode === 'area') notes[cur[0]] = { [cur[1]]: `面积${area}` }
    }
    return {
      cols: Array.from({ length: n }, (_, j) => j),
      rows: g.map((row, i) => ({ label: `行 ${i}`, cells: row.map((v, j) => (label[i][j] !== null ? label[i][j] : v)), marks: marks[i], notes: notes[i] })),
    }
  }
  const vars = () => (mode === 'count' ? [{ name: 'count', value: count }] : [{ name: 'maxArea', value: best }, { name: 'area', value: area }])
  const inb = (r, c) => r >= 0 && r < m && c >= 0 && c < n
  const sum = rows.flat().reduce((a, b) => a + b, 0)

  snap({ cells: [], table: view(null), vars: vars(), line: L.scan, speaker: 'K', say: mode === 'count'
    ? '1 是陆地，0 是水。从左上角开始，一格一格扫描。每遇到一块没淹过的陆地，就发现了一座新岛，然后用 DFS 把整座岛淹掉（淹过的格子标上字母），这样同一座岛不会被数两次。'
    : '1 是陆地，0 是水。从左上角开始扫描，遇到没淹过的陆地就用 DFS 把整座岛淹掉，同时数一数这座岛有几块陆地，就是它的面积。最后取最大的。' })

  function dfs(r, c, parent, dirName) {
    label[r][c] = letter(count - 1)
    area++
    path.push([r, c])
    const next = dirs.filter(([dr, dc]) => inb(r + dr, c + dc) && g[r + dr][c + dc] === 1 && label[r + dr][c + dc] === null)
    const back = last && parent && !(last[0] === parent[0] && last[1] === parent[1]) ? `退回到 (${parent[0]},${parent[1]})，接着去${dirName}边的 ` : parent ? `往${dirName}走到 ` : ''
    const arrive = parent ? `${back}(${r},${c})：是陆地，淹掉。` : `淹掉 (${r},${c})。`
    const tail = mode === 'area' ? `这座岛目前面积 ${area}。` : ''
    const to = next.length ? `周围还没淹的陆地：${next.map(([dr, dc, nm]) => `${nm}(${r + dr},${c + dc})`).join('、')}，按顺序一个一个去。` : '四周没有新的陆地了（越界、是水、或已经淹过），沿着来时的路退回去。'
    snap({ cells: [], table: view([r, c]), stack: callStack(path.map(([a, b]) => `dfs(${a},${b})`), '递归栈'), vars: vars(), line: [...L.sink, ...L.dirs], speaker: 'K', mood: 'happy', say: `${arrive}${tail}${to}` })
    last = [r, c]
    for (const [dr, dc, nm] of dirs) {
      const nr = r + dr
      const nc = c + dc
      if (inb(nr, nc) && g[nr][nc] === 1 && label[nr][nc] === null) dfs(nr, nc, [r, c], nm)
    }
    path.pop()
  }

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (g[r][c] === 1 && label[r][c] === null) {
        count++
        area = 0
        last = null
        const before = `扫描到 (${r},${c})，是没淹过的陆地，发现新岛屿 ${letter(count - 1)}！`
        steps.push({ cells: [], marks: {}, window: null, best: null, pointers: [], table: view(null), vars: vars(), line: L.found, speaker: 'K', mood: 'surprised', say: mode === 'count' ? `${before}岛屿数量 +1，变成 ${count}。从这里开始 DFS，把整座岛淹掉。` : `${before}从这里开始 DFS，数一数它有多大。` })
        dfs(r, c, null, '')
        if (mode === 'area') {
          const prev = best
          best = Math.max(best, area)
          snap({ cells: [], table: view(null), vars: vars(), line: [18], speaker: 'K', mood: 'happy', say: `整座岛 ${letter(count - 1)} 淹完了，面积 = ${area}。${area > prev ? `比之前的最大面积 ${prev} 大，刷新 maxArea = ${best}。` : `没有超过最大面积 ${best}。`}继续扫描。` })
        } else {
          snap({ cells: [], table: view(null), vars: vars(), line: L.scan, speaker: 'K', say: `整座岛 ${letter(count - 1)} 都淹掉了。继续往后扫描，找下一块没淹过的陆地。` })
        }
      }
    }
  }
  const ans = mode === 'count' ? count : best
  snap({ cells: [], table: view(null), vars: vars(), line: L.ret, speaker: 'K', mood: 'happy', say: sum === 0 ? `没有陆地。答案 = 0。` : mode === 'count' ? `扫描完了，一共发现 ${count} 座岛屿。答案 = ${ans}。` : `扫描完了，最大的岛面积是 ${ans}。答案 = ${ans}。` })
  return steps
}
