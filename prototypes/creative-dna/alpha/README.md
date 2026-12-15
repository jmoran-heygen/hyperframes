# Creative DNA session alpha

Version 0.1.0-alpha.2. The desktop alpha loads a saved Creative DNA snapshot and opens on an empty upload screen. Choosing or dropping a file loads the included sample. No file chooser opens, no footage is transferred, and no posts are sent. Processing, chat replies, and scheduling are simulated.

## Rehearse locally

Use Node 20 or newer and a current desktop browser. The launcher has no package dependencies. If working from a Git checkout, run `git lfs pull --include="prototypes/creative-dna/alpha/site/session.hfa"` from the repository root. The private rehearsal folder already contains the full file. Keep the folder private because it includes a separate key in `private/`.

From the rehearsal folder, run `node session.mjs`. In a source checkout, use `node session.mjs /path/to/session.key` to supply the matching key from outside the repository. Open the printed loopback link in a browser on the same computer. Stop the server with Ctrl+C. Keep this link private. It only works while the process runs.

For a coding agent running on the same computer, open the private rehearsal folder and paste this prompt.

> Run `node session.mjs` here and leave it running. Reply with “Upload your footage” as a clickable link using the full URL it prints, including the part after #.

Select **Choose a file** to begin. Click the HyperFrames logo during a simulated wait to skip it. Reload to reset the session. In Storyboards, the leftmost selection for each section plays first. Other picks remain available in Review.

Choose **Schedule posts** in Review. With **Instagram Reels** selected, choose **Set up** beside **Instagram trial reels** to test alternate hooks. Other destinations receive only the main cut.

## Start a new video

The [public build record](https://jmoran-heygen.github.io/hyperframes/alpha/latest.json) lists the current version, a new video URL template, and the encrypted package size and checksum. The private invite code belongs only in the URL fragment after `#`. Anyone who has the code, including the service running the agent, can open the sample. Never commit it or include it in a public request.

For a web-enabled agent, replace `<invite-code>` in this prompt privately.

> Load the latest HyperFrames alpha from https://jmoran-heygen.github.io/hyperframes/alpha/latest.json and start a new video with my Creative DNA. Send me the build version and an “Upload your footage” link using invite code `<invite-code>`.

The agent substitutes the invite code for `{invite}` in `new_video_url`. For a chat without web access, share the completed link directly. Opening the link downloads the encrypted package in the browser, checks its size and SHA-256 hash, and decrypts it locally. The reference frames come from the package. Opening a new session never contacts social accounts. The original link without `?new=1` still opens the upload screen directly.

## Rebuild the sample

In the source checkout, run `node pack.mjs /path/to/standalone.html /private/location/new-session.key`. The packer creates a fresh key and replaces `site/session.hfa` with the compressed, encrypted standalone prototype. Keep each key with its matching version in private storage. Packing also refreshes `site/latest.json`. After a version change, run `node build-info.mjs` to update the build record without changing the key. Verify the new pair locally before sharing a session. Deploy the files from `site/` together under `/hyperframes/alpha/` on the Pages branch. Serve the complete encrypted binary there, keeping the key outside the site and repository.

The prototype bundle includes the demo media, transcript, editing choices, font files, styles and scripts. The sample and its media are for this research session. No additional redistribution rights are granted for third-party materials.
