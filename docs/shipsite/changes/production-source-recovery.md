# 正式站页面源码现状与恢复方案

- 站点：ncharacter.online（正式部署由 ShipSite 负责，部署模式未记录）
- 基准提交：da1bfe4e045ceb20f4b275820595d88125dea43f（当前 main 分支 HEAD，即本报告所依据的快照）
- 本报告为只读盘点，未修改任何页面代码。

## 一、仓库现状

main 分支在基准提交处仅包含以下文件：

| 文件 | 内容与作用 |
| --- | --- |
| `README.md` | 内容只有一行「123」，无任何站点信息 |
| `.github/workflows/shipsite-check.yml` | ShipSite 的构建检查 / 工程师会话 / 只读会话工作流 |

结论：**主分支中不存在任何页面源码**。没有 `package.json`、锁文件、`index.html`、`src/`、`public/`、框架配置（Vite / Next 等）或静态资源。工作流中的缓存路径（`repo/.next/cache`、`repo/package-lock.json`）只是 ShipSite 通用模板的预设路径，**不能**证明本站曾使用 Next.js 或 npm——这些路径从未命中过实际文件。

从工作流能确认的唯一线索：

- 站点经由 ShipSite 的 deploy agent 使用站长的 Cloudflare 访问权限部署（工作流注释明确说明部署来自版本对应提交、走 Cloudflare）。因此正式站大概率托管在 Cloudflare（Pages 或 Workers），部署输入是 ShipSite 内的某个版本/提交，而不是仓库 main 上某个已存在的源码树。

## 二、正式站技术栈判定

| 项目 | 判定 | 依据 |
| --- | --- | --- |
| 托管方 | 很可能是 Cloudflare | `shipsite-check.yml` 中 deploy agent 的说明 |
| 框架（Vite 静态站 / Next / 纯静态 HTML） | **无法判定** | 仓库无 `package.json`、无锁文件、无任何框架痕迹；工作流缓存路径是模板预设，不构成证据 |
| 构建方式 | 无法判定（同上） | — |

## 三、页面清单与入口文件路径

仓库中找不到任何页面，因此无法从源码盘点页面清单。结合站长会话记录，目前确认的页面只有一个：

| 页面 | URL | 仓库入口文件路径 | 现状 |
| --- | --- | --- | --- |
| 首页 | `https://ncharacter.online/` | 无法从仓库判定。若为纯静态/Vite 站应为 `index.html`（Vite 下源码通常在 `index.html` + `src/`）；若为 Next.js 应为 `app/page.tsx` 或 `pages/index.tsx` | 主分支缺失，需恢复 |
| 其他页面 | 未知 | 未知 | 需从正式站实际盘点 |

其余页面是否存在的判定途径见「六、所需补充信息」。

## 四、正式部署对应提交的判定

**结论：无法判定。** 原因：

1. main 分支历史中没有携带站点源码的提交——基准提交 `da1bfe4e` 的工作树只有 README 和工作流，没有任何提交产物可与之比对。
2. ShipSite 的部署记录（部署了哪个 version/commit 到 ncharacter.online）保存在 ShipSite 平台侧和 Cloudflare 账号中，不在本仓库内，本任务无法读取。
3. 正式站线上产物（HTML/资源指纹、构建特征）需要实际抓取线上页面才能与某个提交比对，本任务无法访问网络。

**判定该提交所需信息**：ShipSite 平台内的版本/部署历史（版本 ID 对应的提交 SHA）、或 Cloudflare Pages/Workers 的部署日志与构建日志、或允许抓取 `https://ncharacter.online/` 的线上 HTML 用于指纹比对。

## 五、恢复方案

推荐顺序（先核对真实性，再写入 main）：

1. **首选：从 ShipSite 部署记录反查提交**。在 ShipSite 平台找到 ncharacter.online 最近一次成功部署对应的版本 ID 与提交 SHA。若该提交存在于仓库（含 `shipsite/` 分支），直接将其源码树合并/挑选回 main，即可在「确认正式部署对应提交」的前提下解除合并阻塞。此路径不需要抓站。
2. **次选：从 Cloudflare 侧恢复**。若部署的是 Cloudflare Pages，Git 集成的部署日志会记录源提交；若是直传产物，从 Cloudflare 下载当前线上产物，确认是纯静态后可直接作为 `index.html` + 静态资源写回 main（此时技术栈为纯静态站）。
3. **兜底：抓取线上页面重建源码**。抓取 `https://ncharacter.online/`（及站内可达的全部路由）的渲染后 HTML 与资源，若 HTML 为可直接服务的静态形态，写成 `index.html` 等入口文件；若 HTML 是构建产物（带 hash 的 JS/CSS 引用），则需反推框架并重建工程，成本高、易失真，仅在 1、2 均不可行时使用。

无论走哪条路径，恢复后的源码必须先在预览中与正式站逐页比对一致，再叠加已验收的黄色底首页改动（首屏：黄色底、配图、角色描述输入框、「开始生成」主按钮），最后合并上线。

## 六、所需补充信息清单

- ShipSite 平台内 ncharacter.online 的部署历史（版本 ID → 提交 SHA）。
- Cloudflare 账号中 Pages/Workers 项目的部署与构建日志（或允许平台代理读取）。
- 允许抓取正式站线上页面的网络访问权限，用于页面清单盘点与产物指纹比对。
- 站长确认：除首页外正式站是否还有其他页面/路由。

以上任一项到位后，可按第五节方案把真实源码写回 main，并在确认部署提交后解除首页改动的合并阻塞。