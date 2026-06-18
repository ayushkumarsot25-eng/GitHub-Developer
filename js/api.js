// api.js
// api.js

export async function fetchUser(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || "User not found!");
    }
    
    return await response.json();
  } catch (error) {
    console.error("fetchUser error:", error);
    throw error;
  }
}

export async function fetchRepos(username) {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=50&sort=updated`
    );
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || "Failed to fetch repositories!");
    }
    
    return await response.json();
  } catch (error) {
    console.error("fetchRepos error:", error);
    throw error;
  }
}
