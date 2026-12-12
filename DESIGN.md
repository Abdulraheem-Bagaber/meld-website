# Design: Nuqta

## The idea

Arabic dots were added so one word could not be mistaken for another. Here the dot means **verified**.

- Hollow dot: claimed, or not chosen yet
- Filled dot: verified, or chosen
- Cross at the same angle: failed

Everything else is one continuous line of constant weight, like square Kufic lettering. The hero draws the word نسق as a working diagram: the request enters at ن, the three teeth of س act in three systems, the loop of ق checks the result, and its two dots confirm it.

### Directions considered

| Direction | Idea | Why not |
| --- | --- | --- |
| **Nuqta** (chosen) | Lettering as a system diagram, dot as proof | It carries the name, the region and the quality-assurance argument in one shape |
| Switch room | A dark operations panel with live routes | Close to the expected look for an AI company, and it suggests a platform |
| Falaj | Water channels that branch and distribute | Handsome, but says nothing about checking results |

## Colour

Tokens live in `src/app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `plaster` | `#EFF3F2` | Page ground |
| `chalk` | `#FBFDFC` | Raised ground, form fields |
| `oud` | `#231A17` | Text, lines, dark sections |
| `stone` | `#5B514C` | Secondary text on light |
| `sand` | `#C9BEB5` | Secondary text on dark |
| `firuz` | `#17B3AD` | Dots, the main action, one full section. Never small text on light |
| `firuz-bright` | `#3FCFC8` | Accent text and dots on dark |
| `firuz-deep` | `#00615F` | Accent text on light |
| `firuz-pale` | `#CBE9E6` | Quiet coloured ground |
| `lac`, `lac-bright` | `#A83526`, `#FF9A84` | Failure and errors only |

Colour never carries meaning alone: shape or words say it too.

## Type

- **Commissioner**, flare axes at 100, for headings. The flare echoes a cut pen.
- **Commissioner**, unflared, for text.
- **Zain** for all Arabic. Latin inside Arabic text stays in Commissioner.

Arabic runs about 12% larger with more leading. It never gets letter spacing. Classes: `type-display`, `type-title`, `type-heading`, `type-lead`, `type-strong`, `type-small`.

## Shape

- Stroke ends are cut at 30 degrees, the angle of the dot.
- Corners are 3px on controls and square elsewhere. No shadows, gradients or glass.
- Dark and turquoise sections meet the page with a toothed edge (`TeethEdge`).
- Geometry comes from `nuqta()`, `tooth()` and `ring()` in `src/config/logo.ts`. Draw new art with those.

## Motion

- One choreographed moment, the hero, plays once and has a Replay control.
- The quality check plays as a sequence because the order is the argument.
- Everything else is a state change under 300ms, easing out.
- With reduced motion, finished states appear at once and replay controls go away.

## Layout

- `.shell` sets page width, `.section-y` the vertical rhythm.
- Each section has its own layout because each makes a different kind of point. Repeated card grids are out.
- The page mirrors in Arabic. The word نسق does not: it reads right to left in both languages.
- No small label above headings, and no text in capitals.

## Components

`Nuqta`, `Wordmark`, `TeethEdge`, `ButtonLink` (primary, dark, quiet), `LanguageLink`, `RevealItem`, `ServiceArt`. Tab lists share `useRoving`, which follows reading direction.
