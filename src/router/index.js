import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Recipes from '../views/Recipes.vue'
import Favorites from '../views/Favorites.vue'
import AddRecipe from '../views/AddRecipe.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/recipes/:country',
    name: 'Recipes',
    component: Recipes,
    props: true,
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: Favorites,
  },
  {
    path: '/add-recipe',
    name: 'AddRecipe',
    component: AddRecipe,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
