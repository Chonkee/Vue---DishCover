<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-danger">
    <div class="container-fluid">
      <!-- 5-Props usage -->
      <router-link class="navbar-brand" to="/"> 🍳 {{ brand }} </router-link>

      <button class="navbar-toggler" type="button" @click="toggleMenu">
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- 2-Conditional rendering -->
      <div class="collapse navbar-collapse" :class="{ show: isMenuOpen }">
        <ul class="navbar-nav ms-auto">
          <!-- 1-Loop over array -->
          <li v-for="link in links" :key="link.path" class="nav-item">
            <router-link class="nav-link" :to="link.path" @click="closeMenu">
              {{ link.label }}
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'

// 5-defineProps
const props = defineProps({
  brand: {
    type: String,
    required: true,
  },
  links: {
    type: Array,
    required: true,
  },
})

// 12-Making objects reactive
const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>
