# Camp Dice

A push-your-luck dice game for 2 to 8 players on separate devices. Make a room, share the four-letter code or link, play.

Live: https://camp-dice.vercel.app

Rules: on your turn roll one die as often as you like and add it to your turn pot. Roll a 1 and the pot is lost and your turn ends. Bank to add the pot to your score. First to 50 wins.

How it works: there is no server of mine and no account. Every browser posts moves to a free public relay (ntfy.sh, one topic per room) and replays the same ordered message log through `reducer.js`, so everyone sees the same game. Messages carry a counter so the order is the same everywhere. Rolls come from the roller's browser, so it runs on trust. Rooms are public to anyone who guesses the code. The relay keeps history for about 12 hours and has free-tier rate limits.

- `reducer.js` the rules, pure functions. `node unit.js` runs the rule tests.
- `index.html` the whole game (the reducer is inlined).
- `test.mjs` opens three real browsers against the live relay: two players, a late joiner who can only watch, and a game played to a win.
