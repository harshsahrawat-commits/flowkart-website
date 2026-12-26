# CLAUDE.md

@docs/working-rules.md
@docs/code-review.md

<!-- The two lines above load the owner's working rules and review standard, copies kept current by the
     master's robot; never edit them here. Below are this project's own rules only. -->

## What this project is

The website of Flowkart, live at flowkart.io: one page that shows small and midsize business executives what a team of AI agents could do for them and asks them to book a call. It is a Next.js page built once and served as fixed files. It has no sign-in, form, database or server code; its buttons lead to a booking page (cal.com) and an email address. The page on `master` is the current design. `CREATIVE-BRIEF.md` (colours, type, motion, speed and accessibility targets) and `docs/superpowers/` are the documents it grew from; the sections have changed since they were written, so where one differs from the page, the page holds. Its words live in `lib/constants.ts` and the section components, its links in `components/`.

Read `docs/PRODUCT.md` before changing what the page says or does, `docs/DESIGN.md` before changing how it looks or moves, and `docs/SECURITY.md` before changing a link, a script, a package or how it is published.

## Commands

`npm ci` to set up, `npm run dev`, `npx tsc --noEmit`, `npm run lint`, `npm run build`. There are no tests yet. The skill `verify` (`.claude/skills/verify/`) says how to check a change. The build and the type check rewrite `tsconfig.tsbuildinfo`, which is in the repository: put it back with `git checkout -- tsconfig.tsbuildinfo` instead of committing it.

## Production

**A merge to `master` republishes flowkart.io by itself** (Vercel project `flowkart-website`), and nothing on GitHub stops a merge whose build fails; Vercel then keeps the last good version. Every pull request gets its own preview from Vercel. A change to what visitors see waits for the owner's yes; a change to the Claude Code setup alone (rules, instructions, skills, settings) merges as the shared rules say (the owner, 26 December 2026).

## The words we use

None yet.

## Code review in this project

<!-- docs/code-review.md calls this section "This project". -->

- **Who uses it:** visitors to flowkart.io, chiefly business executives who are not technical, reading on a phone or a laptop.
- **The default branch is `master`; the required check is the Vercel deployment of the commit (status "Vercel", it must succeed). GitHub does not enforce it, the one who merges does.** There are no CI workflows yet, so the builder runs the skill `verify` in full and says the result in the pull request.
- **A change is sensitive when it touches** where the buttons send people and their messages (the booking link and email address in `components/layout/` and `components/sections/`), a script, service or package from outside (`package.json`, `package-lock.json`), `next.config.ts`, or anything that starts to collect or store what a visitor types. Signing in, payments, personal data, a database and CI workflow files: none yet.
- **The reviewer thread runs on Sonnet 5.6 at medium, and on Opus 5.6 at high for a sensitive change.**
- **Planted faults use** none yet: there are no tests, so a break is tried by hand on the built page (`npm run build`, then `npm run start`).
- **A reviewer also checks these:** the repository is public, so nothing private goes into it. A finding that would help an attacker is never written on the pull request or in an issue: the reviewer sends it to the build thread, or to the owner outside a project, and its public summary says only "One finding sent privately". It holds the merge like any other until a later summary by the reviewer says it is settled.
