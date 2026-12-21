# 32 Bit Galaxy

A 3D pixel-art universe game, built as a 1:25 model of the observable universe (3.6 billion light-years wide). It starts zoomed in on evenly spaced, frozen hydrogen and helium; nothing moves until you compress it. Gas fills the whole universe and streams in around the camera at a level of detail that matches the zoom. It clumps under its own gravity into stars, and galaxies build themselves from those stars; there are no prebuilt galaxy models. Fly anywhere, compress its gas into protostars, ignite fusion, and watch ignition shockwaves trigger new stars. Stars live real-feeling lifetimes (an M dwarf lasts about 6 hours at 1x speed), swell, collide and explode, forging all 118 elements by their real origins. Planets form only where heavy elements exist; zoom down to their surfaces to see oceans, continents, ice, clouds, gas bands and, eventually, city lights.

## Solar system builder

Press **System builder** in the game to open it in its own window (`app/builder.html`). Nothing is placed by hand: you start with a cold, slowly spinning cloud of gas and dust that already holds today's mix of elements (90 of the 118, at their present-day solar abundances, shown on the periodic table). Click to compress it and it collapses under its own gravity into a protostar, spins up a disk, and ignites once its core passes 10 million K. Dust grains clump into planets ring by ring. Rock and metal survive close in, ices only beyond the snow line, and cores past 10 Earth masses pull in hydrogen and helium to become gas giants until the young star blows the leftover gas away. When the disk is gone the planets are lettered b, c, d outward, and whatever grains are left circle on as asteroid and comet belts. Pick a Sun-like, red dwarf or heavy cloud. Clouds sometimes split into binary stars, and planets only form where orbits around them stay stable. It runs on the same physics as the galaxy: real masses, real distances and real Newtonian gravity, so a planet 1 AU from a Sun-like star takes exactly one year. You can add gas, fling bodies (a dotted line shows where gravity will take them) or remove them.

Stars flare. Pick a C, M, X or superflare and click a star, or drag from it to aim. Loops of plasma erupt from its surface and big flares launch a coronal mass ejection at its real speed (400 to 3,000 km/s), slowing time while it crosses. Planets it hits light up with auroras, and close to a flaring red dwarf it can strip their oceans away and sterilise any life. Stars also flare on their own; cool red dwarfs flare most.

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
3. Commit and push to `main`.

Changing `package.json` on `main` runs the **Release** workflow. It builds Windows, macOS and Linux installers, creates the `vX.Y.Z` tag and publishes a GitHub Release. Every installed copy picks it up automatically. You can also run it by hand from the Actions tab. If the version did not change, electron-builder skips publishing because that release already exists.

Note: macOS builds are unsigned, so macOS blocks auto-update until the app is code-signed with an Apple Developer ID. Windows and Linux (AppImage) update without signing; Windows shows a SmartScreen warning on first install.

Windows gets two files: `32 Bit Galaxy Setup X.Y.Z.exe` (installs and auto-updates) and `32 Bit Galaxy-Portable-X.Y.Z.exe` (runs without installing, but does not auto-update). The app asks for the high-performance graphics card and turns off background throttling.
