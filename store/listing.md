# Chrome Web Store listing

Copy these into the developer dashboard. Name and short description come from `extension/_locales`.

**Category:** Tools

## Description (English)

> Obenauf (German for "on top") takes the video out of the web page and shows it in a small window that stays above all your other windows. Move it, resize it, and get on with something else.
>
> How it works:
> • Click the icon or press Alt+P: the video pops out and keeps playing.
> • Click again: it goes back to the page.
>
> If a page has several videos, Obenauf picks the largest one that is playing. Embedded players work too.
>
> Obenauf shows no ads, needs no account and collects no data. It only runs on a page when you click.
>
> Good to know: Chrome doesn't allow extensions on its own pages or in the Chrome Web Store. A few websites may still prevent videos from popping out.

## Description (German)

> Obenauf holt das Video aus der Webseite und zeigt es in einem kleinen Fenster, das über allen anderen Fenstern bleibt. Du kannst es verschieben und in der Größe ändern, während du nebenher etwas anderes machst.
>
> So geht's:
> • Klick auf das Icon oder drücke Alt+P: Das Video springt heraus und läuft weiter.
> • Noch ein Klick: Es kehrt auf die Seite zurück.
>
> Sind mehrere Videos auf der Seite, nimmt Obenauf das größte, das gerade läuft. Eingebettete Player funktionieren auch.
>
> Obenauf zeigt keine Werbung, braucht kein Konto und sammelt keine Daten. Die Extension wird auf einer Seite erst aktiv, wenn du klickst.
>
> Gut zu wissen: Auf Chrome-eigenen Seiten und im Chrome Web Store erlaubt Chrome keine Erweiterungen. Einzelne Webseiten können das Auspoppen trotzdem verhindern.

## Images

| Field | English | German |
|---|---|---|
| Store icon | `extension/icons/128.png` | same |
| Screenshots (1280×800) | `screenshot-1-en.png`, `screenshot-2-en.png` | `screenshot-1-de.png`, `screenshot-2-de.png` |
| Small promo tile | `promo-small-440x280-en.png` | `promo-small-440x280-de.png` |
| Marquee promo tile (optional) | `promo-marquee-1400x560-en.png` | `promo-marquee-1400x560-de.png` |

The images are illustrations, not captures of a real screen. The icon sources are in `source/`.

## Privacy tab

**Single purpose**

> Pops the video on the current page out into Chrome's always-on-top picture-in-picture window, and brings it back.

**Justification: scripting**

> When the user clicks the icon or presses the shortcut, the extension injects a small bundled script into the current tab. The script finds the video element and calls requestPictureInPicture() on it.

**Justification: host permissions**

> Users watch videos on any website, so the extension cannot list hosts in advance. activeTab is not sufficient: many players are embedded in cross-origin iframes, and the picture-in-picture request must be made inside that iframe. The script runs only after a user action. No page content is stored or transmitted.

**Remote code:** No, I am not using remote code.

**Data usage:** Tick none of the data types and certify the three disclosures.

**Privacy policy URL:** https://github.com/t11z/obenauf/blob/main/PRIVACY.md
