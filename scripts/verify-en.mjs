// 校验英文版是否和中文版同步。
// 用法：node scripts/verify-en.mjs            （检查所有已有 AlgoPlayer 的中文页）
//       node scripts/verify-en.mjs 1679 209   （只检查指定题号）
// 检查：英文页存在；没有汉字；标题/组件数量一致；引用 .en.js；
//       .en.js 和中文 tracer 的 code 相同，且在中文页的所有预设上，除 say/提示外的每一步都相同。
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DOCS = path.join(ROOT, 'docs')
const CJK = /[一-龥，。！？：；（）、「」『』《》…]/
const want = process.argv.slice(2)

const pages = []
for (const topic of fs.readdirSync(path.join(DOCS, 'zh'))) {
  const dir = path.join(DOCS, 'zh', topic)
  if (!fs.statSync(dir).isDirectory()) continue
  for (const f of fs.readdirSync(dir)) {
    if (!/^\d+\.md$/.test(f)) continue
    const txt = fs.readFileSync(path.join(dir, f), 'utf8')
    if (!txt.includes('<AlgoPlayer')) continue
    const n = f.replace('.md', '')
    if (want.length && !want.includes(n)) continue
    pages.push({ topic, n, zh: txt })
  }
}

const count = (s, re) => (s.match(re) || []).length
// 旁白 say 和变量名（vars[].name）允许翻译，其余数据必须一致
// 另外 label 字段（表格行名、栈名）和表头 cols 的文字也只是显示文字，不参与比较（cols 只比个数）；树根的「根」对应 root
// notes（节点 / 格子下面的小字）是显示文字，只比较有哪些位置有小字
const noteKeys = (v) => (v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x && typeof x === 'object' ? noteKeys(x) : true])) : v === undefined ? undefined : true)
// 变量值里带中文的（如「余20×1」），英文版可以翻译，只比条数
const mask = (z, v) => (CJK.test(JSON.stringify(z) ?? '') ? (Array.isArray(v) ? v.length : '*') : v)
// 中文版里带汉字的字符串（栈元素、节点上的小牌子等）是显示文字，英文版可以翻译，只要求该位置仍是字符串
const align = (z, v) => (typeof v === 'string' && typeof z === 'string' && CJK.test(z) ? '*' : v && typeof v === 'object' ? (Array.isArray(v) ? v.map((x, i) => align(z?.[i], x)) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, align(z?.[k], x)]))) : v)
const strip = (steps, zh) => JSON.stringify(steps.map(({ say, vars, ...rest }, i) => ({ ...align(zh[i], rest), vars: (vars ?? []).map((v, j) => mask(zh[i].vars?.[j]?.value, v.value)) })), (k, v) => (k === 'label' ? undefined : k === 'notes' ? noteKeys(v) : k === 'cols' && Array.isArray(v) ? v.length : v === '根' ? 'root' : v))
const evalAttr = (s) => new Function(`return (${s})`)()
function attr(txt, name) {
  const m = txt.match(new RegExp(`:${name}="([\\s\\S]*?)"\\n?\\s*(?:/>|:|>)`))
  return m ? m[1] : null
}
let bad = 0
for (const { topic, n, zh } of pages) {
  const errs = []
  const enPath = path.join(DOCS, 'en', topic, `${n}.md`)
  if (!fs.existsSync(enPath)) { console.log(`❌ ${topic}/${n}: 缺少英文页`); bad++; continue }
  const en = fs.readFileSync(enPath, 'utf8')
  const enNoTracer = en
  if (CJK.test(en)) errs.push('英文页里还有汉字：' + en.split('\n').find((l) => CJK.test(l)).slice(0, 60))
  if (/^\s*\{ who:.*text: '[^']*"/m.test(en)) errs.push('组件属性里不能出现英文直引号 "（会截断属性），请用 “ ”')
  for (const [name, re] of [['## 标题数', /^## /gm], ['ComicPanel', /<ComicPanel/g], ['AlgoPlayer', /<AlgoPlayer/g], ['代码块', /^```/gm], ['表格行', /^\|/gm]]) {
    if (count(zh, re) !== count(en, re)) errs.push(`${name} 数量不同：zh ${count(zh, re)} / en ${count(en, re)}`)
  }
  const zi = zh.match(/import \{ trace, code \} from '(.+?)\/([^/']+)\.js'/)
  const ei = en.match(/import \{ trace, code \} from '(.+?)\/([^/']+)\.js'/)
  if (!zi || !ei) errs.push('找不到 tracer import')
  else if (ei[2] !== zi[2] + '.en') errs.push(`英文页应该引用 ${zi[2]}.en.js，现在是 ${ei[2]}.js`)
  else {
    const zf = path.join(DOCS, 'zh', topic, zi[1] + '/' + zi[2] + '.js')
    const ef = path.join(DOCS, 'zh', topic, ei[1] + '/' + ei[2] + '.js')
    try {
      if (!fs.existsSync(ef)) throw new Error('缺少 ' + ei[2] + '.js')
      const Z = await import(pathToFileURL(zf).href)
      const E = await import(pathToFileURL(ef).href)
      if (Z.code !== E.code) errs.push('code 与中文 tracer 不同')
      const fields = evalAttr(attr(zh, 'fields') ?? '[]')
      const presets = evalAttr(attr(zh, 'presets') ?? '[]')
      const defaults = Object.fromEntries(fields.map((f) => [f.key, f.value]))
      const parse = (f, v) => (f.type === 'nums' ? String(v).split(',').filter((x) => x.trim() !== '').map(Number) : f.type === 'int' ? Number(v) : v)
      const inputs = [defaults, ...presets.map((p) => ({ ...defaults, ...p }))].map((o) => Object.fromEntries(fields.map((f) => [f.key, Array.isArray(o[f.key]) ? o[f.key] : parse(f, o[f.key])])))
      for (const inp of inputs) {
        const a = Z.trace(structuredClone(inp)); const b = E.trace(structuredClone(inp))
        if (a.length !== b.length) { errs.push(`步数不同 ${JSON.stringify(inp).slice(0, 60)}：${a.length} vs ${b.length}`); break }
        if (strip(a, a) !== strip(b, a)) { errs.push(`步骤数据不同 ${JSON.stringify(inp).slice(0, 60)}`); break }
        const hit = b.find((s) => CJK.test(JSON.stringify(s)))
        if (hit) { errs.push('英文 tracer 步骤里还有汉字：' + JSON.stringify(hit).slice(0, 80)); break }
        const last = b[b.length - 1]
        if (/答案/.test(JSON.stringify(a[a.length - 1].say)) && !/Answer = /.test(last.say)) { errs.push('最后一步应包含 "Answer = X."'); break }
      }
    } catch (e) { errs.push('tracer 出错：' + e.message) }
  }
  if (errs.length) { bad++; console.log(`❌ ${topic}/${n}\n   - ${errs.join('\n   - ')}`) } else console.log(`✅ ${topic}/${n}`)
}
console.log(bad ? `\n${bad} 页有问题` : '\n全部通过')
process.exit(bad ? 1 : 0)
