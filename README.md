# Run AI Locally with Ollama — A Beginner Manual

Install, pick models, and chat with AI on your own computer. No accounts, no credit cards, no monthly bills. Works after the initial download, even without internet.

Written plain-English, step by step, like a friend would explain it — by **Asdale Dynamics, LLC** (Dylan Asdale, registered nurse turned AI author, Indiana).

## Who this is for

Anyone curious about AI who does not want to pay $20+/month, hand over a credit card, or upload personal notes to a cloud service. Great for eBay and Amazon resellers writing listings, authors drafting chapters, healthcare workers exploring AI education, and anyone who values privacy.

## What you need

- A computer (Mac, Windows, or Linux) made in roughly the last 8–10 years
- At least 8 GB of RAM (16 GB recommended for the better models)
- About 4–8 GB of free disk space per model
- Internet only for the first download; after that, everything runs offline

## Usage

Copy and paste these commands to get started in about ten minutes.

### 1. Install Ollama

**Mac:**
```bash
brew install ollama
ollama serve &
```

Or download the Mac app from https://ollama.com and drag it into Applications.

**Windows:**
1. Download the Windows installer from https://ollama.com
2. Run it and finish the setup wizard
3. Open PowerShell and type:

```powershell
ollama --version
```

**Linux:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Then start the service:

```bash
ollama serve &
```

### 2. Check that Ollama is running

```bash
ollama --version
```

You should see a version number like `0.5.5`. If the command is not found, restart your terminal and try again.

### 3. Download your first model

A small, friendly model for everyday chatting:

```bash
ollama pull llama3.2:3b
```

This downloads about 2 GB. You only need to do this once.

### 4. Chat with your model

```bash
ollama run llama3.2:3b
```

Type a message and press Enter. When you are done, type `/bye` or press `Ctrl+D`.

Example session:

```
>>> Write a friendly eBay title for a used coffee maker.
Vintage 12-Cup Coffee Maker - Works Great, Includes Carafe
```

### 5. Try a bigger model (optional)

If your computer has 16 GB of RAM:

```bash
ollama pull llama3.1:8b
ollama run llama3.1:8b
```

If it feels slow, go back to the smaller model:

```bash
ollama run llama3.2:3b
```

## Where to go next

- `docs/install.md` — detailed step-by-step install for Mac, Windows, and Linux
- `docs/models.md` — how to pick the right model for your computer
- `docs/chat.md` — everyday chatting, saving conversations, and common commands
- `docs/quick-reference.md` — printable one-page quick-reference card
- `site/` — static HTML version of this entire manual, works offline

## Credits and license

Created by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools. Learn more at dylanasdale.github.io and in *The Massive AI Manual* by Dylan Asdale.

This manual is licensed under the [MIT License](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC
