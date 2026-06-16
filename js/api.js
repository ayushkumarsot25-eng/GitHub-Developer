// api.js
export async function fetchUser(username) {
  const response = await fetch(`https://api.github.com/users/${username}`);
  if (!response.ok) {
    throw new Error("User not found!");
  }
  return await response.json();
}

export async function fetchRepos(username) {
  const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=50`);
  return await response.json();
}