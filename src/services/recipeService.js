export const fetchRecipesByCountry = async (country) => {
  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`)
    const data = await response.json()

    if (!data.meals) return []

    // Fetch detailed info for each recipe
    const detailedRecipes = await Promise.all(
      data.meals.slice(0, 12).map(async (meal) => {
        const detailResponse = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`,
        )
        const detailData = await detailResponse.json()
        return detailData.meals[0]
      }),
    )

    return detailedRecipes
  } catch (error) {
    console.error('Error fetching recipes:', error)
    return []
  }
}

export const searchRecipeByName = async (name) => {
  try {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
    const data = await response.json()
    return data.meals || []
  } catch (error) {
    console.error('Error searching recipes:', error)
    return []
  }
}
