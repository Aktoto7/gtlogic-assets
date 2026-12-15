# gtlogic-assets

Hosted files for the gtlogic website (Webflow). Served through jsDelivr:

`https://cdn.jsdelivr.net/gh/Aktoto7/gtlogic-assets@<commit>/<path>` (pin to a commit ID so a link never changes)

## interview/ — "The Interview", the playable GT office (Careers page)

| File | What it is |
| --- | --- |
| `loader.js` | Mounts the game into `.gtg#hero`: intro card first, then loads the engine when the section nears the screen |
| `interview.css` | The game's styles (scoped to `.gtg`) |
| `gtgame.js` | The game engine (Three.js), exposes `window.GTGame` |
| `room-pack.js` | Office textures |
| `models-pack.js` | Characters, dog, plant |
| `assets/intro.mp4`, `assets/poster.webp` | Intro card video and poster |
| `assets/view.jpg` | The view through the office windows |

Webflow embed (Careers page, between Open roles and Our perks):

```html
<div class="p16"><div class="gtg" id="hero" aria-label="The Interview: meet the GT team in a playable 3D office"></div></div>
<script src="https://cdn.jsdelivr.net/gh/Aktoto7/gtlogic-assets@<commit>/interview/loader.js" defer></script>
```

To update the game: replace the files, commit and push, then put the new commit ID in the Webflow embed. Links pinned to a commit never change, so visitors always get a matching set of files. (A tag such as `@v1.1.0` works too, if you create one on GitHub.)
