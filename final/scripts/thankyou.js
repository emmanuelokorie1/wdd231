/**
 * thankyou.js — ES Module for form confirmation page
 * Reads URLSearchParams and displays submitted recipe data
 */
import { setFooterDates, initNav } from './utils.js';

function displaySubmission() {
  const params = new URLSearchParams(window.location.search);
  const container = document.getElementById('submission-data');
  if (!container) return;

  const fields = [
    { label: "Contributor Name",        key: "contributor-name" },
    { label: "Email Address",           key: "contributor-email" },
    { label: "Recipe Name",             key: "recipe-name" },
    { label: "Category",                key: "recipe-category" },
    { label: "Region / Ethnic Origin",  key: "recipe-region" },
    { label: "Preparation Time",        key: "prep-time" },
    { label: "Difficulty Level",        key: "difficulty" },
    { label: "Servings",                key: "servings" },
    { label: "Ingredients",             key: "recipe-ingredients" },
    { label: "Description / Method",    key: "recipe-description" },
  ];

  const rows = fields
    .filter(f => params.has(f.key) && params.get(f.key).trim() !== '')
    .map(f => `
      <tr>
        <th scope="row">${f.label}</th>
        <td>${params.get(f.key)}</td>
      </tr>
    `).join('');

  if (!rows) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">🤔</div>
        <p>No submission data found. <a href="community.html">Submit a recipe</a>.</p>
      </div>`;
    return;
  }

  container.innerHTML = `
    <table class="data-table">
      <thead>
        <tr><th scope="col">Field</th><th scope="col">Your Submission</th></tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

initNav();
setFooterDates();
displaySubmission();
