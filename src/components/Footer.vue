<template>
  <footer class="bg-dark text-white text-center py-4 mt-5">
    <p class="mb-0">{{ text }} © {{ year }}</p>
    <small class="text-muted">Powered by TheMealDB API</small>
  </footer>
</template>

<script setup>
// 5-defineProps
defineProps({
  text: {
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
})
</script>
