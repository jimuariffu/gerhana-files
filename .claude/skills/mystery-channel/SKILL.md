---
name: mystery-channel
description: Make 1-3 minute vertical true crime, mystery and paranormal videos for the owner's TikTok/YouTube channel. Use for scripting, narrating, designing or rendering an episode. Holds the story structure, miniature-world visual style and the Soft Onyx narrator voice.
---

# Mystery channel

Style was studied from a 5-minute sample of a long-form 16:9 mystery documentary. Borrow the
techniques only: never reuse its script, footage, music, name or exact artwork.

## Format
1080x1920, 30 fps. Default 70-90 s; up to 180 s when the story earns it. English.

## Story structure
1. **Side door hook.** Open inside one small, concrete moment, often a witness who does not know
   what they are seeing. Start with date and place, not with "today we look at".
2. **Escalate** with 2-3 odd details, each a short scene: what they saw, what they did, what happened.
3. **Link reveal.** Only now say what this moment is connected to ("What they didn't know was...").
4. **Chapter card** on black, silence around it.
5. **Set the scene:** who, ages, what tied them together, what they were doing that night.
6. **Clues in order**, then **end on the unanswered question**. No tidy explanation.

For 70-90 s: 0-3 s date + strangest image; 3-30 s side door; 30-35 s link reveal;
35-75 s who + best two clues; last 10 s the question.

## Narration
- Calm, precise, understated. Past tense; drift into present for the tense moment.
- Exact details (times, distances, car model) do the work. Few adjectives.
- About 155-170 words per minute while speaking, with real gaps between beats.
  With this voice and its pauses, 70-90 s is roughly 140-180 words; 180 s is at most about 360.
- Voice (Soft Onyx): Kokoro, 65% am_onyx + 35% af_nicole, speed 0.92, en-us.
  `python voice.py script.txt outdir` (one line per beat; `[pause 1.5]` on its own line adds silence).

## Visuals: a night-time miniature world
- One continuous 3D diorama with a slowly moving camera. Very few hard cuts (the sample had
  almost none over 5 minutes); move, push in or dip to black instead.
- Simple models: trees, one vehicle, one cabin, a road. Falling snow or dust in the foreground.
- Muted blue-grey night, deep blacks. Dusk scenes: dark red-orange horizon.
- **One colour marks people:** solid amber silhouettes, everything else desaturated. They fade in
  and out.
- **Figures (owner approved):** natural human proportions, faceless, **always clothed**. Use
  `template/figure.js`: `makeFigure('man'|'woman', rig, material)`. Man: short hair, jacket,
  trousers, boots. Woman: long hair, fitted coat, boots. Never bare-bodied, mannequin, jointed
  doll, armoured or cartoon-haired figures (all tried or rejected).
- Distant lights as small white dots that switch off on the key line.
- Camera language: ground level for the witness, high top-down for the journey.
- Grade: heavy vignette, shallow depth of field, slight colour fringing at the edges.
- Vertical framing: keep the subject in the middle third and text clear of the platform buttons
  (bottom ~18%, right ~12%).

## Text and evidence
- Owner picked: headline **Montserrat Light (300)**, widely letter-spaced, 72 px; small and sparse.
  Fade the headline out slowly, about 2 s.
  No text shadow, except where the picture behind the text is light (see `shade()` in the template).
- Date as a title inside the scene. Chapter cards: large grey capitals on black.
- People: black-and-white photo card over the blurred world, name on top, 2-3 short facts that
  appear one at a time as they are spoken. Stack photo above facts in vertical.
- Group line-up first, then one person at a time.
- Subtitles (owner's direction): **Work Sans Light (300), 28 px** on 1080x1920, white, one short
  line, top about y=1540, no shadow on dark frames. No big word-by-word captions.

## Sound
Owner's direction: **deep, slow ambient mystery** under the voice. Low drone, slow pulse, faint air;
no beat, no busy melody. `python ambient.py ambient.wav <seconds>` synthesises one (no rights
issues). Mix under the voice, then normalise to about -15 LUFS. Drop it out around chapter cards.

## Facts and safety
- Research each case from primary or reputable sources and list them with the script.
- Separate fact from theory. Never imply guilt without a court finding. Be careful and respectful
  with victims' disabilities, mental health and living families.
- Use real photos only when their licence or platform rules allow it; otherwise use silhouettes.
- No gore.

## Changes after a render (owner's rule, to save time and credit)
- **Do not render the full video again.** Render only the frames that need the change and put them
  on top of the finished video with `template/patch.py` (`node render.js part <from> <to> new.mp4`).
- Same for audio and anything else: redo only that part. A sound-only change never renders frames
  (`patch.py old.mp4 out.mp4 --audio mix.wav`).
- Lines added or removed: render just the new scene and splice it in; reuse the other frames.
- If a change really touches every frame (subtitle size, font, colour), say so and ask before
  rendering the whole video.
- Keep the finished video, `timeline.json` and frames so the next change can be patched.

## Making an episode
1. Research, then script; get the owner's approval.
2. Narrate with `voice.py`; take scene timing from `beats.json`.
3. Build scenes with Three.js (frames captured with Playwright, joined with ffmpeg) or HyperFrames
   (the owner uses both; the owner's `explain-3d` and `cgimotion`
   skills have related 3D technique). Show stills before the full render.
4. Render, then check the first 3 seconds and caption placement on a phone-sized preview.

`template/` is the approved 10-second look test (snow road, car, figure). Copy it to a working
folder, add `audio/voiceover.wav`, `audio/beats.json`, `audio/ambient.wav`, then:
`npm i three@0.170.0 @fontsource/montserrat @fontsource/work-sans @fontsource/inter
@fontsource/oswald`, put the motion rig at `models/human.glb` from
https://raw.githubusercontent.com/mrdoob/three.js/r170/examples/models/gltf/Xbot.glb
(a Mixamo character: only its motion is used, the mesh stays hidden), and `node render.js`
(`node render.js stills` first). Needs Playwright with Chromium.

Setup in a fresh session: `pip install kokoro-onnx soundfile`; ffmpeg. `voice.py` downloads the
free voice model on first run.

## Channel name

The channel is **Gerhana Files** (*gerhana* is Malay for eclipse). Chosen by the owner. A web search on 2026-12-28 showed no channel with that name; the handles themselves are not yet confirmed free.

## Episode format (owner's rules, from File 002)
- Order: hook → spinning globe landing on the place (template/globe.js, change PLACE; world.json comes from the
  world-atlas countries-50m data) → story. No case/file number on screen.
- Real scale: 1 unit = 1 metre. Silhouettes have one outline round the whole body, feet under the hips.
- Never let a person fade out to mean someone else has gone: show the empty place instead.
- Branding: no channel name text on screen; small logo top right (template/watermark.png, overlay=W-w-40:56).
- Headings (place names, dates, stamps, amounts) always fade in and out.
- Prefer still figures and cross-fades between still poses; avoid walking and fiddly hand movements.
- Voice: write acronyms normally ("DNA"). Spacing the letters ("D N A") drops the final A.
- Figures: keep the original hand-built silhouettes (figure.js). The owner compared low-poly characters on File 002 and rejected them.

## Real footage and photos (from Files 001 and 003)
- Show real footage or a photo as a small popup card over a blurred copy of itself, never full screen. No zoom circles.
- Cut screen-recording icons, app buttons and any post or thread writing out of the picture.
- Put a short label under each photo of a real person saying what is established: convicted, acquitted, alleged, denied.
- News photos belong to their publishers; tell the owner a copyright claim is possible.
- Build a location that fits the country and case; do not reuse another episode's house.
