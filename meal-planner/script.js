

const GOALS = { calories: 2500, protein: 150, carbs: 300, fat: 70 };
const WATER_GOAL = 3;
const STORAGE_KEY = 'fitfusion_meal_planner_state';
const FAVORITES_KEY = 'fitfusion_recipe_favorites';

let state = { meals: [], hydration: 0 };
let editingMealId = null;
let activeFilter = 'all';
let searchQuery = '';
let favorites = [];


function recipe({
  id, name, desc, img, time, diff, category, calories, protein, carbs, fat,
  highProtein, lowCarb, vegetarian, ingredients, instructions
}) {
  return {
    id, name, desc, img,
    time: `${time} min`,
diff,
    category,
    calories: `${calories} kcal`,
    protein: `${protein}g`,
    carbs: `${carbs}g`,
    fat: `${fat}g`,
    macros: { protein, carbs, fat },
    nutrition: { calories, protein, carbs, fat },
    tags: { highProtein, lowCarb, vegetarian },
    ingredients,
    instructions
  };
}

/* 15 healthy recipes covering breakfast, lunch, dinner and snacks. */
const HEALTHY_RECIPES = [
  recipe({
    id: 'grilled-chicken-salad', name: 'Grilled Chicken Salad', category: 'Lunch',
    desc: 'Juicy grilled chicken over crisp mixed greens with a light lemon vinaigrette.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    time: 20, diff: 'Easy', calories: 350, protein: 38, carbs: 8, fat: 18,
    highProtein: true, lowCarb: true, vegetarian: false,
    ingredients: ['150g chicken breast', '2 cups mixed salad greens', '1/2 avocado', '1 tbsp lemon juice', '1 tbsp olive oil', 'Cherry tomatoes'], 
    instructions: ['Season chicken with salt, pepper and olive oil.', 'Grill for 6-7 minutes per side until cooked.', 'Toss greens, avocado and tomatoes with lemon vinaigrette.', 'Slice chicken and arrange on top of the salad.']
  }),
  recipe({
    id: 'teriyaki-salmon-bowl', name: 'Teriyaki Salmon Bowl', category: 'Lunch',
    desc: 'Salmon glazed with teriyaki served over steamed rice and greens.',
    img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    time: 25, diff: 'Intermediate', calories: 540, protein: 42, carbs: 58, fat: 16,
    highProtein: true, lowCarb: false, vegetarian: false,
    ingredients: ['180g salmon fillet', '1 cup cooked rice', '1/2 cup broccoli', '2 tbsp low-sodium teriyaki sauce', '1 tsp sesame seeds'], 
    instructions: ['Brush salmon with teriyaki sauce.', 'Bake at 190°C for 12-15 minutes.', 'Steam broccoli until tender.', 'Serve salmon over rice with broccoli and sesame seeds.']
  }),
  recipe({
    id: 'avocado-toast', name: 'Avocado Toast', category: 'Breakfast',
    desc: 'Sourdough toast topped with smashed avocado, chili flakes and poached egg.',
    img: 'https://images.unsplash.com/photo-1603046891744-1f76eb10aec4?auto=format&fit=crop&w=800&q=80',
    time: 10, diff: 'Easy', calories: 320, protein: 11, carbs: 26, fat: 19,
    highProtein: false, lowCarb: false, vegetarian: true,
    ingredients: ['2 slices whole-grain bread', '1 ripe avocado', '1 egg', 'Chili flakes', 'Lemon juice', 'Salt & pepper'], 
    instructions: ['Toast the bread until crispy.', 'Mash avocado with lemon, salt and pepper.', 'Poach an egg to your liking.', 'Spread avocado on toast and top with the egg and chili flakes.']
  }),
  recipe({
    id: 'greek-yogurt-parfait', name: 'Greek Yogurt Parfait', category: 'Breakfast',
    desc: 'Layers of thick Greek yogurt, granola, berries and a drizzle of honey.',
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    time: 5, diff: 'Easy', calories: 280, protein: 20, carbs: 32, fat: 6,
    highProtein: true, lowCarb: false, vegetarian: true,
    ingredients: ['1 cup Greek yogurt', '1/2 cup granola', '1/2 cup fresh berries', '1 tsp honey'], 
    instructions: ['Spoon a layer of yogurt into a glass.', 'Add granola and a layer of berries.', 'Repeat layers and finish with a honey drizzle.']
  }),
  recipe({
    id: 'quinoa-veggie-bowl', name: 'Quinoa Veggie Bowl', category: 'Lunch',
    desc: 'Fluffy quinoa tossed with roasted vegetables, chickpeas and tahini.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    time: 25, diff: 'Easy', calories: 420, protein: 14, carbs: 62, fat: 14,
    highProtein: false, lowCarb: false, vegetarian: true,
    ingredients: ['1 cup cooked quinoa', '1 cup roasted vegetables', '1/2 cup chickpeas', '1 tbsp tahini', 'Lemon juice'], 
    instructions: ['Roast vegetables with olive oil at 200°C for 20 minutes.', 'Combine quinoa, vegetables and chickpeas.', 'Whisk tahini with lemon juice and water.', 'Dress the bowl and serve warm.']
  }),
  recipe({
    id: 'oatmeal-with-fruits', name: 'Oatmeal with Fruits', category: 'Breakfast',
    desc: 'Creamy oats topped with banana, apple and warming cinnamon.',
    img: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=800&q=80',
    time: 10, diff: 'Easy', calories: 310, protein: 12, carbs: 55, fat: 6,
    highProtein: false, lowCarb: false, vegetarian: true,
    ingredients: ['1/2 cup rolled oats', '1 cup milk', '1/2 banana', '1/2 apple', '1 tsp cinnamon'], 
    instructions: ['Simmer oats with milk for 5-7 minutes.', 'Slice banana and apple.', 'Top oatmeal with fruit and a sprinkle of cinnamon.']
  }),
  recipe({
    id: 'chickpea-salad', name: 'Chickpea Salad', category: 'Lunch',
    desc: 'Protein-rich chickpeas with cucumber, tomato, red onion and lemon.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    time: 15, diff: 'Easy', calories: 290, protein: 12, carbs: 40, fat: 9,
    highProtein: false, lowCarb: false, vegetarian: true,
    ingredients: ['1 cup boiled chickpeas', '1/2 cucumber', '1 tomato', '1/4 red onion', '2 tbsp olive oil', 'Lemon juice'], 
    instructions: ['Chop cucumber, tomato and onion.', 'Combine with chickpeas in a bowl.', 'Whisk olive oil, lemon, salt and pepper.', 'Toss well and chill before serving.']
  }),
  recipe({
    id: 'brown-rice-grilled-chicken', name: 'Brown Rice & Grilled Chicken', category: 'Dinner',
    desc: 'Lean grilled chicken served with fluffy brown rice and steamed greens.',
    img: 'https://images.unsplash.com/photo-1539136788836-5699e78bfc75?auto=format&fit=crop&w=800&q=80',
    time: 30, diff: 'Intermediate', calories: 460, protein: 40, carbs: 45, fat: 12,
    highProtein: true, lowCarb: false, vegetarian: false,
    ingredients: ['160g chicken breast', '3/4 cup brown rice', '1 cup steamed spinach', '1 tsp olive oil', 'Herbs & spices'], 
    instructions: ['Cook brown rice according to package.', 'Season and grill chicken for 6-7 minutes per side.', 'Steam spinach until wilted.', 'Serve chicken over rice with spinach on the side.']
  }),
  recipe({
    id: 'egg-white-omelette', name: 'Egg White Omelette', category: 'Breakfast',
    desc: 'Fluffy egg-white omelette loaded with spinach, tomatoes and feta.',
    img: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    time: 12, diff: 'Easy', calories: 210, protein: 24, carbs: 5, fat: 9,
    highProtein: true, lowCarb: true, vegetarian: true,
    ingredients: ['4 egg whites', '1/2 cup spinach', '1/4 cup diced tomato', '1 tbsp feta', 'Salt & pepper'], 
    instructions: ['Whisk egg whites with a pinch of salt.', 'Pour into a heated, greased pan.', 'Add spinach and tomato, cook until set.', 'Add feta and fold in half before serving.']
  }),
  recipe({
    id: 'fruit-smoothie-bowl', name: 'Fruit Smoothie Bowl', category: 'Breakfast',
    desc: 'Thick blended fruit base topped with granola, seeds and fresh fruit.',
    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
    time: 8, diff: 'Easy', calories: 340, protein: 8, carbs: 68, fat: 5,
    highProtein: false, lowCarb: false, vegetarian: true,
    ingredients: ['1 frozen banana', '1 cup frozen berries', '1/2 cup milk', 'Granola', 'Chia seeds'], 
    instructions: ['Blend banana, berries and milk until thick.', 'Pour into a bowl.', 'Top with granola, seeds and fresh fruit.']
  }),
  recipe({
    id: 'grilled-paneer-wrap', name: 'Grilled Paneer Wrap', category: 'Lunch',
    desc: 'Charred paneer with crunchy veggies and mint chutney in a soft wrap.',
    img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    time: 20, diff: 'Easy', calories: 430, protein: 22, carbs: 44, fat: 18,
    highProtein: true, lowCarb: false, vegetarian: true,
    ingredients: ['150g paneer', '1 whole-wheat wrap', '1/2 cup sliced veggies', '2 tbsp mint chutney', 'Olive oil'], 
    instructions: ['Grill paneer cubes until golden.', 'Warm the wrap.', 'Spread chutney, add paneer and veggies.', 'Roll tightly and slice in half.']
  }),
  recipe({
    id: 'mixed-vegetable-soup', name: 'Mixed Vegetable Soup', category: 'Dinner',
    desc: 'Comforting broth-based soup packed with colourful seasonal vegetables.',
    img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    time: 30, diff: 'Easy', calories: 180, protein: 6, carbs: 30, fat: 4,
    highProtein: false, lowCarb: false, vegetarian: true,
    ingredients: ['2 cups mixed vegetables', '4 cups vegetable stock', '1 onion', '2 cloves garlic', 'Herbs & spices'], 
    instructions: ['Sauté onion and garlic in a pot.', 'Add vegetables and stock.', 'Simmer for 20 minutes.', 'Blend partially and season to taste.']
  }),
  recipe({
    id: 'tofu-stir-fry', name: 'Tofu Stir Fry', category: 'Dinner',
    desc: 'Crispy tofu stir-fried with crunchy vegetables in a savoury sauce.',
    img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    time: 20, diff: 'Intermediate', calories: 380, protein: 22, carbs: 28, fat: 20,
    highProtein: true, lowCarb: false, vegetarian: true,
    ingredients: ['200g firm tofu', '2 cups stir-fry vegetables', '2 tbsp soy sauce', '1 tsp sesame oil', 'Ginger & garlic'], 
    instructions: ['Press and cube the tofu.', 'Pan-fry until golden and crispy.', 'Stir-fry vegetables with garlic and ginger.', 'Add tofu back with soy sauce and toss.']
  }),
  recipe({
    id: 'turkey-sandwich', name: 'Turkey Sandwich', category: 'Snacks',
    desc: 'Stacked whole-grain sandwich with lean turkey, lettuce and mustard.',
    img: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80',
    time: 8, diff: 'Easy', calories: 350, protein: 26, carbs: 38, fat: 10,
    highProtein: true, lowCarb: false, vegetarian: false,
    ingredients: ['2 slices whole-grain bread', '100g turkey slices', 'Lettuce & tomato', '1 tbsp mustard'], 
    instructions: ['Toast the bread.', 'Layer turkey, lettuce and tomato.', 'Spread mustard and close the sandwich.', 'Slice diagonally and serve.']
  }),
  recipe({
    id: 'spinach-pasta', name: 'Spinach Pasta', category: 'Dinner',
    desc: 'Whole-grain pasta tossed with garlic, spinach and a sprinkle of parmesan.',
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    time: 18, diff: 'Easy', calories: 450, protein: 16, carbs: 70, fat: 11,
    highProtein: false, lowCarb: false, vegetarian: true,
    ingredients: ['1 cup whole-grain pasta', '2 cups spinach', '2 cloves garlic', '2 tbsp parmesan', '1 tbsp olive oil'], 
    instructions: ['Boil pasta until al dente.', 'Sauté garlic in olive oil.', 'Add spinach until wilted.', 'Toss with pasta and top with parmesan.']
  })
];



document.addEventListener('DOMContentLoaded', () => {
  state = readState();
  favorites = readFavorites();
  bindEvents();
  render();
});



function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && Array.isArray(saved.meals)
      ? { meals: saved.meals, hydration: Math.min(Number(saved.hydration) || 0, WATER_GOAL) }
      : { meals: [], hydration: 0 };
  } catch { return { meals: [], hydration: 0 }; }
}

function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

function readFavorites() {
  try {
    const raw = JSON.parse(localStorage.getItem(FAVORITES_KEY));
    return Array.isArray(raw) ? raw : [];
  } catch { return []; }
}

function saveFavorites() { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)); }



function bindEvents() {
  // Existing meal-planner events
  document.querySelector('.btn-add-meal').addEventListener('click', () => openMealModal());
  document.querySelector('.btn-hydration').addEventListener('click', addWater);
  document.querySelector('#mealForm').addEventListener('submit', saveMeal);
  document.querySelector('.btn-cancel').addEventListener('click', closeMealModal);
  document.querySelector('.modal-close').addEventListener('click', closeMealModal);
  document.querySelector('.modal-overlay').addEventListener('click', closeMealModal);
  document.querySelector('.meal-cards').addEventListener('click', handleMealCardAction);

  // Recipe search (live filtering)
  document.querySelector('#recipeSearch').addEventListener('input', (event) => {
    searchQuery = event.target.value.trim().toLowerCase();
    renderRecipes();
  });

  // Recipe filter buttons (event delegation)
  document.querySelector('#recipeFilters').addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;
    document.querySelectorAll('.filter-btn').forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    renderRecipes();
  });

  // Recipe card actions (favourite / add-to-plan / view) via delegation on the carousel
  document.querySelector('#recipesCarousel').addEventListener('click', (event) => {
    const heart = event.target.closest('.recipe-favorite');
    if (heart) { toggleFavorite(heart.dataset.recipeId); return; }
    const addButton = event.target.closest('.btn-add-recipe');
    if (addButton) { addRecipeToMealPlan(addButton.dataset.recipeId); return; }
    const view = event.target.closest('.btn-recipe');
    if (view) { openRecipeModal(view.closest('.recipe-card').dataset.recipeId); }
  });

  // Recipe details modal controls (close via overlay, close button, Escape)
  document.querySelector('#recipeModal').addEventListener('click', (event) => {
    if (event.target.closest('[data-close-recipe]')) closeRecipeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeRecipeModal();
  });
}



function openMealModal(meal) {
  editingMealId = meal ? meal.id : null;
  const form = document.querySelector('#mealForm');
  form.reset();
  document.querySelector('#modalTitle').textContent = meal ? 'Edit Meal' : 'Add Meal';
  document.querySelector('.btn-save').textContent = meal ? 'Save Changes' : 'Save Meal';
  if (meal) {
    ['name', 'type', 'time', 'calories', 'protein', 'carbs', 'fat'].forEach((key) => {
      const input = document.querySelector(`#${key === 'name' ? 'mealName' : key === 'type' ? 'mealType' : key === 'time' ? 'mealTime' : key}`);
      input.value = meal[key];
    });
  }
  document.querySelector('#mealModal').classList.remove('hidden');
  document.querySelector('#mealName').focus();
}

function closeMealModal() {
  document.querySelector('#mealModal').classList.add('hidden');
  editingMealId = null;
}

function saveMeal(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = {
    name: form.mealName.value.trim(), type: form.mealType.value, time: form.mealTime.value,
    calories: Number(form.calories.value), protein: Number(form.protein.value),
    carbs: Number(form.carbs.value), fat: Number(form.fat.value)
  };
  if (!data.name || !data.type || !data.time || Object.entries(data).filter(([key]) => !['name', 'type', 'time'].includes(key)).some(([, value]) => !Number.isFinite(value) || value <= 0)) {
    showToast('Please complete every field with positive nutrition values.');
    return;
  }
  if (editingMealId) {
    state.meals = state.meals.map((meal) => meal.id === editingMealId ? { ...data, id: meal.id } : meal);
    showToast('Meal updated.');
  } else {
    state.meals.push({ ...data, id: `${Date.now()}-${Math.random().toString(16).slice(2)}` });
    showToast('Meal added.');
  }
  saveState(); closeMealModal(); render();
}

function handleMealCardAction(event) {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const meal = state.meals.find((item) => item.id === button.dataset.id);
  if (!meal) return;
  if (button.dataset.action === 'edit') openMealModal(meal);
  if (button.dataset.action === 'delete') {
    state.meals = state.meals.filter((item) => item.id !== meal.id);
    saveState(); render(); showToast('Meal deleted.');
  }
}

function addWater() {
  state.hydration = Math.min(WATER_GOAL, Math.round((state.hydration + 0.25) * 100) / 100);
  saveState(); render();
  showToast(state.hydration === WATER_GOAL ? 'Daily Hydration Goal Completed' : `${state.hydration.toFixed(2)} L logged.`);
}

function totals() { return state.meals.reduce((sum, meal) => Object.keys(GOALS).reduce((result, key) => ({ ...result, [key]: result[key] + Number(meal[key] || 0) }), sum), { calories: 0, protein: 0, carbs: 0, fat: 0 }); }

function render() { const nutrition = totals(); renderSummary(nutrition); renderMeals(); renderInsights(nutrition); renderHydration(); renderRecipes(); }

function renderSummary(nutrition) {
  document.querySelector('.summary-value').innerHTML = `${formatNumber(nutrition.calories)} <span class="summary-secondary">/ ${GOALS.calories} kcal</span>`;
  [['protein', 'ring-protein'], ['carbs', 'ring-carbs'], ['fat', 'ring-fats']].forEach(([key, className]) => {
    document.querySelector(`.${className}`).style.strokeDashoffset = 251.2 * (1 - Math.min(nutrition[key] / GOALS[key], 1));
    document.querySelector(`.${className}`).closest('.macro-ring').querySelector('.ring-label').textContent = `${formatNumber(nutrition[key])}g`;
  });
  const badge = document.querySelector('.status-badge span');
  badge.textContent = nutrition.calories > GOALS.calories ? 'Goal Exceeded' : nutrition.protein < GOALS.protein && state.meals.length ? 'Increase Protein Intake' : 'On Track';
}

function renderMeals() {
  const container = document.querySelector('.meal-cards');
  if (!state.meals.length) { container.innerHTML = '<p class="no-meals-placeholder">No meals planned for today.</p>'; return; }
  container.innerHTML = state.meals.slice().sort((a, b) => a.time.localeCompare(b.time)).map((meal) => `
    <article class="meal-card" data-id="${meal.id}">
      <div class="meal-image" style="${meal.image ? `background-image: url('${meal.image}')` : ''}"><div class="meal-gradient"></div><div class="meal-header"><h3 class="meal-type">${escapeHtml(meal.type)}</h3><span class="meal-time">${formatMealTime(meal.time)}</span></div></div>
      <div class="meal-content"><h4 class="meal-name">${escapeHtml(meal.name)}</h4><div class="meal-macros"><span class="macro-value"><strong>${formatNumber(meal.calories)}</strong> kcal</span><span class="macro-value">P: ${formatNumber(meal.protein)}g</span><span class="macro-value">C: ${formatNumber(meal.carbs)}g</span><span class="macro-value">F: ${formatNumber(meal.fat)}g</span></div><div class="meal-card-actions"><button class="btn-edit" data-action="edit" data-id="${meal.id}">Edit</button><button class="btn-delete" data-action="delete" data-id="${meal.id}">Delete</button></div></div>
    </article>`).join('');
}

function renderInsights(nutrition) {
  const list = document.querySelector('.insights-list');
  const insights = [];
  if (!state.meals.length) insights.push(['Welcome!', 'Add your first meal to receive personalized nutrition insights.']);
  else {
    if (nutrition.calories > GOALS.calories) insights.push(['Reduce Calorie Intake', 'Your calorie target has been exceeded today.']);
    if (nutrition.protein >= GOALS.protein) insights.push(['Great Job! Protein Goal Achieved', 'You have reached your protein target for today.']);
    else insights.push(['Increase Protein Intake', `You need ${formatNumber(GOALS.protein - nutrition.protein)}g more protein to reach your target.`]);
    if (state.hydration < WATER_GOAL) insights.push(['Drink More Water', 'Keep building toward your 3 L hydration goal.']);
  }
  list.innerHTML = insights.map((item, index) => `<div class="insight-item ${index ? 'insight-secondary' : 'insight-primary'}"><div class="insight-icon">${index ? '⚠️' : '✨'}</div><div><h4>${item[0]}</h4><p>${item[1]}</p></div></div>`).join('');
}

function renderHydration() {
  document.querySelector('.hydration-value .current').textContent = formatWater(state.hydration);
  document.querySelector('.progress-fill').style.width = `${state.hydration / WATER_GOAL * 100}%`;
  const old = document.querySelector('.hydration-complete');
  if (old) old.remove();
  if (state.hydration === WATER_GOAL) {
    const complete = document.createElement('p'); complete.className = 'hydration-complete'; complete.textContent = '✅ Daily Hydration Goal Completed';
    document.querySelector('.hydration-card').append(complete);
  }
}



/* Returns the list of recipes matching the active filter + search query. */
function getFilteredRecipes() {
  let list = HEALTHY_RECIPES.filter((r) => {
    if (activeFilter === 'all') return true;
    if (['breakfast', 'lunch', 'dinner', 'snacks'].includes(activeFilter)) {
      return r.category.toLowerCase() === activeFilter;
    }
    if (activeFilter === 'highProtein') return r.tags.highProtein;
    if (activeFilter === 'lowCarb') return r.tags.lowCarb;
    if (activeFilter === 'vegetarian') return r.tags.vegetarian;
    return true;
  });
  if (searchQuery) {
    list = list.filter((r) => r.name.toLowerCase().includes(searchQuery));
  }
  return list;
}

function renderRecipes() {
  const container = document.querySelector('#recipesCarousel');
  const list = getFilteredRecipes();
  if (!list.length) {
    container.innerHTML = '<p class="no-meals-placeholder">No recipes match your search or filter.</p>';
    return;
  }
  container.innerHTML = list.map((r) => `
    <article class="recipe-card" data-recipe-id="${r.id}">
      <div class="recipe-image" style="background-image: url('${r.img}')">
        <div class="recipe-gradient"></div>
        <button class="recipe-favorite ${favorites.includes(r.id) ? 'liked' : ''}" data-recipe-id="${r.id}" aria-label="Save recipe">
          <svg width="11.667" height="10.704" viewBox="0 0 12 11" fill="currentColor">
            <path d="M6 10L1.34 12.94L2.41 7.73L0 4.81L5.19 4.37L6 0L7.41 4.37L11.59 4.81L9.59 7.73L10.66 12.94L6 10Z"/>
          </svg>
        </button>
        <div class="recipe-title-overlay"><h4 class="recipe-title">${escapeHtml(r.name)}</h4></div>
      </div>
<div class="recipe-content">
        <div class="recipe-meta">
          <span class="recipe-time">${r.time}</span>
          <span class="recipe-difficulty ${r.diff.toLowerCase()}">${r.diff}</span>
        </div>
        <div class="recipe-card-actions">
          <button class="btn-recipe">View Full Recipe</button>
          <button class="btn-add-recipe ${isRecipeAdded(r.id) ? 'added' : ''}" data-recipe-id="${r.id}" aria-label="Add to meal plan">
            ${isRecipeAdded(r.id) ? '✓ Added' : '+'}
          </button>
        </div>
      </div>
    </article>`).join('');
}



function toggleFavorite(recipeId) {
  favorites = favorites.includes(recipeId)
    ? favorites.filter((id) => id !== recipeId)
    : [...favorites, recipeId];
  saveFavorites();
  renderRecipes();
  showToast(favorites.includes(recipeId) ? 'Added to favourites.' : 'Removed from favourites.');
}

/* Returns true when a recipe has already been added to today's schedule. */
function isRecipeAdded(recipeId) {
  return state.meals.some((meal) => meal.recipeSource === recipeId);
}

/* Adds a healthy recipe as a scheduled meal, reusing the recipe's nutrition values. */
function addRecipeToMealPlan(recipeId) {
  const recipe = HEALTHY_RECIPES.find((r) => r.id === recipeId);
  if (!recipe) return;

  // Prevent duplicate entries for the same recipe.
  if (isRecipeAdded(recipeId)) {
    showToast('This meal is already in today\'s schedule.');
    return;
  }

  // Assign a sensible category-based mealtime for the new scheduled meal.
  const time = categoryTime(recipe.category);

  state.meals.push({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: recipe.name,
    type: recipe.category,
    time,
    calories: recipe.nutrition.calories,
    protein: recipe.nutrition.protein,
    carbs: recipe.nutrition.carbs,
    fat: recipe.nutrition.fat,
    image: recipe.img,
    recipeSource: recipe.id
  });

  saveState();
  render(); // updates schedule, summary, rings, status, insights and recipe buttons
  showToast(`${recipe.name} added to today's schedule.`);
}

/* Maps a meal category to a default clock time (24h format). */
function categoryTime(type) {
  switch (type) {
    case 'Breakfast': return '08:00';
    case 'Lunch': return '13:00';
    case 'Dinner': return '19:00';
    case 'Snacks': return '16:00';
    default: return '12:00';
  }
}



function openRecipeModal(recipeId) {
  const recipe = HEALTHY_RECIPES.find((r) => r.id === recipeId);
  if (!recipe) return;

  const modal = document.querySelector('#recipeModal');
  // Hero
  modal.querySelector('.recipe-modal-image').style.backgroundImage = `url('${recipe.img}')`;
  modal.querySelector('.recipe-modal-category').textContent = recipe.category;
  modal.querySelector('.recipe-modal-title').textContent = recipe.name;
  modal.querySelector('.recipe-modal-desc').textContent = recipe.desc;

  // Meta
  modal.querySelector('[data-meta="time"]').textContent = recipe.time;
  modal.querySelector('[data-meta="difficulty"]').textContent = recipe.diff;
  modal.querySelector('[data-meta="calories"]').textContent = recipe.calories;

  // Macro bars (max 100g for full bar)
  modal.querySelector('[data-macro="protein"]').textContent = recipe.protein;
  modal.querySelector('[data-macro="carbs"]').textContent = recipe.carbs;
  modal.querySelector('[data-macro="fat"]').textContent = recipe.fat;

  // Ingredients & instructions
  modal.querySelector('[data-part="ingredients"]').innerHTML = recipe.ingredients.map((i) => `<li>${escapeHtml(i)}</li>`).join('');
  modal.querySelector('[data-part="instructions"]').innerHTML = recipe.instructions.map((i) => `<li>${escapeHtml(i)}</li>`).join('');

  // Reset macro bar widths to 0 then animate in
  modal.querySelectorAll('.macro-bar-fill').forEach((bar) => { bar.style.width = '0'; });
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      modal.querySelector('.fill-protein').style.width = `${Math.min(recipe.macros.protein, 100)}%`;
      modal.querySelector('.fill-carbs').style.width = `${Math.min(recipe.macros.carbs, 100)}%`;
      modal.querySelector('.fill-fat').style.width = `${Math.min(recipe.macros.fat, 100)}%`;
    });
  });
}

function closeRecipeModal() {
  const modal = document.querySelector('#recipeModal');
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}



function formatNumber(value) { return Number.isInteger(Number(value)) ? Number(value).toLocaleString() : Number(value).toFixed(1); }
function formatWater(value) { return value === 0 ? '0' : value.toFixed(2).replace(/0$/, ''); }
function formatMealTime(time) { const [hours, minutes] = time.split(':').map(Number); return `${((hours + 11) % 12) + 1}:${String(minutes).padStart(2, '0')} ${hours >= 12 ? 'PM' : 'AM'}`; }
function escapeHtml(value) { const temp = document.createElement('div'); temp.textContent = value; return temp.innerHTML; }
function showToast(message) { const toast = document.createElement('div'); toast.className = 'toast'; toast.textContent = message; document.body.append(toast); setTimeout(() => toast.remove(), 2600); }

