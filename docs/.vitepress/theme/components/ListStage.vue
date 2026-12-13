<script setup>
// 链表的"舞台"：一排节点，节点之间用箭头表示 next。和 ArrayStage 一样，漫画和分步播放器共用。
//
// props:
//   lists    一条或几条链表（几条会上下排开），每条的结构：
//     {
//       label?:    链表的名字，画在左上角，例如 'l1'
//       nodes:     节点上显示的值，例如 ['1','2','3']
//       next?:     每个节点的 next 指向谁：下标 | null（指向 null）| -1（还没连，不画箭头）。
//                  不写就是 1→2→3→null；反转链表时把它改成 [null, 0, 1] 就能看到箭头掉头
//       marks?:    { 下标: 'probe' | 'conflict' | 'drop' | 'add' | 'warn' | 'ext' }，含义同 ArrayStage
//       pointers?: [{ name: 'prev', index: 0 }]，名字挂在节点上方；index 等于节点个数时指向末尾的 null
//       hot?:      [下标]，这些节点发出的箭头高亮（刚刚改过的指针）
//     }
//   compact  漫画里用的小号尺寸
import { computed } from 'vue'

const props = defineProps({
  lists: { type: Array, default: () => [] },
  compact: { type: Boolean, default: false },
})

let uid = 0
const mid = `arrow-${uid++}-${Math.random().toString(36).slice(2, 6)}`

const W = computed(() => (props.compact ? 32 : 46))
const H = computed(() => (props.compact ? 30 : 38))
const G = computed(() => (props.compact ? 26 : 40))
const NULLW = computed(() => (props.compact ? 30 : 38))
const PH = computed(() => (props.compact ? 14 : 17)) // 指针名牌的高度
const PAD = 6

const COLORS = ['#3b82f6', '#f97316', '#22c55e', '#14b8a6', '#a855f7', '#ec4899', '#eab308']
const colorOf = (name) => {
  let h = 0
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return COLORS[h % COLORS.length]
}

const laid = computed(() =>
  props.lists.map((raw) => {
    const n = raw.nodes.length
    const step = W.value + G.value
    const cx = (i) => PAD + i * step + (i === n ? NULLW.value / 2 : W.value / 2)
    const next = raw.next ?? raw.nodes.map((_, i) => (i + 1 < n ? i + 1 : null))
    const groups = {}
    for (const p of raw.pointers ?? []) (groups[p.index] ||= []).push(p)
    const maxStack = Math.max(0, ...Object.values(groups).map((g) => g.length))
    const top = (maxStack ? maxStack * (PH.value + 3) + 4 : 8) + (raw.label ? 12 : 0)
    const arrows = []
    let depth = 0
    next.forEach((t, i) => {
      if (t === -1 || t === undefined) return
      const j = t === null ? n : t
      const hot = (raw.hot ?? []).includes(i)
      if (j === i + 1) {
        const x1 = PAD + i * step + W.value
        const x2 = PAD + j * step - 2
        arrows.push({ key: `${i}-${j}`, d: `M ${x1} ${top + H.value / 2} L ${x2} ${top + H.value / 2}`, hot })
      } else {
        const d = Math.abs(j - i)
        const dep = Math.min(14 + d * 10, 64)
        depth = Math.max(depth, dep * 1.0 + 6)
        const x1 = cx(i) + (j > i ? 6 : -6)
        const x2 = cx(j) + (j > i ? -6 : 6)
        const y = top + H.value
        arrows.push({ key: `${i}-${j}`, d: `M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + dep * 2} ${x2} ${y + 1}`, hot })
      }
    })
    const pills = []
    for (const [idx, g] of Object.entries(groups)) {
      g.forEach((p, k) => {
        const w = p.name.length * (props.compact ? 6.2 : 7.4) + 12
        const x = cx(Number(idx)) - w / 2
        const y = top - 4 - (k + 1) * (PH.value + 3) + 3
        pills.push({ key: `${p.name}-${idx}`, name: p.name, x, y, w, color: colorOf(p.name), cx: cx(Number(idx)) })
      })
    }
    return {
      label: raw.label,
      n,
      top,
      height: top + H.value + (depth ? depth + 6 : 6),
      width: PAD * 2 + n * step + NULLW.value,
      nodes: raw.nodes.map((v, i) => ({ v, i, x: PAD + i * step, mark: (raw.marks ?? {})[i] })),
      nullX: PAD + n * step,
      arrows,
      pills,
    }
  }),
)
</script>

<template>
  <div class="ls" :class="{ compact }">
    <div v-for="(l, li) in laid" :key="li" class="ls-row">
      <svg :width="l.width" :height="l.height" :viewBox="`0 0 ${l.width} ${l.height}`" role="img">
        <defs>
          <marker :id="mid" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" class="head" />
          </marker>
          <marker :id="mid + 'h'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" class="head hot" />
          </marker>
        </defs>
        <text v-if="l.label" x="4" y="11" class="lname">{{ l.label }}</text>
        <path
          v-for="a in l.arrows"
          :key="a.key"
          :d="a.d"
          class="edge"
          :class="{ hot: a.hot }"
          :marker-end="`url(#${a.hot ? mid + 'h' : mid})`"
        />
        <g v-for="n in l.nodes" :key="n.i" class="node" :class="n.mark">
          <rect :x="n.x" :y="l.top" :width="W" :height="H" :rx="compact ? 8 : 10" />
          <text :x="n.x + W / 2" :y="l.top + H / 2" class="val" :class="{ small: String(n.v).length >= 3 }">{{ n.v }}</text>
        </g>
        <g class="nullnode">
          <rect :x="l.nullX" :y="l.top + H / 4" :width="NULLW" :height="H / 2" rx="4" />
          <text :x="l.nullX + NULLW / 2" :y="l.top + H / 2" class="nulltext">null</text>
        </g>
        <g v-for="p in l.pills" :key="p.key" class="pill">
          <rect :x="p.x" :y="p.y" :width="p.w" :height="PH" rx="4" :fill="p.color" />
          <path :d="`M ${p.cx - 3} ${p.y + PH} L ${p.cx + 3} ${p.y + PH} L ${p.cx} ${p.y + PH + 4} z`" :fill="p.color" />
          <text :x="p.cx" :y="p.y + PH / 2" class="pname">{{ p.name }}</text>
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.ls { overflow-x: auto; padding: 4px 6px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.ls-row { max-width: 100%; }
svg { display: block; overflow: visible; }
.lname { font-size: 11px; font-weight: 700; fill: var(--vp-c-text-2); }
.edge { fill: none; stroke: var(--vp-c-text-2); stroke-width: 2; transition: stroke .25s; }
.edge.hot { stroke: #f97316; stroke-width: 2.6; }
.head { fill: var(--vp-c-text-2); }
.head.hot { fill: #f97316; }
.node rect { fill: var(--vp-c-bg); stroke: var(--vp-c-divider); stroke-width: 2; transition: fill .25s, stroke .25s, opacity .25s; }
.val { font-family: var(--vp-font-family-mono); font-weight: 700; font-size: 15px; text-anchor: middle; dominant-baseline: central; fill: var(--vp-c-text-1); }
.val.small { font-size: 12px; }
.compact .val { font-size: 12px; }
.compact .val.small { font-size: 10px; }
.node.probe rect { stroke: #f97316; stroke-dasharray: 5 3; }
.node.add rect { fill: rgba(34, 197, 94, .18); stroke: #22c55e; }
.node.conflict rect { fill: rgba(239, 68, 68, .28); stroke: #ef4444; }
.node.drop { opacity: .38; }
.node.warn rect { fill: rgba(234, 179, 8, .42); stroke: #ca8a04; }
.node.ext rect { stroke: #22c55e; stroke-dasharray: 5 3; }
.nullnode rect { fill: none; stroke: var(--vp-c-text-3); stroke-dasharray: 3 3; stroke-width: 1.5; }
.nulltext { font-size: 11px; fill: var(--vp-c-text-3); text-anchor: middle; dominant-baseline: central; font-family: var(--vp-font-family-mono); }
.pname { font-size: 11px; font-weight: 700; fill: #fff; text-anchor: middle; dominant-baseline: central; font-family: var(--vp-font-family-mono); }
.compact .pname { font-size: 9.5px; }
</style>
