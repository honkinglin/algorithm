// 列出哪些题解还没改成讲解版（故事 + 漫画 + 分步动画）。
//
// 用法：
//   node scripts/list-pending.mjs                 # 全部专题的进度
//   node scripts/list-pending.mjs --topic stack   # 只看一个专题（用目录名）
//   node scripts/list-pending.mjs --next          # 推荐下一批（默认 5 道）
//   node scripts/list-pending.mjs --next 3
//   node scripts/list-pending.mjs --json
//
// 判断规则：
//   已完成   页面里有 <AlgoPlayer> 或 <ComicStrip>，并且有 scripts/checks/<题号>.mjs
//   未校验   页面已经改写，但缺少检查文件
//   已跳过   页面里有 <!-- explainer: skip 原因 -->（例如现有组件画不出来）
//   待处理   其余
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const ZH = path.join(ROOT, 'docs/zh')
const CHECKS = path.join(ROOT, 'scripts/checks')

// 现有组件（一排格子 + 两个指针）大致能画的专题。只是提示，具体题目仍需判断。
const DRAWABLE = new Set([
  'two-pointer', 'sliding-window', 'prefix-sum', 'difference-array',
  'binary-search', 'hash-table', 'array', 'string',
])

// 按侧边栏顺序读取专题目录和中文名
function topics() {
  const src = fs.readFileSync(path.join(ROOT, 'docs/.vitepress/zh.mts'), 'utf8')
  const order = []
  // 按 "text: 'xx', collapsed" 把侧边栏切成一组组，每组取第一个子目录链接
  const parts = src.split(/text:\s*'([^']+)',\s*collapsed/)
  for (let i = 1; i < parts.length; i += 2) {
    const dir = parts[i + 1].match(/link:\s*'\/([\w-]+)\//)?.[1]
    if (dir && !order.some((t) => t.dir === dir)) order.push({ dir, name: parts[i] })
  }
  // 侧边栏里没有的目录也列出来
  for (const d of fs.readdirSync(ZH)) {
    if (fs.statSync(path.join(ZH, d)).isDirectory() && !order.some((t) => t.dir === d)) order.push({ dir: d, name: d })
  }
  return order
}

function scan() {
  return topics().map(({ dir, name }) => {
    const folder = path.join(ZH, dir)
    const files = fs.existsSync(folder) ? fs.readdirSync(folder).filter((f) => /^\d+\.md$/.test(f)) : []
    const problems = files
      .map((f) => {
        const id = f.replace('.md', '')
        const md = fs.readFileSync(path.join(folder, f), 'utf8')
        const title = (md.match(/^#\s+(.+)$/m)?.[1] ?? id).replace(/<Badge[^>]*\/>/, '').trim()
        const skip = md.match(/<!--\s*explainer:\s*skip\s*(.*?)\s*-->/)
        const rewritten = /<AlgoPlayer|<ComicStrip/.test(md)
        const checked = fs.existsSync(path.join(CHECKS, `${id}.mjs`))
        const status = skip ? 'skipped' : rewritten ? (checked ? 'done' : 'unchecked') : 'pending'
        return { id: +id, title, file: `docs/zh/${dir}/${f}`, status, reason: skip?.[1] || undefined }
      })
      .sort((a, b) => a.id - b.id)
    return { dir, name, drawable: DRAWABLE.has(dir), problems }
  })
}

const args = process.argv.slice(2)
const opt = (k) => args.includes(k)
const val = (k) => args[args.indexOf(k) + 1]
let data = scan()
if (opt('--topic')) data = data.filter((t) => t.dir === val('--topic'))

if (opt('--json')) {
  console.log(JSON.stringify(data, null, 2))
  process.exit(0)
}

if (opt('--next')) {
  const n = Number(val('--next')) || 5
  // 先补"未校验"的，再按侧边栏顺序找第一个能画、还有待处理题目的专题
  const unchecked = data.flatMap((t) => t.problems.filter((p) => p.status === 'unchecked').map((p) => ({ ...p, topic: t })))
  let batch = unchecked.slice(0, n)
  let topic = batch[0]?.topic
  if (!batch.length) {
    topic = data.find((t) => t.drawable && t.problems.some((p) => p.status === 'pending'))
    batch = topic ? topic.problems.filter((p) => p.status === 'pending').slice(0, n).map((p) => ({ ...p, topic })) : []
  }
  if (!batch.length) {
    console.log('现有组件能画的专题都处理完了。剩下的专题需要新组件，见 node scripts/list-pending.mjs')
    process.exit(0)
  }
  console.log(`推荐下一批：${topic.name}（${topic.dir}）\n`)
  for (const p of batch) console.log(`  ${p.status === 'unchecked' ? '[补检查文件] ' : ''}${p.file}  ${p.title}`)
  process.exit(0)
}

const all = data.flatMap((t) => t.problems)
const count = (list, s) => list.filter((p) => p.status === s).length
console.log(`讲解版进度：已完成 ${count(all, 'done')} / ${all.length}` +
  `（未校验 ${count(all, 'unchecked')}，已跳过 ${count(all, 'skipped')}，待处理 ${count(all, 'pending')}）\n`)
for (const t of data) {
  const done = count(t.problems, 'done')
  const hint = t.drawable ? '现有组件可用' : '可能需要新组件'
  console.log(`${t.name}（${t.dir}）  ${done}/${t.problems.length}  · ${hint}`)
  for (const s of ['unchecked', 'skipped', 'pending']) {
    const list = t.problems.filter((p) => p.status === s)
    if (!list.length) continue
    const label = { unchecked: '未校验', skipped: '已跳过', pending: '待处理' }[s]
    const items = list.map((p) => (p.reason ? `${p.id}（${p.reason}）` : p.id))
    console.log(`  ${label}：${items.join('、')}`)
  }
}
