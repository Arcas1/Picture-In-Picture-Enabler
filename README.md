# Picture-in-Picture Enabler for Netflix

Netflix blocks the browser's built-in Picture-in-Picture feature. This extension turns it back on — click a button, get a floating video window. No developer tools, no technical knowledge needed.

Works on Netflix, and as a bonus, also works as a one-click PiP enabler on most other video sites.

## Install (unpacked / developer mode)

Not on the Chrome Web Store — install it manually:

1. Download or clone this folder to your computer.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** (toggle, top right).
4. Click **Load unpacked**.
5. Select this folder (`pip-netflix-extension-chrome`).
6. The extension icon appears in your toolbar. Pin it for easy access (puzzle-piece icon → pin).

## How to use

1. Go to netflix.com and start playing something.
2. Click the extension's icon in your toolbar.
3. Click **Enable Picture-in-Picture**.
4. A small floating video window pops out — drag it anywhere, keep working in other tabs while it plays.

Changed episodes or started a new title? No need to click again — Netflix support keeps itself active for the whole tab. Just click the icon and button again whenever you want to pop the video out.

On other video sites, the same button works too — it looks for a video on the page and pops it out directly.

## If it doesn't work

- **"No video found on this page."** — make sure a video is actually loaded/visible, not just a thumbnail or preview.
- **"Could not start Picture-in-Picture..."** — press play on the video first, then click the button again. Some sites require the video to be actively playing.
- **"Netflix page not ready yet..."** — reload the Netflix tab once, then try again (this only happens right after installing or updating the extension).

![popup screenshot](docs/screenshots/screenshot-1-popup.png)

## Privacy

This extension does not collect, store, or transmit any data. It only reads/modifies the page you're actively viewing when you click the button, and only to enable Picture-in-Picture. Full policy: [PRIVACY.md](PRIVACY.md).

## Security

Minimal permissions, zero dependencies, no network calls. Details and vulnerability reporting: [SECURITY.md](SECURITY.md).

## Contributing

Issues and PRs welcome. This is a small, intentionally dependency-free vanilla JS project — see [CLAUDE.md](CLAUDE.md) for the architecture and conventions before making changes.

## License

[MIT](LICENSE)
