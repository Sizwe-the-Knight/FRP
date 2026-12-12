---
{
  "status": "published",
  "author": "FRP editorial desk",
  "reviewed": "2026-12-12",
  "keywords": [
    "ai",
    "local",
    "locally",
    "computer",
    "model",
    "llm",
    "offline",
    "chat",
    "chatbot",
    "write"
  ],
  "aliases": [
    "Ollama"
  ],
  "replaces": [
    "ChatGPT",
    "LM Studio"
  ],
  "sources": [
    {
      "id": "repo",
      "title": "Ollama repository and MIT licence",
      "url": "https://github.com/ollama/ollama",
      "checked": "2026-12-12"
    },
    {
      "id": "win",
      "title": "Ollama Windows requirements",
      "url": "https://docs.ollama.com/windows",
      "checked": "2026-12-12"
    },
    {
      "id": "mac",
      "title": "Ollama macOS requirements",
      "url": "https://docs.ollama.com/macos",
      "checked": "2026-12-12"
    },
    {
      "id": "faq",
      "title": "Ollama local and cloud behaviour",
      "url": "https://docs.ollama.com/faq",
      "checked": "2026-12-12"
    },
    {
      "id": "pricing",
      "title": "Ollama pricing",
      "url": "https://ollama.com/pricing",
      "checked": "2026-12-12"
    },
    {
      "id": "app",
      "title": "Ollama: the desktop app's chat window",
      "url": "https://ollama.com/blog/new-app",
      "checked": "2026-12-12"
    },
    {
      "id": "gemma",
      "title": "Ollama: Gemma 3 sizes",
      "url": "https://ollama.com/library/gemma3",
      "checked": "2026-12-12"
    }
  ],
  "githubGuide": true,
  "slug": "ollama-local-ai-starting-point",
  "title": "Can your laptop run its own AI for free?",
  "description": "Ollama puts an AI on your own computer. No monthly bill, more privacy, and a few catches worth knowing first.",
  "kind": "software",
  "sections": [
    "The Current"
  ],
  "categories": [
    "Local AI"
  ],
  "order": 20,
  "art": "folder",
  "color": "lime",
  "creator": {
    "name": "Ollama and contributors",
    "url": "https://github.com/ollama/ollama"
  },
  "officialUrl": "https://ollama.com/",
  "repositoryUrl": "https://github.com/ollama/ollama",
  "docsUrl": "https://docs.ollama.com/faq",
  "reality": {
    "does": "Downloads AI models and lets you chat with them on your own computer.",
    "free": "Running AI on your own computer is $0. Ollama also sells paid plans for AI that runs on its computers. Each AI model has its own licence too.",
    "device": "Windows and Mac have an app, and there's a Linux version. What you can run depends on the AI you pick, so start small.",
    "difficulty": "FRP's take: installing it is easy. Finding the right AI for your computer takes some trial and error.",
    "catch": "The AIs a normal laptop can run are smaller, so expect more mistakes. Some AIs in Ollama run on its computers instead of yours."
  },
  "requirements": {
    "systems": [
      {
        "os": "Windows",
        "versions": "Windows 10 22H2 or newer, Home or Pro",
        "architectures": null
      },
      {
        "os": "macOS",
        "versions": "macOS Sonoma 14 or newer",
        "architectures": [
          "arm64",
          "x64"
        ]
      }
    ],
    "cpu": "macOS: Apple M series supports CPU/GPU; Intel x86 is CPU-only.",
    "ramGb": null,
    "gpu": null,
    "storageGb": null,
    "installation": "desktop app",
    "scope": "Desktop app overview, not a minimum for any particular model. Linux is not assessed in this starter entry.",
    "limitations": [
      "RAM and GPU suitability depend on the chosen model and configuration.",
      "Windows documentation lists 4 GB for the application alone; models require additional space. No cross-platform total is verified here.",
      "Missing platforms in this assessment are not a declaration that the project cannot run there."
    ],
    "evidence": [
      "win",
      "mac",
      "faq"
    ]
  }
}
---

## The short version

- **Curious about AI and have a decent laptop?** Try it. It's free to run on your own computer, and your chats stay with you.
- **Just want quick answers?** Stick with ChatGPT. It's easier, and it'll beat most things a normal laptop can run.
- **Old or basic laptop?** Start with the smallest AI you can find, and keep your expectations low.

## So what is it?

When you use ChatGPT, your question travels to a company's computers, also known as [the cloud](../../setup/#word-cloud), and the answer comes back. Ollama flips that. You download an AI and it [runs locally](../../setup/#word-local), which just means on your own computer.

The AI part is called an [LLM](../../setup/#word-llm), short for "large language model". It has learned from a huge amount of writing, so it can write back. ChatGPT runs on one too.

Ollama isn't the AI itself. Think of a games console. Ollama is the console, and the AI [models](../../setup/#word-model) are the games. You choose which one to load, and the bigger ones need a stronger machine.

## Why would you bother?

**It's more private.** Ollama says it [can't see what you type](https://docs.ollama.com/faq) when the AI runs on your computer.

**There's no monthly bill.** Running AI on your own computer [costs $0](https://ollama.com/pricing). The paid plans are for using Ollama's computers instead.

**You get to pick.** Big companies give some of their AIs away. Gemma comes from Google and Llama comes from Meta, and you can try both.

## Don't let the GitHub page scare you

Ollama is [open source](../../setup/#word-open-source), so you may get sent to [its page](https://github.com/ollama/ollama) on [GitHub](../../setup/#word-github). You'll see a wall of files. That's the [repo](../../setup/#word-repo), the project's home. Scroll past the files to the [README](../../setup/#word-readme), which is the "start here" page.

You don't need any of that to use it, though. There's a normal download.

## Your first chat

1. Get the app from [Ollama's download page](https://ollama.com/download) and install it like any other. It [has a chat window](https://ollama.com/blog/new-app), so you can skip the [terminal](../../setup/#word-terminal) commands you might see in videos.
2. Open it and look for **gemma3:4b** in the list of models. It's about a [3.4 GB download](https://ollama.com/library/gemma3), so use Wi-Fi.
3. Ask it something you already know the answer to. That's the quickest way to see how far you can trust it.
4. Painfully slow? Try **gemma3:1b**. It's under 1 GB.

## The catch

**Size matters.** The [4B](../../setup/#word-parameters) in a name tells you how big the AI is. It has to fit in your computer's [memory](../../setup/#word-ram) while it's working. FRP's rule of thumb: pick one whose download is less than half your memory. With 8 GB, that means staying under 4 GB.

**Small AIs get things wrong.** They can sound sure and still be making it up. Check anything that matters.

**Not everything in Ollama stays on your computer.** Some of its AIs run on Ollama's computers. Ollama says it doesn't store those chats or train on them, but they do leave your machine. If privacy is why you're here, pick one you download.

Not sure how much memory you have? [Check your setup](../../setup/).

FRP hasn't tested Ollama hands-on yet. This comes from Ollama's own pages, checked on 12 December 2026.
