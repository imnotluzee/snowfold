# Sources and rights · 来源与授权

[English README](../README.md) · [中文首页](../README.zh-CN.md)

## Design inspiration · 设计灵感

小红书创作者纪霓香的[《紫藤文件夹的教程来啦～》](https://xhslink.com/o/AAbKJqskDp9)提供了设计思路和实现方向。根据项目方确认，教程未提供项目源码。原帖及其内容归原作者所有，鸣谢用于记录灵感来源。

The Snowfold team credits 纪霓香’s Wisteria Folder tutorial for the concept and general approach. The team confirms the tutorial supplied no project source code. The linked post belongs to its creator and falls outside this repository’s license.

## Snowfold · 项目原创内容

项目方独立完成了冬日主题的产品设计、交互、视觉和工程实现。Snowfold 沿用项目方自行开发的玻璃与动效代码，并将游戏状态和示例卡池独立组织。项目代码及随附文档采用 [MIT 许可证](../LICENSE)。

The team independently designed and implemented Snowfold, including the winter artwork, glass folder and gestures. The standalone game uses the team’s own visual implementation with local card pools and collections. The code and accompanying documentation are distributed under the [MIT License](../LICENSE).

| 文件 / File | 来源与用途 / Origin and use |
| --- | --- |
| [index.html](../index.html) | 原创 CSS 玻璃、指针交互、内联 SVG 挂雪及 Canvas 2D 飘雪。Original CSS, gestures, inline SVG charms and Canvas 2D snowfall. |
| [game.js](../game.js) · [cards.js](../cards.js) | 双面抽卡、本地收藏与虚构示例。Game logic, local collections and fictional examples. |
| [embed.html](../embed.html) | 项目自制的静态嵌入示例。First-party iframe example. |
| [play.jpg](../media/play.jpg) | 真实游戏展牌截图。Screenshot of the running game. |
| [winter.jpg](../media/winter.jpg) | 浅色介绍片开场设计稿。Original Light Edition artwork using the project’s snowflake. |

## Fonts and dependencies · 字体与依赖

游戏使用浏览器原生接口和设备字体。仓库未捆绑第三方脚本、字体文件、外部图标或 Shader。浅色设计稿的文字已栅格化，排版使用 Bodoni Moda 和 Noto Serif SC，两者字体软件均适用 SIL Open Font License 1.1。

The game uses browser APIs and installed system fonts. It ships no third-party scripts, font files, icon packs or shaders. The winter artwork contains rasterized lettering. The two typefaces used to create it have their own SIL Open Font License 1.1 terms.

- [Bodoni Moda · OFL 1.1](https://github.com/google/fonts/blob/main/ofl/bodonimoda/OFL.txt)
- [Noto Serif SC · OFL 1.1](https://github.com/google/fonts/blob/main/ofl/notoserifsc/OFL.txt)
