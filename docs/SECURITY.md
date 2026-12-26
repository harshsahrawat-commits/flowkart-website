---
purpose: What the Flowkart website protects, from whom, and what is not a worry
read_when: Before changing a link, adding a script, a form or a package, or touching how the site is published, and before reviewing such a change
kind: living
verified: 2026-12-26 at bffa289
---

# Threat model: Flowkart website

This repository is public. This page names what is protected and the rule that protects it. It never loosens a rule: where it and `CLAUDE.md` or the shared rules differ, the stricter one holds.

## What we protect

1. **Where a visitor is sent.** The booking link and the email address must be Flowkart's own. A changed one would hand a future client to a stranger.
2. **What flowkart.io says.** Whatever is on `master` is live, in Flowkart's name.
3. **The visitor's privacy.** The site collects, stores and sends nothing about them.

## From whom

- Code from outside that would run in the visitor's browser: a new package, a script from another company, or a pull request from a stranger.
- A slip of our own: a key, a client's name or a private plan committed to a public repository.
- Text from outside (an issue, a comment, a web page) that tries to instruct Claude.

## What must always hold

- A change to what visitors see, links included, waits for the owner's yes (`CLAUDE.md`, "Production").
- A change to a link, an outside script or package, or anything that collects what a visitor types gets the stricter review (`CLAUDE.md`, "Code review in this project").
- No key or secret is in the code; the site needs none. `.env` files stay out of git (`.gitignore`).
- Collecting anything about a visitor (a form, analytics, cookies) is the owner's decision, asked before it is built.

## Not a worry

Nothing is listed yet. A line is added only after the owner says yes to it.

## When unsure

Treat the case as a worry: do the safe thing, and take it to the owner privately. Never describe an open weakness in this public repository, not in an issue or a pull request either; `CLAUDE.md`, "Code review in this project", says how a review reports one.
