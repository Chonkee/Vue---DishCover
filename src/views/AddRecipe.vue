<template>
  <div class="container py-4">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <h2 class="mb-4">➕ Create Custom Recipe</h2>

        <div class="card">
          <div class="card-body">
            <!-- 11-v-model for form binding -->
            <div class="mb-3">
              <label class="form-label">Recipe Name *</label>
              <input v-model="form.name" type="text" class="form-control" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Country *</label>
              <select v-model="form.country" class="form-select" required size="5">
                <option value="">Select a country</option>
                <!-- 1-Loop -->
                <option v-for="country in countries" :key="country" :value="country">
                  {{ country }}
                </option>
              </select>
              <small class="text-muted">Scroll to see all countries</small>
            </div>

            <div class="mb-3">
              <label class="form-label">Category *</label>
              <input
                v-model="form.category"
                type="text"
                class="form-control"
                placeholder="e.g., Dessert, Main Course, Appetizer"
                required
              />
            </div>

            <div class="mb-3">
              <label class="form-label">Ingredients *</label>
              <div class="mb-2">
                <small class="text-muted">Add ingredients one by one</small>
              </div>

              <!-- Add ingredient input -->
              <div class="input-group mb-2">
                <input
                  v-model="newIngredient.measure"
                  type="text"
                  class="form-control"
                  placeholder="Amount (e.g., 2 cups)"
                  @keyup.enter="addIngredient"
                />
                <input
                  v-model="newIngredient.name"
                  type="text"
                  class="form-control"
                  placeholder="Ingredient name (e.g., flour)"
                  @keyup.enter="addIngredient"
                />
                <button @click="addIngredient" class="btn btn-outline-danger" type="button">
                  ➕ Add
                </button>
              </div>

              <!-- 1-Loop - Ingredients list -->
              <ul class="list-group" v-if="form.ingredients.length > 0">
                <li
                  v-for="(ingredient, index) in form.ingredients"
                  :key="index"
                  class="list-group-item d-flex justify-content-between align-items-center"
                >
                  <span>{{ ingredient.measure }} {{ ingredient.name }}</span>
                  <button
                    @click="removeIngredient(index)"
                    class="btn btn-sm btn-danger"
                    type="button"
                  >
                    🗑️
                  </button>
                </li>
              </ul>
              <div v-else class="alert alert-info">
                No ingredients added yet. Add at least one ingredient.
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Instructions *</label>
              <textarea
                v-model="form.instructions"
                class="form-control"
                rows="5"
                placeholder="Enter cooking instructions step by step..."
                required
              ></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label">Image URL (optional)</label>
              <input
                v-model="form.image"
                type="url"
                class="form-control"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <button @click="submitRecipe" class="btn btn-danger w-100" :disabled="!isFormValid">
              ➕ Create Recipe
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useFavorites } from '../composables/useLocalStorage'

const router = useRouter()
const { addFavorite } = useFavorites()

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

// 12-Reactive form object
const form = ref({
  name: '',
  country: '',
  category: '',
  ingredients: [],
  instructions: '',
  image: '',
})

// New ingredient input
const newIngredient = ref({
  measure: '',
  name: '',
})

// Add ingredient to list
const addIngredient = () => {
  if (newIngredient.value.name.trim()) {
    form.value.ingredients.push({
      measure: newIngredient.value.measure.trim(),
      name: newIngredient.value.name.trim(),
    })
    // Reset input
    newIngredient.value = { measure: '', name: '' }
  }
}

// 7- CRUD - Delete
const removeIngredient = (index) => {
  form.value.ingredients.splice(index, 1)
}

// 13-Computed property for validation
const isFormValid = computed(() => {
  return (
    form.value.name &&
    form.value.country &&
    form.value.category &&
    form.value.ingredients.length > 0 &&
    form.value.instructions
  )
})

const submitRecipe = () => {
  if (!isFormValid.value) {
    alert('Please fill in all required fields and add at least one ingredient')
    return
  }

  const newRecipe = {
    idMeal: 'custom-' + Date.now(),
    strMeal: form.value.name,
    strArea: form.value.country,
    strCategory: form.value.category,
    strInstructions: form.value.instructions,
    strMealThumb: form.value.image || 'https://via.placeholder.com/300x200?text=Custom+Recipe',
    isCustom: true,
  }

  form.value.ingredients.forEach((ingredient, index) => {
    const num = index + 1
    newRecipe[`strIngredient${num}`] = ingredient.name
    newRecipe[`strMeasure${num}`] = ingredient.measure
  })

  for (let i = form.value.ingredients.length + 1; i <= 20; i++) {
    newRecipe[`strIngredient${i}`] = ''
    newRecipe[`strMeasure${i}`] = ''
  }

  addFavorite(newRecipe)
  alert('Recipe created successfully!')
  router.push('/favorites')
}
</script>

<style scoped>
select[size] {
  overflow-y: auto;
}
</style>
