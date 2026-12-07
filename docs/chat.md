# Chatting with Your Local AI — Everyday Use

You have Ollama installed and a model downloaded. Now let us actually talk to it. This guide covers starting a chat, the most useful commands, writing prompts that get good answers, saving your work, and a few real examples for resellers, authors, and curious beginners.

Brought to you by **Asdale Dynamics, LLC**.

## Starting a chat

Open your terminal (Mac or Linux) or PowerShell (Windows) and type:

```bash
ollama run llama3.2:3b
```

You will see a prompt:

```
>>> 
```

Type your message and press Enter. The model replies right there in the terminal. Here is an example session:

```
>>> Write a friendly subject line for an email about a used coffee maker.
Subject: Like-New 12-Cup Coffee Maker - Ready for Your Kitchen
>>> Make it shorter.
Like-New Coffee Maker - Ready to Brew
>>> /bye
```

When you are done, type `/bye` and press Enter, or press `Ctrl` and `D` together. The chat ends, but the model stays on your computer. Next time you run `ollama run llama3.2:3b`, it starts a fresh conversation — it does not remember what you said last time unless you tell it again.

## Useful chat commands

While inside a chat session (`>>>`), these commands work:

| Command | What it does |
|---------|--------------|
| `/bye` | Exit the chat |
| `/set` | Show or change chat settings |
| `/show` | Show information about the current model |
| `/help` | Show a list of commands |

To set a system instruction that shapes how the model behaves for the whole session, start Ollama like this:

```bash
ollama run llama3.2:3b --system "You are a helpful assistant who writes short, friendly eBay listing titles."
```

Every message you send after that gets answered in that style.

## Writing prompts that work

You do not need special training to write a good prompt. Think of it like explaining a task to a smart friend who has never met you: be clear, give a little context, and say what you want back.

**Bad prompt:** `listing`

**Better prompt:** `Write a 30-word eBay title and description for a used stainless steel KitchenAid mixer, beige, works great, includes bowl.`

**Tips:**
- Mention the item condition (new, used, like new).
- Say who it is for (a buyer, a blog reader, a friend).
- Ask for a length ("one sentence," "about 50 words").
- Ask for a tone ("friendly," "professional," "funny").

If the first answer is not what you wanted, reply with a follow-up: `Make it shorter`, `Make it more enthusiastic`, or `Add that it ships from Indiana.`

## Real examples

### eBay reseller: writing a listing

```
>>> Write a friendly eBay title and a two-sentence description for a used Canon PowerShot camera, works great, includes battery and charger, minor scuff on the lens.
Title: Canon PowerShot Digital Camera - Works Great, Includes Battery & Charger
Description: Tested and working perfectly. Comes with battery and charger. There is a minor scuff on the lens that does not affect photos. Ships fast from Indiana.
```

### Author: drafting a book blurb

```
>>> I wrote a memoir about working night shifts as a nurse. Write a warm back-cover blurb, under 100 words, for readers who like honest healthcare stories.
```

### Everyday helper: explaining something

```
>>> Explain how a microwave works, like I am ten years old, in three sentences.
```

### Privacy check: personal information

Because everything runs on your computer, you can safely paste your own drafts, notes, or client information into Ollama. Nothing leaves your machine. That said, do not type in passwords, credit card numbers, or Social Security numbers — not because Ollama sends them anywhere, but because it is a good habit to keep secrets out of any program.

## Saving your conversations

Ollama chats live in the terminal. When you type `/bye`, the conversation is gone from the screen. To keep a copy:

- Select the text in your terminal window, copy it, and paste it into a text file or notes app.
- Or save prompts and answers manually as you go.

If you want to reuse a good prompt later, keep a small text file called something like `prompts.txt` and paste your favorites into it. You can also print your favorite prompts on paper and keep them next to your computer so you never have to remember the exact wording.

## Common problems

**"The model gives weird or short answers."**
- Try a bigger model if you have the RAM (`llama3.1:8b` instead of `llama3.2:3b`).
- Rephrase your prompt with more detail about what you want.

**"It takes a long time to reply."**
- Your computer is doing all the thinking. Close other apps and try the smaller model.

**"I want to start over with a blank conversation."**
- Type `/bye`, then run `ollama run llama3.2:3b` again.

## About this manual

Written by **Asdale Dynamics, LLC**, Dylan Asdale's Indiana LLC focused on beginner-friendly AI education, books, and practical tools. Explained like a friend would: step by step, never condescending.

Credit: Asdale Dynamics, LLC.
