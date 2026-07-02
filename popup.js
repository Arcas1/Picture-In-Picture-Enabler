const button = document.getElementById('enable-btn');
const status = document.getElementById('status');

const RESTRICTED_URL_PREFIXES = [
  'chrome://',
  'chrome-extension://',
  'edge://',
  'about:',
  'https://chrome.google.com/webstore',
  'https://chromewebstore.google.com',
];

function setStatus(message, kind) {
  status.textContent = message;
  status.className = kind ?? '';
}

function isNetflixUrl(url) {
  try {
    return new URL(url).hostname.endsWith('netflix.com');
  } catch {
    return false;
  }
}

function isRestrictedUrl(url) {
  return RESTRICTED_URL_PREFIXES.some((prefix) => url.startsWith(prefix));
}

// Runs inside the target page via chrome.scripting.executeScript for any
// non-Netflix site. Must be self-contained — it is serialized and injected,
// so it cannot reference anything from popup.js's scope. Duplicates the
// unlock logic in content-script.js by necessity (see CLAUDE.md).
async function enablePipInPage() {
  const video = document.querySelector('video');
  if (!video) return { ok: false, reason: 'no-video' };

  video.removeAttribute('disablePictureInPicture');
  video.disablePictureInPicture = false;

  if (document.pictureInPictureElement) return { ok: true };

  try {
    await video.requestPictureInPicture();
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: 'rejected', message: err.message };
  }
}

function describeResult(result) {
  if (result?.ok) return { message: 'Picture-in-Picture enabled!', kind: 'success' };
  if (result?.reason === 'no-video') return { message: 'No video found on this page.', kind: 'error' };
  return {
    message: 'Could not start Picture-in-Picture. Try pressing play on the video first, then try again.',
    kind: 'error',
  };
}

button.addEventListener('click', async () => {
  button.disabled = true;
  setStatus('Working…');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id || !tab.url) {
      setStatus('No active tab found.', 'error');
      return;
    }

    if (isRestrictedUrl(tab.url)) {
      setStatus("This page doesn't allow extensions to run.", 'error');
      return;
    }

    let result;
    if (isNetflixUrl(tab.url)) {
      try {
        result = await chrome.tabs.sendMessage(tab.id, { type: 'ENABLE_PIP' });
      } catch {
        setStatus('Netflix page not ready yet — reload the tab and try again.', 'error');
        return;
      }
    } else {
      const [injection] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: enablePipInPage,
      });
      result = injection?.result;
    }

    const { message, kind } = describeResult(result);
    setStatus(message, kind);
  } catch (err) {
    setStatus(`Unexpected error: ${err.message}`, 'error');
  } finally {
    button.disabled = false;
  }
});
