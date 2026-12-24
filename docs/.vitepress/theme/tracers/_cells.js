// 网格画成 TableStage：共用的解析与画法
export const toGrid = (v) => (Array.isArray(v) ? v.map((r) => r.map(Number)) : String(v ?? '').split(/[;；|/]/).map((r) => (r.match(/-?\d+/g) || []).map(Number)).filter((r) => r.length))
// 0/1 网格允许写成 010;110
export const toBits = (v) => (Array.isArray(v) ? v.map((r) => r.map(Number)) : String(v ?? '').split(/[;；|/]/).map((r) => (r.match(/[01]/g) || []).map(Number)).filter((r) => r.length))
export const rect = (g, maxR, maxC) => g.length > 0 && g.length <= maxR && g[0].length > 0 && g[0].length <= maxC && g.every((r) => r.length === g[0].length)
export const gridTable = (g, mark = () => null, text = (v) => String(v)) => ({ cols: g[0].map((_, j) => j), rows: g.map((r, i) => ({ label: String(i), cells: r.map((v, j) => text(v, i, j)), marks: Object.fromEntries(r.map((_, j) => [j, mark(i, j)]).filter((e) => e[1])) })) })
