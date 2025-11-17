<template>
  <div class="card h-100 recipe-card" @click="$emit('view', recipe)">
    <img :src="recipe.strMealThumb" class="card-img-top" :alt="recipe.strMeal" />
    <div class="card-body">
      <h5 class="card-title">{{ recipe.strMeal }}</h5>
      <p class="card-text">
        <small class="text-muted">
          📍 {{ recipe.strArea }}
          <span v-if="recipe.strCategory"> • {{ recipe.strCategory }}</span>
        </small>
      </p>

      <!-- 2-Conditional rendering -->
      <div class="d-flex gap-2" v-if="showActions" @click.stop>
        <button
          v-if="showFavorite"
          @click="$emit('favorite', recipe)"
          class="btn btn-danger btn-sm flex-grow-1"
        >
          ❤️ Save
        </button>
        <button
          v-if="showRemove"
          @click="$emit('remove', recipe.idMeal)"
          class="btn btn-secondary btn-sm flex-grow-1"
        >
          🗑️ Remove
        </button>
        <button
          v-if="showEdit && recipe.isCustom"
          @click="$emit('edit', recipe)"
          class="btn btn-primary btn-sm"
        >
          ✏️
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// 5-defineProps
defineProps({
  recipe: {
    type: Object,
    required: true,
  },
  showActions: {
    type: Boolean,
    default: true,
  },
  showFavorite: {
    type: Boolean,
    default: false,
  },
  showRemove: {
    type: Boolean,
    default: false,
  },
  showEdit: {
    type: Boolean,
    default: false,
  },
})

// 5-defineEmits
defineEmits(['favorite', 'remove', 'edit', 'view'])
</script>

<style scoped>
.recipe-card {
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.3s;
}

.recipe-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
}
</style>
