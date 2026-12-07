# Installing Ollama — Step by Step

Ollama is the free, open-source program that lets you run AI models on your own computer. Think of it like a music player, except instead of playing songs it runs AI models you download once and keep forever. Nothing you type ever leaves your machine unless you choose to share it.

This guide walks you through installing Ollama on Mac, Windows, and Linux. Take it one step at a time. If something does not work, reread the step and try again — there is no way to break your computer by following these instructions.

Brought to you by **Asdale Dynamics, LLC** — plain-English AI education for beginners.

## Before you start: what your computer needs

You do not need a fancy gaming computer. You do need:

- A Mac, Windows PC, or Linux computer from roughly the last 8 to 10 years
- At least 8 GB of RAM. With 8 GB, stick to the smaller models (see `docs/models.md`). With 16 GB or more, you can run the better ones.
- About 4 to 8 GB of free disk space for each model you download. A small model is roughly 2 GB; a bigger one can be 5 GB or more.
- Internet access for the first download only. After a model is on your computer, Ollama runs it entirely offline.

## Step 1: Download and install Ollama

### On Mac

You have two choices: the quick Homebrew way, or the Mac app way.

**Option A — Homebrew (if you already use Terminal)**
Open Terminal and paste:

```bash
brew install ollama
```

When it finishes, start Ollama in the background:

```bash
ollama serve &
```

Keep that Terminal window open while you use Ollama. You can minimize it, but do not close it.

**Option B — Mac app (easiest if you are not comfortable with Terminal)**
1. Go to https://ollama.com in your web browser.
2. Click the download button for Mac.
3. Open the downloaded file and drag Ollama into your Applications folder.
4. Open Ollama from Launchpad or Spotlight. You will see an Ollama icon in your menu bar at the top right of the screen. That means it is running.

To check that it worked, open Terminal and type:

```bash
ollama --version
```

You should see something like `ollama version is 0.5.5`. If you see `command not found`, restart your Terminal and try again.

### On Windows

1. Go to https://ollama.com in your web browser.
2. Click the download button for Windows.
3. Open the downloaded installer (usually `OllamaSetup.exe`).
4. Follow the setup wizard. Accept the defaults and click Install.
5. When it finishes, Ollama starts automatically and puts an icon in your system tray (near the clock in the bottom right).
6. Open PowerShell — press the Windows key, type PowerShell, and press Enter.
7. Type:

```powershell
ollama --version
```

You should see a version number. If PowerShell says the command is not found, restart your computer and try again.

### On Linux

Open a terminal and run the official install script:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

The script downloads and installs Ollama, then sets it up as a background service. After it finishes, start the service:

```bash
ollama serve &
```

Check the version:

```bash
ollama --version
```

You should see a version number like `0.5.5`.

## Step 2: Make sure Ollama is running

Ollama needs to be running in the background before you can download or use models.

- **Mac app:** the menu bar icon means it is running.
- **Windows:** the system tray icon means it is running.
- **Terminal installs (Mac, Linux):** keep the terminal where you ran `ollama serve &` open.

Quick test in any terminal or PowerShell:

```bash
ollama --version
```

If you get a version number, Ollama is installed and reachable. If you get an error, start Ollama first using the steps above, then try again.

## Step 3: Download your first model

Models are the actual AI brains. You download them once, and they live on your computer. We recommend starting small so you can confirm everything works before trying bigger models.

In your terminal or PowerShell, type:

```bash
ollama pull llama3.2:3b
```

You will see a progress bar. This downloads about 2 GB. Depending on your internet speed, it can take anywhere from a couple of minutes to twenty minutes. You only have to download each model once.

When it finishes, you will see `success`. The model is now on your computer, ready to use offline.

## Step 4: Start chatting

```bash
ollama run llama3.2:3b
```

Ollama will show a prompt like `>>>`. Type anything and press Enter:

```
>>> Explain how a microwave works in two sentences.
```

When you are finished, type:

```
/bye
```

Or press `Ctrl` and `D` at the same time. This exits the chat but keeps the model on your computer for next time.

## Troubleshooting

**`ollama: command not found`**
- Mac: if you used the Mac app, the `ollama` command may not be in your Terminal path yet. Restart your Terminal, or run `/Applications/Ollama.app/Contents/MacOS/ollama --version`.
- Windows: restart your computer after installing, then open a new PowerShell window.
- Linux: make sure the install script finished without errors, then restart your terminal.

**Downloading the model feels stuck**
- Ollama shows a progress bar with percentages. If the percentage does not move for several minutes, your internet may be slow. Leave it running; large models take time.

**"Cannot connect to Ollama" or connection refused**
- Ollama is not running. Start it (`ollama serve &` on Mac/Linux terminal installs, or open the Ollama app on Mac/Windows) and try again.

**Chat replies feel slow**
- Your computer is thinking with its own processor. Smaller models (`llama3.2:3b`) answer faster than big ones. Close other heavy apps (web browsers with many tabs, video editors) while chatting.

## What comes next

Now that Ollama is installed and you have chatted with a model, read:

- `docs/models.md` — how to pick models that match your computer's memory
- `docs/chat.md` — everyday commands, saving conversations, and useful prompts
- `docs/quick-reference.md` — printable one-page card you can tape to your monitor

## About this manual

Written by **Asdale Dynamics, LLC**, Dylan Asdale's Indiana LLC focused on beginner-friendly AI education, books, and practical tools. Explained like a friend would: step by step, never condescending.

Credit: Asdale Dynamics, LLC.
