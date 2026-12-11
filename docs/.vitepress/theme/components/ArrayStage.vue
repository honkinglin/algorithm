<script setup>
// 数组 / 字符串的"舞台"：画出每个格子、当前窗口、指针（由小角色站位表示）。
// 漫画格子和分步播放器共用它，保证两边画面一致。
//
// props:
//   cells    格子内容数组，例如 ['a','b','c']
//   window   [l, r] 当前窗口（闭区间），null 表示没有窗口
//   marks    { 下标: 'probe' | 'conflict' | 'drop' | 'add' | 'warn' | 'ext' } 单个格子的状态
//            probe 正在看 · conflict 冲突 · drop 被移出 · add 刚加入 · warn 提醒（允许但要注意）· ext 虚线提示
//   best     [l, r] 目前的最佳答案区间（底部画一条虚线）
//   pointers [{ name: 'L', index: 0, mood: 'calm' }]
//   compact  漫画里用的小号尺寸
import { computed } from 'vue'
import Buddy from './Buddy.vue'

const props = defineProps({
  cells: { type: Array, default: () => [] },
  window: { type: Array, default: null },
  marks: { type: Object, default: () => ({}) },
  best: { type: Array, default: null },
  pointers: { type: Array, default: () => [] },
  compact: { type: Boolean, default: false },
})

// 指针可能走到最后一格的右边（窗口为空时），舞台要留出位置
const span = computed(() => Math.max(props.cells.length, 1, ...props.pointers.map((p) => p.index + 1)))
// 格子很多（如 875 的候选速度）时自动缩小，少横向滚动
const small = computed(() => props.compact || span.value > 16)
const cell = computed(() => (small.value ? 26 : 38))
const gap = computed(() => (small.value ? 4 : 6))
const step = computed(() => cell.value + gap.value)
const width = computed(() => span.value * step.value - gap.value)

const box = (range) =>
  range && range[1] >= range[0]
    ? { left: `${range[0] * step.value - 3}px`, width: `${(range[1] - range[0] + 1) * step.value - gap.value + 6}px` }
    : null

const windowBox = computed(() => box(props.window))
const bestBox = computed(() => box(props.best))

// 同一个格子下站了多个角色时，左右错开
const placed = computed(() => {
  const groups = {}
  props.pointers.forEach((p) => (groups[p.index] ||= []).push(p))
  return props.pointers.map((p) => {
    const g = groups[p.index]
    const k = g.indexOf(p)
    const shift = g.length > 1 ? (k - (g.length - 1) / 2) * (small.value ? 18 : 24) : 0
    return { ...p, x: p.index * step.value + cell.value / 2 + shift }
  })
})
</script>

<template>
  <div class="stage" :class="{ compact: small }" :style="{ '--cell': cell + 'px', '--gap': gap + 'px' }">
    <div class="stage-inner" :style="{ width: width + 'px' }">
      <div v-if="windowBox" class="win" :style="windowBox" />
      <div v-if="bestBox" class="best" :style="bestBox" />
      <div class="cells">
        <div
          v-for="(c, i) in cells"
          :key="i"
          class="cell"
          :class="[marks[i], { inwin: window && i >= window[0] && i <= window[1], long: String(c).length >= 3 }]"
        >
          <span class="ch">{{ c }}</span>
          <small v-if="!compact" class="idx">{{ i }}</small>
        </div>
      </div>
      <div class="feet">
        <div
          v-for="p in placed"
          :key="p.name"
          class="foot"
          :style="{ transform: `translateX(${p.x}px)` }"
        >
          <span class="arrow" :class="'c' + p.name">▲</span>
          <Buddy :who="p.name" :mood="p.mood || 'calm'" :size="small ? 22 : 30" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stage { overflow-x: auto; padding: 10px 6px 4px; }
.stage-inner { position: relative; margin: 0 auto; }
.cells { display: flex; gap: var(--gap); position: relative; z-index: 1; }
.cell {
  width: var(--cell); height: var(--cell);
  border-radius: 50%;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: var(--vp-c-bg); border: 2px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono); font-weight: 700;
  position: relative; transition: background .25s, border-color .25s, opacity .25s, transform .25s;
}
.compact .cell { font-size: 13px; border-width: 1.5px; }
.cell .idx {
  position: absolute; top: calc(100% + 2px); font-size: 10px; font-weight: 400;
  color: var(--vp-c-text-3); line-height: 1;
}
.cell.inwin { background: var(--vp-c-brand-soft); border-color: var(--vp-c-brand-1); }
.cell.probe { border-style: dashed; border-color: #f97316; transform: translateY(-4px); }
.cell.add { background: rgba(34, 197, 94, .18); border-color: #22c55e; transform: translateY(-4px); }
.cell.conflict { background: rgba(239, 68, 68, .28); border-color: #ef4444; animation: shake .4s; }
.cell.drop { opacity: .35; text-decoration: line-through; }
.cell.warn { background: rgba(234, 179, 8, .42); border-color: #ca8a04; }
.cell.ext { border-style: dashed; border-color: #22c55e; }
.cell.long .ch { font-size: 12px; letter-spacing: -.5px; }
.compact .cell.long .ch { font-size: 10px; }
@keyframes shake { 25% { translate: -3px 0 } 75% { translate: 3px 0 } }

/* 手链的"绳子" */
.win {
  position: absolute; top: -6px; height: calc(var(--cell) + 12px);
  border-radius: 999px; border: 2px solid var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft); opacity: .55;
  transition: left .35s ease, width .35s ease;
}
.best {
  position: absolute; top: calc(var(--cell) + 17px); height: 0;
  border-top: 2px dashed #22c55e;
  transition: left .35s ease, width .35s ease;
}
.compact .best { top: calc(var(--cell) + 7px); }

.feet { position: relative; height: 62px; margin-top: 20px; }
.compact .feet { height: 44px; margin-top: 8px; }
.foot {
  position: absolute; left: 0; top: 0;
  display: flex; flex-direction: column; align-items: center;
  margin-left: -15px; width: 30px;
  transition: transform .35s ease;
}
.compact .foot { margin-left: -11px; width: 22px; }
.arrow { font-size: 10px; line-height: 1; margin-bottom: 1px; }
.cL { color: #3b82f6; }
.cR { color: #f97316; }
.cK { color: #22c55e; }
.cM { color: #14b8a6; }
</style>
