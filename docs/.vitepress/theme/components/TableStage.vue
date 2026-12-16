<script setup>
// 动态规划的"舞台"：画一张表。一维 dp 就是几行（输入一行 + dp 一行），二维 dp 每一行是网格的一行。
//
// props:
//   rows   [{ label?, cells, marks?, notes? }]
//            cells  这一行的内容，'' 表示还没算（画成淡淡的问号格子）
//            marks  { 列下标: 'probe' | 'warn' | 'add' | 'drop' | 'conflict' | 'ext' }
//                   probe 正在算的格子 · warn 它依赖的格子（"从哪里来"）· add 已确定 / 答案 · drop 淡出 · conflict 冲突
//            notes  { 列下标: '+2' } 格子下面的小字（比如转移时加了多少）
//   cols   列标题，默认 0、1、2…；不要列标题传 false
//   compact 漫画里用的小号尺寸
import { computed } from 'vue'

const props = defineProps({
  rows: { type: Array, default: () => [] },
  cols: { type: [Array, Boolean], default: null },
  compact: { type: Boolean, default: false },
})
const width = computed(() => Math.max(0, ...props.rows.map((r) => r.cells.length)))
const heads = computed(() => {
  if (props.cols === false) return null
  if (Array.isArray(props.cols)) return props.cols
  return Array.from({ length: width.value }, (_, i) => i)
})
const hasLabel = computed(() => props.rows.some((r) => r.label))
</script>

<template>
  <div class="tb" :class="{ compact }">
    <table>
      <thead v-if="heads">
        <tr>
          <th v-if="hasLabel" class="corner" />
          <th v-for="(h, i) in heads" :key="i">{{ h }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(r, ri) in rows" :key="ri">
          <th v-if="hasLabel" class="rowname">{{ r.label }}</th>
          <td v-for="(c, i) in r.cells" :key="i">
            <div class="cell" :class="[r.marks?.[i], { empty: c === '' || c === null || c === undefined, long: String(c).length >= 4 }]">
              <span class="v">{{ c === '' || c === null || c === undefined ? '?' : c }}</span>
            </div>
            <small v-if="r.notes?.[i]" class="note">{{ r.notes[i] }}</small>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.tb { overflow-x: auto; padding: 6px 4px 4px; --sz: 36px; max-width: 100%; }
.tb.compact { --sz: 26px; }
table { border-collapse: separate; border-spacing: 4px 4px; margin: 0 auto !important; display: table !important; width: auto !important; }
th, td { border: none !important; background: transparent !important; padding: 0 !important; text-align: center; }
thead th { font-size: 10px; font-weight: 400; color: var(--vp-c-text-3); line-height: 1; padding-bottom: 2px !important; }
.rowname { font-size: 12px; font-weight: 700; color: var(--vp-c-text-2); white-space: nowrap; padding-right: 6px !important; text-align: right; }
.compact .rowname { font-size: 11px; }
.cell {
  min-width: var(--sz); height: var(--sz); padding: 0 6px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  background: var(--vp-c-bg); border: 2px solid var(--vp-c-divider);
  font-family: var(--vp-font-family-mono); font-weight: 700; font-size: 14px;
  transition: background .25s, border-color .25s, opacity .25s, transform .25s;
}
.compact .cell { font-size: 12px; border-width: 1.5px; border-radius: 6px; }
.cell.long { font-size: 12px; }
.cell.empty { color: var(--vp-c-text-3); border-style: dotted; font-weight: 400; }
.cell.probe { border-style: dashed; border-color: #f97316; background: rgba(249, 115, 22, .12); transform: translateY(-3px); }
.cell.warn { background: rgba(234, 179, 8, .42); border-color: #ca8a04; }
.cell.add { background: rgba(34, 197, 94, .18); border-color: #22c55e; }
.cell.conflict { background: rgba(239, 68, 68, .28); border-color: #ef4444; animation: shake .4s; }
.cell.drop { opacity: .35; text-decoration: line-through; }
.cell.ext { border-style: dashed; border-color: #22c55e; }
.note { display: block; font-size: 10px; line-height: 1.2; margin-top: 2px; color: var(--vp-c-text-3); white-space: nowrap; }
@keyframes shake { 25% { translate: -3px 0 } 75% { translate: 3px 0 } }
</style>
