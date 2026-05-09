# Vocab Vault

A personal Merriam-Webster-style dictionary app for Android, built with Expo / React Native.

## What's inside

- **Today** — Word of the Day with definition, etymology, and a memory trick.
- **Dictionary** — search any English word. Definitions, parts of speech, examples, audio pronunciation, etymology, synonyms.
- **Slang** — Urban Dictionary lookups, sorted by upvotes.
- **Saved** — bookmark words to revisit (stored locally on the device).
- **Tricks** — hand-curated mnemonics, analogies, and root-based memory aids across four categories: Power Words, Confused Pairs, Tricky Spelling, Root-Based.

## Data sources

- [Free Dictionary API](https://dictionaryapi.dev/) — definitions, etymology, audio, examples. No key required.
- [Urban Dictionary unofficial API](https://api.urbandictionary.com/v0/define) — slang. No key required.
- Local curated JSON — Word of the Day rotation + memory tricks.

## Run it on your phone (fastest path: Expo Go)

1. Install dependencies (one-time):
   ```powershell
   npm install
   ```
2. Install **Expo Go** on your Android phone from the Play Store.
3. Start the dev server:
   ```powershell
   npm start
   ```
4. Make sure your phone is on the **same Wi-Fi** as your laptop. Scan the QR code shown in the terminal with Expo Go. The app loads instantly.

Hot reload: edit any file and the app refreshes on your phone.

## Build a standalone APK to sideload (no Play Store)

This builds a real `.apk` file you can install on your own phone forever — no laptop needed afterwards.

1. One-time setup — install EAS CLI and log in to a free Expo account:
   ```powershell
   npm install -g eas-cli
   eas login
   ```
2. Configure once:
   ```powershell
   eas build:configure
   ```
3. Build a preview APK in the cloud (free tier covers personal builds):
   ```powershell
   eas build --platform android --profile preview
   ```
   When prompted, choose APK (not AAB) so it can be sideloaded.
4. When the build finishes (~10-15 min), you'll get a URL. Open it on your phone, download the APK, and install it. Android will warn about "unknown source" — allow it.

The icon will sit on your home screen and launch like any native app.

## Offline iOS note

Building for iOS requires a Mac (or EAS Build's macOS workers + a $99/yr Apple Developer account, even for personal sideloading via TestFlight). Android sideloading is the free path.

## Add more memory tricks

Edit `src/data/mnemonics.js`. Each entry has:

```js
{
  word: 'word here',
  category: 'GRE' | 'PAIRS' | 'SPELL' | 'ROOTS',
  gist: 'one-line meaning',
  trick: 'the analogy / story / etymology hook',
  example: 'a sentence using it',
}
```

The Word of the Day list lives in `src/data/wordOfTheDay.js` — add as many words as you like; the rotation cycles by date.

## Project layout

```
App.js                    — root, tabs + stacks
index.js                  — entry
src/
  theme.js                — colors, spacing, radius
  api/
    dictionary.js         — Free Dictionary API client
    slang.js              — Urban Dictionary client
  data/
    wordOfTheDay.js       — rotation list
    mnemonics.js          — curated memory tricks
  hooks/
    useSavedWords.js      — AsyncStorage-backed bookmarks
  components/
    Loader.js
    Section.js
    WordHeader.js         — big word + audio + bookmark
    MeaningCard.js        — POS + numbered definitions
  screens/
    HomeScreen.js         — Word of the Day
    SearchScreen.js       — dictionary search
    SlangScreen.js        — slang search
    SavedScreen.js        — bookmarks
    TricksScreen.js       — mnemonic browser
    WordDetailScreen.js   — full entry view
```
