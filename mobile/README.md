# Tingle for iPhone and iPad

The app holds the pages of the website (the map with Free Play and Growth, word cards, puzzles) and works without a connection. Nothing in it is sent anywhere.

- `app/`: what only the app has: its first page, the question for grown-ups, taps in the hand, a spare copy of the progress.
- `build.mjs`: copies the pages from `public/` into `www/`. Edit the website, never `www/`.
- `ios/`: the Xcode project.

After a change: `npm ci && npm run build` (Node 24). GitHub builds the app for the simulator on every push to `mobile/` and puts pictures of it on the branches `ios-pictures-phone` and `ios-pictures-pad`.

Still to do before TestFlight: an Apple Developer membership, the team in Xcode's signing settings, and a signed build.
