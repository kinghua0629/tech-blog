---
title: Pip's Pond：一只陪你专注学习的离线 macOS 桌面小乌龟
published: 2026-12-28
description: 一款完全离线、零第三方依赖的 macOS 桌面学习伴侣：让小水龟 Pip 在桌面上漫步，用番茄钟专注、轻习惯打卡、摸鼻子求好运彩蛋和零焦虑的正向反馈陪你学习。
image: ./images/pips-pond/focus.png
tags: [macOS, SwiftUI, AppKit, 桌面宠物, 开源项目]
category: 项目
draft: false
lang: zh_CN
---

> [!TIP]
> **GitHub 仓库**：[kinghua0629/PipsPond](https://github.com/kinghua0629/PipsPond) · **最新版本**：`v1.1.0`（[Releases](https://github.com/kinghua0629/PipsPond/releases)） · **平台**：macOS 14+ / Apple Silicon（SwiftUI + AppKit，完全离线）
>
> Looking for English? [Read the English version →](/posts/pips-pond-en/)

![Pip 在 macOS 桌面上悠闲漫步](/images/pips-pond/pip-walk.gif)

作为一个人在海外读书的留学生，深夜对着屏幕赶作业、复习的时候，偶尔还是会觉得有些孤单，总想着学习时能有一个安静的小家伙陪在身边。正好家里养了一只小乌龟，于是我萌生了一个念头：干脆把它“带”到我的电脑桌面上来吧。

市面上的专注与习惯打卡软件大多很“严格”——断签会清零连胜，拖延会弹出红色警告，用着用着反而更容易焦虑。而我想要的只是一个安静、温柔、完全离线的桌面伙伴，在我学习的时候静静待在屏幕角落。于是就有了 **Pip's Pond**（目前已发布 **`v1.1.0`**）——一款面向 Apple Silicon Mac 的原生 macOS 桌面学习伴侣，主角就是这只名叫 **Pip** 的桌面小乌龟。

## 它能做什么？

### 1. 不打扰人的桌面小伴侣

空闲时，Pip 会在当前屏幕的可见范围内自己溜达，鼠标指针靠近时会停下来看你；你可以随时把它拖到屏幕任意角落，选定一个顺眼的“学习座位”。开启专注后，关闭池塘面板，Pip 就会乖乖坐在那个位置陪你倒计时。如果你希望桌面更安静，也可以在菜单栏一键关闭 **Desktop walks**，而且所有动画都尊重 macOS 的「减少动态效果（Reduce Motion）」。

### 2. 番茄钟专注 + 水果奖励循环

Pip's Pond 内置了经典的番茄钟节奏：**25 分钟专注 → 5 分钟短休**，每完成 4 轮触发一次 **15 分钟长休**，并在菜单栏实时显示倒计时。休息会自动开始，而下一轮专注永远等你主动点击，不会催促你。

在 **`v1.1.0`** 中，每一轮专注结束都会按顺序为 Pip 挣来不同的水果奖励：
1. 第一轮：蓝莓（Blueberry）
2. 第二轮：桃子（Peach）
3. 第三轮：草莓（Strawberry）
4. 第四轮（长休）：大西瓜（Watermelon）

喂给 Pip 吃不同水果时，它还会给出专属的小台词。

### 3. 四个轻习惯、衣柜换装与零负罪感

点击桌上的 Pip，一汪小池塘就会从它身旁滑出：

![点击 Pip 滑出池塘面板](/images/pips-pond/pond-open.gif)

在池塘里你可以轻松记录四件小事：**喝水（Drink water）**、**专注（Focus）**、**散步（Take a walk）** 和 **休息（Rest）**。

- 记录散步会依次解锁三件小配饰——**棒球帽、围巾和小背包**，可以随时打开衣柜给 Pip 自由搭配。
- 学习结束、准备睡觉时，点一下 Rest 就能把池塘切换到夜色，哄 Pip 缩回龟壳里安心入睡。
- **No guilt（零负罪感）**：就算好几天没打开应用，也不会有任何惩罚或扣分，到了新的一天只重置每日清单和睡眠状态。

[grid]
![池塘主面板与四项日常轻习惯](./images/pips-pond/pond.png)
![Pip 的衣柜：帽子、围巾与背包](./images/pips-pond/wardrobe.png)
![夜晚模式：哄 Pip 缩进壳里休息](./images/pips-pond/rest.png)
[/grid]

### 4. 考试前摸摸 Pip 的鼻子求好运

在马里兰大学有一个很有趣的传统：考试前大家会去摸校园里 Testudo 铜像的鼻子祈求好运。我把这个小彩蛋也做进了 Pip's Pond——**不用按下鼠标**，直接用指针在 Pip 鼻尖上来回轻抚（或在菜单栏点击 **Rub Pip's Nose**），它的鼻子就会慢慢亮起金光、冒出星光粒子，并送上一句好运祝福。

![抚摸 Pip 的鼻子触发金色好运彩蛋](/images/pips-pond/nose-rub.gif)

### 5. 一分钟体验模式（Demo Mode）

如果你第一次打开它，想先完整体验一遍所有交互，可以直接在欢迎界面选择 **Try a one-minute day**。Demo 模式会把一整天浓缩进 60 秒（专注 10 秒、短休 3 秒、长休 6 秒），方便你一口气试完专注、收水果、喂食、换装和哄睡——而且 Demo 状态**完全不会覆盖**你的真实学习存档，关闭 Demo 后原本的计时和进度会自动恢复。

![欢迎界面：直接开始或体验一分钟演示](./images/pips-pond/welcome.png)

![专注模式：Pip 坐在倒计时下方陪伴学习](./images/pips-pond/focus.png)

## 技术实现与背后的小细节

Pip's Pond 的代码量非常克制，却踩了不少 macOS 桌面宠物特有的细节坑：

- **Swift 6 + SwiftUI + AppKit 混合架构，零第三方依赖**：
  - `Desktop.swift` 负责 AppKit 悬浮面板、菜单栏控制、拖拽与屏幕可见区域边界；
  - `Stroll.swift` 计算屏幕内漫步路径并把行走距离映射给四肢摆动；
  - `Rub.swift` 独立处理鼠标指针往复抚摸鼻尖的手势识别；
  - `Pond.swift` 封装每日状态、奖励规则、番茄钟周期与本地 UserDefaults（`pond.v1` JSON）持久化。这三个核心模型文件不依赖 SwiftUI 或 AppKit，可以直接单独编译运行 `Checks/PondChecks.swift` 做状态校验。
- **纯代码矢量绘制**：除了应用图标外，整个项目几乎没有外部位图素材。Pip 的身体姿态、水果、配饰和整个池塘昼夜场景全部通过 SwiftUI `Canvas` 与自定义 `Pen`（`Ink.swift`、`Pip.swift`、`Campus.swift`）用路径绘制出来，甚至应用图标本身也是由独立脚本 `Checks/RenderIcon.swift` 直接用同一套矢量代码渲染生成的。
- **丝滑的池塘弹窗动画**：原生的 `NSPopover` 弹出动画会先遮住 Pip 再突然跳开，观感很生硬。所以我关闭了系统默认弹出动画，在 `Desktop.swift` 中用 `animatePond` 整体平滑移动窗口，让圆角、指向箭头与阴影始终保持一体。
- **极致省电优化（`v1.1.0` 重点改进）**：桌面常驻宠物如果一直高频重绘非常吃 CPU。在 `v1.1.0` 中，我加入了窗口可见性检测——当池塘关闭或窗口被其他应用完全遮挡时自动暂停绘制；散步或互动动画已经触发重绘时停掉呼吸帧；同时将静息呼吸帧率从 `12 fps` 降到了 `4 fps`，日常挂在桌面上几乎无感。
- **完全离线 + 跨版本适配**：应用在沙盒下运行且**不申请任何网络权限**，没有账号、没有云同步、也不监控其他窗口。界面支持 **macOS 14+**，在 **macOS 26+** 上通过 `Glass.swift` 自动启用原生 Liquid Glass 质感与可选的端侧 Foundation Models 陪伴短句（不可用、超时或生成失败时瞬间回退到本地文案）。

> [!NOTE]
> **关于创作与开源协议的说明**：Pip's Pond 最初是我的一个学习原型项目，由我构思创意、定义交互细节、提供配色与参考并持续打磨，同时借助 OpenAI Codex 与 Claude Code 协作完成了 Swift 实现、动画打磨、自动化构建脚本和文档整理。项目源码采用 MIT License 开源，但 `Pip.swift` 中的角色绘制、应用图标及截图参考了马里兰水龟吉祥物造型，未包含在 MIT 复用授权范围内，请勿直接复用角色美术素材。

## 下载与从源码构建

Pip's Pond 支持 **Apple Silicon（arm64）** 芯片与 **macOS 14 及以上系统**：

1. **直接下载安装包**：前往 [GitHub Releases](https://github.com/kinghua0629/PipsPond/releases/latest) 下载最新 DMG（每次推送到 `main` 也会自动生成 `nightly` 预发布包），打开后拖入「应用程序」即可。由于应用尚未经过 Apple 公证，首次打开若被系统拦截，前往 **系统设置 → 隐私与安全性** 点击 **仍要打开** 即可运行。
2. **从源码编译运行**（需要 Xcode 27 或更高版本以启用完整 macOS 26 特性）：

```bash
git clone https://github.com/kinghua0629/PipsPond.git
cd PipsPond
open PipsPond.xcodeproj
```

也可以直接运行独立的核心模型校验：

```bash
mkdir -p .build
xcrun swiftc PipsPond/Pond.swift PipsPond/Stroll.swift PipsPond/Rub.swift Checks/PondChecks.swift -o .build/checks
.build/checks
```

希望这只安静散步的小乌龟，也能陪你度过几段专注又放松的学习时光。欢迎去 [GitHub 仓库](https://github.com/kinghua0629/PipsPond) 逛逛，或者在下方留言告诉我你的体验和想法！
