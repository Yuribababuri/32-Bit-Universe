# 32 Bit Galaxy

A 3D pixel-art universe game. Cold gas in a cosmic web bigger than the screen clumps under its own gravity into galaxies. Fly into a galaxy, compress its gas into protostars, ignite fusion, and watch ignition shockwaves trigger new stars. Stars live real-feeling lifetimes (an M dwarf lasts about 6 hours at 1x speed), swell, collide and explode, forging all 118 elements by their real origins. Planets form only where heavy elements exist; zoom down to their surfaces to see oceans, continents, ice, clouds, gas bands and, eventually, city lights.

## Play locally

```
npm install
npm start
```

## How updates work

The app uses `electron-updater` with GitHub Releases. Installed copies check for a new release at launch and every 30 minutes, download it in the background, and show a "Restart now" banner. If the player ignores it, the update installs when they quit.

The repository must be **public** so installed copies can read its releases without a token.

## Shipping an update

1. Change the game in `app/index.html` (or anything else).
2. Bump `version` in `package.json`, e.g. `0.1.0` to `0.2.0`.
3. Commit, then tag and push:
   ```
   git tag v0.2.0
   git push origin main --tags
   ```
4. The **Release** workflow builds Windows, macOS and Linux installers and publishes them to a GitHub Release. Every installed copy picks it up automatically.

The tag must match the version in `package.json` with a `v` in front.

Note: macOS builds are unsigned, so macOS blocks auto-update until the app is code-signed with an Apple Developer ID. Windows and Linux (AppImage) update without signing; Windows shows a SmartScreen warning on first install.
