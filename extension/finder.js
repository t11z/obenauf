// Injected into every frame on click. Finds videos, rates them, and returns the result.
(() => {
  function collectVideos(root, videos = []) {
    for (const element of root.querySelectorAll("*")) {
      if (element instanceof HTMLVideoElement) videos.push(element);
      else if (element instanceof HTMLElement) {
        // Many players hide their video in a shadow root, sometimes a closed one.
        const shadow = chrome.dom.openOrClosedShadowRoot(element);
        if (shadow) collectVideos(shadow, videos);
      }
    }
    return videos;
  }

  // Large, visible, playing and audible wins. This keeps ads and previews behind the main video.
  function rate(video) {
    const hasSource = video.readyState > 0 || video.currentSrc || video.srcObject;
    const audioOnly = video.readyState > 0 && video.videoWidth === 0;
    const broken = video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE;
    if (!hasSource || audioOnly || broken) return 0;

    const playing = !video.paused && !video.ended;
    const box = video.getBoundingClientRect();
    const area = box.width * box.height;
    if (!area) return playing ? 1 : 0;

    const width = Math.min(box.right, innerWidth) - Math.max(box.left, 0);
    const height = Math.min(box.bottom, innerHeight) - Math.max(box.top, 0);
    const visible = (Math.max(width, 0) * Math.max(height, 0)) / area;

    let score = area * (0.25 + 0.75 * visible);
    if (playing) score *= 4;
    if (playing && !video.muted && video.volume > 0) score *= 2;
    return score;
  }

  const ranked = collectVideos(document)
    .map((video) => ({ video, score: rate(video) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  function metadata(video) {
    if (video.readyState > 0) return Promise.resolve();
    return new Promise((resolve, reject) => {
      video.addEventListener("loadedmetadata", resolve, { once: true });
      video.addEventListener("error", reject, { once: true });
      setTimeout(reject, 3000);
    });
  }

  async function open() {
    for (const { video } of ranked) {
      const wasPaused = video.paused;
      try {
        video.disablePictureInPicture = false;
        // Also starts loading for players that only load on play.
        if (wasPaused) video.play().catch(() => {});
        await metadata(video);
        // The player may have set the block again while loading.
        video.disablePictureInPicture = false;
        await video.requestPictureInPicture();
        return true;
      } catch {
        if (wasPaused) video.pause();
      }
    }
    return false;
  }

  async function close() {
    await document.exitPictureInPicture();
    return true;
  }

  globalThis.__obenauf = { open, close };

  return {
    active: Boolean(document.pictureInPictureElement),
    score: ranked[0]?.score ?? 0,
  };
})();
