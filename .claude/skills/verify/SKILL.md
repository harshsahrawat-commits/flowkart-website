---
name: verify
description: Check a change to the Flowkart website the way a visitor would see it. Use before each commit and once more before merging.
---

# Verify a change to the Flowkart website

The site is one page with no sign-in, no database and no settings file, so a fresh clone needs nothing but its packages.

## Start it

```
npm ci
npm run build
npx next start -p 3000     # then open http://localhost:3000
```

While building a change, `npm run dev` serves the same page and updates as files change.

## Before each commit (light, about a minute)

```
npx tsc --noEmit
npm run lint
git checkout -- tsconfig.tsbuildinfo     # the type check rewrites it
```

When the change can be seen on the page, look at the part that changed at 375 and 1440 pixels wide.

## Once, before merging (full)

1. Run the light check, then `npm run build`.
2. Put back the file the build rewrites: `git checkout -- tsconfig.tsbuildinfo`.
3. Start the built site and walk it: `node .claude/skills/verify/look.cjs http://localhost:3000 <a folder>`. It opens the page at phone, tablet and desktop widths, with and without reduced motion, scrolls to the bottom, and lists errors, text that never appears or is cut off at the side and links that lead nowhere. It saves a picture every half screen, from top to bottom, and deletes the pictures of an earlier run in that folder; look at the ones the change touches, and at all of them at 375 and 1440 before merging. It needs Playwright, which cloud threads have. On the Mac, walk the page in the browser instead.
4. By hand, for a change to the menu, a button or a link: open the phone menu, close it with Escape, and check that every "Book a Call" button still opens the booking page.
5. When the change adds a package, compare the "First Load JS" number the build prints with the one on `master` (162 kB on 26 December 2026). It counts JavaScript only: for an image or a font, look at the size of the file itself. The targets are in `docs/DESIGN.md`.
6. Wait for Vercel's check on the pull request's last commit and open its preview.

## What passing looks like

- Types, lint and build finish without an error or a warning about this site's code.
- The walk reports nothing except links already listed in [issue 3](https://github.com/harshsahrawat-commits/flowkart-website/issues/3) (About, How It Works in the footer, Privacy, Terms).
- In the pictures, every section shows its words, nothing overlaps, and the page still looks like the one on `master` apart from the change.
- The pull request lists each check with passed or failed. A check that could not run is reported as not run.

## Traps

- The dark window in the services section types itself, empties and starts again, so a picture may catch it empty. Take a second one before calling it broken.
- Sections appear only once they scroll into view. A full-page picture taken without scrolling shows them blank.
- `npm run lint` says that `next lint` is going away. That is about the tool, not the change.
