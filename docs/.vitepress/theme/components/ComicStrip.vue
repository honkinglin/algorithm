<template>
  <div class="comic">
    <slot />
  </div>
</template>

<style scoped>
.comic {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 18px;
  margin: 20px 0 28px;
}
</style>
