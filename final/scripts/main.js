/**
 * main.js — ES Module for the Home / Landing page
 * Handles: featured recipes fetch, random picks, stats, search redirect
 */
import {
  showToast, getFavorites, toggleFavorite,
  buildRecipeCardHTML, buildModalHTML,
  setFooterDates, initNav
} from './utils.js';

/* ------------------------------------------------------------------
   Fetch and display 6 random featured recipes
   ------------------------------------------------------------------ */
async function loadFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;

  try {
    const res = await fetch('data/recipes.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const all = await res.json();

    // Array method: sort randomly and slice 6
    const featured = [...all]
      .sort(() => Math.random() - 0.5)
      .slice(0, 6);

    const favIds = getFavorites();
    grid.innerHTML = featured.map(r => buildRecipeCardHTML(r, favIds.includes(r.id))).join('');

    // Stat counts
    const countEl = document.getElementById('recipe-count');
    if (countEl) countEl.textContent = all.length;
    const catEl = document.getElementById('category-count');
    if (catEl) {
      const cats = new Set(all.map(r => r.category));
      catEl.textContent = cats.size;
    }

    // Store modal open function reference on window for delegation
    window.__allRecipes = all;

  } catch (err) {
    console.error('Error fetching recipes:', err);
    if (grid) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <div class="empty-icon">⚠️</div>
          <p>Could not load featured recipes. <a href="recipes.html">View all recipes</a>.</p>
        </div>`;
    }
  }
}

/* ------------------------------------------------------------------
   Modal handling for home page featured cards
   ------------------------------------------------------------------ */
function initModalEvents() {
  const modal = document.getElementById('recipe-modal');
  if (!modal) return;

  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('view-recipe-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      const recipes = window.__allRecipes || [];
      const recipe = recipes.find(r => r.id === id);
      if (!recipe) return;

      modal.innerHTML = buildModalHTML(recipe);
      modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
      modal.addEventListener('click', (ev) => { if (ev.target === modal) modal.close(); });
      modal.showModal();
    }

    if (e.target.classList.contains('fav-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      const saved = toggleFavorite(id);
      e.target.classList.toggle('saved', saved);
      e.target.textContent = saved ? '❤️' : '🤍';
      showToast(saved ? '❤️ Saved to favorites!' : '💔 Removed from favorites');
    }
  });
}

/* ------------------------------------------------------------------
   Hero search redirect
   ------------------------------------------------------------------ */
function initHeroSearch() {
  const form = document.getElementById('hero-search-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('hero-search').value.trim();
    if (q) {
      window.location.href = `recipes.html?q=${encodeURIComponent(q)}`;
    } else {
      window.location.href = 'recipes.html';
    }
  });
}

/* ------------------------------------------------------------------
   Init
   ------------------------------------------------------------------ */
initNav();
setFooterDates();
loadFeatured();
initModalEvents();
initHeroSearch();
