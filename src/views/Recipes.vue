<template>
  <div class="container py-4">
    <h2 class="mb-4">{{ country }} Cuisine</h2>

    <!-- 11-v-model -->
    <div class="mb-4">
      <input
        v-model="searchTerm"
        type="text"
        class="form-control"
        placeholder="🔍 Search recipes..."
      />
    </div>

    <!-- 2-Conditionals -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-danger" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="mt-3">Loading recipes...</p>
    </div>

    <div v-else-if="filteredRecipes.length > 0" class="row g-4">
      <!-- 1-Loop -->
      <div v-for="recipe in filteredRecipes" :key="recipe.idMeal" class="col-md-6 col-lg-4">
        <RecipeCard
          :recipe="recipe"
          :show-favorite="true"
          @favorite="addToFavorites"
          @view="viewRecipeDetails"
        />
      </div>
    </div>

    <div v-else class="text-center py-5">
      <p class="text-muted">No recipes found</p>
    </div>

    <RecipeDetailsModal
      v-model="showDetailsModal"
      :recipe="selectedRecipe"
      @favorite="addToFavorites"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import RecipeCard from '../components/RecipeCard.vue'
import RecipeDetailsModal from '../components/RecipeDetailsModal.vue'
import { fetchRecipesByCountry } from '../services/recipeService'
import { useFavorites } from '../composables/useLocalStorage'

const route = useRoute()
const country = ref(route.params.country)

const recipes = ref([])
const loading = ref(false)
const searchTerm = ref('')
const showDetailsModal = ref(false)
const selectedRecipe = ref(null)

const { addFavorite } = useFavorites()

// 13-onMounted
onMounted(async () => {
  loading.value = true
  recipes.value = await fetchRecipesByCountry(country.value)
  loading.value = false
})

// 13-Computed properties
const filteredRecipes = computed(() => {
  return recipes.value.filter((recipe) =>
    recipe.strMeal.toLowerCase().includes(searchTerm.value.toLowerCase()),
  )
})

const viewRecipeDetails = (recipe) => {
  selectedRecipe.value = recipe
  showDetailsModal.value = true
}

const addToFavorites = (recipe) => {
  addFavorite(recipe)
  alert('Added to favorites!')
  showDetailsModal.value = false
}
</script>
