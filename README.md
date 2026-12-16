# HKU 7810A revision notes

[在线阅读](https://shijielu222.github.io/HKU-7810A-revision-notes/) · [计算题专项](https://shijielu222.github.io/HKU-7810A-revision-notes/calc.html) · [模拟做题](https://shijielu222.github.io/HKU-7810A-revision-notes/#practice) · [只练新增 6 题](https://shijielu222.github.io/HKU-7810A-revision-notes/#added) · [全课思维导图](https://shijielu222.github.io/HKU-7810A-revision-notes/#recap)

COMP7810A 的非官方中文复习笔记。手机和电脑浏览器都可以直接使用，无需登录或连接钱包。

## 怎样复习

- 「完整阅读」默认展开讲义和分步跟练。可以先试一笔转账，再用图解练盲签名、拜占庭向量、金库对账和赎回队列。
- 「考点优先」收起长篇推导。先练 P0 必须掌握、P1 重点练习，再看 P2 会解释、P3 看懂例子、P4 了解即可、P5 细节选读。
- 「计算题专项」收录 26 类自编例题。可以按 P0–P3 筛选，先跟着算，再随机换数或自己选参数练习。每步都有图解、算式和提示，每类题都总结了易错点。计算题进度单独保存，不影响模拟测验成绩。
- 点「模拟做题」可切换逐题练习和交卷评分。卷一 59 题，卷二 60 题，合计 57 道单选与 62 道判断。每题均有英文题面、中文翻译、逐项解释、变式、章节及图解跳转。
- 从「课堂重点」进入 20 项闭卷练习。题目优先级、课堂摘要和模拟成绩供自测，考试范围和评分以课程通知为准。
- 答题进度和错题存于当前浏览器。更换浏览器或设备不会自动同步。清理网站数据会清除记录。

## 题库更新

本版补入卷一第 16、59 题和卷二第 29、58、59、60 题，每题新增一张对应的三步图。卷一第 59 题按可见的 A–C 三个选项练习。保留测验整理版的题号、原题笔误及重复选项。卷二第 40 题等有歧义的问题，在解析中分别说明计分依据和其他读法。

## 代码结构

纯静态 HTML、CSS 与 JavaScript，无构建步骤。浏览器直接打开 `index.html` 即可本地预览。GitHub Pages 从 `main` 分支根目录发布。

| 文件 | 用途 |
| --- | --- |
| `index.html`、`styles.css` | 讲义、目录、章节练习入口、图形和响应式排版 |
| `app.js` | 阅读设置、搜索、交互图解、模拟考试、错题与本地进度 |
| `questions.js` | 两卷题库及逐题解释。`a` 是从 0 开始的正确选项下标，`s` 是小节，`notes` 包括题眼、提示、逐项解析和变式，`path` 指向图解与关联练习，`rank` 记录复习优先级、整理稿页码与目标 |
| `calc.html`、`calc/` | 计算题目录、题目模型、参数生成、分步图解、判分及练习进度 |
| `tests/calculations.mjs` | 运行 `node tests/calculations.mjs` 检查计算题的参数组合、图解和判分 |
| `topics.js` | 20 项课堂复述题、图解名称及分步图数据 |
| `materials/` | 课堂重点索引和全课导图 |
| `labs/` | 课程公开起始代码的只读页面，保留练习 TODO，已隐去演示密钥 |
| `tests/check.mjs` | 用 Node.js 运行 `node tests/check.mjs`，检查题号、答案、逐项解析、章节计数和材料链接 |

## 材料说明

笔记依据课程讲义、两份测验整理稿、课堂录音整理稿与两个实验整理。课堂提示按原整理稿页码编索引。公开版不附原始课程 PDF、录音或个人作业。

实验阅读页对应 [Stablecoin Lab](https://github.com/hgwoops/stablecoin-lab-2026/tree/971ae77107f750153208c495bb000673c9560403) 和 [RWA Lab](https://github.com/hgwoops/rwa-lab-2026/tree/5314178034f1879a9676dc59817c6fd6ff8aaafd)。实际运行实验请查阅相应课程仓库。
