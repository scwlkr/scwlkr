# scwlkr.com context

## Site boundary

`scwlkr.com` is scwlkr's public personal site and the root `README.md` is his GitHub profile introduction. The site is one screen. It has no account, content system, analytics dependency, contact form, or database.

## The profile trash can

The GitHub profile README is not self-promotion: it is a trash can with the raccoon peeking out, plus links to `scwlkr.com` and `wlkr.si`. Clicking it (`/dig`) makes the raccoon pull out one random piece of junk and returns the visitor to the profile; the picture (`/bin.svg`, drawn in `src/bin.ts`) shows the latest find and the running count, shared by everyone. The count and latest find live in one Durable Object (`Bin` in `src/worker.ts`); nothing about visitors is stored. The junk list is fixed in code, so visitors can never put their own words on the profile. The raccoon paths in `src/raccoon.ts` are copied from `public/favicon.svg`.

## Audience and job

The audience is a curious builder, collaborator, employer, or internet passerby arriving with little context. The page has one job: make scwlkr memorable. It is a flex, not a portfolio: no project list, no about section, no copy.

## The idea

There is no interface. The screen holds one thing at a time, made of dust: the scwlkr wordmark, the raccoon mark, then three ways out (`wlkr.si`, `x`, `instagram`). Every control is hidden and discovered by using the page:

- scroll, swipe, arrow keys, or click empty space to move between the five views;
- the pointer pushes the dust around and the whole sculpture leans toward it;
- press and hold pulls the dust into the pointer, release throws it back out;
- typing anywhere spells the letters in dust, a matching destination ghosts in, and Enter goes there;
- a word that is a destination is itself the link;
- on a phone there is no keyboard and none is shown. A finger on the dust plays with it (push, hold, swipe up or down to turn the page). A finger that starts in the empty dark around it writes: every grain runs to the line being drawn, and when the hand stops the writing is read (`public/hand.js`) and becomes the typed word, which then sends itself.

Left alone, the page plays itself through the views. Left alone for a minute and a half, whatever is on screen crumbles into a pile of sand until it is touched.

Hidden extras, none of them announced anywhere on the page:

- `scwlkr.com/#anything` opens spelling that word as a greeting (underscores are spaces; a hashed blocklist drops the worst words);
- typing `time` shows a live clock in dust, `sand` collapses the screen on demand;
- the raccoon's eyes follow the pointer, it blinks, and clicking its nose makes it sneeze;
- typing anything else and pressing Enter gets a one-sentence reply from a tiny language model (TinyStories-1M, about 5 MB) running in plain JavaScript in a Worker in the visitor's own browser (`public/mind.js`, `public/mind/`, fetched only then). The replies are meant to be nonsense.

## Voice

- Direct, self-aware, and a little strange.
- The standing line is `n00b until proven guilty.` It lives in the page description and the console, and it can be typed. It is never set as visible copy.

## Visual system

- Charcoal `#181818` field, white dust, signal green `#23ce6b`. Green is reserved for the wordmark's `l`, the pointer, the active tick, and dust in motion.
- The wordmark and raccoon are the canonical brand files (`public/wordmark.svg`, `public/favicon.svg`; `public/shapes.js` is generated from them). Do not redraw, restyle, or approximate them.
- Destination words are set in Inter 800, self-hosted.
- Minimal means nothing on screen that is not the subject: no taglines, labels, helper text, or visible navigation beyond the tick rail, which hides when idle.

## Content contract

Exactly three outbound links: `https://wlkr.si`, `https://x.com/scwlkr`, `https://instagram.com/scwlkr_`. Individual projects are not featured here; they live on wlkr.si. No popularity, customer, employment, or performance claim may be added without current evidence.

## Runtime and acceptance

Cloudflare Workers Static Assets serves `public/` on `scwlkr.com`; the tiny Worker module only supplies an asset fallback. Plain HTML, CSS, and vanilla JavaScript with no dependencies or build step. The strict content security policy stays: no inline script or style, nothing loaded from other origins. The page may fetch from its own origin only (`connect-src 'self'`), which is how the reply model loads.

The live version needs WebGL2 (the dust is simulated on the GPU with transform feedback). Without JavaScript, without WebGL2, or when reduced motion is requested, the plain version is the site: the wordmark and the three links. Both versions must support keyboard focus and fit narrow screens without horizontal overflow. `npm run release:check` is the local release gate and `npm run verify:public` checks the deployed result.
