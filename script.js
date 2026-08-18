const statusMessage = document.getElementById("statusMessage");
const jokeCard = document.getElementById("jokeCard");
const jokeSetup = document.getElementById("jokeSetup");
const favBtn = document.getElementById("favBtn");
const newJokeBtn = document.getElementById("newJokeBtn");
const searchInput = document.getElementById("searchInput");
const favoritesContainer = document.getElementById("favoritesContainer");

let currentJoke = null;
let favorites = JSON.parse(localStorage.getItem("favs")) || [];

async function getJoke() {
  statusMessage.textContent = "Loading savage fact...";
  jokeCard.classList.add("hidden");

  try {
    const res = await fetch("https://api.chucknorris.io/jokes/random");
    const data = await res.json();
    
    currentJoke = { joke: data.value };
    displayJoke(currentJoke);
  } catch (err) {
    statusMessage.textContent = "Failed to load!";
  }
}

function displayJoke(item) {
  statusMessage.textContent = "";
  jokeCard.classList.remove("hidden");
  jokeSetup.textContent = item.joke;
  
  const saved = favorites.some((j) => j.joke === item.joke);
  favBtn.textContent = saved ? "💛 Saved" : "🤍 Save";
  favBtn.classList.toggle("saved", saved);
}

function toggleFav() {
  if (!currentJoke) return;
  
  const index = favorites.findIndex((j) => j.joke === currentJoke.joke);
  if (index === -1) favorites.push(currentJoke);
  else favorites.splice(index, 1);

  localStorage.setItem("favs", JSON.stringify(favorites));
  displayJoke(currentJoke);
  renderFavs(favorites);
}

function renderFavs(list) {
  favoritesContainer.innerHTML = list.length === 0 ? "<p class='status-message'>No saved roasts.</p>" : "";
  
  list.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "fav-card";
    card.innerHTML = `<strong>${item.joke}</strong> <button class="remove-fav" data-index="${index}">&times;</button>`;
    favoritesContainer.appendChild(card);
  });
}

newJokeBtn.addEventListener("click", getJoke);
favBtn.addEventListener("click", toggleFav);

searchInput.addEventListener("input", (e) => {
  const text = e.target.value.toLowerCase();
  renderFavs(favorites.filter(j => j.joke.toLowerCase().includes(text)));
});

favoritesContainer.addEventListener("click", (e) => {
  if (!e.target.classList.contains("remove-fav")) return;
  favorites.splice(e.target.dataset.index, 1);
  localStorage.setItem("favs", JSON.stringify(favorites));
  renderFavs(favorites);
  if (currentJoke) displayJoke(currentJoke);
});

renderFavs(favorites);