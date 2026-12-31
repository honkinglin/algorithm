// 校验一篇讲解型题解：tracer 动画、页面上的 Python 代码、页面上的 JavaScript 代码，
// 都和暴力解法对比随机输入的答案。
//
// 用法：
//   node scripts/verify-explainer.mjs scripts/checks/209.mjs
//   node scripts/verify-explainer.mjs scripts/checks/*.mjs
//
// 每道题写一个检查文件 scripts/checks/<题号>.mjs，格式见 scripts/checks/209.mjs。
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import { pathToFileURL, fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const TRACERS = path.join(ROOT, 'docs/.vitepress/theme/tracers')
const REQUIRED = ['## 🎬', '## 🤔', '## 💡', '## ▶️', '## 💻', '## ⚠️', '## 复杂度分析', '## 🔗', '## 链接']

const PY_HARNESS = `
import json, sys, math, heapq, bisect, itertools, functools
from collections import defaultdict, Counter, deque, OrderedDict
from math import inf
from typing import List, Optional, Dict, Tuple
from functools import cache, lru_cache
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
def to_list(arr):
    head = None
    for v in reversed(arr):
        head = ListNode(v, head)
    return head
def to_arr(node):
    out = []
    while node:
        out.append(node.val)
        node = node.next
    return out
class Node:
    def __init__(self, x=0, next=None, random=None):
        self.val = int(x)
        self.next = next
        self.random = random
def to_random(pairs):
    nodes = [Node(v) for v, _ in pairs]
    for i, (_, r) in enumerate(pairs):
        nodes[i].next = nodes[i + 1] if i + 1 < len(nodes) else None
        nodes[i].random = None if r is None else nodes[r]
    return nodes
def random_arr(head, old):
    nodes = []
    while head and len(nodes) <= len(old):
        nodes.append(head)
        head = head.next
    if any(n is o for n in nodes for o in old):
        return 'not a deep copy'
    return [[n.val, None if n.random is None else (nodes.index(n.random) if n.random in nodes else 'outside')] for n in nodes]
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
def to_tree(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    q = [root]
    i = 1
    while q and i < len(arr):
        node = q.pop(0)
        for side in ('left', 'right'):
            if i >= len(arr):
                break
            v = arr[i]
            i += 1
            if v is not None:
                child = TreeNode(v)
                setattr(node, side, child)
                q.append(child)
    return root
def tree_arr(root):
    if not root:
        return []
    out = []
    q = [root]
    while q:
        node = q.pop(0)
        if node is None:
            out.append(None)
            continue
        out.append(node.val)
        q.append(node.left)
        q.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out
def iter_nodes(node):
    while node:
        yield node
        node = node.next
jobs = json.load(open(sys.argv[1]))
def nary(arr):
    if not arr:
        return None
    node_type = lambda v: type('Node', (), {'val': v, 'children': []})()
    def make(v):
        n = node_type(v); n.children = []; return n
    root = make(arr[0]); q = [root]; i = 2; h = 0
    while h < len(q) and i < len(arr):
        node = q[h]; h += 1
        while i < len(arr) and arr[i] is not None:
            c = make(arr[i]); i += 1; node.children.append(c); q.append(c)
        i += 1
    return root

ns = dict(globals())
exec(jobs['code'], ns)
cls = jobs.get('cls')
def make_guess(pk):
    return lambda num: (num < pk) - (num > pk)
fn = None if cls or jobs.get('pyFn') else (getattr(ns['Solution'](), jobs['fn']) if not jobs.get('codec') else (lambda root: ns['Codec']().deserialize(ns['Codec']().serialize(root))))
class GraphNode:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = [] if neighbors is None else neighbors
def to_graph(adj):
    nodes = [GraphNode(i + 1) for i in range(len(adj))]
    for n, vs in zip(nodes, adj):
        n.neighbors = [nodes[v - 1] for v in vs]
    return nodes
def graph_arr(start, old):
    seen = {}
    todo = [start] if start else []
    while todo:
        n = todo.pop()
        if n.val in seen:
            if seen[n.val] is not n:
                return 'duplicated node'
            continue
        seen[n.val] = n
        todo.extend(n.neighbors)
    if any(n is o for n in seen.values() for o in old):
        return 'not a deep copy'
    return [[m.val for m in seen[v].neighbors] for v in sorted(seen)]
if jobs.get('graph'):
    ns['Node'] = GraphNode
if jobs.get('pyFn'):
    fn = eval(jobs['pyFn'], ns)
out = []
for t in jobs['tests']:
    if jobs.get('guess'):
        ns['guess'] = make_guess(t['pick'])
    if cls:
        obj = ns[cls['name']](*t['args'][:cls['init']])
        got = [getattr(obj, q[0])(*q[1:]) for q in t['args'][cls['init']]] if cls.get('ops') else [getattr(obj, cls['method'])(*q) for q in t['args'][cls['init']]]
    else:
        args = [to_list(a) if i in jobs['listIdx'] else (to_tree(a) if i in jobs['treeIdx'] else a) for i, a in enumerate(t['args'])]
        for i in jobs['listsIdx']:
            args[i] = [to_list(a) for a in t['args'][i]]
        if jobs.get('random'):
            old = to_random(t['args'][0])
            args = [old[0] if old else None]
        if jobs.get('intersect'):
            only_a, only_b, common = t['args']
            tail = to_list(common)
            def prepend(vals, rest):
                for v in reversed(vals):
                    rest = ListNode(v, rest)
                return rest
            args = [prepend(only_a, tail), prepend(only_b, tail)]
        if jobs.get('nodeIdx'):
            def find_node(n, v):
                if n is None:
                    return None
                if n.val == v:
                    return n
                return find_node(n.left, v) or find_node(n.right, v)
            root0 = args[jobs['treeIdx'][0]]
            for i in jobs['nodeIdx']:
                args[i] = find_node(root0, args[i])
        if jobs.get('cycle'):
            head, pos = args
            if head and pos >= 0:
                nodes = [head]
                while nodes[-1].next:
                    nodes.append(nodes[-1].next)
                nodes[-1].next = nodes[pos]
            args = [head]
        if jobs.get('graph'):
            old = to_graph(t['args'][0])
            args = [old[0] if old else None]
        got = fn(*args)
        if jobs.get('graph'):
            got = graph_arr(got, old)
        if jobs.get('random'):
            got = random_arr(got, old)
        if jobs.get('nodeOut'):
            got = None if got is None else got.val
        if jobs['listOut']:
            got = to_arr(got)
        if jobs['treeOut']:
            got = tree_arr(got)
        if jobs.get('forestOut'):
            got = [tree_arr(x) for x in got]
    if jobs.get('inplace') is not None:
        got = to_arr(args[jobs['inplace']]) if jobs['inplace'] in jobs['listIdx'] else (tree_arr(args[jobs['inplace']]) if jobs['inplace'] in jobs['treeIdx'] else t['args'][jobs['inplace']])
    if jobs.get('collect'):
        out.append(got)
        continue
    want = t['want']
    if jobs.get('unordered'):
        got = sorted(got, key=json.dumps)
        want = sorted(want, key=json.dumps)
    if got != want:
        print(json.dumps({'args': t['args'], 'got': got, 'want': t['want']}, ensure_ascii=False))
        sys.exit(1)
print(json.dumps(out) if jobs.get('collect') else 'ok')
`

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
// 原地修改、函数没有返回值的题：spec.inplace = 被修改的参数下标
// 设计类的题（如 NumArray）：spec.cls = { name, init: 构造参数个数, method }，之后一个参数是查询列表；JS 侧用 jsFn 写一个包装函数
// 一个类有好几个方法（如 208 Trie）：spec.cls = { name, init: 0, ops: true }，查询列表里每项写成 ['方法名', 参数…]，没有返回值的方法答案是 null
// 答案不唯一（如 162 任意峰值）：spec.valid = (input, got) => boolean，不再和 brute 比较，而是检查答案合不合法
// 二叉树题：spec.tree = 哪些参数是二叉树（写成力扣的层序数组，null 表示没有，会被转成 TreeNode），spec.treeOut = true 表示返回值也是树
// 二叉树题里参数是节点（如 235 的 p、q）：spec.nodeArgs = 参数名列表（给的是节点值，会在第一棵树里找到对应节点），spec.nodeOut = true 表示返回的是节点（比较它的 val）
// 返回值是「一片森林」（树的列表，如 1110）：spec.forestOut = true，每棵树转成层序数组；顺序不重要时再加 unordered
// 环形链表题（如 141）：spec.cycle = true，参数是 (head, pos)，会把尾节点接回下标 pos 的节点，只把 head 传给函数
// 链表题：spec.list = 哪些参数是链表（写参数名，数组形式的输入会被转成 ListNode），spec.listOut = true 表示返回值也是链表（会转回数组再比较）
// 链表的数组（如 23）：spec.listArrays = 参数名列表
// 带 random 指针的链表（如 138）：spec.random = true，参数是 [[val, random 下标或 null]]，返回值会检查是不是深拷贝
// 相交链表（如 160）：spec.intersect = true，参数是 (A 独有, B 独有, 公共段)
// 序列化题（如 297）：spec.codec = true，检查 deserialize(serialize(树)) 是否等于原树；JS 侧用 jsFn 包装
// 函数签名特殊的题（如 237 只给要删的节点、725 返回链表数组）：spec.pyFn = 一段 Python lambda，替代 Solution().fn；JS 侧用 jsFn
// 题目给了 guess(num) 接口（如 374）：spec.guess = true，输入里要有 pick；校验器会替两种语言注入 guess
// 无向图题（如 133 克隆图）：spec.graph = true，参数是 1 起始的邻接表，返回值会检查是不是深拷贝
// 答案是数组、且题目不要求顺序时，spec.unordered = true：先排序再比较
const canon = (spec, v) => (spec.unordered && Array.isArray(v) ? [...v].sort((x, y) => (JSON.stringify(x) < JSON.stringify(y) ? -1 : 1)) : v)
const fmt = (spec, v) => (v !== null && typeof v === 'object' ? JSON.stringify(canon(spec, v)) : String(v))

function codeBlock(md, lang) {
  const part = md.split('## 💻')[1]
  if (!part) return null
  const m = part.match(new RegExp('```' + lang + '\\n([\\s\\S]*?)```'))
  return m ? m[1] : null
}

async function check(file) {
  const spec = (await import(pathToFileURL(path.resolve(file)).href)).default
  const errors = []
  const warns = []
  const runs = spec.runs ?? 300
  const md = fs.readFileSync(path.join(ROOT, spec.page), 'utf8')

  // 1. 页面结构
  for (const h of REQUIRED) if (!md.includes(h)) errors.push(`页面缺少小节「${h}」`)
  // 代码块之外不应出现字面的 \n（生成页面时转义写错会直接显示在网页上）
  if (/\\n(\d+\. |- )/.test(md.replace(/^```[\s\S]*?^```/gm, ''))) errors.push('正文里有没换行的字面 \\n')
  if (!md.includes(`tracers/${spec.tracer}.js`)) errors.push(`页面没有引入 tracers/${spec.tracer}.js`)
  if (!md.includes('<ComicStrip>')) errors.push('页面没有漫画 <ComicStrip>')
  if (!md.includes('<AlgoPlayer')) errors.push('页面没有播放器 <AlgoPlayer>')

  const tests = Array.from({ length: runs }, () => {
    const input = spec.gen()
    return { input, args: spec.args.map((a) => input[a]), want: spec.brute(structuredClone(input)) }
  })

  // 2. tracer
  const { trace, code } = await import(pathToFileURL(path.join(TRACERS, spec.tracer + '.js')).href)
  const nLines = code.replace(/\n$/, '').split('\n').length
  let maxSteps = 0
  for (const t of tests) {
    const steps = trace(structuredClone(t.input))
    maxSteps = Math.max(maxSteps, steps.length)
    const last = steps.at(-1)?.say ?? ''
    const m = last.match(/答案 = (.+?)。?$/)
    let got = m ? m[1] : '(最后一步没有「答案 = X」，且要以它结尾)'
    if (got.startsWith('[')) {
      try { got = fmt(spec, JSON.parse(got)) } catch {}
    }
    const okAns = spec.valid ? spec.valid(t.input, Number.isNaN(Number(got)) ? got : Number(got)) : got === fmt(spec, t.want)
    if (!okAns) {
      errors.push(`tracer 答案错误：输入 ${JSON.stringify(t.input)}，得到 ${got}，应为 ${t.want}`)
      break
    }
    const bad = []
    for (const [i, st] of steps.entries()) {
      if (/undefined|NaN|null|\[object/.test(st.say.replace(/答案 = .*$/, ''))) bad.push(`第 ${i + 1} 步旁白有 undefined/NaN：${st.say}`)
      for (const l of [].concat(st.line ?? [])) if (l < 1 || l > nLines) bad.push(`第 ${i + 1} 步高亮了不存在的代码行 ${l}`)
      for (const p of st.pointers ?? []) if (p.index < 0 || p.index > st.cells.length) bad.push(`第 ${i + 1} 步指针越界 ${p.name}=${p.index}`)
    }
    if (bad.length) {
      errors.push(`输入 ${JSON.stringify(t.input)}：${bad[0]}`)
      break
    }
  }
  if (maxSteps > 45) warns.push(`动画最多有 ${maxSteps} 步，建议控制在 40 步以内（合并没有信息量的步骤，或缩小随机输入）`)

  // 3. 页面上的 JavaScript
  const js = codeBlock(md, 'javascript')
  if (!js) errors.push('「代码实现」里没有 javascript 代码块')
  else {
    try {
      globalThis.ListNode ??= class ListNode { constructor(val = 0, next = null) { this.val = val; this.next = next } }
      const toList = (a) => { let h = null; for (let i = a.length - 1; i >= 0; i--) h = new ListNode(a[i], h); return h }
      const toArr = (n) => { const o = []; while (n) { o.push(n.val); n = n.next } return o }
      const listIdx = (spec.list ?? []).map((k) => spec.args.indexOf(k))
      globalThis.TreeNode ??= class TreeNode { constructor(val = 0, left = null, right = null) { this.val = val; this.left = left; this.right = right } }
      const toTree = (arr) => {
        if (!arr.length || arr[0] === null) return null
        const root = new TreeNode(arr[0]); const q = [root]; let i = 1
        while (q.length && i < arr.length) {
          const node = q.shift()
          for (const side of ['left', 'right']) {
            if (i >= arr.length) break
            const v = arr[i++]
            if (v !== null) { const c = new TreeNode(v); node[side] = c; q.push(c) }
          }
        }
        return root
      }
      const treeArr = (root) => {
        const out = []; const q = [root]
        while (q.length) { const n = q.shift(); if (!n) { out.push(null); continue } out.push(n.val); q.push(n.left, n.right) }
        while (out.length && out[out.length - 1] === null) out.pop()
        return out
      }
      // N 叉树（589 / 590）：按力扣的层序格式建树，检查文件里用 jsFn / pyFn 调 nary(数组)
      globalThis.nary = (arr) => {
        if (!arr.length) return null
        const root = { val: arr[0], children: [] }; const q = [root]; let i = 2
        while (q.length && i < arr.length) {
          const node = q.shift()
          while (i < arr.length && arr[i] !== null) { const c = { val: arr[i++], children: [] }; node.children.push(c); q.push(c) }
          i++
        }
        return root
      }
      const listsIdx = (spec.listArrays ?? []).map((k) => spec.args.indexOf(k))
      globalThis.Node = class Node { constructor(val = 0, next = null, random = null) { this.val = val; this.next = next; this.random = random } }
      const randomArr = (head, old) => {
        const nodes = []
        while (head && nodes.length <= old.length) { nodes.push(head); head = head.next }
        if (nodes.some((n) => old.includes(n))) return 'not a deep copy'
        return nodes.map((n) => [n.val, n.random === null ? null : nodes.includes(n.random) ? nodes.indexOf(n.random) : 'outside'])
      }
      const treeIdx = (spec.tree ?? []).map((k) => spec.args.indexOf(k))
      class GraphNode { constructor(val = 0, neighbors = []) { this.val = val; this.neighbors = neighbors } }
      if (spec.graph) globalThis.Node = GraphNode
      const toGraph = (adj) => { const ns = adj.map((_, i) => new GraphNode(i + 1)); adj.forEach((vs, i) => { ns[i].neighbors = vs.map((v) => ns[v - 1]) }); return ns }
      const graphArr = (start, old) => {
        const seen = new Map(); const todo = start ? [start] : []
        while (todo.length) { const n = todo.pop(); if (seen.has(n.val)) { if (seen.get(n.val) !== n) return 'duplicated node'; continue } seen.set(n.val, n); todo.push(...n.neighbors) }
        if ([...seen.values()].some((n) => old.includes(n))) return 'not a deep copy'
        return [...seen.keys()].sort((a, b) => a - b).map((v) => seen.get(v).neighbors.map((m) => m.val))
      }
      const fn = new Function(js + `\nreturn ${spec.jsFn ?? spec.fn};`)()
      for (const t of tests) {
        const callArgs = structuredClone(t.args)
        for (const k of listIdx) callArgs[k] = toList(callArgs[k])
        for (const k of treeIdx) callArgs[k] = toTree(callArgs[k])
        if (spec.nodeArgs) {
          const findNode = (n, v) => (!n ? null : n.val === v ? n : findNode(n.left, v) ?? findNode(n.right, v))
          const root0 = callArgs[treeIdx[0]]
          for (const k of spec.nodeArgs.map((a) => spec.args.indexOf(a))) callArgs[k] = findNode(root0, callArgs[k])
        }
        if (spec.guess) globalThis.guess = (num) => (num > t.input.pick ? -1 : num < t.input.pick ? 1 : 0)
        if (spec.cycle) {
          const [head, pos] = callArgs
          if (head && pos >= 0) {
            const nodes = [head]
            while (nodes.at(-1).next) nodes.push(nodes.at(-1).next)
            nodes.at(-1).next = nodes[pos]
          }
          callArgs.length = 1
        }
        for (const k of listsIdx) callArgs[k] = callArgs[k].map(toList)
        let old = []
        if (spec.random) {
          old = callArgs[0].map(([v]) => new Node(v))
          callArgs[0].forEach(([, r], i) => { old[i].next = old[i + 1] ?? null; old[i].random = r === null ? null : old[r] })
          callArgs[0] = old[0] ?? null
        }
        if (spec.intersect) {
          const [onlyA, onlyB, common] = callArgs
          const tail = toList(common)
          const prepend = (vals, rest) => vals.reduceRight((next, v) => new ListNode(v, next), rest)
          callArgs.splice(0, 3, prepend(onlyA, tail), prepend(onlyB, tail))
        }
        if (spec.graph) { old = toGraph(t.args[0]); callArgs[0] = old[0] ?? null }
        let got = fn(...callArgs)
        if (spec.graph) got = graphArr(got, old)
        if (spec.random) got = randomArr(got, old)
        if (spec.nodeOut) got = got === null ? null : got.val
        if (spec.listOut) got = toArr(got)
        if (spec.treeOut) got = treeArr(got)
        if (spec.forestOut) got = got.map(treeArr)
        if (spec.inplace !== undefined) got = listIdx.includes(spec.inplace) ? toArr(callArgs[spec.inplace]) : treeIdx.includes(spec.inplace) ? treeArr(callArgs[spec.inplace]) : callArgs[spec.inplace] // 原地修改的题：比较被修改后的参数
        if (spec.valid ? !spec.valid(t.input, got) : !same(canon(spec, got), canon(spec, t.want))) {
          errors.push(`JS 代码答案错误：参数 ${JSON.stringify(t.args)}，得到 ${JSON.stringify(got)}，应为 ${JSON.stringify(t.want)}`)
          break
        }
      }
    } catch (e) {
      errors.push(`JS 代码无法运行：${e.message}`)
    }
  }

  // 4. 页面上的 Python
  const py = codeBlock(md, 'python')
  if (!py) errors.push('「代码实现」里没有 python 代码块')
  else {
    const tmp = path.join(os.tmpdir(), `verify-${process.pid}-${path.basename(file)}.json`)
    fs.writeFileSync(tmp, JSON.stringify({ code: py, fn: spec.fn, unordered: !!spec.unordered, inplace: spec.inplace ?? null, listIdx: (spec.list ?? []).map((k) => spec.args.indexOf(k)), listOut: !!spec.listOut, treeIdx: (spec.tree ?? []).map((k) => spec.args.indexOf(k)), treeOut: !!spec.treeOut, forestOut: !!spec.forestOut, nodeIdx: (spec.nodeArgs ?? []).map((k) => spec.args.indexOf(k)), nodeOut: !!spec.nodeOut, cls: spec.cls ?? null, pyFn: spec.pyFn ?? null, codec: !!spec.codec, listsIdx: (spec.listArrays ?? []).map((k) => spec.args.indexOf(k)), random: !!spec.random, graph: !!spec.graph, intersect: !!spec.intersect, cycle: !!spec.cycle, guess: !!spec.guess, collect: !!spec.valid, tests: tests.map(({ args, want, input }) => ({ args, want, pick: input.pick ?? null })) }))
    const r = spawnSync('python3', ['-c', PY_HARNESS, tmp], { encoding: 'utf8' })
    fs.rmSync(tmp, { force: true })
    if (r.status !== 0) errors.push(`Python 代码出错：${(r.stdout + r.stderr).trim().split('\n').slice(-3).join(' | ')}`)
    else if (spec.valid) {
      const res = JSON.parse(r.stdout.trim().split('\n').pop())
      const i = res.findIndex((g, k) => !spec.valid(tests[k].input, g))
      if (i >= 0) errors.push(`Python 代码答案不合法：输入 ${JSON.stringify(tests[i].input)}，得到 ${JSON.stringify(res[i])}`)
    }
  }

  return { errors, warns, maxSteps }
}

const files = process.argv.slice(2)
if (!files.length) {
  console.log('用法：node scripts/verify-explainer.mjs scripts/checks/<题号>.mjs ...')
  process.exit(1)
}
let failed = 0
for (const f of files) {
  const { errors, warns, maxSteps } = await check(f)
  const name = path.basename(f)
  if (errors.length) {
    failed++
    console.log(`❌ ${name}`)
    for (const e of errors) console.log(`   - ${e}`)
  } else {
    console.log(`✅ ${name}（动画最多 ${maxSteps} 步）`)
  }
  for (const w of warns) console.log(`   ⚠️ ${w}`)
}
process.exit(failed ? 1 : 0)
