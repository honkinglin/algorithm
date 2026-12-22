<script setup>
// 栈 / 队列的"舞台"：和 ArrayStage 并排使用，画出容器里现在装着什么。
//
// props:
//   items    容器里的内容，数组。栈：下标 0 在栈底；队列：下标 0 在队首
//   marks    { 下标: 'probe' | 'conflict' | 'drop' | 'add' | 'warn' | 'ext' }，含义同 ArrayStage
//   type     'stack'（默认，竖着放，开口朝上）| 'queue'（横着放，左边出、右边进）
//   label    容器的名字，默认 栈 / 队列，可以改成 stack、结果栈 等
//   compact  漫画里用的小号尺寸
import { computed } from 'vue'
import { useData } from 'vitepress'

const props = defineProps({
  items: { type: Array, default: () => [] },
  marks: { type: Object, default: () => ({}) },
  type: { type: String, default: 'stack' },
  label: { type: String, default: '' },
  compact: { type: Boolean, default: false },
})
const isQueue = computed(() => props.type === 'queue')
// 界面文字随站点语言切换
const { lang } = useData()
const zh = computed(() => String(lang.value).startsWith('zh'))
const name = computed(() => props.label || (isQueue.value ? (zh.value ? '队列' : 'Queue') : (zh.value ? '栈' : 'Stack')))
// 栈从上往下画：先反转，栈顶在最上面
const shown = computed(() => {
  const list = props.items.map((v, i) => ({ v, i, k: i + ':' + v }))
  return isQueue.value ? list : list.reverse()
})
</script>

<template>
  <div class="sk" :class="[isQueue ? 'queue' : 'stack', { compact }]">
    <div class="sk-name">{{ name }}</div>
    <div class="sk-box">
      <span v-if="isQueue" class="end">{{ zh ? '队首' : 'front' }}</span>
      <TransitionGroup name="sk" tag="div" class="sk-items">
        <div
          v-for="it in shown"
          :key="it.k"
          class="item"
          :class="[marks[it.i], { long: String(it.v).length >= 3 }]"
        >
          <span>{{ it.v }}</span>
          <small v-if="!isQueue && it.i === items.length - 1" class="tag">{{ zh ? '← 栈顶' : '← top' }}</small>
        </div>
      </TransitionGroup>
      <span v-if="!items.length" class="empty">{{ zh ? '（空）' : '(empty)' }}</span>
      <span v-if="isQueue" class="end">{{ zh ? '队尾' : 'back' }}</span>
    </div>
  </div>
</template>

<style scoped>
.sk { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 6px 48px 6px 10px; --sz: 32px; }
.sk.compact { --sz: 24px; padding: 4px 40px 4px 6px; }
.sk-name { font-size: 12px; font-weight: 700; color: var(--vp-c-text-2); }
.sk-box { position: relative; }
.stack .sk-box {
  min-width: calc(var(--sz) * 2); min-height: calc(var(--sz) * 3.6);
  border: 2.5px solid var(--vp-c-text-1); border-top: none; border-radius: 0 0 10px 10px;
  display: flex; flex-direction: column; justify-content: flex-end; padding: 4px 6px 5px;
}
.queue .sk-box {
  min-height: calc(var(--sz) + 12px); min-width: calc(var(--sz) * 4);
  border: 2.5px solid var(--vp-c-text-1); border-left: none; border-right: none;
  display: flex; align-items: center; gap: 6px; padding: 4px 6px;
}
.end { font-size: 11px; color: var(--vp-c-text-3); white-space: nowrap; }
.sk-items { display: flex; gap: 4px; position: relative; }
.stack .sk-items { flex-direction: column; align-items: stretch; }
.queue .sk-items { flex-direction: row; flex: 1; }
.item {
  min-width: var(--sz); height: var(--sz); padding: 0 8px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center; gap: 6px;
  background: var(--vp-c-brand-soft); border: 2px solid var(--vp-c-brand-1);
  font-family: var(--vp-font-family-mono); font-weight: 700; font-size: 14px;
  transition: all .3s ease; position: relative;
}
.compact .item { font-size: 12px; border-width: 1.5px; border-radius: 6px; }
.item.long { font-size: 12px; }
.tag { position: absolute; left: calc(100% + 6px); font-size: 10px; font-weight: 400; color: var(--vp-c-text-3); white-space: nowrap; }
.item.probe { border-style: dashed; border-color: #f97316; }
.item.add { background: rgba(34, 197, 94, .18); border-color: #22c55e; }
.item.conflict { background: rgba(239, 68, 68, .28); border-color: #ef4444; animation: shake .4s; }
.item.drop { opacity: .35; text-decoration: line-through; }
.item.warn { background: rgba(234, 179, 8, .42); border-color: #ca8a04; }
.item.ext { border-style: dashed; border-color: #22c55e; background: transparent; }
.empty { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 12px; color: var(--vp-c-text-3); }
.stack .empty { top: auto; bottom: 8px; height: auto; inset: auto 0 8px 0; }
@keyframes shake { 25% { translate: -3px 0 } 75% { translate: 3px 0 } }

.sk-enter-from { opacity: 0; }
.stack .sk-enter-from { transform: translateY(-14px); }
.queue .sk-enter-from { transform: translateX(14px); }
.sk-leave-active { position: absolute; }
.sk-leave-to { opacity: 0; }
.stack .sk-leave-to { transform: translateY(-14px); }
.queue .sk-leave-to { transform: translateX(-14px); }
</style>
