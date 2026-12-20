<img src="extension/icons/128.png" width="96" alt="">

# Obenauf

A Chrome extension that pops the video out of a web page into a small window that stays on top of everything else. *Obenauf* is German for "on top".

No ads, no account, no tracking, no popups.

![A video playing in a small window in front of a notes document](store/screenshot-1-en.png)

## Install

1. Download `obenauf-<version>.zip` from the [latest release](https://github.com/t11z/obenauf/releases/latest) and unzip it.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the unzipped folder.

Requires Chrome 102 or later.

## Use

- Click the icon or press <kbd>Alt</kbd>+<kbd>P</kbd> to pop the video out. A paused video starts playing.
- Do the same again to bring it back.

You can change the shortcut at `chrome://extensions/shortcuts`. If nothing can be popped out, the icon shows a "–" for three seconds and its tooltip says why.

## How it works

On click, [`background.js`](extension/background.js) injects [`finder.js`](extension/finder.js) into every frame of the tab. Each frame looks for videos, including inside shadow roots, and rates them by size, visibility and whether they are playing with sound. The best one goes into Chrome's built-in picture-in-picture window. If it refuses, the next one gets a try.

### Permissions

| Permission | Why |
|---|---|
| `scripting` | Runs the finder script when you click. |
| Access to all websites | Many players sit in iframes from another domain. `activeTab` does not reach those. |

Nothing runs on a page until you click. See the [privacy policy](PRIVACY.md).

### Limitations

- Chrome blocks extensions on its own pages and in the Chrome Web Store.
- Sites that keep re-applying `disablePictureInPicture` can still prevent a pop-out.
- Players that draw to a canvas instead of using a `<video>` element are not supported.

## Development

There is no build step and there are no dependencies. Load the `extension` folder as an unpacked extension and click reload after a change.

Texts are in `extension/_locales` (English and German). Store texts and images are in [`store`](store/listing.md).

### Releases

Releases are automated with [release-please](https://github.com/googleapis/release-please), so commit messages must follow [Conventional Commits](https://www.conventionalcommits.org): `fix:` for a patch, `feat:` for a minor version, `feat!:` for a breaking change.

release-please keeps a release pull request open. Merging it updates the changelog and the version in `manifest.json`, tags the release and attaches the ZIP. Uploading the ZIP to the Chrome Web Store is a manual step.

## License

[MIT](LICENSE)
