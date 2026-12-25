# Lux is the Way

Static site for Lucas Goellner's channel and writing. Plain HTML, CSS, and JavaScript, with every page in the repo root. GitHub Pages publishes the `main` branch at [lucas7640.github.io/Personal-Website](https://lucas7640.github.io/Personal-Website/).

The channel is [Lux is the Way](https://www.youtube.com/@LuxistheWay).

## Pages

- `index.html` — Home. The latest video, three wings (Videos, Essays, Images) with links to each subject, and two pieces that are not filed under a subject: Welcome to the Channel and Reading army CQ journal.
- `videos.html` — Channel videos, split into Physics, Metaphysics, and Sci-Fi. Jump links sit under the page title.
- `scripts.html` — Essay index. The nav label is Essays. Same three subjects, as its own list.
- Essay pages — one HTML file per essay, flat in the root: `universe-timeline.html`, `fact-vs-truth.html`, `human-consciousness-bubbles.html`, `wake-up-dead-man.html`, `dune-wilderness-survival.html`, `duncan-mentats.html`, `howler-special-forces.html`, `pauls-prescience.html`, `miles-teg-golden-path.html`, `the-game-of-the-institute.html`, `gom-jabbar.html`, `butlerian-jihad.html`.
- `art.html` — Drawings.
- `about.html` — About.
- `style.css` and `main.js` — shared theme (Cormorant Garamond, Inter) and behavior. The default look is Arrakeen sand and gold. A fixed control in the top-right switches to Red Rising (gold on deep blue-black, with a starfield). The choice is saved in `localStorage` under `lux-theme`.

Welcome to the Channel (`ZS5-t6KDy9c`) and Reading army CQ journal (`TEyVzdoxkPY`) live on the home page and are not filed under a subject.

## Videos and essays are separate

A video does not need an essay, and an essay does not need a video. Show a companion link only when both pieces exist.

Paired today:

| Essay | Video |
|---|---|
| Universe Timeline | Simple Science Timeline of The Universe |
| Fact vs Truth | Fact vs Truth |
| Dune's Wilderness Survival Tactics | Dune's Wilderness Survival Tactics |
| Duncan's New Abilities and Dune Philosophy | Duncan's New Abilities and Mentat Philosophy |
| The Game of the Institute | The Institute of the Golds |
| Gom Jabbar | Gom Jabbar and Human Agency |
| Butlerian Jihad | Butlerian Jihad and the AI Revolution |
| Human Consciousness Bubbles | Human Consciousness Bubbles |
| Howler Special Forces | The Howlers |
| Paul's Prescience | Paul's Prescience |
| Miles Teg: An Evolution of the Golden Path | Miles Teg: Evolution of the Golden Path |

Wake Up Dead Man’s Perfect Reality Depiction has no video. Digital Time Machines, Fate Free Will and Quantum Physics, and Reading army CQ journal have no essay. Morning Star Debrief, Golden Son Debrief, and New to Red Rising Rant stay off the site on purpose. The essays page can be filtered with All, Physics, Metaphysics, and Sci-Fi. A subject with no essays shows an empty line. Paired essay pages embed the video at the bottom.

## Add a video

In `videos.html`, copy a `.video-card` into the right subject's `.video-grid`. Set `data-yt`, the `i.ytimg.com` thumbnail, and the title to the YouTube video. Use `maxresdefault.jpg` for the thumbnail, or `hqdefault.jpg` if YouTube has no large one (Human Consciousness Bubbles does not). Add a "Read the essay" link only when an essay page exists.

Click-to-play uses `div.video-embed[data-yt=ID]`. `main.js` swaps the thumbnail for a `youtube-nocookie` iframe. Opened from disk (`file://`), the thumbnail link goes to YouTube instead, because YouTube refuses embeds without a referrer.

## Add an essay

Add `your-essay.html` in the repo root, matching an existing essay page. Then copy an `.essay-row` into the right subject in `scripts.html`. Add a "Watch the video" link only when a public companion video exists, and point that link at the video, not at `videos.html`.

Each essay ends with a `.essay-next` link to the next one in `scripts.html` order, and the last links back to the first. When you add an essay, set its link and update the one before it.

The tags above the stylesheet link set the tab icon and the share preview. Give each page its own `og:title`, `og:description` and `og:url`. Essays with a video use its thumbnail as `og:image`; every other page uses `share-card.jpg`.

Shared classes: `.section`, `.section__head`, `.video-grid`, `.video-card`, `.essays`, `.essay-row`, `.tag`.
