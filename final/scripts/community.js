import { setFooterDates, initNav, setPreference, getPreference } from './utils.js';

const marketItems = [
  {
    name: "Uziza Seeds & Leaves",
    desc: "Used in pepper soup and banga soup. Find fresh uziza at Oyingbo Market, Mile 12, or large Shoprite supermarkets. Abroad, substitute with black pepper and bay leaves.",
    tags: ["Pepper Soup", "Banga Soup", "Igbo Cuisine"]
  },
  {
    name: "Ground Egusi (Melon Seeds)",
    desc: "Sold whole or pre-ground at Nigerian markets. Buying whole seeds and grinding them at home gives the best taste. Abroad, check African and Caribbean grocery stores.",
    tags: ["Egusi Soup", "Ofe Akwu", "Stews"]
  },
  {
    name: "Crayfish (Dried)",
    desc: "Ground dried crayfish adds deep savory flavor to soups and rice dishes. Sold in bulk at Mile 12 Market in Lagos. Abroad, dried shrimp from Asian markets works in small amounts.",
    tags: ["All Soups", "Jollof Rice", "Stews"]
  },
  {
    name: "Red Palm Oil",
    desc: "The base for most Nigerian soups. Unrefined red palm oil from trusted Lagos Island vendors has the richest color and flavor. Abroad, African grocers and health stores stock it.",
    tags: ["Egusi", "Efo Riro", "Banga Soup", "Ogbono"]
  },
  {
    name: "Stockfish (Okporoko)",
    desc: "Dried Atlantic cod common in Igbo cooking. Found at Balogun, Oshodi, and Ariaria markets. Soak overnight before cooking. Abroad, dried salted cod from Portuguese or Brazilian shops is a close match.",
    tags: ["Ofe Onugbu", "Egusi", "Pepper Soup"]
  },
  {
    name: "Locust Beans (Iru / Dawadawa)",
    desc: "Fermented locust beans give stews a bold savory aroma. Sold at every local market in Nigeria. Abroad, African stores carry frozen or dried iru, or you can use a little miso paste.",
    tags: ["Efo Riro", "Ofada Stew", "Miyan Kuka"]
  }
];

function renderMarketGuide() {
  const grid = document.getElementById('market-grid');
  if (!grid) return;
  grid.innerHTML = marketItems.map(item => `
    <article class="market-card">
      <h3>${item.name}</h3>
      <p>${item.desc}</p>
      <p class="market-uses"><strong>Best for:</strong> ${item.tags.join(', ')}</p>
    </article>
  `).join('');
}

function initForm() {
  const form = document.getElementById('submit-form');
  if (!form) return;

  const savedName = getPreference('nch-contributor-name', '');
  const nameInput = form.querySelector('#contributor-name');
  if (nameInput && savedName) nameInput.value = savedName;

  form.addEventListener('submit', () => {
    if (nameInput && nameInput.value.trim()) {
      setPreference('nch-contributor-name', nameInput.value.trim());
    }
  });
}

function initCharCounter() {
  const ta = document.getElementById('recipe-description');
  const counter = document.getElementById('char-count');
  if (!ta || !counter) return;

  ta.addEventListener('input', () => {
    counter.textContent = `${ta.value.length} characters`;
  });
}

initNav();
setFooterDates();
renderMarketGuide();
initForm();
initCharCounter();
