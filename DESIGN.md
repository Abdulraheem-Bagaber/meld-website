# Design

Fewer sections, fewer words, stronger visuals, clearer value.

## The idea

Every picture shows everyday work falling into order along **one line**. A round **dot** marks what is finished. The shapes are plain geometry, with no letterforms.

- Hollow dot: open, or not chosen
- Filled dot: done, or chosen
- Cross: did not happen

Pictures are flat, bold and made of things a business owner recognises: a customer, a message, a calendar, a parcel, a sheet of paper. If a picture needs a label to be understood, redraw it.

### The two moving pictures

1. **Hero** (`mosaic.tsx`). Three bands: a customer, the agent, the answer, joined by one line. It plays once, in CSS.
2. **AI in action** (`solutions.tsx`, `solution-art.tsx`). Scattered objects settle onto a straight line, once, when first seen.

Nothing else moves, and there are no demos or switches to learn. Tell each idea once: if a section repeats another, remove it.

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
| `lac` | `#A83526` | Errors only |

The pair tells the story: saffron asks, turquoise answers. Never place `firuz` text on a light ground.

## Type

- **Commissioner**, flared, for English headings. The same family, unflared, for text.
- **Zain** for Arabic, set larger with more leading and no letter spacing.

Roles: `type-display`, `type-title`, `type-heading`, `type-lead`, `type-strong`, `type-small`. The hero title is stored one sentence per line, so each thought keeps its own line.

## Shape and layout

- Corners: 8px on controls, 10 to 14px on panels, square on mosaic tiles. No shadows, gradients or glass.
- `.shell` sets page width and `.section-y` the rhythm. The hero picture and the AI in action band run to the screen edge.
- Ground colours mark the sections: plaster, pale turquoise, chalk, oud, plaster, turquoise.
- Sections meet with straight edges. Line ends are square.
- No labels above headings, no capitals, no card grids.

## Arabic

The page mirrors and so do the pictures, through coordinates rather than a flip, so text and clocks stay correct. The agent is a ring with a dot at its centre, which looks the same from both sides.

## Motion

State changes stay under 300ms, except the pieces falling into order (700ms). With reduced motion, finished states show at once.
