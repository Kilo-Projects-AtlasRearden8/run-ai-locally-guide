# Quick-Reference Card — Run AI Locally with Ollama

Print this page and tape it to your monitor. All commands work in your terminal (Mac/Linux) or PowerShell (Windows).

Brought to you by **Asdale Dynamics, LLC**.

## Install Ollama

Mac (Homebrew):
```bash
brew install ollama
ollama serve &
```

Windows: download the installer from https://ollama.com, run it, then open PowerShell.

Linux:
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama serve &
```

## Check it is working

```bash
ollama --version
```

## Download a model (do once per model)

Small and fast:
```bash
ollama pull llama3.2:3b
```

Better writing (needs 16 GB RAM):
```bash
ollama pull llama3.1:8b
```

## List and remove models

```bash
ollama list
ollama rm <model-name>
```

## Start a chat

```bash
ollama run llama3.2:3b
```

Inside a chat (`>>>`):

| Command | Meaning |
|---------|---------|
| `/bye` | Exit the chat |
| `Ctrl + D` | Also exits the chat |
| `/help` | List chat commands |

## Chat with a style

```bash
ollama run llama3.2:3b --system "You write short, friendly eBay listing titles."
```

## Work offline

After `ollama pull`, turn off Wi-Fi. Everything runs on your computer. Nothing you type leaves your machine.

## Model cheat sheet

| Model | RAM | Download | Best for |
|-------|-----|----------|----------|
| `llama3.2:1b` | 8 GB | ~1 GB | Old computers, simple tasks |
| `llama3.2:3b` | 8 GB | ~2 GB | Everyday chat and writing |
| `llama3.1:8b` | 16 GB | ~5 GB | Better writing and reasoning |

## More help

- `docs/install.md` — full install guide
- `docs/models.md` — picking models
- `docs/chat.md` — chatting and prompts
- `site/` — HTML version of this manual

Credit: Asdale Dynamics, LLC.
