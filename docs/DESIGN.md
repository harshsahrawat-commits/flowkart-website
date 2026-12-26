---
purpose: How the Flowkart website looks, reads and behaves, and the principles behind it
read_when: Before building or changing a section, a style, an animation or a sentence on the page
kind: living
verified: 2026-12-26 at bffa289
---

# Design principles: Flowkart website

## The feel

Warm, calm and sure of itself, like a premium consulting firm that knows the technology deeply. It speaks to an executive who is not technical and has little time ([brief](../CREATIVE-BRIEF.md), 1.3 and 1.4).

## Principles

- **Every animation has a job:** reveal something, show how parts relate, or guide the eye. One that only decorates is left out (brief, 5.1).
- **Slow and few.** Movement is deliberate, never flashy; fewer animations, each one right (brief, 5.1).
- **Scrolling tells the story.** Each section adds one step: the promise, old way against new way, a team at work, three steps, the call (brief, 5.1; `app/page.tsx`).
- **A visitor who asked for less motion gets none.** Everything skips to its finished state, except the last section, which stays cream ([issue 6](https://github.com/harshsahrawat-commits/flowkart-website/issues/6)) (brief, 5.8; `components/animations/useReducedMotion.ts` and `app/globals.css`).
- **Warm cream is the signature.** Dark navy is for terminal windows, two sections (old way against new way, the three steps) and the footer, never the whole page (brief, 1.6).

## Fixed things

| What                                         | Value                                                                                 | Where              |
| -------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------ |
| Page and text                                | cream `#FFECD1`, headings navy `#001524`, text sienna `#78290F`                       | `app/globals.css`  |
| Accents                                      | teal `#15616D`, orange `#FF7D00` for the main button, tan `#E8DCC8` for lines         | `app/globals.css`  |
| Type                                         | Clash Display for headings, Satoshi for text, JetBrains Mono for terminals and labels | `app/fonts.ts`     |
| Timing: words and blocks appearing           | 0.6 s, `TIMING.reveal`                                                                | `lib/constants.ts` |
| Timing: the line under a link                | 0.3 s, `--duration-micro`                                                             | `app/globals.css`  |
| Timing: everything else                      | typed into each section or button (`TIMING.micro` and `TIMING.section` are not used)  | `components/`      |
| Buttons, cards, reveals                      | reuse the shared ones                                                                 | `components/ui/`   |
| Words in the terminals, steps and comparison | edit here, not in the sections                                                        | `lib/constants.ts` |

Targets (brief, 11): accessibility WCAG 2.2 AA; largest content in under 2.5 s; layout shift under 0.1; under 250 kB of compressed JavaScript; under 100 kB of fonts; Lighthouse 90 or more for speed and 95 or more for accessibility.

## Never

- Neon on black, stock photography or vague "AI-powered" talk (brief, 1.6).
- A menu, button or link that cannot be used by keyboard, or whose focus cannot be seen (brief, 9.2).

## Read more

- [CREATIVE-BRIEF.md](../CREATIVE-BRIEF.md), sections 2 to 5, 8 and 9, for the full palette, type scale and motion. Where it differs from the page on `master`, the page holds.

## Still open

- The orange button's words are too faint for the target above, and the keyboard ring cannot be seen on the teal section ([issue 7](https://github.com/harshsahrawat-commits/flowkart-website/issues/7)). The button's colour is the owner's choice.
