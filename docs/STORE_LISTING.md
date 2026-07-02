# Chrome Web Store Listing — Copy-Paste Reference

Everything below is ready to paste directly into the [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole).

## Single purpose statement (required field)

> Enables the browser's native Picture-in-Picture mode for Netflix (and other video sites) by removing the page's restriction on it, so users can pop a video out into a floating window with one click.

## Short description (max 132 characters)

> One-click Picture-in-Picture for Netflix — no console, no DevTools. Works on most other video sites too.

(103 characters — fits with room to spare.)

## Detailed description

```
Netflix disables the browser's built-in Picture-in-Picture (PiP) feature on its video player. This extension turns it back on with a single click — no developer tools, no browser console, no technical knowledge required.

HOW IT WORKS
1. Open Netflix and start playing a title.
2. Click the extension icon in your toolbar.
3. Click "Enable Picture-in-Picture."
4. A floating video window pops out that you can move anywhere and keep watching while you work in other tabs or apps.

Once enabled on a Netflix tab, it stays enabled as you switch episodes or titles — no need to click again for every new video.

As a bonus, the same button also works as a general-purpose PiP enabler on most other video sites that block the feature.

PRIVACY
This extension collects no data. It makes no network requests, has no analytics, and no backend server. Everything happens locally in your browser. Full privacy policy: see PRIVACY.md in the source repository.

PERMISSIONS
- activeTab / scripting: lets the extension act on the tab you're viewing, only when you click the button.
- Host permission for netflix.com: needed so the fix keeps itself active automatically as you browse between Netflix titles, without re-clicking every time.

OPEN SOURCE
Full source code is public — see exactly what it does, no obfuscation, no hidden behavior.
```

## Category

Productivity (alternative: Tools)

## Language

English

## Permissions justification (per-permission fields in the dashboard)

| Permission | Justification text |
|---|---|
| `activeTab` | "Used only to run the extension's unlock action on the tab the user is currently viewing, triggered exclusively by an explicit click on the extension's popup button. No access to any tab until the user acts." |
| `scripting` | "Used to inject a small, self-contained function into the active tab (via activeTab, on click only) that removes the disablePictureInPicture restriction and requests Picture-in-Picture on the page's video element." |
| Host permission: `*://*.netflix.com/*` | "Netflix swaps its video element when switching episodes/titles, so a one-time fix isn't enough. This persistent, single-domain permission lets a content script keep the Picture-in-Picture restriction removed automatically as the user navigates within Netflix, without requiring them to click the extension again for every new video." |

## Privacy policy URL

Host `PRIVACY.md` at a public URL before submitting — either:
- GitHub Pages: `https://<username>.github.io/pip-netflix-extension-chrome/PRIVACY.md` (needs Pages enabled on the repo), or
- Direct GitHub blob URL: `https://github.com/<username>/pip-netflix-extension-chrome/blob/main/PRIVACY.md` (Chrome Web Store accepts this).

## Assets checklist

- [x] Icon 128×128 — `icons/icon128.png`
- [ ] Screenshot(s), 1280×800 or 640×400, 1–5 images — see `docs/screenshots/`
- [ ] Small promo tile, 440×280 — see `docs/screenshots/`
- [ ] Marquee 1400×560 (optional) — not created, optional field

## Packaging

From the repo root:

```bash
zip -r pip-netflix-extension.zip . \
  -x ".git/*" ".remember/*" "docs/*" "*.md" ".gitignore" \
  -x ".github/*"
```

Upload `pip-netflix-extension.zip` in the dashboard's "Package" step. Confirm the zip's root contains `manifest.json` directly (not nested inside a subfolder).
