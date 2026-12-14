# Stage 7 — Cricket deployment and installer

## Implemented

- The hosted launcher supports one-click installation of the game and a separately configured runtime ZIP. The browser stores the compatible, authorized `cricket07.js` and WASM pair in OPFS. The service worker serves versioned URLs after checking owner or guest access. Manual runtime import remains available. The Vercel build contains app source and launcher assets.
- The hosted gateway uses Vercel Marketplace Upstash credentials or a complete manual Upstash pair. Both Backyard Connect modes are available after normal deployment setup. Connect Backyards discovers the host from the Smart Room Code, and the SDK binds the guest credential to the joining origin. Optional TURN settings remain available.
- The Cricket backend checks the owner or guest session before asking the private signer for its configured archive ID. The browser downloads the archive directly from Tigris without sending the deployment token.
- Vercel production forks default to the shared signer and both archive IDs. The signer verifies each Vercel production identity and can grant access automatically to the archive IDs selected by the operator. Manual project grants, blocks, tokens, and custom signers remain supported.
- **Download Game** is the game installation action. It streams the response to temporary OPFS storage, reports progress, supports cancellation and retry, and checks the size and SHA-256 before extraction. Extraction validates paths and declared sizes and preserves the previous install until the replacement is complete.

## Verification

- The owner reported **Download verified** from the deployed signer and private Tigris bucket before app integration.
- All 17 Cricket and 13 signer tests passed. They cover the fork defaults, Marketplace Redis, authorized player sessions, automatic access for two simulated Vercel accounts, restricted archives, rejected JWTs, project blocks, shared quotas, invitation-only Federation, and lockstep. The Cricket tests verify preflight for an unconfigured HTTPS peer and reject a guest credential used from a different origin.
- The Chromium launcher regression passed for owner authentication, owner and invited guest downloads, readiness, Connect Backyards on two origins, settings, and logout.
- Chromium installed the owner's exact Cricket 07 Lite ZIP and the authorized local JavaScript and WASM pair through the download button using a local signer fixture. Solo rendered using service worker responses.
- A cross-origin browser fixture passed automatic game and runtime downloads, cancellation and retry, checksum rejection, ZIP traversal rejection, invalid runtime archive rejection, runtime-only retry, and OPFS reuse on reload.
- Real local Rooms and Federation matches both advanced past frame 180 and exchanged matching hashes at frames 60 and 120 with zero desyncs. Federation joined across two independent local sites using the Smart Room Code alone. Local Solo also rendered and produced audio in the existing filesystem-runtime mode.
- The project owner reported playing Connect Backyards between two separate production Vercel forks and testing Shared Backyard on the hosted app.
- A fresh local production build emitted the 11 expected web files. The tracked-file check found no game archives, game or runtime binaries, or private environment files.

The production TURN path across separate networks and a first-time invited-guest download on the live site remain to be verified.

## Run the browser checks

```powershell
pnpm.cmd test
pnpm.cmd build
node tests/installer.browser.mjs <path-to-local-playwright-package>
```

For the real ZIP and runtime check, set `CRICKET_TEST_GAME_ZIP` and `CRICKET_TEST_RUNTIME_DIR` to compatible, authorized local files before running the installer test. The existing `tests/launcher.browser.mjs` also supports local real-game testing with `CRICKET_TEST_GAME_DIR` and `CRICKET_TEST_RUNTIME_DIR`.

## Release checks remaining

1. Play across separate networks and verify a production TURN relay. Check that a disconnect ends the match or lets the players recover without losing synchronization.
2. In a fresh browser profile, join as a Shared Backyard guest. Select **Download Game**, verify both archives install from Tigris, and confirm the browser reuses the installation after reloading and rejoining. [Hosted download instructions](../../README.md#download-the-game)
3. Record the remaining verification results and close out the [Stage 7 roadmap](../../cricket_context.md#stage-7-sequence).
