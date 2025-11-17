<template>
  <div class="container py-5">
    <div class="text-center mb-5">
      <h1 class="display-4 mb-3">Welcome to DishCover</h1>
      <p class="lead">Explore authentic recipes from around the world</p>
    </div>

    <div class="mb-4">
      <h2>🌍 Choose a Country</h2>
    </div>

    <!-- 1-Loop over arrays -->
    <div class="row g-3">
      <div v-for="country in countries" :key="country" class="col-6 col-md-4 col-lg-2">
        <button @click="selectCountry(country)" class="btn btn-outline-danger w-100">
          {{ country }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const countries = ref([
  'American',
  'British',
  'Canadian',
  'Chinese',
  'Croatian',
  'Dutch',
  'Egyptian',
  'Filipino',
  'French',
  'Greek',
  'Indian',
  'Irish',
  'Italian',
  'Jamaican',
  'Japanese',
  'Kenyan',
  'Malaysian',
  'Mexican',
  'Moroccan',
  'Polish',
  'Portuguese',
  'Russian',
  'Spanish',
  'Thai',
  'Tunisian',
  'Turkish',
  'Ukrainian',
  'Vietnamese',
])

const selectCountry = (country) => {
  router.push(`/recipes/${country}`)
}
</script>
