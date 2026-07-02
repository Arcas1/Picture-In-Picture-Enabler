// Runs automatically on every netflix.com page (see manifest.json content_scripts).
// Netflix sets disablePictureInPicture on its <video> tag and swaps the element
// out on episode/quality changes, so a one-shot fix isn't enough — the
// MutationObserver keeps re-applying it for as long as the tab is open.

function unlockVideo(video) {
  video.removeAttribute('disablePictureInPicture');
  video.disablePictureInPicture = false;
}

function unlockAllVideos() {
  document.querySelectorAll('video').forEach(unlockVideo);
}

unlockAllVideos();

// childList/subtree catches Netflix swapping the <video> element out entirely;
// attributes/attributeFilter catches Netflix re-setting disablePictureInPicture
// on the *same* element (the IDL property reflects to the content attribute,
// so a plain `video.disablePictureInPicture = true` triggers this too).
const observer = new MutationObserver(() => unlockAllVideos());
observer.observe(document.documentElement, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['disablePictureInPicture'],
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message?.type !== 'ENABLE_PIP') return;

  const video = document.querySelector('video');
  if (!video) {
    sendResponse({ ok: false, reason: 'no-video' });
    return;
  }

  unlockVideo(video);

  if (document.pictureInPictureElement) {
    sendResponse({ ok: true });
    return;
  }

  video
    .requestPictureInPicture()
    .then(() => sendResponse({ ok: true }))
    .catch((err) => sendResponse({ ok: false, reason: 'rejected', message: err.message }));

  return true; // keep the message channel open for the async response above
});
