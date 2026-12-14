# Lux is the Way

Static site for Lucas Goellner's channel and writing. Plain HTML, CSS, and JavaScript, with every page in the repo root. GitHub Pages publishes the `main` branch at [lucas7640.github.io/Personal-Website](https://lucas7640.github.io/Personal-Website/).

The channel is [Lux is the Way](https://www.youtube.com/@LuxistheWay).

## Pages

- `index.html` — Home. Three wings (Videos, Essays, Drawings), three subjects (Physics, Metaphysics, Sci-Fi), the latest video, and Welcome to the Channel.
- `videos.html` — Channel videos, split into Physics, Metaphysics, and Sci-Fi. Jump links sit under the page title.
- `scripts.html` — Essay index. The nav label is Essays. Same three subjects, as its own list.
- Essay pages — one HTML file per essay, flat in the root: `universe-timeline.html`, `fact-vs-truth.html`, `human-consciousness-bubbles.html`, `dune-wilderness-survival.html`, `duncan-mentats.html`, `the-game-of-the-institute.html`, `gom-jabbar.html`, `butlerian-jihad.html`.
- `art.html` — Drawings.
- `about.html` — About.
- `style.css` and `main.js` — shared Arrakeen theme (Cormorant Garamond, Inter, sand and gold) and behavior.

Welcome to the Channel (`ZS5-t6KDy9c`) is the short intro. It lives on the home page and is not filed under a subject.

## Videos and essays are separate

A video does not need an essay, and an essay does not need a video. Show a companion link only when both pieces exist.

Paired today:

| Essay | Video |
|---|---|
| Universe Timeline | Simple Science Timeline of The Universe |
| Fact vs Truth | Fact vs Truth |
| Dune Wilderness Survival | Dune's Wilderness Survival Tactics |
| Duncan Mentats | Duncan's New Abilities and Mentat Philosophy |
| The Game of the Institute | The Institute of the Golds |
| Gom Jabbar | Gom Jabbar and Human Agency |
| Butlerian Jihad | Butlerian Jihad and the AI Revolution |

Human Consciousness Bubbles is an essay with no public video. Digital Time Machines, Fate Free Will and Quantum Physics, The Howlers, Golden Son Debrief, Miles Teg, and New to Red Rising are videos with no essay.

## Add a video

In `videos.html`, copy a `.video-card` into the right subject's `.video-grid`. Set `data-yt`, the `i.ytimg.com` thumbnail, and the title to the YouTube video. Add a "Read the essay" link only when an essay page exists.

Click-to-play uses `div.video-embed[data-yt=ID]`. `main.js` swaps the thumbnail for a `youtube-nocookie` iframe. Opened from disk (`file://`), the thumbnail link goes to YouTube instead, because YouTube refuses embeds without a referrer.

## Add an essay

Add `your-essay.html` in the repo root, matching an existing essay page. Then copy an `.essay-row` into the right subject in `scripts.html`. Add a "Watch the video" link only when a public companion video exists, and point that link at the video, not at `videos.html`.

Shared classes: `.section`, `.section__head`, `.video-grid`, `.video-card`, `.essays`, `.essay-row`, `.tag`.
