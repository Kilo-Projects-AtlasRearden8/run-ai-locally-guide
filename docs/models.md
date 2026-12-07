# Picking AI Models — A Beginner's Guide

Once Ollama is installed, you need a model to talk to. A model is a file that contains the AI's knowledge and language skills. You download it once, and it lives on your computer. You can have several models and switch between them whenever you like.

This guide helps you choose models that fit your computer, suggests good starter models, and explains what the numbers in model names mean.

Brought to you by **Asdale Dynamics, LLC**.

## What the model names mean

Ollama model names look like `llama3.2:3b` or `llama3.1:8b`. Here is how to read them:

- The first part (`llama3.2`) is the model family and version. Newer numbers are usually newer and smarter models.
- The part after the colon (`3b`, `8b`, `70b`) is the size in billions of parameters. Parameters are like the model's internal connections. More parameters usually mean smarter answers, but also more RAM and slower replies.

Examples you will see in Ollama's library:

| Model | Size | Rough download | Best for |
|-------|------|----------------|----------|
| `llama3.2:1b` | 1 billion | ~1 GB | Very old or slow computers, simple tasks |
| `llama3.2:3b` | 3 billion | ~2 GB | Everyday chatting, writing emails and listings |
| `llama3.1:8b` | 8 billion | ~5 GB | Better writing, reasoning, coding help |
| `llama3.1:70b` | 70 billion | ~40 GB | Only powerful computers with 64 GB+ RAM |

Start with `llama3.2:3b`. It is small, fast, and good enough for most beginner tasks, and you can always upgrade later.

## Match models to your computer's RAM

Your computer's RAM is short-term memory. A running model uses RAM, so the bigger the model, the more RAM you need.

| Your RAM | Recommended models | What to expect |
|----------|-------------------|----------------|
| 8 GB | `llama3.2:1b`, `llama3.2:3b` | Fast replies, good for short writing |
| 16 GB | `llama3.2:3b`, `llama3.1:8b` | Slower but smarter replies, good for longer writing |
| 32 GB+ | `llama3.1:8b`, larger models | Rich, detailed answers, can handle long documents |

If you are not sure how much RAM you have:

- **Mac:** click the Apple menu (top left), choose About This Mac, look for Memory.
- **Windows:** press Ctrl + Shift + Esc to open Task Manager, click Performance, then Memory.
- **Linux:** open a terminal and type `free -h`.

## Suggested starter models

These are free, popular, and work well for beginners:

### For everyday chatting and writing
`llama3.2:3b` — Download about 2 GB. Good for emails, eBay listing titles, short explanations, and friendly conversation.

```bash
ollama pull llama3.2:3b
```

### For better writing and reasoning
`llama3.1:8b` — Download about 5 GB. Needs 16 GB RAM. Better at stories, longer emails, and following instructions.

```bash
ollama pull llama3.1:8b
```

### For very old computers
`llama3.2:1b` — Download about 1 GB. Not as smart, but runs on almost anything.

```bash
ollama pull llama3.2:1b
```

## How to download, list, and remove models

Download a model:

```bash
ollama pull llama3.2:3b
```

See all models on your computer:

```bash
ollama list
```

Remove a model you no longer need (frees up disk space):

```bash
ollama rm llama3.2:1b
```

Switching models is just a new download away. There is no limit to how many you can keep, other than your disk space.

## Using models offline

This is the best part: once `ollama pull` finishes, the model is fully on your computer. Turn off Wi-Fi, unplug the ethernet cable, and Ollama still works. Nothing you type is sent to any company's servers. Your eBay drafts, book chapters, and personal notes stay private.

The only time you need internet is to download a new model or update Ollama itself.

## Tips for picking your first model

1. Start with `llama3.2:3b`. It downloads quickly and replies fast, so you learn how Ollama works without waiting.
2. If replies feel too simple and your computer has 16 GB of RAM, try `llama3.1:8b`.
3. If a model is too slow, close other apps (especially web browsers with many tabs) and try the smaller model.
4. You can delete any model anytime with `ollama rm` and download another later. There is no subscription, no login screen, and no usage limit — the model is yours to use as much as you like.

## What comes next

Now that you have a model, read:

- `docs/chat.md` — how to start a chat, use commands, and write good prompts
- `docs/quick-reference.md` — printable one-page card with the most useful commands

## About this manual

Written by **Asdale Dynamics, LLC**, Dylan Asdale's Indiana LLC focused on beginner-friendly AI education, books, and practical tools. Explained like a friend would: step by step, never condescending.

Credit: Asdale Dynamics, LLC.
