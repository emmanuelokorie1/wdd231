import { places } from '../data/places.mjs';

/* =========================================================
   localStorage Visit Message
   ========================================================= */
function handleVisitMessage() {
  const banner = document.getElementById('visit-message');
  if (!banner) return;

  const now = Date.now();
  const lastVisit = localStorage.getItem('discoverLastVisit');

  let message = '';

  if (!lastVisit) {
    message = 'Welcome! Let us know if you have any questions.';
  } else {
    const msPerDay = 1000 * 60 * 60 * 24;
    const daysDiff = Math.floor((now - Number(lastVisit)) / msPerDay);

    if (daysDiff < 1) {
      message = 'Back so soon! Awesome!';
    } else if (daysDiff === 1) {
      message = 'You last visited 1 day ago.';
    } else {
      message = `You last visited ${daysDiff} days ago.`;
    }
  }

  localStorage.setItem('discoverLastVisit', now);
  banner.textContent = message;
  banner.removeAttribute('hidden');
}

/* =========================================================
   Build the 8 Place Cards from imported JSON module
   ========================================================= */
function buildPlaceCards() {
  const grid = document.getElementById('discover-grid');
  if (!grid) return;

  places.forEach((place, index) => {
    const card = document.createElement('article');
    card.className = 'place-card';
    card.style.gridArea = `card${index + 1}`;

    card.innerHTML = `
      <h2>${place.name}</h2>
      <figure>
        <img
          src="images/${place.image}"
          alt="${place.alt}"
          width="320"
          height="200"
          loading="lazy"
        >
      </figure>
      <address>${place.address}</address>
      <p>${place.description}</p>
      <button type="button" class="learn-more-btn" aria-label="Learn more about ${place.name}">Learn More</button>
    `;

    grid.appendChild(card);
  });
}

/* =========================================================
   Learn More button handler (simple toggle expand)
   ========================================================= */
function initLearnMoreButtons() {
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('learn-more-btn')) {
      const card = e.target.closest('.place-card');
      const desc = card.querySelector('p');
      const expanded = card.classList.toggle('expanded');
      desc.style.maxHeight = expanded ? desc.scrollHeight + 'px' : '';
      e.target.textContent = expanded ? 'Show Less' : 'Learn More';
    }
  });
}

/* =========================================================
   Init
   ========================================================= */
handleVisitMessage();
buildPlaceCards();
initLearnMoreButtons();
