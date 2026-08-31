# Use-case card photos

These feed the "See it on every kind of subject" section on the home page. Each
card wipes its background away on hover, so every entry is a **pair**: the shot
with its background, and the same shot cut out.

| Card                  | Before                 | After                 |
| --------------------- | ---------------------- | --------------------- |
| People & portraits    | `person-before.png`    | `person-after.png`    |
| Products & e-commerce | `products-before.png`  | `products-after.png`  |
| Cars & vehicles       | `vehicle-before.png`   | `vehicle-after.png`   |
| Animals & pets        | `pets-before.png`      | `pets-after.png`      |
| Graphics & logos      | `logos-before.png`     | `logos-after.png`     |
| Whole libraries       | — (uses illustration)  | —                     |

The paths are wired up in `src/lib/homeContent.ts`. A card with no pair falls
back to its vector illustration automatically (`src/components/home/showcaseArt.tsx`),
which is why the last card still works with nothing here.

## Rules for a replacement pair

- **Same shot, same aspect ratio.** The card lays the cutout on top of the
  original and wipes between them, so a mismatch shows as the subject jumping at
  the wipe line. Identical pixel dimensions are ideal; identical aspect ratio is
  the actual requirement, since both are drawn with `object-cover`.
- **The "after" file must be a real PNG with an alpha channel.** A white
  background behind the subject will look like a solid white block once the wipe
  exposes it.
- **Keep the subject near the middle.** The card frame is 4:3, so a 16:9 source
  loses about 12% off each side.
- The easiest way to make the "after" file is this app itself: run the "before"
  image through the background remover and save the PNG.

Only use images you have the rights to — your own photos, or a licence that
covers web use.
