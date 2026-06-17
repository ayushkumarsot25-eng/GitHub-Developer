export function toggleViews(view) {
  document.getElementById('landing-page').style.display = view === 'landing' ? 'block' : 'none';
  document.getElementById('content').style.display = view === 'content' ? 'flex' : 'none';
  document.getElementById('message-container').style.display = view === 'message' ? 'block' : 'none';
}

export function showMessage(text) {
  const msgDiv = document.getElementById('message-container');
  msgDiv.innerHTML = text;
  toggleViews('message');
}

export function renderProfile(user) {
  const profileDiv = document.getElementById('profile-container');
  profileDiv.innerHTML = `
    <img src="${user.avatar_url}" class="avatar">
    <h2 class="name">${user.name || user.login}</h2>
    <p class="username">@${user.login}</p>
    <p class="bio">${user.bio || "No bio available."}</p>
    <hr style="border: 0; border-top: 1px solid #30363d; margin: 15px 0;">
    <p><strong>Followers:</strong> ${user.followers}</p>
    <p><strong>Following:</strong> ${user.following}</p>
    <p><strong>Public Repos:</strong> ${user.public_repos}</p>
  `;
}

export function renderRepos(repos) {
  const repoGrid = document.getElementById('repo-grid');
  if (repos.length === 0) {
    repoGrid.innerHTML = "<p>This user has no repositories.</p>";
    return;
  }

  let html = "";
  for (let i = 0; i < repos.length; i++) {
    const repo = repos[i];
    html += `
      <div class="repo-card">
        <a href="${repo.html_url}" target="_blank" class="repo-name">${repo.name}</a>
        <p class="repo-desc">${repo.description || "No description provided."}</p>
        <div class="repo-stats">
          <span><i class="fa-solid fa-code"></i> ${repo.language || "N/A"}</span>
          <span><i class="fa-solid fa-star"></i> ${repo.stargazers_count}</span>
          <span><i class="fa-solid fa-code-fork"></i> ${repo.forks_count}</span>
        </div>
      </div>
    `;
  }
  repoGrid.innerHTML = html;
}