<script setup>
// 贯穿整个系列的小角色。目前有两位：
//   小L（蓝色，守尾巴）和 小R（橙色，往前探路）
// mood: calm | happy | surprised
import { computed } from 'vue'

const props = defineProps({
  who: { type: String, default: 'R' },
  mood: { type: String, default: 'calm' },
  size: { type: Number, default: 40 },
})

// L 小L · R 小R · K 固定的队长 · M 第二位队长
const COLORS = { L: '#3b82f6', R: '#f97316', K: '#22c55e', M: '#14b8a6', N: '#8b5cf6' }
const color = computed(() => COLORS[props.who] || COLORS.N)
</script>

<template>
  <svg
    class="buddy"
    :width="size"
    :height="size * 1.2"
    viewBox="0 0 40 48"
    role="img"
    :aria-label="who"
  >
    <!-- 身体 -->
    <rect x="8" y="27" width="24" height="19" rx="9" :fill="color" />
    <text x="20" y="41.5" text-anchor="middle" class="buddy-label">{{ who }}</text>
    <!-- 头 -->
    <circle cx="20" cy="16" r="13" fill="#fff7ed" :stroke="color" stroke-width="2.5" />
    <!-- 眼睛 -->
    <template v-if="mood === 'surprised'">
      <circle cx="15" cy="14" r="2.6" fill="#1f2937" />
      <circle cx="25" cy="14" r="2.6" fill="#1f2937" />
      <ellipse cx="20" cy="22" rx="2.6" ry="3" fill="#1f2937" />
    </template>
    <template v-else-if="mood === 'happy'">
      <path d="M12.5 15 q2.5 -3 5 0" stroke="#1f2937" stroke-width="2" fill="none" stroke-linecap="round" />
      <path d="M22.5 15 q2.5 -3 5 0" stroke="#1f2937" stroke-width="2" fill="none" stroke-linecap="round" />
      <path d="M15 20 q5 5 10 0" stroke="#1f2937" stroke-width="2" fill="none" stroke-linecap="round" />
    </template>
    <template v-else>
      <circle cx="15" cy="14.5" r="2" fill="#1f2937" />
      <circle cx="25" cy="14.5" r="2" fill="#1f2937" />
      <path d="M16 21 h8" stroke="#1f2937" stroke-width="2" stroke-linecap="round" />
    </template>
    <!-- 腮红 -->
    <circle cx="11" cy="19" r="2" :fill="color" opacity="0.25" />
    <circle cx="29" cy="19" r="2" :fill="color" opacity="0.25" />
  </svg>
</template>

<style scoped>
.buddy { display: block; flex-shrink: 0; overflow: visible; }
.buddy-label { font: 700 11px/1 system-ui, sans-serif; fill: #fff; }
</style>
