---
title: Terp Daily：写给马里兰大学学生的原生 iOS 校园助手
published: 2026-12-29
description: 一款面向马里兰大学（UMD）学生的零后端原生 iOS 应用，整合校园新闻、活动筛选、课表与期末考冲突检查、教学楼步行时间估算、灵动岛实时活动及端侧 Apple Intelligence 摘要。
image: ./images/terp-daily/cover.png
tags: [iOS, SwiftUI, Apple Intelligence, UMD, 开源项目]
category: 项目
draft: false
lang: zh_CN
---

> [!TIP]
> **GitHub 仓库**：[kinghua0629/Terp-Daily](https://github.com/kinghua0629/Terp-Daily) · **最新版本**：`v1.4.0`（[Releases](https://github.com/kinghua0629/Terp-Daily/releases)） · **平台**：iOS 26+（SwiftUI + SwiftData + Foundation Models）
>
> Looking for English? [Read the English version →](/posts/terp-daily-en/)

作为一名马里兰大学（University of Maryland）的学生，每天想跟进校园动态其实挺零散的：新闻要看 Maryland Today 和校报 The Diamondback，活动在 TerpLink，主客场比赛在 Maryland Athletics，学院动态散落在 CS 和 Clark 工程学院网页里，选课与期末考时间又得去查 Testudo 和 Registrar。

于是我写了一款**纯原生、零后端、数据留在本地**的 iOS 应用——**Terp Daily**（中文名「UMD 校园资讯」，最早叫 UMD Events，在 `v1.2.1` 正式更名，目前已迭代到 **`v1.4.0`**），把校园资讯、活动发现与学期规划装进一个轻量、原生的 iPhone App 里。

## 界面一览

应用面向 iOS 26 及以上系统设计，采用原生的 Liquid Glass 底部标签栏，并完整支持英文与简体中文界面：

[grid]
![Today 首页与课间活动推荐](./images/terp-daily/today.png)
![按免费食物与课表空隙筛选活动](./images/terp-daily/events.png)
![应用内全文阅读与端侧摘要](./images/terp-daily/story.png)
[/grid]

[grid]
![按马里兰时间展示的周课表与截止日](./images/terp-daily/week.png)
![课表与期末考冲突预警](./images/terp-daily/classes.png)
![选课与退课截止日提醒](./images/terp-daily/deadlines.png)
[/grid]

## 核心功能

### 1. 学期与学业规划（Academic Planning）

在底部 **More → Academic Planning** 中，集中了一整套围绕选课与日常上课场景打磨的工具：

- **课表与选课预览（Class Schedule）**：选择学期并搜索课程（例如 `CMSC132`），查询时结合 umd.io、Testudo 与学生社区网站 PlanetTerp（附带课程平均 GPA 参考）。点选任意 Section 即可预览上课时间冲突、期末考时间重叠、课间空隙，以及已知教学楼之间的步行耗时；切换 Section 时可以选择保留已手动修正的期末考信息，避免误覆盖。
- **上课实时活动（Class Live Activities，`v1.4.0` 新增）**：开启后可在锁屏界面与灵动岛实时显示当前课程、剩余时长和下一间教室；点击直接跳转到校园地图对应教学楼，下课后自动顺延到下一节课。
- **周视图（Weekly Schedule）**：统一以马里兰当地时间展示周一到周日的课程、期末考、收藏活动和注册截止日，即使放假旅行跨越时区也不会错乱。连续课程之间会调用 Apple Maps 估算步行时间，并在换场时间偏紧时给出提醒；授权系统日历后还可叠加个人日程。
- **GPA 计算器与学期进度（Term Progress）**：支持本科与研究生计算规则，一键从已保存课表导入课程名，估算本学期与累积 GPA；学期进度页则直观展示当前学期已完成的百分比、下一个假期以及下一场已知期末考的倒计时。
- **注册与选课截止日**：每日自动同步 Registrar 公布的加课、退课与退费节点，按需开启本地提醒。

### 2. 校园活动、资讯与个性化晨间简报

- **Today 与个性化 Morning Brief（`v1.4.0` 新增）**：首页顶部展示你下一节课程、考试或收藏的活动，并自动挑出**刚好能塞进课间空档**的校园活动（前后预留 10 分钟缓冲）。紧随其后的 **Morning Brief** 将 Open-Meteo 提供的 College Park 当日天气、今日课表、收藏活动与校园头条整合在一起；在支持 Apple Intelligence 的设备上自动生成端侧 AI 摘要，离线或不支持 AI 的机型也能完整使用。
- **高实用度活动筛选**：在 Events 页面可以自由组合 **Free Food（免费食物）**、**Fits My Schedule（契合课表）** 与 **Saved Only（仅看收藏）**，并按今天、明天、本周末过滤。右滑即可收藏活动，收藏后不仅有开场前提醒，主办方修改时间或取消活动时也会及时通知。
- **内置校园地图**：点击活动或课程中的教学楼名称即可直接定位到校园地图，也可以在 **More → Campus Map** 按教学楼代码搜索，并查看当日图书馆开放时间。

![内置校园地图与教学楼定位](./images/terp-daily/map.jpg)

- **保存搜索与关键词提醒（`v1.4.0` 新增）**：可以把任意搜索词与筛选组合（比如“career fair” + 契合课表）保存下来，随时打开查看实时匹配结果，并可选开启刷新提醒；应用会自动屏蔽历史积压并对重复匹配去重。
- **全文阅读与端侧翻译**：应用内直接呈现完整正文，保留小标题与列表并剔除网页杂项；当 iPhone 系统语言不是英文时，支持对文章标题、原文摘要、正文乃至整个列表标题进行**端侧离线翻译**。
- **自定义订阅源**：除了内置的 8 个官方与校内数据源（Maryland Today、The Diamondback、TerpLink Events、Terps 主客场比赛、UMD Alerts、Maryland Athletics、UMD CS、Clark School of Engineering），还支持在设置中手动添加任意 HTTPS 的 RSS、Atom 或 iCalendar 订阅源（`webcal://` 会自动转为 HTTPS）。

### 3. 深度融入 iOS 系统体验

- **桌面与锁屏小组件**：提供「下一场校园活动 / 资讯」与「下一节课」两类小组件，点击直达详情或校园地图。
- **控制中心与 Spotlight**：可将 Terp Daily 按钮加入控制中心直达指定页面；已抓取的新闻与活动也会自动接入系统 Spotlight 全局搜索。
- **Siri 语音查询**：通过 App Intents 接入 Siri，同样统一按马里兰时间播报活动信息。
- **宽屏自适应布局（`v1.3.1` 新增）**：在宽屏设备（如 iPhone Duo）上自动启用周课表与校园地图的分栏视图，同时保持常规 iPhone 的紧凑竖屏体验。

## 技术架构与设计取舍

1. **零后端、本地优先（Local-Only）**：不搭中间服务器，所有抓取、解析、SwiftData 持久化、摘要与通知调度都在 iPhone 上完成（借助 `BGAppRefreshTask` 与下拉刷新）。你的课表、收藏与 GPA 估算都只留在自己的设备里，只有查询课程信息时会向 umd.io、Testudo 和 PlanetTerp 请求对应课程代码的数据。
2. **纯原生 Swift 技术栈，零第三方依赖**：基于 SwiftUI + SwiftData + Foundation Models 构建，连 HTML 列表与正文解析也没有引入 SwiftSoup 等第三方包，最大程度降低维护成本并第一时间用上 iOS 26 原生特性。
3. **优雅降级**：Apple Intelligence 摘要是增强项而不是门槛——在不支持的设备或离线环境下，依然可以直接阅读源站摘要与本地拼装的晨间简报。
4. **自动化测试与持续集成**：目前项目包含 **159 个 Swift Testing 测试用例**，每次 PR 和 `main` 分支推送都会在 GitHub Actions 中自动跑通测试、验证 Release 构建，并自动更新 `nightly` 预发布包。

## 如何安装与运行

> [!NOTE]
> GitHub Releases 页面提供了 `nightly` 和正式版本的未签名 `.ipa` 文件，但未签名包需要用 Apple 账号签名后才能安装到真机，且第三方签名工具若修改 App Group 可能导致小组件无法读取数据。推荐直接在 Xcode 中从源码编译运行。

1. 环境要求：安装包含 **iOS 26 SDK 或更高版本**的 Xcode（无需安装额外依赖包，也无需配置服务器）。
2. 克隆仓库并打开工程：

```bash
git clone https://github.com/kinghua0629/Terp-Daily.git
cd Terp-Daily
open UMDEvents.xcodeproj
```

3. 选择 `UMDEvents` scheme 与模拟器或真机，直接运行即可。如果需要在真机上启用小组件数据共享，请为 App 与 Widget 配置支持 App Group（`group.com.kinghua.UMDEvents`）的 Apple 开发者团队。

如果你也是马里兰大学的同学，或者对 SwiftUI、iOS 26 原生特性与端侧 AI 应用感兴趣，欢迎去 [GitHub 仓库](https://github.com/kinghua0629/Terp-Daily) 看看、提 Issue，或者在下方留言交流！
