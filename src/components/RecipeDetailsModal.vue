<template>
  <div
    v-if="modelValue && recipe"
    class="modal d-block"
    style="background: rgba(0, 0, 0, 0.5)"
    @click.self="close"
  >
    <div class="modal-dialog modal-lg modal-dialog-scrollable">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{ recipe.strMeal }}</h5>
          <button type="button" class="btn-close" @click="close"></button>
        </div>
        <div class="modal-body">
          <img :src="recipe.strMealThumb" class="img-fluid rounded mb-3" :alt="recipe.strMeal" />

          <div class="mb-3">
            <h6><strong>Category:</strong> {{ recipe.strCategory }}</h6>
            <h6><strong>Cuisine:</strong> {{ recipe.strArea }}</h6>
          </div>

          <div class="mb-3" v-if="recipe.strTags">
            <h6><strong>Tags:</strong> {{ recipe.strTags }}</h6>
          </div>

          <!-- Ingredients Section -->
          <div class="mb-4">
            <h5 class="border-bottom pb-2">🥘 Ingredients</h5>
            <ul class="list-group">
              <!-- 1-Loop over ingredients -->
              <li v-for="(ingredient, index) in ingredients" :key="index" class="list-group-item">
                {{ ingredient }}
              </li>
            </ul>
          </div>

          <!-- Instructions Section -->
          <div class="mb-3">
            <h5 class="border-bottom pb-2">📝 Instructions</h5>
            <div class="instructions-text" style="white-space: pre-line">
              {{ recipe.strInstructions }}
            </div>
          </div>

          <!-- 2- Conditional -->
          <div v-if="recipe.strYoutube" class="mb-3">
            <h6><strong>Video Tutorial:</strong></h6>
            <a :href="recipe.strYoutube" target="_blank" class="btn btn-danger btn-sm">
              ▶️ Watch on YouTube
            </a>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="$emit('favorite', recipe)" class="btn btn-danger">
            ❤️ Add to Favorites
          </button>
          <button @click="close" class="btn btn-secondary">Close</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  recipe: Object,
})

const emit = defineEmits(['update:modelValue', 'favorite'])

// 13-Computed property
const ingredients = computed(() => {
  if (!props.recipe) return []

  const ingredientsList = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = props.recipe[`strIngredient${i}`]
    const measure = props.recipe[`strMeasure${i}`]
    if (ingredient && ingredient.trim()) {
      ingredientsList.push(`${measure ? measure.trim() : ''} ${ingredient.trim()}`)
    }
  }
  return ingredientsList
})

const close = () => {
  emit('update:modelValue', false)
}
</script>
