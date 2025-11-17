<template>
  <div id="app">
    <Navigation brand="DishCover" :links="navLinks" />
    <router-view />
    <Footer text="DishCover - Discover World Cuisines" :year="currentYear" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import Navigation from './components/Navigation.vue'
import Footer from './components/Footer.vue'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Favorites', path: '/favorites' },
  { label: 'Add Recipe', path: '/add-recipe' },
]

// 13 - Computed property
const currentYear = computed(() => new Date().getFullYear())
</script>
