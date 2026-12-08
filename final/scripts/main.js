import {
  showToast, getFavorites, toggleFavorite,
  buildRecipeCardHTML, buildModalHTML,
  setFooterDates, initNav
} from './utils.js';

let allRecipes = [];

async function loadFeatured() {
  const grid = document.getElementById('featured-grid');
  if (!grid) return;

  try {
    const res = await fetch('data/recipes.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    allRecipes = await res.json();

    const featured = [...allRecipes]
      .sort(() => Math.random() - 0.5)
      .slice(0, 6);

    const favIds = getFavorites();
    grid.innerHTML = featured.map(r => buildRecipeCardHTML(r, favIds.includes(r.id))).join('');

    const countEl = document.getElementById('recipe-count');
    if (countEl) countEl.textContent = allRecipes.length;

    const catEl = document.getElementById('category-count');
    if (catEl) {
      const cats = new Set(allRecipes.map(r => r.category));
      catEl.textContent = cats.size;
    }
  } catch (err) {
    console.error('Error fetching recipes:', err);
    grid.innerHTML = `
      <div class="empty-state">
        <p>Could not load featured recipes. <a href="recipes.html">View all recipes</a>.</p>
      </div>`;
  }
}

function initModalEvents() {
  const modal = document.getElementById('recipe-modal');
  if (!modal) return;

  modal.addEventListener('click', (ev) => {
    if (ev.target === modal) modal.close();
  });

  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('view-recipe-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      const recipe = allRecipes.find(r => r.id === id);
      if (!recipe) return;

      modal.innerHTML = buildModalHTML(recipe);
      modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
      modal.showModal();
    }

    if (e.target.classList.contains('fav-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      const saved = toggleFavorite(id);
      e.target.classList.toggle('saved', saved);
      e.target.textContent = saved ? '♥' : '♡';
      e.target.title = saved ? 'Remove from favorites' : 'Save to favorites';
      showToast(saved ? 'Saved to favorites' : 'Removed from favorites');
    }
  });
}

function initHeroSearch() {
  const form = document.getElementById('hero-search-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = document.getElementById('hero-search').value.trim();
    window.location.href = q ? `recipes.html?q=${encodeURIComponent(q)}` : 'recipes.html';
  });
}

initNav();
setFooterDates();
loadFeatured();
initModalEvents();
initHeroSearch();
