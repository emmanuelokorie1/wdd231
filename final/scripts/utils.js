/* ==========================================================================
   Shared utilities for Naija Culinary Hub
   ========================================================================== */

/**
 * Show a brief toast notification
 * @param {string} message
 * @param {number} duration ms
 */
export function showToast(message, duration = 2800) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/**
 * Get saved favorites from localStorage
 * @returns {number[]} array of recipe IDs
 */
export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem('nch-favorites') || '[]');
  } catch {
    return [];
  }
}

/**
 * Toggle a recipe ID in favorites localStorage
 * @param {number} id
 * @returns {boolean} true if now saved, false if removed
 */
export function toggleFavorite(id) {
  const favs = getFavorites();
  const idx = favs.indexOf(id);
  if (idx === -1) {
    favs.push(id);
    localStorage.setItem('nch-favorites', JSON.stringify(favs));
    return true;
  } else {
    favs.splice(idx, 1);
    localStorage.setItem('nch-favorites', JSON.stringify(favs));
    return false;
  }
}

/**
 * Save last-visited page timestamp
 * @param {string} key
 */
export function trackVisit(key) {
  localStorage.setItem(key, Date.now().toString());
}

/**
 * Get stored preference
 * @param {string} key
 * @param {*} fallback
 */
export function getPreference(key, fallback = null) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Set preference in localStorage
 */
export function setPreference(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

/**
 * Build a recipe card HTML string
 * @param {Object} recipe
 * @param {boolean} isFav
 * @returns {string}
 */
export function buildRecipeCardHTML(recipe, isFav = false) {
  const favClass = isFav ? 'saved' : '';
  const favTitle = isFav ? 'Remove from favorites' : 'Save to favorites';
  const favEmoji = isFav ? '❤️' : '🤍';
  return `
    <article class="recipe-card" data-id="${recipe.id}">
      <div class="recipe-card-img">
        <img
          src="images/${recipe.image}"
          alt="${recipe.name}"
          width="480" height="320"
          loading="lazy"
        >
        <span class="recipe-category-badge">${recipe.category}</span>
        <button class="fav-btn ${favClass}" data-id="${recipe.id}" title="${favTitle}" aria-label="${favTitle}">
          ${favEmoji}
        </button>
      </div>
      <div class="recipe-card-body">
        <h3>${recipe.name}</h3>
        <div class="recipe-meta">
          <span>⏱ ${recipe.totalTime} min</span>
          <span>👤 ${recipe.servings} servings</span>
          <span>📊 ${recipe.difficulty}</span>
          <span>🌍 ${recipe.region}</span>
        </div>
        <p class="recipe-desc">${recipe.description}</p>
        <div class="recipe-card-footer">
          <button class="btn btn-primary view-recipe-btn" data-id="${recipe.id}">View Recipe</button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Build modal HTML for a recipe
 * @param {Object} recipe
 * @returns {string}
 */
export function buildModalHTML(recipe) {
  const ingredientsHTML = recipe.ingredients
    .map(ing => `<li>${ing}</li>`)
    .join('');

  const stepsHTML = recipe.steps
    .map((step, i) => `
      <li>
        <span class="step-number">${i + 1}</span>
        <span>${step}</span>
      </li>
    `)
    .join('');

  return `
    <div class="modal-header">
      <h2>${recipe.name}</h2>
      <button class="modal-close" aria-label="Close recipe dialog">✕</button>
    </div>
    <div class="modal-body">
      <img
        class="modal-img"
        src="images/${recipe.image}"
        alt="${recipe.name}"
        width="480" height="320"
        loading="lazy"
      >
      <div class="modal-meta-row">
        <div class="modal-meta-item">
          <span class="modal-meta-label">Prep</span>
          <span class="modal-meta-value">${recipe.prepTime} min</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">Cook</span>
          <span class="modal-meta-value">${recipe.cookTime} min</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">Servings</span>
          <span class="modal-meta-value">${recipe.servings}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">Difficulty</span>
          <span class="modal-meta-value">${recipe.difficulty}</span>
        </div>
        <div class="modal-meta-item">
          <span class="modal-meta-label">Calories</span>
          <span class="modal-meta-value">${recipe.calories}</span>
        </div>
      </div>
      <p>${recipe.description}</p>

      <h3 class="modal-section-title">Ingredients</h3>
      <ul class="ingredients-list">${ingredientsHTML}</ul>

      <h3 class="modal-section-title">Method</h3>
      <ol class="steps-list">${stepsHTML}</ol>
    </div>
  `;
}

/**
 * Update nav wayfinding: mark current page link as active
 */
export function markActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('nav a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') && path.includes(link.getAttribute('href').replace('./', ''))) {
      link.classList.add('active');
    }
  });
}

/**
 * Set footer dynamic dates
 */
export function setFooterDates() {
  const yearEl = document.getElementById('currentyear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const modEl = document.getElementById('lastModified');
  if (modEl) modEl.textContent = `Last Modified: ${document.lastModified}`;
}

/**
 * Init hamburger menu toggle
 */
export function initNav() {
  const btn = document.getElementById('menu-button');
  const nav = document.getElementById('nav-menu');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    btn.textContent = isOpen ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = '☰';
    });
  });
}
