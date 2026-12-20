// A click on the icon (or Alt+P) pops out the best video in the tab, or brings it back.
chrome.action.onClicked.addListener(async (tab) => {
  let frames;
  try {
    // finder.js runs in every frame, because embedded players live in iframes.
    frames = await chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },
      files: ["finder.js"],
      injectImmediately: true, // don't wait for slow ad or tracker frames
    });
  } catch {
    return hint(tab.id, "blocked"); // chrome:// pages, Chrome Web Store, ...
  }

  const found = frames.filter((frame) => frame.result);

  const active = found.find((frame) => frame.result.active);
  if (active) {
    await runInFrame(tab.id, active.frameId, () => globalThis.__obenauf.close());
    return;
  }

  const candidates = found
    .filter((frame) => frame.result.score > 0)
    .sort((a, b) => b.result.score - a.result.score);

  for (const frame of candidates) {
    if (await runInFrame(tab.id, frame.frameId, () => globalThis.__obenauf.open())) return;
  }
  hint(tab.id, candidates.length ? "failed" : "noVideo");
});

async function runInFrame(tabId, frameId, func) {
  try {
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId, frameIds: [frameId] },
      func,
      injectImmediately: true,
    });
    return injection?.result;
  } catch {
    return false; // the frame was removed in the meantime
  }
}

// Short feedback on the icon instead of a dialog.
async function hint(tabId, message) {
  try {
    await chrome.action.setBadgeBackgroundColor({ tabId, color: "#1b1f3b" });
    await chrome.action.setBadgeText({ tabId, text: "–" });
    await chrome.action.setTitle({ tabId, title: chrome.i18n.getMessage(message) });
    await new Promise((resolve) => setTimeout(resolve, 3000));
    await chrome.action.setBadgeText({ tabId, text: "" });
    await chrome.action.setTitle({ tabId, title: chrome.i18n.getMessage("action") });
  } catch {
    // the tab was closed
  }
}
