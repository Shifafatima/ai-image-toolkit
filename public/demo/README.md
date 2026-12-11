# Demo assets

The "See it in action" section on the home page picks the first of these that
works, so it is never empty:

1. **`background-removal.mp4`** — a real screen recording, if you drop one here
   and set `VIDEO_SRC` in `src/components/home/DemoVideo.tsx` to its path.
2. **`hero-before.jpg` + `hero-after.png`** — the animated walkthrough played
   over a real photo. This is what ships today.
3. The built-in vector illustration, if either photo above is missing.

## The photo pair

| File              | What it is                                    |
| ----------------- | --------------------------------------------- |
| `hero-before.jpg` | The original shot, background intact          |
| `hero-after.png`  | The same shot as a transparent-background PNG |

Both are the **same 4:3 crop of the same image** at the same size (currently
1023×767). The animation lays the cutout exactly on top of the original and
wipes the original away left-to-right, so any difference in crop or scale shows
up immediately as the subject jumping at the wipe line.

To replace them:

1. Run your photo through this app's background remover and save the PNG.
2. Crop the original and the cutout to an identical 4:3 rectangle.
3. Save them here under the same two names.

The "after" file must be a real PNG with an alpha channel — a white background
will look like a solid white block once the wipe exposes it.

## The optional screen recording

Drop a recording named `background-removal.mp4` here and it takes over from the
animation. Suggested capture: 10–15 seconds, 1280×720 or wider, 4:3 or wider, no
audio (the player is muted and loops). Record the real flow — drop an image in,
pick a quality preset, hit "Remove background", then download the PNG.

If the file is missing the `<video>` element fails to load and the component
falls back automatically, so nothing breaks.

Only use images you have the rights to — your own photos, or a licence that
covers web use.
