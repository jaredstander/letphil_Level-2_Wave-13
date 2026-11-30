// 1. M2 — start it
// Read the brief. Get as far as the render pattern.
    // Done, please see the app.js and associated files in the milestones/expense-tracker-starter folder for this work.

// 2. Modify

/* Take your Make page and add a **broken** version of each of these, one at a time. For each: write down the exact error message (or what the page does), then fix it.
    1. Misspell the id in your selector
    2. Delete the `return` from your component function
    3. Delete the clearing line from `render`, and call `render()` twice at the bottom
    
    Post the three error messages in #lvl-2-homework-or-exercise-subm.

    **Why:** they'll hit all three for real in M2. Meeting them deliberately, with a working page to go back to, makes them recognisable rather than frightening.

    ---

    **Submit in `#lvl-2-homework-or-exercise-subm` before the next session.**
*/

const songs = [
    { title: "Blue", plays: 12, isFavourite: true },
    { title: "Rush", plays: 40, isFavourite: false },
    { title: "Home", plays: 3, isFavourite: false },
];

// 1: Misspelled selector
// const summary = document.getElementById("summar");
// 1: Fixed error
const summary = document.getElementById("summary");
const songContainer = document.getElementById("song-list");

function createSongElement({ title, plays, isFavourite }) {
    const songElement = document.createElement("li");
    songElement.textContent = `${title} - ${plays} plays`;

    if (isFavourite) {
        songElement.classList.add("favourite");
    }

    // 2: removed return
    // return songElement;
    // 2: fixed error:
    return songElement;
}

function renderSongs() {
    // 3: Deleting the clear line
    // songContainer.textContent = "";
    // 3: Fixed error
    songContainer.textContent = "";

    if (songs.length === 0) {
        summary.textContent = "Nothing here yet";
        return;
    }

    songs.forEach((song) => {
        songContainer.append(createSongElement(song));
    });

    const favourites = songs.filter((song) => song.isFavourite).length;

    summary.textContent = `${favourites} favourites of  ${songs.length}`;
}

renderSongs();
renderSongs();

/*
    Answers:
    
    1. Causing a misspelling of an ID in the selector causes the following error:
    "Uncaught TypeError: Cannot set properties of null (setting 'textContent')"

    Misspelling a selector doesn't seem to cause an error on its own, but it will cause an error later when you need to use that element to do something like append an element.
    I fixed this by correcting the misspelling.


    2. Deleting the 'return' statement from the component function causes the following error:
    There is no console error, but the container element shows "undefinedundefinedundefined" instead of <LI> elements with the text we set.

    I think this is happening because the append statement is still there, but the function is returning undefined since there is no explicit return, so the only information being appended to the container element is the text "undefined" which is the string version of the returned undefined.

    I fixed this be restoring the return statement in the component function.


    3. Delete the clearing line from `render`, and call `render()` twice at the bottom:
    There is also no console error for this issue either, but when `render` is called twice, it returns 2 sets of list items that repeat:
        Blue - 12 plays
        Rush - 40 plays
        Home - 3 plays
        Blue - 12 plays
        Rush - 40 plays
        Home - 3 plays
    
    This error happens because unless you clear the element you are appending content to, the append statement simply adds the new content to the end of the parent element as a new child. So the parent element will just continue to get more and more new items but append by itself only adds items, it doesn't take any away or reset the collection on the front end like it does with the data on the backend. This is a disruption of the parity between the data on the backend and the display on the front end. So it seems like many of the same operations you perform on the backend you need to mirror on the front end when rendering.

    I fixed this just by restoring the removed clear element line in the render function.
*/