# 正式站重建报告：ncharacter.online

> 变更背景：正式站 https://ncharacter.online/ 正常在线，但仓库缺失其页面源码，所有等待中的改动因「线上版本未入主分支」被阻塞合并。本报告为下一轮「把正式站页面源码与构建配置补进仓库」提供依据。

| 项 | 值 |
| --- | --- |
| 生产域名 | ncharacter.online（ShipSite 托管，部署方式未知；保持既有部署目标不变） |
| 基准提交（pinned base） | `3bf2a0283df5`（平台证据显示其为默认分支当前 head） |
| 产出任务 | `task_be09f7e0ff294d5587fb`（只读发现任务） |
| 本任务改动 | 仅新增本文档；不改 README、不改既有工作流、不引入任何线上内容改动 |

## 1. 任务限制声明（必须先读）

**本任务环境只能读取仓库快照，无法抓取 https://ncharacter.online/ 的任何页面。** 因此：

- 本报告的页面清单、路由与文案要点来自变更描述中点名的已知公开页面（首页、功能说明、FAQ 等），属于「待线上核实」信息，不是线上实时抓取的结果；
- 正式站各页面的真实文案、结构与元信息（`<title>`、description、og 标签、语言等）必须由下一轮任务在具备线上访问能力（或站长提供线上源码/截图）时逐页核对并原样落进仓库，本报告不虚构任何文案；
- 在拿到线上真实内容之前，任何凭推断重建的页面都不应被视为与正式站一致，也不应直接上线。

## 2. 仓库现状（缺失源码的文件范围）

以基准提交 `3bf2a0283df5` 为准，仓库仅含 2 个文件（本任务环境无 git 执行能力，历史核对以平台提供的基准信息与下述文件内容为准）：

| 文件 | 现有内容 | 与正式站源码的关系 |
| --- | --- | --- |
| `README.md` | 占位内容 `123` | 无任何站点信息 |
| `.github/workflows/shipsite-check.yml` | ShipSite 平台构建检查工作流 | 平台设施，非站点源码 |

即：**正式站全部页面源码与构建配置均缺失**，缺失范围包括：

- 页面入口：首页 `/`、功能说明、FAQ 等所有公开页面的组件/模板；
- 全局壳层：布局（layout）、全局样式、字体图标等 `public/` 静态资源；
- 站点元信息：每页 title/description、favicon，以及线上若存在的 sitemap/robots；
- 构建与依赖：`package.json`、`package-lock.json`、框架配置、TypeScript 配置。

框架线索（可直接从工作流文件核对）：缓存路径含 `repo/.next/cache`、`repo/.cache/shipsite-check/tsc.tsbuildinfo`，npm 缓存以 `package-lock.json` 命名 key，Node 固定 22——说明仓库历史中出现过 **Next.js + TypeScript + npm** 的构建形态。

## 3. 正式站页面清单（待线上核实）

| 路由 | 页面 | 来源 | 内容/元信息要点（须以线上为准） |
| --- | --- | --- | --- |
| `/` | 首页 | 变更描述点名 | 站点名称与主文案、主要入口链接 |
| `/features`（路由名待核实） | 功能说明 | 变更描述点名 | 功能列表与说明文案 |
| `/faq`（路由名待核实） | FAQ | 变更描述点名 | 常见问题问答 |
| （未知名单） | 其余公开页（如关于/联系/条款等） | 本任务无法确认 | 下一轮以线上导航、sitemap、页脚链接为准补齐 |

路由结构要点：

- 现有信息未显示动态路由或多语言参数，建议按**扁平静态路由**重建（每个公开页面对应一个目录/文件）；
- 路由命名（`/features`、`/faq` 仅为推断）必须以线上实际 URL 为准，未在清单中的路由一律不臆造；
- 每页保留线上现有的 title、description 与语言设置（站点文案疑似中文，待核实）。

## 4. 重建的最小技术栈建议

首选（与仓库历史线索一致）：

- **Next.js（App Router）+ TypeScript + npm，Node 22**：与平台检查工作流的缓存路径（`.next/cache`、`tsc.tsbuildinfo`、`package-lock.json`）完全吻合，平台构建检查与缓存无需改动即可工作；
- 若核实正式站为纯静态页面，可用 `output: 'export'` 静态导出（或纯 HTML/CSS 静态站）进一步降低复杂度，以线上实际形态为准。

不推荐：本轮引入新框架或新工具链，避免与平台检查缓存和既有部署目标不匹配。

## 5. 下一轮实现所需的全部入口文件路径

```text
package.json                  # 依赖与构建脚本（dev/build/start 或静态导出）
package-lock.json             # 平台 npm 缓存与检查以其命名 key，必须随源码入库
next.config.ts|js             # 框架配置（如确认 Next.js；含可选静态导出）
tsconfig.json                 # TypeScript 配置
app/layout.tsx                # 全局布局：html lang、全局元信息、字体样式挂载
app/globals.css               # 全局样式
app/page.tsx                  # 首页 /
app/features/page.tsx         # 功能说明（路由名以线上为准）
app/faq/page.tsx              # FAQ（路由名以线上为准）
public/favicon.ico 等         # 线上现有静态资源
sitemap.xml / robots.txt      # 若线上存在则补齐
README.md                     # 现为占位 `123`，可在后续改动中更新为真实站点说明
```

平台既有设施（保持原样、本轮不改）：

- `.github/workflows/shipsite-check.yml`：ShipSite 构建检查工作流；
- ShipSite 托管的部署与线上验证：继续使用既有目标 ncharacter.online，不在仓库内新增部署方式或交接文档。

## 6. 后续被阻塞改动的衔接

下一轮按第 4/5 节把正式站源码与构建配置补进主分支、使线上版本与主分支一致后，以下被阻塞改动可继续：

1. 补首页改动（基于入库的正式站源码）；
2. 构建配置改动（若下一轮已随源码一并补齐即自动满足）；
3. 整站重建；
4. 统计接入正式站：平台已为该站存有统计标签（GA4 `G-T2731FX3W5`、Clarity `zta6xxw3j3`、Plausible domain `ncharacter.online`、src `https://plausible.shipsolo.io/js/script.js`）。待源码入库后按正式站现有加载方式与同意逻辑接入；本报告仅记录参考信息，不写入任何统计代码。

## 7. 结论

- 仓库当前没有任何正式站页面源码或构建配置，这是所有改动被「线上版本未入主分支」阻塞的直接原因；
- 下一轮必须以线上站点真实内容为准补齐源码；本任务环境无法抓取线上（第 1 节已声明），文案与路由需经线上核对后方可入库；
- 技术栈建议沿用仓库历史中出现过的 Next.js + TypeScript + npm 形态，所需入口文件见第 5 节。
