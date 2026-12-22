// Session 08 — what you build in class, and the exercise.

console.log("make.js running");

let songs = [
  { id: 1, title: "Blue", plays: 12, isFavourite: true },
  { id: 2, title: "Rush", plays: 40, isFavourite: false },
  { id: 3, title: "Home", plays: 3, isFavourite: false },
];

const songList = document.getElementById("song-list");
const summary = document.querySelector("#summary");
const songTitle = document.getElementById("song-title");
const playsInput = document.getElementById("song-plays");
const songform = document.getElementById("song-form");

// Start Homework Exercise
const delAllFavs = document.getElementById("del-all-favs");

delAllFavs.addEventListener("click", () => deleteAllFavorites(songs));

function deleteAllFavorites(songs) {
  if(songs.length > 0) {
    const favoriteSongs = songs.filter((song) => song.isFavourite);
    favoriteSongs.map(({id}) => toggleFavourite(id));
  }
}
// End Homework Exercise

function addSong(title, plays) {
  const newSong = {
    id: Date.now(),
    title,
    plays,
    isFavourite: false,
  };

  songs.push(newSong);
  render();
}

// Toggle Favorite
function toggleFavourite(id) {
  const song = songs.find((song) => song.id === id);
  if (!song) return;

  song.isFavourite = !song.isFavourite;

  render();
}

// Delete Function
function deleteSong(id) {
  songs = songs.filter((song) => song.id !== id);
  render();
}

// Create Song Element
function createSongElem({ id, title, plays, isFavourite }) {
  const songItem = document.createElement("li");

  songItem.textContent = `${title} - ${plays} plays`;

  if (isFavourite) {
    songItem.classList.add("favourite");
  }

  const favouriteBtn = document.createElement("button");
  favouriteBtn.textContent = isFavourite ? "Unfavourite" : "Favourite";
  favouriteBtn.addEventListener("click", () => toggleFavourite(id));

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Del";
  deleteButton.addEventListener("click", () => deleteSong(id));

  songItem.append(favouriteBtn, deleteButton);

  return songItem;
}

// Render
function render() {
  // Clear container
  songList.textContent = "";

  if (songs.length > 0) {
    // Create and add each song element to the container
    songs.forEach((song) => {
      songList.append(createSongElem(song));
    });

    const fav = songs.filter((song) => song.isFavourite).length;
    summary.textContent = `${fav} favourites of ${songs.length}`;
  } else {
    summary.textContent = "No Songs Yet, Add a Song.";
  }

  return true;
}

songform.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = songTitle.value.trim();
  const plays = Number(playsInput.value);

  if (!title || playsInput.value.trim() === "") return;

  if (!Number.isInteger(plays) || plays < 0) return;

  addSong(title, plays);

  titleInput.value = "";
  playsInput.value = "";
});

render();
