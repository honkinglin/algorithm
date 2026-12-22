<script setup>
// 二叉树的"舞台"：画出树的形状，节点上可以挂标记、名牌和小注释。漫画和分步播放器共用。
//
// props:
//   trees    一棵或几棵树（几棵会并排放），每棵的结构：
//     {
//       label?:  树的名字，画在左上角，例如 'p'
//       nodes:   [{ v: 值, l: 左孩子的下标 | null, r: 右孩子的下标 | null }]，下标指的是 nodes 数组里的位置
//                多叉树（前缀树）：节点写 c: [孩子下标…] 代替 l / r，叶子按顺序排开，父亲在孩子们的正上方
//       root:    根节点的下标（空树写 null）
//       marks?:  { 下标: 'probe' | 'conflict' | 'drop' | 'add' | 'warn' | 'ext' }，含义同 ArrayStage
//       labels?: [{ name: 'node', id: 3 }]，名牌挂在节点上方（同一个节点上的会叠起来）
//       notes?:  { 下标: '返回 2' }，小字写在节点右下角
//       hot?:    [下标]，从父节点连到这些节点的线高亮
//     }
//   compact  漫画里用的小号尺寸
// 布局：横坐标按中序位置排（左 < 根 < 右，永远不会重叠），纵坐标按深度排。
import { computed } from 'vue'
import { useData } from 'vitepress'

const { lang } = useData()
const isZh = computed(() => String(lang.value).startsWith('zh'))

const props = defineProps({
  trees: { type: Array, default: () => [] },
  compact: { type: Boolean, default: false },
})

const R = computed(() => (props.compact ? 12 : 16))
const DX = computed(() => (props.compact ? 30 : 42))
const DY = computed(() => (props.compact ? 40 : 56))
const PH = computed(() => (props.compact ? 14 : 17))
const PAD = 14

const COLORS = ['#3b82f6', '#f97316', '#22c55e', '#14b8a6', '#a855f7', '#ec4899', '#eab308']
const colorOf = (name) => {
  let h = 0
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return COLORS[h % COLORS.length]
}

const laid = computed(() =>
  props.trees.map((t) => {
    const pos = {}
    let counter = 0
    let maxDepth = 0
    const kidsOf = (n) => (n.c ? n.c : [n.l, n.r]).filter((k) => k !== null && k !== undefined)
    const nary = t.nodes.some((n) => n.c)
    const walk = (id, depth) => {
      if (id === null || id === undefined) return
      const n = t.nodes[id]
      walk(n.l, depth + 1)
      pos[id] = { x: counter++, d: depth }
      maxDepth = Math.max(maxDepth, depth)
      walk(n.r, depth + 1)
    }
    const walkN = (id, depth) => {
      const ks = kidsOf(t.nodes[id])
      maxDepth = Math.max(maxDepth, depth)
      if (!ks.length) { pos[id] = { x: counter++, d: depth }; return }
      ks.forEach((k) => walkN(k, depth + 1))
      pos[id] = { x: (pos[ks[0]].x + pos[ks[ks.length - 1]].x) / 2, d: depth }
    }
    if (t.root !== null && t.root !== undefined) (nary ? walkN : walk)(t.root, 0)
    const ids = Object.keys(pos).map(Number)
    const groups = {}
    for (const p of t.labels ?? []) if (pos[p.id]) (groups[p.id] ||= []).push(p)
    const maxStack = Math.max(0, ...Object.values(groups).map((g) => g.length))
    const top = (maxStack ? maxStack * (PH.value + 3) + 4 : 6) + R.value + (t.label ? 10 : 0)
    const cx = (id) => PAD + pos[id].x * DX.value + R.value
    const cy = (id) => top + pos[id].d * DY.value
    const edges = []
    for (const id of ids) {
      for (const c of kidsOf(t.nodes[id])) {
        const dx = cx(c) - cx(id)
        const dy = cy(c) - cy(id)
        const len = Math.hypot(dx, dy)
        const k = R.value / len
        edges.push({ key: `${id}-${c}`, x1: cx(id) + dx * k, y1: cy(id) + dy * k, x2: cx(c) - dx * k, y2: cy(c) - dy * k, hot: (t.hot ?? []).includes(c) })
      }
    }
    const pills = []
    for (const [id, g] of Object.entries(groups)) {
      g.forEach((p, k) => {
        const w = p.name.length * (props.compact ? 6.2 : 7.4) + 12
        const y = cy(Number(id)) - R.value - 5 - (k + 1) * (PH.value + 3) + 3
        pills.push({ key: `${p.name}-${id}`, name: p.name, x: cx(Number(id)) - w / 2, y, w, cx: cx(Number(id)), color: colorOf(p.name) })
      })
    }
    return {
      label: t.label,
      empty: ids.length === 0,
      width: PAD * 2 + Math.max(counter, 1) * DX.value + R.value,
      height: top + maxDepth * DY.value + R.value + 14,
      nodes: ids.map((id) => ({ id, x: cx(id), y: cy(id), v: t.nodes[id].v, mark: (t.marks ?? {})[id], note: (t.notes ?? {})[id] })),
      edges,
      pills,
    }
  }),
)
</script>

<template>
  <div class="ts" :class="{ compact }">
    <div v-for="(t, ti) in laid" :key="ti" class="ts-one">
      <svg :width="t.width" :height="t.height" :viewBox="`0 0 ${t.width} ${t.height}`" role="img">
        <text v-if="t.label" x="2" y="11" class="tname">{{ t.label }}</text>
        <text v-if="t.empty" :x="t.width / 2" :y="t.height / 2" class="empty">{{ isZh ? '（空树）' : '(empty tree)' }}</text>
        <line v-for="e in t.edges" :key="e.key" :x1="e.x1" :y1="e.y1" :x2="e.x2" :y2="e.y2" class="edge" :class="{ hot: e.hot }" />
        <g v-for="n in t.nodes" :key="n.id" class="node" :class="n.mark">
          <circle :cx="n.x" :cy="n.y" :r="R" />
          <text :x="n.x" :y="n.y" class="val" :class="{ small: String(n.v).length >= 3 }">{{ n.v }}</text>
          <text v-if="n.note !== undefined" :x="n.x + R + 2" :y="n.y + R - 1" class="note">{{ n.note }}</text>
        </g>
        <g v-for="p in t.pills" :key="p.key" class="pill">
          <rect :x="p.x" :y="p.y" :width="p.w" :height="PH" rx="4" :fill="p.color" />
          <path :d="`M ${p.cx - 3} ${p.y + PH} L ${p.cx + 3} ${p.y + PH} L ${p.cx} ${p.y + PH + 4} z`" :fill="p.color" />
          <text :x="p.cx" :y="p.y + PH / 2" class="pname">{{ p.name }}</text>
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.ts { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 6px 22px; padding: 4px 6px; overflow-x: auto; }
.ts-one { max-width: 100%; }
svg { display: block; overflow: visible; max-width: 100%; height: auto; }
.tname { font-size: 11px; font-weight: 700; fill: var(--vp-c-text-2); }
.empty { font-size: 12px; fill: var(--vp-c-text-3); text-anchor: middle; }
.edge { stroke: var(--vp-c-text-3); stroke-width: 2; transition: stroke .25s; }
.edge.hot { stroke: #f97316; stroke-width: 2.8; }
.node circle { fill: var(--vp-c-bg); stroke: var(--vp-c-divider); stroke-width: 2; transition: fill .25s, stroke .25s, opacity .25s; }
.val { font-family: var(--vp-font-family-mono); font-weight: 700; font-size: 14px; text-anchor: middle; dominant-baseline: central; fill: var(--vp-c-text-1); }
.val.small { font-size: 11px; }
.compact .val { font-size: 11px; }
.compact .val.small { font-size: 9px; }
.note { font-size: 11px; font-weight: 700; fill: #ea580c; }
.compact .note { font-size: 9.5px; }
.node.probe circle { stroke: #f97316; stroke-dasharray: 5 3; }
.node.add circle { fill: rgba(34, 197, 94, .18); stroke: #22c55e; }
.node.conflict circle { fill: rgba(239, 68, 68, .28); stroke: #ef4444; }
.node.drop { opacity: .38; }
.node.warn circle { fill: rgba(234, 179, 8, .42); stroke: #ca8a04; }
.node.ext circle { stroke: #22c55e; stroke-dasharray: 5 3; }
.pname { font-size: 11px; font-weight: 700; fill: #fff; text-anchor: middle; dominant-baseline: central; font-family: var(--vp-font-family-mono); }
.compact .pname { font-size: 9.5px; }
</style>
