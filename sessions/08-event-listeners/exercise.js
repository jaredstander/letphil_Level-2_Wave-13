const delAllFavs = document.getElementById("del-all-favs");

delAllFavs.addEventListener("click", () => deleteAllFavorites(songs));

function deleteAllFavorites(songs) {
  if(songs.length > 0) {
    const favoriteSongs = songs.filter((song) => song.isFavourite);
    favoriteSongs.map(({id}) => toggleFavourite(id));
  }
}