import { ref, watch } from 'vue'

const STORAGE_KEY = 'dishcover-favorites'

export const useFavorites = () => {
  // 12-Reactive ref
  const favorites = ref([])

  // Load from localStorage on initialization
  const loadFavorites = () => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      favorites.value = JSON.parse(stored)
    }
  }

  // Watch for changes and save to localStorage
  watch(
    favorites,
    (newFavorites) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites))
    },
    { deep: true },
  )

  // 7-CRUD Operations
  const addFavorite = (recipe) => {
    const exists = favorites.value.find((fav) => fav.idMeal === recipe.idMeal)
    if (!exists) {
      favorites.value.push(recipe)
    }
  }

  const removeFavorite = (recipeId) => {
    favorites.value = favorites.value.filter((fav) => fav.idMeal !== recipeId)
  }

  const updateFavorite = (updatedRecipe) => {
    const index = favorites.value.findIndex((fav) => fav.idMeal === updatedRecipe.idMeal)
    if (index !== -1) {
      favorites.value[index] = updatedRecipe
    }
  }

  const clearFavorites = () => {
    favorites.value = []
  }

  // Initialize
  loadFavorites()

  return {
    favorites,
    addFavorite,
    removeFavorite,
    updateFavorite,
    clearFavorites,
  }
}
