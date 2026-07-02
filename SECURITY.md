# Security Policy

## Scope

This is a small, single-purpose Chrome extension with no backend, no network calls, and no data collection (see [PRIVACY.md](PRIVACY.md)). The realistic attack surface is limited to:

- The `content-script.js` injected into netflix.com pages.
- The `popup.js` logic, including the `chrome.scripting.executeScript` fallback that runs on whatever tab is active when the button is clicked.
- `manifest.json` permission scope.

## Reporting a vulnerability

If you find a security issue (e.g., a way for a malicious page to abuse the extension's messaging, a permission that's broader than it needs to be, or any code-injection vector):

1. Open a GitHub Issue on this repository describing the issue. Since the extension handles no sensitive data and has no backend, there is no private disclosure channel needed for most findings — but if you believe a report needs to stay private until fixed, mention that in the issue title and a maintainer will follow up for a private channel.
2. Include: the file/line, what you can make happen, and a suggested fix if you have one.

## What's considered in-scope

- Privilege escalation beyond what `activeTab`/`scripting`/`host_permissions` (netflix.com only) should allow.
- Any code path that reads, stores, or transmits page/user data (the extension is designed to do none of this — a finding that it does would be critical).
- XSS or DOM-injection vectors in `popup.html`/`popup.js`.
- Supply-chain issues (the extension intentionally has zero external dependencies and loads no remote code — a finding that it does would be critical).

## What's out of scope

- Netflix's own site behavior or DRM.
- Browser-level Picture-in-Picture bugs (report those to the Chromium project).

## Security design principles this project follows

- **Minimal permissions**: only `activeTab`, `scripting`, and a single scoped `host_permissions` entry for `netflix.com`. No `<all_urls>`, no broad host access.
- **No remote code execution**: `chrome.scripting.executeScript` is always called with a function reference, never a string — Manifest V3 disallows remote/`eval`-based code anyway.
- **No dependencies**: pure vanilla HTML/CSS/JS, no npm packages, no CDN scripts, nothing to compromise via a supply-chain attack.
- **No data leaves the device**: no `fetch`/`XHR`/analytics/telemetry anywhere in the codebase.
