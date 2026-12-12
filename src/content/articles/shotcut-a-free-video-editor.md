---
{
  "status": "published",
  "author": "FRP editorial desk",
  "reviewed": "2026-12-12",
  "keywords": [
    "video",
    "editor",
    "editing",
    "free",
    "timeline",
    "clips",
    "captions",
    "subtitles",
    "tiktok"
  ],
  "aliases": [
    "Shotcut"
  ],
  "replaces": [
    "CapCut",
    "Premiere Pro",
    "DaVinci Resolve",
    "Final Cut Pro",
    "iMovie",
    "Filmora"
  ],
  "sources": [
    {
      "id": "faq",
      "title": "Shotcut FAQ and requirements",
      "url": "https://www.shotcut.org/FAQ/",
      "checked": "2026-12-12"
    },
    {
      "id": "download",
      "title": "Shotcut download page",
      "url": "https://www.shotcut.org/download/",
      "checked": "2026-12-12"
    },
    {
      "id": "features",
      "title": "Shotcut features list",
      "url": "https://www.shotcut.org/features/",
      "checked": "2026-12-12"
    },
    {
      "id": "captions",
      "title": "Shotcut forum: Speech to Text guide",
      "url": "https://forum.shotcut.org/t/speech-to-text-subtitles/46306",
      "checked": "2026-12-12"
    },
    {
      "id": "vertical",
      "title": "Shotcut forum: How to export vertical video",
      "url": "https://forum.shotcut.org/t/how-to-export-vertical-video/24628",
      "checked": "2026-12-12"
    },
    {
      "id": "fake-app",
      "title": "Shotcut forum: False Android version (2022)",
      "url": "https://forum.shotcut.org/t/false-android-version/31749",
      "checked": "2026-12-12"
    },
    {
      "id": "repo",
      "title": "Shotcut project and GPLv3 licence",
      "url": "https://github.com/mltframework/shotcut",
      "checked": "2026-12-12"
    }
  ],
  "githubGuide": true,
  "slug": "shotcut-a-free-video-editor",
  "title": "Is Shotcut the new CapCut?",
  "description": "A free video editor for your computer that can turn your voice into captions. The catch: no phone app.",
  "kind": "software",
  "sections": [
    "The Current"
  ],
  "categories": [
    "Video editing"
  ],
  "featured": true,
  "order": 10,
  "art": "flower",
  "color": "pink",
  "creator": {
    "name": "Dan Dennedy, Meltytech and Shotcut contributors",
    "url": "https://www.shotcut.org/"
  },
  "officialUrl": "https://www.shotcut.org/",
  "repositoryUrl": "https://github.com/mltframework/shotcut",
  "docsUrl": "https://www.shotcut.org/FAQ/",
  "reality": {
    "does": "Edits existing footage on a timeline. It is not an AI video generator.",
    "free": "The project is open-source under GPLv3. Its FAQ permits commercial use.",
    "device": "Windows, Mac and Linux computers. The download page lists no phone version. The requirements below are for basic SD editing.",
    "difficulty": "FRP assessment: expect to learn timeline editing and exporting. Start with one short clip.",
    "catch": "Saving a project is not the same as exporting a video. Higher-resolution work needs more resources."
  },
  "requirements": {
    "scope": "Basic standard-definition (SD) editing; not HD or 4K.",
    "systems": [
      {
        "os": "Windows",
        "versions": "Windows 10 build 1809 through 11, 64-bit",
        "architectures": [
          "x64",
          "arm64"
        ]
      },
      {
        "os": "macOS",
        "versions": "macOS 12–27",
        "architectures": [
          "x64",
          "arm64"
        ]
      },
      {
        "os": "Linux",
        "versions": "64-bit; glibc 2.35 or newer",
        "architectures": [
          "x64",
          "arm64"
        ]
      }
    ],
    "cpu": "At least one 2 GHz core for SD; documented x86-64 or 64-bit ARM.",
    "ramGb": 4,
    "gpu": {
      "description": "Windows: Direct3D 11. Linux: working OpenGL 2.0. No numeric VRAM minimum verified.",
      "minVramGb": null
    },
    "storageGb": null,
    "installation": "desktop app",
    "limitations": [
      "FAQ lists 8 GB RAM / 4 cores for HD and 16 GB / 8 cores for 4K.",
      "Check the download offered for your exact OS and architecture. Storage needs grow with footage."
    ],
    "evidence": [
      "faq"
    ]
  }
}
---

## The short version

- **Edit on your phone?** Stay where you are. Shotcut only runs on a computer. Its makers have [warned about an Android app using their name](https://forum.shotcut.org/t/false-android-version/31749) that isn't theirs.
- **Edit on a laptop or PC?** Worth trying. It's free, [including for paid work](https://www.shotcut.org/FAQ/).
- **Want it to feel exactly like CapCut?** It won't. It's a more traditional editor, so give yourself an afternoon to learn it.

## Why it's worth a look

**It turns your voice into captions.** Shotcut can [listen to your video and write the subtitles](https://forum.shotcut.org/t/speech-to-text-subtitles/46306). Its makers say to expect some mistakes, so read them before you post.

**It doesn't collect your information.** Shotcut's [own FAQ](https://www.shotcut.org/FAQ/) says the app doesn't collect, store or share any personal information.

**It's open source.** That means anyone can look at how it's made. New to that? [Start with GitHub without the jargon](../github-without-the-jargon/).

## Make your first TikTok-shaped video

1. Get it from the [official download page](https://www.shotcut.org/download/). The site has ads, so look for the link that names your computer, like "Windows installer".
2. **Before you add anything**, go to Settings, then Video Mode, then Non-Broadcast, and pick a vertical option. [Changing it later can mess up your edit](https://forum.shotcut.org/t/how-to-export-vertical-video/24628).
3. Drag in one short clip and make one cut.
4. Want captions? Open View, then Subtitles, and choose "Detect speech". You'll need to download a speech model the first time, and Shotcut lets you do that from the same window.
5. Go to File, then Export, then Video. Saving only keeps your project. Exporting makes the video you can post.

## Will your computer cope?

Shotcut asks for 8 GB of memory for HD video and 16 GB for 4K. Not sure what you have? [Check your setup](../../setup/).

FRP hasn't tested Shotcut hands-on yet. This comes from Shotcut's own pages and forum, checked on 12 December 2026.
