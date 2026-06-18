// app.js
import { fetchUser, fetchRepos } from './api.js';
import { renderProfile, renderRepos, toggleViews, showMessage } from './ui.js';

let currentRepos = [];

// Main Search Function
async function executeSearch(username) {
  showMessage("<p>Loading data...</p>");

  try {
    const user = await fetchUser(username);
    currentRepos = await fetchRepos(username);

    renderProfile(user);
    renderRepos(currentRepos);
    toggleViews('content');
  } catch (error) {
    showMessage(`<p style="color: #f85149;">${error.message}</p>`);
  }
}

// 1. Form Submit Event
document.getElementById('search-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const username = document.getElementById('search-input').value;
  executeSearch(username);
});

// 2. Clickable Landing Page Cards
const trendingCards = document.querySelectorAll('.trending-card');
for (let i = 0; i < trendingCards.length; i++) {
  trendingCards[i].addEventListener('click', function() {
    const username = this.getAttribute('data-username');
    document.getElementById('search-input').value = username;
    executeSearch(username);
  });
}

// 3. Sort Buttons
document.getElementById('sort-stars').addEventListener('click', function() {
  currentRepos.sort((a, b) => b.stargazers_count - a.stargazers_count);
  renderRepos(currentRepos);
});

document.getElementById('sort-forks').addEventListener('click', function() {
  currentRepos.sort((a, b) => b.forks_count - a.forks_count);
  renderRepos(currentRepos);
});