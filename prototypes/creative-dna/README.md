# Creative DNA desktop prototype

Open `index.html` directly in a desktop browser. Click **Choose a file** to load the included fictional example. The illustrated clip is silent. All decisions live in memory and a reload resets them.

Open `layouts.html` to compare eight planning layouts. Click a layout or press **1–8**. Switching layouts preserves the current section and your picks. Escape returns to the overview.

1. Pick a destination, load the example and review Footage prep. Open script cleanup to adjust a cut word by word.
2. Compare the fixed A-roll with the original, then choose **Plan my cut** or build directly.
3. Preview the cleaned A-roll and existing clips from other sources. Proposed edits stay still until you build the video. The latest pick goes into the working cut. Earlier picks remain available to swap in during Review.
4. Build to watch the animated result, review by section, try hook variations and simulate scheduling. No footage is uploaded and no posts are sent. Agent responses, asset search and scheduling use local examples.

The Asset Scout demo uses two local recordings made with [tldraw](https://www.tldraw.com/). The creator fixtures in the team ZIP include six web recordings each. No live search or paid service is called.

## Edit the prototype

- `app.js` contains the flow and shared components. Start with `plan()`, `preview()`, `sectionPicker()` and `toggleChoice()`.
- `sample.js` provides the fixture, timing, media paths and reference library. Replace individual stills in `assets/` or change the mapping.
- `styles/` contains the shared styles. `story.css` controls the planning cards and desktop sizing.
- `layouts.html` loads `lab.js`, the four `lab-pair-*.js` files and `lab-start.js`. Layout styles are in `styles/lab.css`.
- `icons.js` contains the Phosphor SVG paths. See `PHOSPHOR-LICENSE.txt`.

No build, package install or server is required. The pages share classic browser scripts to support local file URLs.

## Optional local examples

For the team examples, copy the `local/` folder and the `local-*.html` entry pages from the team ZIP into this directory. Open any local entry page to use its fixture with the same source. Those files are ignored by Git. Keep creator footage, scripts and bundled fonts out of commits.
