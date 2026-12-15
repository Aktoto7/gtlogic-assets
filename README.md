# gtlogic-assets

Hosted files for the gtlogic website (Webflow). Served through jsDelivr:

`https://cdn.jsdelivr.net/gh/Aktoto7/gtlogic-assets@<tag>/<path>`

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
<script src="https://cdn.jsdelivr.net/gh/Aktoto7/gtlogic-assets@v1.0.0/interview/loader.js" defer></script>
```

To update the game: replace the files, commit, push a new tag (e.g. `v1.0.1`) and change the tag in the Webflow embed. Tagged URLs never change, so visitors always get a matching set.
