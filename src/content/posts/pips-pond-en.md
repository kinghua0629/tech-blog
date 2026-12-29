---
title: "Pip's Pond: An Offline macOS Desktop Study Companion"
published: 2026-12-28
description: An offline, zero-dependency macOS desktop study companion featuring Pip the terrapin, Pomodoro focus sessions, gentle habit tracking, a good-luck nose-rub Easter egg, and zero-guilt encouragement.
image: ./images/pips-pond/focus.png
tags: [macOS, SwiftUI, AppKit, Desktop Pet, Open Source]
category: Projects
draft: false
lang: en
---

> [!TIP]
> **GitHub Repository**: [kinghua0629/PipsPond](https://github.com/kinghua0629/PipsPond) · **Latest Release**: `v1.1.0` ([Releases](https://github.com/kinghua0629/PipsPond/releases)) · **Platform**: macOS 14+ / Apple Silicon (SwiftUI + AppKit, 100% Offline)
>
> 想看中文介绍？[阅读中文版 →](/posts/pips-pond/)

![Pip strolling across the macOS desktop](/images/pips-pond/pip-walk.gif)

Being an international student studying far from home can feel lonely at times—especially late at night in front of a laptop. I wanted a quiet little companion to keep me company while I study, and since I have a pet turtle back home, I thought: why not bring it onto my Mac desktop?

Most productivity apps lean on pressure—broken streaks, red overdue counters, and constant nudges. I wanted the opposite: something quiet, gentle, and completely offline that simply sits in the corner of your screen while you work. That's how **Pip's Pond** (currently at **`v1.1.0`**) came to be—an offline macOS desktop study companion for Apple Silicon Macs, starring **Pip** the little desktop turtle.

## What Pip's Pond Does

### 1. A Desktop Pet That Stays Out of the Way

When idle, Pip strolls around the visible area of your display and pauses when your pointer gets close. Drag Pip anywhere to pick a favorite study seat: once you start a focus session and close the pond panel, Pip sits calmly in that spot until the timer finishes. You can disable **Desktop walks** anytime from the menu bar, and every animation respects macOS **Reduce Motion**.

### 2. Pomodoro Focus Sessions & Fruit Rewards

Focus sessions follow a classic cadence: **25 minutes of focus**, **5-minute short breaks**, and a **15-minute long break** every fourth round, with a live countdown in the menu bar. Breaks begin automatically, while the next focus session always waits for you to start manually.

In **`v1.1.0`**, each completed focus round in a cycle unlocks a different fruit for Pip:
1. Round 1: Blueberry
2. Round 2: Peach
3. Round 3: Strawberry
4. Round 4 (Long break): Watermelon

Feeding Pip serves the newest fruit first, with custom little lines for each one.

### 3. Four Gentle Habits, Wardrobe & Zero Guilt

Click Pip to slide open the pond panel right beside your desktop companion:

![Click Pip to slide open the pond panel](/images/pips-pond/pond-open.gif)

Inside the pond, you can track four small daily habits: **Drink water**, **Focus**, **Take a walk**, and **Rest**.

- Logging walks unlocks three accessories—a **cap**, **scarf**, and **backpack**—that you can mix and match in Pip's wardrobe.
- Tapping **Rest** switches the pond to nighttime and tucks Pip into the shell.
- **No guilt**: taking days off carries zero penalties. Only the daily checklist and explicit sleep state reset on a new calendar day.

[grid]
![The pond panel with four daily habits](./images/pips-pond/pond.png)
![Pip's wardrobe with a cap, scarf, and backpack](./images/pips-pond/wardrobe.png)
![Nighttime rest mode with Pip tucked in](./images/pips-pond/rest.png)
[/grid]

### 4. Rub Pip's Nose for Good Luck

As a nod to the University of Maryland tradition of rubbing Testudo's nose before exams, simply move your pointer back and forth over Pip's nose without clicking (or pick **Rub Pip's Nose** from the menu bar). Pip's nose glows gold, sparkles appear, and a good-luck message pops up.

![Rubbing Pip's nose for gold sparkles and good luck](/images/pips-pond/nose-rub.gif)

### 5. One-Minute Demo Mode

Pick **Try a one-minute day** from Welcome to experience a full day compressed into 60 seconds (10 s focus, 3 s short break, 6 s long break). Demo mode never touches your real save—turning it off restores your normal progress and active timer immediately.

![Welcome window with live start and one-minute demo mode](./images/pips-pond/welcome.png)

![Focus mode with Pip sitting beneath the countdown](./images/pips-pond/focus.png)

## Under the Hood

- **Swift 6 + SwiftUI + AppKit, Zero Dependencies**: `Desktop.swift` owns AppKit floating panels, menu bar controls, dragging, and display bounds; `Stroll.swift` interpolates desktop walking paths; `Rub.swift` detects pointer nose-rubbing; `Pond.swift` manages daily state, rewards, Pomodoro cycles, and local `UserDefaults` (`pond.v1` JSON) persistence. The core model files build independently of AppKit/SwiftUI so `Checks/PondChecks.swift` can verify logic directly via `swiftc`.
- **100% Vector-Drawn in Code**: Aside from app icon assets, Pip, the fruits, the wardrobe items, and the day/night campus pond are all drawn programmatically via SwiftUI `Canvas` paths (`Ink.swift`, `Pip.swift`, `Campus.swift`). Even the app icon PNGs are generated from the exact same vector drawing code using `Checks/RenderIcon.swift`.
- **Custom Pond Slide Animation**: Rather than letting `NSPopover`'s built-in animation pop over Pip and jump sideways, `animatePond` smoothly translates the whole window so rounded corners, arrow, and shadow stay unified.
- **Low-CPU Optimization (`v1.1.0`)**: Visibility checks pause Pip whenever the pond is closed or obscured by other windows, idle breathing pauses during active walks or tricks, and the idle breathing cadence dropped from `12 fps` to `4 fps`.
- **Strictly Offline & Backward-Compatible**: Sandboxed with **no network entitlement**, no login, no telemetry, and no external activity tracking. Supports **macOS 14+**, adopting native Liquid Glass (`Glass.swift`) and optional on-device Foundation Models phrases on **macOS 26+** with instant local fallback.

> [!NOTE]
> **Authorship & License Note**: Pip's Pond started as a learning prototype—I supplied the concept, interaction requirements, color references, and design iterations, with prototyping and implementation assistance from OpenAI Codex and Claude Code. The source code is released under the MIT License; however, Pip's character artwork, app icon, and screenshots are adapted from a Maryland terrapin mascot reference and are not covered by the MIT reuse license.

## Download & Build from Source

Requires an **Apple Silicon Mac** running **macOS 14 or later**:

1. **Download DMG**: Grab the latest DMG from [GitHub Releases](https://github.com/kinghua0629/PipsPond/releases/latest) (or the auto-built `nightly` prerelease), open it, and drag **Pip's Pond** to Applications. Since the app is not notarized, if macOS blocks it on first launch, open **System Settings → Privacy & Security** and choose **Open Anyway**.
2. **Build from source** (Xcode 27+ recommended for full macOS 26 Liquid Glass / Foundation Models support):

```bash
git clone https://github.com/kinghua0629/PipsPond.git
cd PipsPond
open PipsPond.xcodeproj
```

Run the standalone model checks anytime with:

```bash
mkdir -p .build
xcrun swiftc PipsPond/Pond.swift PipsPond/Stroll.swift PipsPond/Rub.swift Checks/PondChecks.swift -o .build/checks
.build/checks
```

Hope this quiet little terrapin makes your study sessions a bit calmer and brighter—feel free to visit the [GitHub repo](https://github.com/kinghua0629/PipsPond) or leave a comment below!
