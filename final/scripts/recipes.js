import {
  showToast, getFavorites, toggleFavorite,
  buildRecipeCardHTML, buildModalHTML,
  setFooterDates, initNav, getPreference, setPreference
} from './utils.js';

let allRecipes = [];
let activeCategory = 'All';
let searchQuery = '';

async function loadRecipes() {
  const grid = document.getElementById('recipe-grid');
  try {
    const response = await fetch('data/recipes.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    allRecipes = await response.json();
    buildFilterChips();
    renderCards();
    updateCount();
  } catch (error) {
    console.error('Failed to load recipes:', error);
    if (grid) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>Unable to load recipes right now. Please try again later.</p>
        </div>`;
    }
  }
}

function buildFilterChips() {
  const bar = document.getElementById('filter-chips');
  if (!bar) return;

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

  if (!searchQuery) {
    const saved = getPreference('nch-last-category', 'All');
    if (saved && saved !== 'All') {
      const savedChip = bar.querySelector(`[data-cat="${saved}"]`);
      if (savedChip) savedChip.click();
    }
  }
}

function renderCards() {
  const grid = document.getElementById('recipe-grid');
  if (!grid) return;

  const favIds = getFavorites();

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
      <div class="empty-state">
        <p>No recipes found for "<strong>${searchQuery || activeCategory}</strong>". Try another search term.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(r => buildRecipeCardHTML(r, favIds.includes(r.id)))
    .join('');
}

function updateCount() {
  const el = document.getElementById('results-count');
  if (!el) return;
  const visible = document.querySelectorAll('#recipe-grid .recipe-card').length;
  el.textContent = `Showing ${visible} of ${allRecipes.length} recipes`;
}

function openModal(recipeId) {
  const recipe = allRecipes.find(r => r.id === recipeId);
  if (!recipe) return;

  const modal = document.getElementById('recipe-modal');
  if (!modal) return;

  modal.innerHTML = buildModalHTML(recipe);
  modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
  modal.showModal();
}

function initCardEvents() {
  const grid = document.getElementById('recipe-grid');
  const modal = document.getElementById('recipe-modal');

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.close();
    });
  }

  if (!grid) return;

  grid.addEventListener('click', (e) => {
    if (e.target.classList.contains('view-recipe-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      openModal(id);
    }

    if (e.target.classList.contains('fav-btn')) {
      const id = parseInt(e.target.dataset.id, 10);
      const isSaved = toggleFavorite(id);
      e.target.classList.toggle('saved', isSaved);
      e.target.textContent = isSaved ? '♥' : '♡';
      e.target.title = isSaved ? 'Remove from favorites' : 'Save to favorites';
      showToast(isSaved ? 'Saved to favorites' : 'Removed from favorites');
    }
  });
}

function initSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q');
  if (initialQuery) {
    searchQuery = initialQuery.trim();
    input.value = searchQuery;
  }

  input.addEventListener('input', () => {
    searchQuery = input.value.trim();
    renderCards();
    updateCount();
  });
}

initNav();
setFooterDates();
initCardEvents();
initSearch();
loadRecipes();
