---
title: "Terp Daily: A Native iOS Campus Companion for UMD"
published: 2026-12-29
description: A local-only, zero-backend native iOS app for University of Maryland students featuring campus news, event filtering, semester planning, walking times, Live Activities, and on-device Apple Intelligence summaries.
image: ./images/terp-daily/cover.png
tags: [iOS, SwiftUI, Apple Intelligence, UMD, Open Source]
category: Projects
draft: false
lang: en
---

> [!TIP]
> **GitHub Repository**: [kinghua0629/Terp-Daily](https://github.com/kinghua0629/Terp-Daily) · **Latest Release**: `v1.4.0` ([Releases](https://github.com/kinghua0629/Terp-Daily/releases)) · **Platform**: iOS 26+ (SwiftUI + SwiftData + Foundation Models)
>
> 想看中文介绍？[阅读中文版 →](/posts/terp-daily/)

Keeping up with campus life at the University of Maryland usually means juggling half a dozen sites—Maryland Today and The Diamondback for news, TerpLink for student events, Maryland Athletics for game schedules, CS and Clark School pages for department updates, plus Testudo and the Registrar for classes, finals, and deadlines.

**Terp Daily** (formerly UMD Events, renamed in `v1.2.1` and now at **`v1.4.0`**) is my answer to that: a **local-only, zero-backend, native iOS app** built for iOS 26+ that brings UMD news, campus events, and semester planning together in one place—with full English and Simplified Chinese localization and a native Liquid Glass bottom tab bar.

## Screenshots

[grid]
![Today tab with upcoming schedule and suggested events between classes](./images/terp-daily/today.png)
![Events filtered by Free Food and Fits My Schedule](./images/terp-daily/events.png)
![Full-story reader with on-device summary](./images/terp-daily/story.png)
[/grid]

[grid]
![Weekly schedule in Maryland time with registration deadlines](./images/terp-daily/week.png)
![Class schedule with final exam overlap detection](./images/terp-daily/classes.png)
![Registration deadlines with customizable reminders](./images/terp-daily/deadlines.png)
[/grid]

## Key Features

### 1. Semester & Academic Planning

Under **More → Academic Planning**, Terp Daily includes tools built specifically around UMD scheduling workflows:

- **Class Schedule & Section Preview**: Pick a term and look up courses (e.g., `CMSC132`) with section details and average course GPA from umd.io, Testudo, and PlanetTerp. Previewing a section highlights overlapping meetings, final exam conflicts, gaps between classes, and estimated walking times between known campus buildings. When switching sections, you can choose to keep your custom final exam corrections.
- **Class Live Activities (New in `v1.4.0`)**: Opt in to track your current class, time remaining, and next classroom right on the Lock Screen and Dynamic Island. Tapping jumps directly to the building on Campus Map, and the activity advances automatically to your next class.
- **Weekly Schedule**: Browse Monday through Sunday in Maryland time—even when traveling across time zones—with Apple Maps walking time estimates and tight-transfer warnings between back-to-back classes, plus optional Calendar integration.
- **GPA Calculator & Term Progress**: Supports both undergraduate and graduate grading rules, imports course names from your saved timetable, estimates semester and cumulative GPA, and tracks term completion alongside separate countdowns to your next break and next known final.
- **Registration Deadlines**: Syncs add, drop, and refund dates directly from the Registrar once a day with customizable local reminders.

### 2. Campus Events, News & Personalized Morning Brief

- **Today & Morning Brief (New in `v1.4.0`)**: The top of the All tab highlights your next class, exam, or saved event and suggests campus events that fit cleanly into the gap before it (leaving a 10-minute buffer on both sides). Below it, the **Morning Brief** combines College Park weather (via Open-Meteo), today's classes, saved events, and campus headlines—enhanced with on-device Apple Intelligence summaries when available, and completely usable offline or on devices without Apple Intelligence.
- **Practical Event Filtering**: Combine **Free Food**, **Fits My Schedule**, and **Saved Only** with quick time filters (Today, Tomorrow, This Weekend). Bookmarking an event schedules a pre-event reminder and alerts you if the organizer moves or cancels it.
- **Built-in Campus Map**: Tap any recognized building in an event or class to inspect it on the campus map, search by building code, and check today's library hours.

![Built-in UMD Campus Map with building codes](./images/terp-daily/map.jpg)

- **Saved Searches & Keyword Alerts (New in `v1.4.0`)**: Save any query and filter combination (such as "career fair" + Fits My Schedule) to reopen live matches from Search and optionally receive deduplicated refresh notifications without initial backlog spam.
- **Full-Story Reader & On-Device Translation**: Read full articles cleanly inside the app with subheadings and lists preserved. On non-English systems, translate titles, summaries, full article text, or entire lists on-device.
- **Custom Feeds**: Alongside the 8 built-in campus sources (Maryland Today, The Diamondback, TerpLink Events, Terps Home/Away Games, UMD Alerts, Maryland Athletics, UMD CS, and Clark School of Engineering), you can subscribe to any HTTPS RSS, Atom, or iCalendar feed (`webcal://` links are upgraded to HTTPS automatically).

### 3. Deep iOS Integration

- **Home & Lock Screen Widgets**: Dedicated widgets for upcoming campus events/news and your next classes.
- **Control Center, Spotlight & Siri**: Launch any screen from Control Center, search fetched campus news and events directly from Spotlight, and ask Siri using App Intents (always formatted in Maryland time).
- **Adaptive Layouts (New in `v1.3.1`)**: Wide displays (such as iPhone Duo) switch Weekly Schedule and Campus Map into side-by-side layouts while keeping regular iPhones compact and portrait-focused.

## Architecture & Engineering Choices

1. **Local-Only, No Server**: All feed fetching, parsing, SwiftData storage, on-device summarization, and local notification scheduling run directly on the iPhone via `BGAppRefreshTask` and pull-to-refresh. Your schedule, bookmarks, and GPA estimates stay on your device.
2. **Native Swift Stack with Zero Third-Party Dependencies**: Built with SwiftUI, SwiftData, and Apple's Foundation Models framework—even HTML scraping and article extraction are implemented without external packages like SwiftSoup.
3. **Graceful Fallbacks**: Apple Intelligence enhances headlines and briefs when available, while older or offline devices fall back seamlessly to feed summaries and locally assembled briefs.
4. **Automated Testing & CI**: Backed by **159 Swift Testing cases** running in GitHub Actions on every pull request and push to `main`, alongside automatic `nightly` builds and release `.ipa` artifacts.

## Build & Run

> [!NOTE]
> Unsigned `.ipa` packages are published on GitHub Releases (`nightly` and versioned releases), but installing on an iPhone requires signing with an Apple account—and third-party signers that alter the App Group can break widget data sharing. Building directly from source in Xcode is recommended.

Requirements: Xcode with the **iOS 26 SDK or later** (no packages or backend setup required).

```bash
git clone https://github.com/kinghua0629/Terp-Daily.git
cd Terp-Daily
open UMDEvents.xcodeproj
```

Select the `UMDEvents` scheme and an iPhone simulator or device, then run. For on-device widget sharing, configure signing with an Apple development team that supports App Groups (`group.com.kinghua.UMDEvents`).

If you're a fellow Terp—or just curious about SwiftUI, iOS 26 APIs, and local-first apps—feel free to check out the [GitHub repository](https://github.com/kinghua0629/Terp-Daily) and share your feedback!
