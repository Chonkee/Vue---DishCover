<template>
  <div class="container py-4">
    <h2 class="mb-4">❤️ My Favorite Recipes</h2>

    <!-- 2-Conditional -->
    <div v-if="favorites.length > 0">
      <!-- 11-v-model -->
      <div class="mb-4">
        <input
          v-model="searchTerm"
          type="text"
          class="form-control"
          placeholder="🔍 Search favorites..."
        />
      </div>

      <div class="row g-4">
        <!-- 1-Loop -->
        <div v-for="recipe in filteredFavorites" :key="recipe.idMeal" class="col-md-6 col-lg-4">
          <RecipeCard
            :recipe="recipe"
            :show-remove="true"
            :show-edit="true"
            @remove="removeFavorite"
            @edit="openEditModal"
            @view="viewRecipeDetails"
          />
        </div>
      </div>
    </div>

    <div v-else class="text-center py-5">
      <h3>No favorite recipes yet</h3>
      <p class="text-muted">Start exploring and save your favorites!</p>
      <router-link to="/" class="btn btn-danger">Explore Recipes</router-link>
    </div>

    <RecipeDetailsModal v-model="showDetailsModal" :recipe="selectedRecipe" />

    <EditModal v-model="showEditModal" :recipe="editingRecipe" @save="updateFavorite" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import RecipeCard from '../components/RecipeCard.vue'
import RecipeDetailsModal from '../components/RecipeDetailsModal.vue'
import EditModal from '../components/EditModal.vue'
import { useFavorites } from '../composables/useLocalStorage'

const { favorites, removeFavorite, updateFavorite } = useFavorites()

const searchTerm = ref('')
const showEditModal = ref(false)
const editingRecipe = ref(null)
const showDetailsModal = ref(false)
const selectedRecipe = ref(null)

// 13-Computed property
const filteredFavorites = computed(() => {
  return favorites.value.filter((recipe) =>
    recipe.strMeal.toLowerCase().includes(searchTerm.value.toLowerCase()),
  )
})

const openEditModal = (recipe) => {
  editingRecipe.value = recipe
  showEditModal.value = true
}

const viewRecipeDetails = (recipe) => {
  selectedRecipe.value = recipe
  showDetailsModal.value = true
}
</script>
