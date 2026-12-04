# sveltekit-preload-redeploy-handle-error

Minimal reproduction: after a redeploy, **hovering** a link in a tab that is still running the old build calls the client `handleError` hook for the failed chunk import. **Clicking** the same link reloads the page without calling `handleError`.

Versions: `@sveltejs/kit` 3.4.1, `@sveltejs/adapter-node`. Built from `npx sv create` (minimal template, JavaScript).

- `src/app.html` has `data-sveltekit-preload-data="hover"` on `<body>`.
- `src/hooks.client.js` logs each error with `console.error('handleError:', …)` and appends it to `<pre id="errors">`, so you can see it without devtools.
- `npm run redeploy` (`scripts/redeploy.js`) changes the text on `/other` so its node chunk gets a new hash, then rebuilds. adapter-node empties `build/` first, so the old chunk files are gone from disk.

## Steps

1. Build and start the server:

   ```bash
   npm ci && npm run build && node build
   ```

2. Open http://localhost:3000 and leave it open.
3. In another terminal, run `npm run redeploy`, then restart the server (Ctrl-C, then `node build`).
4. Hover over the link to `/other` without clicking. `handleError` logs `Failed to fetch dynamically imported module: …/_app/immutable/nodes/N.<old-hash>.js`.
5. Click the link. The page reloads without calling `handleError`.

## Expected behaviour

The hover in step 4 shouldn't call `handleError`. SvelteKit already handles a redeploy by reloading the page on navigation, as step 5 shows. A failed preload of a chunk that no longer exists is the same situation and shouldn't be reported as an error.
