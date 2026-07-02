# Privacy Policy

**Effective date:** 2026-07-02
**Extension:** Picture-in-Picture Enabler for Netflix

## Summary

This extension collects, stores, and transmits **no data whatsoever**. There is no analytics, no telemetry, no remote server, and no third party involved anywhere in this extension.

## What the extension does

When you click the extension's toolbar icon and press the "Enable Picture-in-Picture" button, the extension:

1. Looks at the currently active browser tab only.
2. If that tab is netflix.com, sends a message to a script already running on that page to remove a video restriction and open a Picture-in-Picture window.
3. If that tab is any other site, briefly runs a small script on that tab (only in direct response to your click) to do the same thing.

On netflix.com specifically, a small script also runs automatically in the background of that tab (not on any other site) to keep the restriction removed as you navigate between titles/episodes, so you don't have to click the button after every episode change.

## What data is accessed

- The extension reads the DOM (the `<video>` element and its attributes) of the active tab, only to remove the `disablePictureInPicture` restriction and request Picture-in-Picture.
- The extension does not read, log, store, or transmit page content, browsing history, cookies, credentials, personal information, or any other data.

## What data is collected or transmitted

**None.** The extension makes no network requests of its own, has no backend server, uses no analytics or crash-reporting SDK, and stores no data in `chrome.storage`, cookies, or elsewhere. Everything the extension does happens locally, inside your browser, and nothing leaves your device.

## Permissions used and why

| Permission | Why it's needed |
|---|---|
| `activeTab` | Lets the extension act on the tab you're currently viewing, only when you click the extension's button — no standing access to any site. |
| `scripting` | Lets the extension run its one-shot unlock script on the active tab after you click the button. |
| Host permission for `netflix.com` | Needed so the fix can keep itself active automatically as you browse between Netflix titles/episodes, without requiring a click every time. |

No other permissions are requested. The extension cannot see, and does not request access to, any tab you haven't actively clicked the button on (aside from netflix.com, which needs the standing permission described above to work automatically).

## Third parties

None. This extension does not integrate with, send data to, or receive data from any third-party service, ad network, or analytics provider.

## Open source

This extension's full source code is public. You (or anyone) can read exactly what it does at the project repository — nothing here is opaque or obfuscated.

## Changes to this policy

If this policy ever changes (e.g., a future version adds a feature that touches data), this file will be updated and the extension's version bumped accordingly. Given the extension's single, narrow purpose, no such change is currently planned.

## Contact

Questions about this policy or the extension's behavior can be raised via the project's GitHub Issues page.
