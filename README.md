# The Travelling Student

A small phone game for our PROJ 201 poster at Sabancı University (Fall 2026). The poster is about the travelling salesman problem.

You draw a tour through 5, 8, 13 or 20 stops with your finger. When you finish, the game draws the shortest tour on the same map and tells you how well a robot did that always goes to the nearest stop.

The first three levels are around Bursa and going around in a circle works. The last one is in the west of Türkiye, and there it does not work.

## Files

- `index.html` and `game.js`: the game. `heldKarp` in `game.js` is the method from our poster.
- `board.html` and `board.js`: the scoreboard for the poster stand. The scores are saved only in the browser you open it in, so use the same laptop all day.
- `code.js`: makes and reads the score codes.
- `map.js`: the coast, the neighbours and the lakes, from Natural Earth.

The distances are straight lines between the restaurants.
