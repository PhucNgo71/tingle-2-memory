# Tingle for iPhone, iPad and Android

The app holds the pages of the website (the map with Free Play and Growth, word cards, puzzles) and works without a connection. Nothing in it is sent anywhere.

- `app/`: what only the app has: its first page, the question for grown-ups, taps in the hand, a spare copy of the progress.
- `build.mjs`: copies the pages from `public/` into `www/`. Edit the website, never `www/`.
- `ios/`: the Xcode project.
- `android/`: the Android project. `TinglePlugin.java` gives the pages the voice of the device and a way to leave; `pictures.sh` is the test on GitHub.

After a change: `npm ci`, then `npm run build` for iPhone and iPad or `npm run android` (Node 24). GitHub builds the app for the simulator on every push to `mobile/` and puts pictures of it on the branches `ios-pictures-phone` and `ios-pictures-pad`.

Still to do before TestFlight: an Apple Developer membership, the team in Xcode's signing settings, and a signed build.

GitHub builds the Android app too. The run keeps `Tingle.apk`, which can be put on a phone for a test, and its pictures stand on the branch `android-pictures`. Still to do before Google Play: a developer account and a key of the owner to sign the bundle.
