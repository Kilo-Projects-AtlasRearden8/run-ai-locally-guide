# STATUS — Run AI Locally with Ollama Beginner Manual

## What was built

A beginner manual for running AI locally with Ollama: install, pick models, and chat offline — no accounts, no credit cards, no monthly bills. Created by **Asdale Dynamics, LLC** (Dylan Asdale, Indiana), in the style of *The Massive AI Manual*: plain English, step by step, never condescending.

Files in this folder:

- `idea.md` — STEP 0 idea validation (Problem, Who, Today, Alternatives, Why this wins, VERDICT: BUILD)
- `README.md` — manual landing page with a **Usage** section containing copy-paste commands; credits Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line exactly `Copyright (c) 2026 Asdale Dynamics, LLC`
- `package.json` — Node project, `npm test` runs `node --test`
- `test/manual.test.mjs` — offline automated test suite
- `docs/install.md` — step-by-step Ollama install for Mac, Windows, Linux
- `docs/models.md` — how to pick models for your computer's RAM
- `docs/chat.md` — everyday chatting, commands, prompts, real examples
- `docs/quick-reference.md` — printable one-page quick-reference card
- `site/` — static HTML mirror of the manual (index, install, models, chat, quick-reference + style.css) with working local links
- `STATUS.md` — this file

## How to run it

Read the manual:

```bash
# Markdown versions
cat docs/install.md
cat docs/models.md
cat docs/chat.md
cat docs/quick-reference.md

# Or open the static HTML site in any browser, offline:
# site/index.html
```

Run the automated tests:

```bash
npm test
```

(Requires Node 18+. Uses the built-in `node --test` runner; no network needed.)

## Verification results

`npm test` — 8 tests, 8 pass:

1. required project files exist — pass
2. README has a Usage section with copy-paste commands — pass
3. README credits Asdale Dynamics, LLC — pass
4. LICENSE has exact copyright line — pass
5. LICENSE is MIT — pass
6. docs exist (4) and total 3000+ words — pass (4 docs, ~3010 words)
7. HTML site pages have working local links — pass
8. no incomplete or template content — pass

No secrets, API keys, or personal data in any file. No `.github/workflows` files. Git initialized and committed locally; nothing pushed.

## Known gaps

- Ollama itself and AI models are not bundled; the user must download Ollama once with internet (per the install docs), after which everything runs offline.
- The HTML site is a hand-written mirror of the Markdown docs, not generated from them; keep both in sync if the manual is revised.
- Model performance depends on the user's hardware; docs advise starting with `llama3.2:3b`.
- No medical advice is given; any healthcare use is education only.

Credit: Asdale Dynamics, LLC.
