# File 005: The Enfield poltergeist

“Just before I died, I went blind.”

That was a gruff old man's voice.

It was reportedly coming from an 11-year-old girl.

Enfield, north London. August, 1977.

Peggy Hodgson was raising four children

in a small council house.

Her children said there were knocks,

and furniture moving.

So she called the police.

One officer reported seeing a chair wobble and slide across the floor.

She could not find a cause.

Two investigators moved in on the case: Maurice Grosse and Guy Lyon Playfair.

Things were reportedly thrown.

And a camera caught young Janet in mid-air above her bed.

Then came the voice.

It called itself Bill.

“Just before I died, I went blind, and then I had a haemorrhage, and I fell asleep,

and I died in the chair in the corner downstairs.”

Later, a man came forward.

He said the voice was describing his father, Bill Wilkins,

who had died in that house.

If you've seen The Conjuring 2, you'd think Ed and Lorraine Warren led the fight.

Playfair said they turned up uninvited,

and that Ed Warren talked about making money from the case.

But not everyone believed it.

Sceptics said the voice was a trick of the throat,

and the floating girl was simply jumping.

A camera reportedly caught Janet bending spoons.

And Janet herself later admitted that some of it was faked.

How much? About 2%, she said.

So what was the other 98%?

By 1979, it had mostly gone quiet.

No one ever proved what it was.

## State of the work

- The last full render used the code-built figures. Feedback: too many cuts, and the people look wrong.
- Next: one continuous camera inside each part (`fix4.py`, builder `act1`, is the accepted sample) and drawn figures.
- `figures/` holds the first three drawings (mother, officer, Bill), made with ElevenLabs. `figtest.py` places them in the room.

## Rebuilding

Run `gen.py`, `sfx.py`, then `scenes6.py` and `fix4.py`, then `render_all.py`.
`scenes6.py` also needs File 004's `episode.html` in `../ep4/`, which is not in this repository; the built `episode.html` is included.
Audio is not included: the door recording (`snd/door.wav`) and the whispered takes (`snd/bill_*.mp3`, processed by `glitch.py`).
