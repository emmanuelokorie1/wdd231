/**
 * recipes.js — ES Module for the Recipes Directory page
 * Handles: data fetch, filter chips, card render, modal, favorites, localStorage
 */
import {
  showToast, getFavorites, toggleFavorite,
  buildRecipeCardHTML, buildModalHTML,
  setFooterDates, initNav, getPreference, setPreference
} from './utils.js';

/* ------------------------------------------------------------------
   State
   ------------------------------------------------------------------ */
let allRecipes = [];
let activeCategory = 'All';
let searchQuery = '';

/* ------------------------------------------------------------------
   Fetch recipes with try...catch (async/await)
   ------------------------------------------------------------------ */
async function loadRecipes() {
  const grid = document.getElementById('recipe-grid');
  try {
    const response = await fetch('data/recipes.json');
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    allRecipes = await response.json();
    renderCards();
    buildFilterChips();
    updateCount();
  } catch (error) {
    console.error('Failed to load recipes:', error);
    if (grid) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon">⚠️</div>
          <p>Unable to load recipes at this time. Please try again later.</p>
        </div>`;
    }
  }
}

/* ------------------------------------------------------------------
   Build dynamic filter chips from unique categories
   ------------------------------------------------------------------ */
function buildFilterChips() {
  const bar = document.getElementById('filter-chips');
  if (!bar) return;

  // Array method: map to extract categories, then filter unique
  const categories = ['All', ...new Set(allRecipes.map(r => r.category))];

  bar.innerHTML = categories.map(cat => `
    <button class="chip${cat === activeCategory ? ' active' : ''}" data-cat="${cat}">${cat}</button>
  `).join('');

  bar.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      activeCategory = chip.dataset.cat;
      bar.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      setPreference('nch-last-category', activeCategory);
      renderCards();
      updateCount();
    });
  });

  // Restore last-used category from localStorage
  const saved = getPreference('nch-last-category', 'All');
  if (saved && saved !== 'All') {
    const savedChip = bar.querySelector(`[data-cat="${saved}"]`);
    if (savedChip) {
      savedChip.click();
    }
  }
}

/* ------------------------------------------------------------------
   Render filtered + searched recipe cards
   ------------------------------------------------------------------ */
function renderCards() {
  const grid = document.getElementById('recipe-grid');
  if (!grid) return;

  const favIds = getFavorites();

  // Array methods: filter + map
  const filtered = allRecipes
    .filter(r => activeCategory === 'All' || r.category === activeCategory)
    .filter(r => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.region.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <div class="empty-icon">🍽️</div>
        <p>No recipes found for "<strong>${searchQuery || activeCategory}</strong>". Try a different search.</p>
      </div>`;
    return;
  }

  // Template literals for card HTML
  grid.innerHTML = filtered
    .map(r => buildRecipeCardHTML(r, favIds.includes(r.id)))
    .join('');
}

/* ------------------------------------------------------------------
   Update the results count display
   ------------------------------------------------------------------ */
function updateCount() {
  const el = document.getElementById('results-count');
  if (!el) return;
  const visible = document.querySelectorAll('#recipe-grid .recipe-card').length;
  el.textContent = `Showing ${visible} of ${allRecipes.length} recipes`;
}

/* ------------------------------------------------------------------
   Modal dialog for recipe details
   ------------------------------------------------------------------ */
function openModal(recipeId) {
  const recipe = allRecipes.find(r => r.id === recipeId);
  if (!recipe) return;

  const modal = document.getElementById('recipe-modal');
  if (!modal) return;

  modal.innerHTML = buildModalHTML(recipe);

  // Close button
  modal.querySelector('.modal-close').addEventListener('click', () => modal.close());

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });

  modal.showModal();
}

/* ------------------------------------------------------------------
   Event delegation for card buttons (view & favorite)
   ------------------------------------------------------------------ */
function initCardEvents() {
  const grid = document.getElementById('recipe-grid');
  if (!grid) return;

  grid.addEventListener('click', (e) => {
    // View recipe button
    if (e.target.classList.contains('view-recipe-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      openModal(id);
    }

    // Favorite button
    if (e.target.classList.contains('fav-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      const isSaved = toggleFavorite(id);
      e.target.classList.toggle('saved', isSaved);
      e.target.textContent = isSaved ? '❤️' : '🤍';
      e.target.title = isSaved ? 'Remove from favorites' : 'Save to favorites';
      showToast(isSaved ? '❤️ Saved to favorites!' : '💔 Removed from favorites');
    }
  });
}

/* ------------------------------------------------------------------
   Search input handler
   ------------------------------------------------------------------ */
function initSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;
  input.addEventListener('input', () => {
    searchQuery = input.value.trim();
    renderCards();
    updateCount();
  });
}

/* ------------------------------------------------------------------
   Init
   ------------------------------------------------------------------ */
initNav();
setFooterDates();
initCardEvents();
initSearch();
loadRecipes();
