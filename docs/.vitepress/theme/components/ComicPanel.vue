<script setup>
// 漫画中的一格。画面 = 舞台（珠子 + 角色）+ 对白 + 旁白。
// lines: [{ who: 'L' | 'R' | 'N', text: '...', mood?: 'happy' }]
// trees: 二叉树题：[{ nodes: [{ v: 1, l: 1, r: 2 }, ...], root: 0, marks, labels, notes, hot }]，见 TreeStage.vue
// lists: 链表题：[{ nodes: ['1','2'], next, marks, pointers, hot }]，见 ListStage.vue
// table: 动态规划题：{ rows: [{ label?, cells, marks?, notes? }], cols? }，见 TableStage.vue
// stack: { items, marks?, type?, label? } 栈 / 队列题：在珠子旁边画一个容器
// 默认插槽可以放自定义画面，替代舞台。
import Buddy from './Buddy.vue'
import ArrayStage from './ArrayStage.vue'
import StackStage from './StackStage.vue'
import ListStage from './ListStage.vue'
import TreeStage from './TreeStage.vue'
import TableStage from './TableStage.vue'

defineProps({
  no: { type: [Number, String], default: '' },
  title: { type: String, default: '' },
  cells: { type: Array, default: null },
  window: { type: Array, default: null },
  marks: { type: Object, default: () => ({}) },
  pointers: { type: Array, default: () => [] },
  lines: { type: Array, default: () => [] },
  stack: { type: Object, default: null },
  lists: { type: Array, default: null },
  trees: { type: Array, default: null },
  table: { type: Object, default: null },
  caption: { type: String, default: '' },
})
</script>

<template>
  <figure class="panel">
    <div v-if="no || title" class="panel-head">
      <span v-if="no" class="no">{{ no }}</span>
      <span class="title">{{ title }}</span>
    </div>
    <div class="talk">
      <div v-for="(l, i) in lines" :key="i" class="line" :class="'w' + l.who">
        <Buddy v-if="l.who !== 'N'" :who="l.who" :mood="l.mood || 'calm'" :size="22" />
        <p class="bubble">{{ l.text }}</p>
      </div>
    </div>
    <slot>
      <div class="stages">
        <ListStage v-if="lists" compact :lists="lists" />
        <TreeStage v-if="trees" compact :trees="trees" />
        <TableStage v-if="table" compact :rows="table.rows" :cols="table.cols" />
        <ArrayStage
          v-if="cells"
          compact
          :cells="cells"
          :window="window"
          :marks="marks"
          :pointers="pointers"
        />
        <StackStage
          v-if="stack"
          compact
          :items="stack.items"
          :marks="stack.marks"
          :type="stack.type"
          :label="stack.label"
        />
      </div>
    </slot>
    <figcaption v-if="caption" class="caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.panel {
  margin: 0; padding: 12px 12px 10px;
  border: 2.5px solid var(--vp-c-text-1); border-radius: 6px;
  background: var(--vp-c-bg);
  box-shadow: 4px 4px 0 var(--vp-c-text-1);
  display: flex; flex-direction: column; gap: 6px;
}
.panel-head { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: 14px; }
.no {
  width: 22px; height: 22px; border-radius: 50%;
  background: var(--vp-c-text-1); color: var(--vp-c-bg);
  display: inline-flex; align-items: center; justify-content: center; font-size: 12px;
}
.talk { display: flex; flex-direction: column; gap: 6px; }
.line { display: flex; align-items: flex-start; gap: 6px; }
.line.wR { flex-direction: row-reverse; }
.bubble {
  margin: 0 !important; padding: 5px 9px; font-size: 13px; line-height: 1.5;
  border-radius: 12px; border: 1.5px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft); max-width: 85%;
}
.wL .bubble { border-color: #3b82f6; border-top-left-radius: 2px; }
.wR .bubble { border-color: #f97316; border-top-right-radius: 2px; }
.wK .bubble { border-color: #22c55e; border-top-left-radius: 2px; }
.wM .bubble { border-color: #14b8a6; border-top-left-radius: 2px; }
.wN .bubble { max-width: 100%; font-style: italic; color: var(--vp-c-text-2); border-style: dashed; }
.stages { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start; gap: 4px 12px; }
.stages > :first-child { min-width: 0; max-width: 100%; }
.caption {
  margin-top: auto; font-size: 12.5px; line-height: 1.5; color: var(--vp-c-text-2);
  background: #fef9c3; color: #713f12; padding: 4px 8px; border-radius: 3px;
}
.dark .caption { background: #422006; color: #fde68a; }
</style>
