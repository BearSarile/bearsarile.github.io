# Bear Sarile's portfolio

The source of [bearsarile.github.io](https://bearsarile.github.io/), a plain HTML, CSS and JavaScript site hosted on GitHub Pages. There is no build step: open `index.html` in a browser to see it.

## Change a game

All the games are in `js/games.js`, and the comments there explain each field. `GAMES` holds the ones with a full section, and `MORE_PROJECTS` holds the smaller entries. The work timeline is in `js/experience.js`.

To add screenshots, put the image files in `assets/<game id>/` and list them under `screenshots`, with their pixel dimensions in `size`. To give a new game its own colours, add a line for its id near the top of `css/styles.css`.

## Files

- `index.html`: name, introduction and contact links
- `js/games.js`: the games
- `js/experience.js`: the work timeline
- `js/main.js`: builds the page from those lists
- `css/styles.css`: styles and colours
- `assets/`: screenshots and the site icon
- `fonts/`: Gabarito and Instrument Sans, with their licences

The code is under the MIT License. Game names and artwork belong to their respective owners.
