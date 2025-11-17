<template>
  <!-- 2-Conditional rendering -->
  <div v-if="modelValue" class="modal d-block" style="background: rgba(0, 0, 0, 0.5)">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Edit Recipe</h5>
          <button type="button" class="btn-close" @click="close"></button>
        </div>
        <div class="modal-body">
          <!-- 11-V-model data binding -->
          <div class="mb-3">
            <label class="form-label">Recipe Name</label>
            <input v-model="editForm.strMeal" type="text" class="form-control" />
          </div>
          <div class="mb-3">
            <label class="form-label">Instructions</label>
            <textarea v-model="editForm.strInstructions" class="form-control" rows="5"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="save" class="btn btn-primary">Save Changes</button>
          <button @click="close" class="btn btn-secondary">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: Boolean,
  recipe: Object,
})

const emit = defineEmits(['update:modelValue', 'save'])

const editForm = ref({})

// Watch for recipe changes
watch(
  () => props.recipe,
  (newRecipe) => {
    if (newRecipe) {
      editForm.value = { ...newRecipe }
    }
  },
  { immediate: true },
)

const save = () => {
  emit('save', editForm.value)
  close()
}

const close = () => {
  emit('update:modelValue', false)
}
</script>
