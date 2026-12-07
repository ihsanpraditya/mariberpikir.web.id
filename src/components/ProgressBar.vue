<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const progress = ref(0);

function updateProgress() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight;
  const clientHeight = document.documentElement.clientHeight;
  const scrollable = scrollHeight - clientHeight;

  if (scrollable <= 0) {
    progress.value = 0;
    return;
  }

  const ratio = (scrollTop / scrollable) * 100;
  progress.value = Math.min(100, Math.max(0, ratio));
}

onMounted(() => {
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress);
  window.removeEventListener('resize', updateProgress);
});
</script>

<template>
  <div
    class="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
    role="progressbar"
    aria-label="Progres membaca esai"
    :aria-valuenow="Math.round(progress)"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div
      class="h-full transition-[width] duration-75 ease-out"
      :style="{ width: `${progress}%`, backgroundColor: 'var(--accent-maroon)' }"
    />
  </div>
</template>
