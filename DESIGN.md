# Design

Fewer sections, fewer words, stronger visuals, clearer value.

## The idea

نسق means order. Every picture shows everyday work falling into order along **one line**. The **dot**, borrowed from Arabic letters, marks what is finished.

- Hollow dot: open, or not chosen
- Filled dot: done, or chosen
- Cross: did not happen

Pictures are flat, bold and made of things a business owner recognises: a customer, a message, a calendar, a parcel, a sheet of paper. If a picture needs a label to be understood, redraw it.

### The three memorable moments

1. **Hero mosaic** (`mosaic.tsx`). A customer's message travels one line through ق to the calendar and comes back as "Done". It plays once, in CSS.
2. **Before and after** (`solutions.tsx`, `solution-art.tsx`). The same objects go from a tangle to a straight line. It settles once when first seen, then the visitor can switch.

3. **The line you can cut** (`proof-line.tsx`). Visitors send a request through to a business system, then cut the line and watch the reply wait until the work is checked. Each moment is one entry in a list of frames, so the story can be changed without touching the drawing. It runs down the page on phones and across it from 1280px.

Nothing else on the page performs. Keep it at three.

## Colour

Tokens live in `src/app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `plaster` | `#EFF3F2` | Page ground |
| `chalk` | `#FBFDFC` | Services ground, fields, paper |
| `oud` | `#231A17` | Text, the line, the dark section |
| `stone`, `sand` | `#5B514C`, `#C9BEB5` | Secondary text on light, on dark |
| `firuz` | `#17B3AD` | Work done by AI, the main action, the contact section |
| `firuz-bright`, `firuz-deep`, `firuz-pale` | `#3FCFC8`, `#00615F`, `#CBE9E6` | Accent on dark, accent text on light, quiet ground |
| `zafaran` | `#F0B34A` | People and their requests. Pictures only, never text or buttons |
| `lac`, `lac-bright` | `#A83526`, `#FF9A84` | Errors and "did not happen" only |

The pair tells the story: saffron asks, turquoise answers. Never place `firuz` text on a light ground.

## Type

- **Commissioner**, flared, for English headings. The same family, unflared, for text.
- **Zain** for Arabic, set larger with more leading and no letter spacing.

Roles: `type-display`, `type-title`, `type-heading`, `type-lead`, `type-strong`, `type-small`. The hero title is stored one sentence per line, so each thought keeps its own line.

## Shape and layout

- Corners: 8px on controls, 10 to 14px on panels, square on mosaic tiles. No shadows, gradients or glass.
- `.shell` sets page width and `.section-y` the rhythm. The hero picture and the before-and-after band run to the screen edge.
- Ground colours mark the sections: plaster, pale turquoise, chalk, oud, plaster, turquoise.
- `TeethEdge`, from the teeth of س, appears once, above the dark section.
- No labels above headings, no capitals, no card grids.

## Arabic

The page mirrors and so do the pictures, through coordinates rather than a flip, so letters, dots and clocks stay correct. The hero uses ق in its joined form because it looks the same from both sides.

## Motion

State changes stay under 300ms, except the pieces falling into order (700ms). With reduced motion, finished states show at once.
