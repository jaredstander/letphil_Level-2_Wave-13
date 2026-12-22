# Session 08 — exercise

_Due before the next session._

### 1. M2 Stage 2 — due before S9

The form, toggle, delete. Everything from today, on their own app.
    // Done, please see the app.js and associated files in the milestones/expense-tracker-starter folder for this work.

### 2. Modify

> Add a **page-level button** to your Make page: "Delete all favourites", or whatever fits your data.
>
> Before writing it, answer two questions in a comment:
>
> 1. Does its listener go inside the element-creating function or outside it? Why?
>       Answer to 1: I think it should go outside of the element-creating function because the option to delete all is an option that should always be available and isn't specific to only one song. Similar to the Add Song form, this should always be a part of the page.
> 2. What does the data change look like — which array method?
>       Answer to 2: I think map would be the best choice because the unfavorite is being applied to all items, so there is no need to find a specific item. You could use filter and map together to target anything that is currently favorited, but just map on each item setting favorite to false would work too.
>
> Then build it.
>       This is built in this folder's make.js file starting on line 17

---

**Submit in `#lvl-2-homework-or-exercise-subm` before the next session.**

Stuck? _"I got stuck at \_\_\_ and here's what I tried"_ is a great question — post it.
