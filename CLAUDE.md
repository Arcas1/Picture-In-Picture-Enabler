# CLAUDE.md

Guidance for Claude Code (or any agent) working in this repo.

## What this is

Chrome extension (Manifest V3) that lets a non-technical user enable Picture-in-Picture on Netflix — and most other video sites — with one click. No DevTools, no console, no DOM knowledge required from the end user.

The underlying problem: Netflix sets `disablePictureInPicture` on its `<video>` element, which hides the browser's native PiP affordance and blocks `video.requestPictureInPicture()`. This extension strips that attribute and requests PiP for the user.

## Architecture

Vanilla JS, no build step, no framework, no bundler. This is a 5-file utility — adding tooling here would be over-engineering. Keep it that way unless the scope genuinely grows.

Two code paths feed one popup UI:

1. **Netflix — persistent content script** (`content-script.js`)
   Declared in `manifest.json` under `content_scripts`, matches `*://*.netflix.com/*`, auto-injected on every page load.
   - Strips `disablePictureInPicture` off every `<video>` immediately on inject, and keeps doing so via a `MutationObserver` — Netflix replaces the video element on episode/quality changes, so a one-shot fix doesn't hold.
   - Listens for a `{ type: 'ENABLE_PIP' }` runtime message from the popup, finds the current `<video>`, calls `.requestPictureInPicture()`, replies with `{ ok, reason?, message? }`.

2. **Any other site — on-demand via `activeTab`** (inline function in `popup.js`, `enablePipInPage`)
   No persistent injection, no broad host permission requested. On click, if the active tab isn't netflix.com, `chrome.scripting.executeScript` runs a one-shot self-contained function in that tab (justified by the `activeTab` permission's user-gesture grant) that does the same strip-and-request dance and returns a result object.

**Why the unlock logic is duplicated** (`content-script.js` vs. `enablePipInPage` in `popup.js`): they run in different execution contexts. The content script is a real file loaded into Netflix's isolated world; the popup's function is serialized and injected via `chrome.scripting.executeScript`, which requires a self-contained function with no outer-scope references. There's no bundler to share a module between them, so keep both in sync by hand if the unlock logic ever changes — don't try to `import` one from the other.

`popup.html`/`popup.js`/`popup.css` are the only UI. No background service worker — the popup has full extension privileges itself, so one isn't needed.

## Permissions rationale

- `activeTab` + `scripting`: lets the popup inject a one-shot script into *whatever tab is active* only when the user clicks the button — no standing access to arbitrary sites.
- `host_permissions: ["*://*.netflix.com/*"]`: the only persistent host permission, needed because the Netflix fix must auto-apply continuously (new videos load without a click). Keep this scoped to netflix.com; do not widen it to `<all_urls>` — that would both violate the activeTab-first design and complicate Chrome Web Store review.

If you're tempted to add a background service worker or broaden permissions, reconsider first — the current design deliberately avoids both.

## File map

| File | Purpose |
|---|---|
| `manifest.json` | MV3 manifest: permissions, content script registration, popup action, icons |
| `content-script.js` | Netflix-only persistent unlock + `ENABLE_PIP` message handler |
| `popup.html` | Single button + status line UI |
| `popup.js` | Click handler: branches Netflix (message content script) vs. other sites (`executeScript` fallback); renders plain-language status |
| `popup.css` | Minimal styling |
| `icons/icon{16,48,128}.png` | Placeholder PiP-glyph icons, generated with Pillow (see below) |

## Regenerating icons

Icons are placeholders generated programmatically, not hand-designed assets. To regenerate or restyle them, write a small Pillow script (see git history / scratchpad for the original `gen_icons.py`) that draws a rounded rect + inner "PiP corner" rectangle at 16/48/128px and saves to `icons/`. No external asset download, no ImageMagick dependency required — Pillow (`pip install pillow`) is enough.

## Testing approach

No automated test suite. This is DOM manipulation glue with essentially no business logic — mocking `chrome.*` APIs and a DOM well enough to unit test would add more code than it verifies. Manual QA checklist instead:

1. `chrome://extensions` → enable Developer mode → **Load unpacked** → select this folder.
2. On netflix.com, play a title, click the extension icon, click "Enable Picture-in-Picture" → verify a PiP window opens.
3. Switch episodes/titles on the same Netflix tab → verify PiP still works without reloading the extension (this proves the `MutationObserver` is re-applying the fix, not just a one-time DOM edit).
4. On a non-Netflix site with a `<video>` (e.g. a plain HTML5 video test page), click icon → button → verify PiP opens via the `activeTab`/`executeScript` fallback path.
5. On a page with no video → verify the popup shows "No video found on this page." instead of failing silently or throwing.
6. On a restricted page (`chrome://extensions` itself) → verify the popup shows the "doesn't allow extensions to run" message instead of erroring.

If real automated coverage becomes worth it later, Playwright can drive a loaded extension in a real Chromium instance (`launchPersistentContext` with `--load-extension`) — not built now, per YAGNI.

## Known limitations (deliberate, not oversights)

Beyond the `disablePictureInPicture` attribute/property, PiP can be blocked by:

- **`Permissions-Policy: picture-in-picture=()` response header** — a browser-level block, not fixable by DOM script. Would require `declarativeNetRequest` to strip the header before the page loads, plus a forced tab reload after stripping. Decided against: adds a new permission + worse UX (reload step) to cover sites other than Netflix, which doesn't use this mechanism. Revisit only if a specific target site needs it.
- **Cross-origin iframe embeds missing `allow="picture-in-picture"`** — not fixable at all from a content script; cross-origin iframe internals are inaccessible regardless of extension permissions. Not relevant to Netflix (same-origin player).
- **Active JS eviction** (site listens for `enterpictureinpicture` and calls `exitPictureInPicture()` to force it closed) — adversarial and rare; not handled.

## Conventions

- No `console.log` left in shipped code — user-facing errors go through the popup's status line, not devtools.
- Keep functions small and each file under ~100 lines; this project should stay easy to read end-to-end in one sitting.
- Don't add a build step, TypeScript, or a framework unless the feature set genuinely outgrows plain JS — it currently doesn't.
