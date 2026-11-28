/**
 * community.js — ES Module for Community & Recipe Submission page
 */
import { setFooterDates, initNav, showToast, setPreference, getPreference } from './utils.js';

/* ------------------------------------------------------------------
   Market Guide data
   ------------------------------------------------------------------ */
const marketItems = [
  {
    name: "Uziza Seeds & Leaves",
    desc: "Essential for pepper soup and banga soup. Find fresh uziza at Oyingbo Market, Mile 12, or large Shoprite supermarkets. Abroad: substitute with black pepper and bay leaves.",
    tags: ["Pepper Soup", "Banga Soup", "Igbo Cuisine"]
  },
  {
    name: "Ground Egusi (Melon Seeds)",
    desc: "Pre-ground or whole egusi seeds are sold at all Nigerian markets. For best quality, buy whole seeds and grind them at home with a dry mill. Abroad: available at African and Caribbean grocery stores.",
    tags: ["Egusi Soup", "Ofe Akwu", "Stews"]
  },
  {
    name: "Crayfish (Dried)",
    desc: "Ground dried crayfish adds an umami depth unique to West African cuisine. Available at Mile 12 Market Lagos in bulk. Abroad: found in Asian grocery stores under 'dried shrimp'. Use sparingly as a substitute.",
    tags: ["All Soups", "Jollof Rice", "Stews"]
  },
  {
    name: "Red Palm Oil",
    desc: "The foundation of most Nigerian soups. Unprocessed red palm oil from reputable vendors at Lagos Island markets offers the richest colour and flavour. Abroad: health food stores carry sustainably sourced palm oil.",
    tags: ["Egusi", "Efo Riro", "Banga Soup", "Ogbono"]
  },
  {
    name: "Stockfish (Okporoko)",
    desc: "Dried Atlantic cod widely used in Igbo cooking. Available at Balogun Market, Oshodi, and Ariaria Market. Soak overnight before use. Abroad: substitute with dried salted cod from Portuguese or Brazilian grocery stores.",
    tags: ["Ofe Onugbu", "Egusi", "Pepper Soup"]
  },
  {
    name: "Locust Beans (Iru / Dawadawa)",
    desc: "Fermented locust beans add a pungent, deeply savoury note. Available at all Nigerian markets. Abroad: some African stores carry frozen or packaged iru. Can substitute with miso paste in small quantities.",
    tags: ["Efo Riro", "Ofada Stew", "Miyan Kuka"]
  },
];

function renderMarketGuide() {
  const grid = document.getElementById('market-grid');
  if (!grid) return;
  grid.innerHTML = marketItems.map(item => `
    <div class="market-card">
      <h3>🌿 ${item.name}</h3>
      <p>${item.desc}</p>
      <div class="market-tags">
        ${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

/* ------------------------------------------------------------------
   Form: prefill name from localStorage if available
   ------------------------------------------------------------------ */
function initForm() {
  const form = document.getElementById('submit-form');
  if (!form) return;

  // Restore saved name from localStorage
  const savedName = getPreference('nch-contributor-name', '');
  const nameInput = form.querySelector('#contributor-name');
  if (nameInput && savedName) nameInput.value = savedName;

  form.addEventListener('submit', (e) => {
    // Save name for next visit
    if (nameInput && nameInput.value.trim()) {
      setPreference('nch-contributor-name', nameInput.value.trim());
    }
    // Form submits to thankyou.html via GET — no prevention needed
  });
}

/* ------------------------------------------------------------------
   Character counter for description textarea
   ------------------------------------------------------------------ */
function initCharCounter() {
  const ta = document.getElementById('recipe-description');
  const counter = document.getElementById('char-count');
  if (!ta || !counter) return;
  ta.addEventListener('input', () => {
    counter.textContent = `${ta.value.length} characters`;
  });
}

/* ------------------------------------------------------------------
   Init
   ------------------------------------------------------------------ */
initNav();
setFooterDates();
renderMarketGuide();
initForm();
initCharCounter();
