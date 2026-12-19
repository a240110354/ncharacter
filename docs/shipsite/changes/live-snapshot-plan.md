# 正式站首页静态快照：实施说明（index.html）

状态：计划工件，供下一轮执行 Task 使用。本文件只描述做法与验收标准，不包含任何猜测的正式站源码。

## 背景与现状（已确认的只读事实）

- 仓库主分支根目录当前没有 `index.html`（文件索引只有 `README.md` 和 `.github/workflows/shipsite-check.yml`）。
- 仓库没有任何构建框架：无 `package.json`、无 lockfile、无框架目录，站点无法从现有源码构建出首页。
- 合并因此被 `live_source_unconfirmed` 阻塞：主分支不包含正式站 ncharacter.online 的源码。
- 生产主机为 `ncharacter.online`，部署由 ShipSite 负责；本 Task 只改仓库。

## 目标

把 https://ncharacter.online 首页的完整 HTML 以静态单文件写入仓库主分支根目录 `index.html`，不引入任何构建框架，使主分支包含正式站源码，解除合并阻塞；随后重试被阻塞的黄底首页改动（chg_abed6ecadef84a74913c）与增长改动（chg_22ec4b27e69e432cade6）。

## 快照获取通道（二选一，按可用性排序）

本 Agent 没有联网能力，只能读写仓库。逐字 HTML 必须来自以下通道之一，禁止凭记忆或猜测手写正式站源码：

1. **具备联网 fetch 的执行会话直接抓取**：在下一轮 Task 里，由带网络出口的执行环境（例如 ShipSite 工程会话，`.github/workflows/shipsite-check.yml` 的 `session` job 提供可装包、可跑命令的工作副本）执行：
   - `curl -fsSL https://ncharacter.online/ -o index.html`（或等价的 `wget`/fetch），
   - 然后不做任何改写，原样提交到主分支根目录 `index.html`。
2. **DevLoop 只读会话抓取后注入任务输入**：由 `.github/workflows/shipsite-check.yml` 的 `read-session` job（`session=read`，只读检出、无仓库写凭据）执行同样的抓取，把抓到的完整 HTML 作为下一轮 Task 的输入材料交给 Agent，Agent 仅负责把它逐字写入 `index.html`。

抓取注意：

- 抓取 `https://ncharacter.online/` 的最终渲染响应体（跟随重定向后的 200 响应），保留原始字节与编码，不做格式化、压缩、字符转义或标签增删。
- 若正式站首页引用相对路径的静态资源（CSS/JS/图片），本 Task 范围只写 `index.html` 单文件；相对资源缺失不属于本步验收项，如实记录在 notes 中即可。

## 写入目标与验收标准

写入路径：仓库主分支根目录 `index.html`（本计划的对应可写声明为根目录新增 `index.html`；本工件自身只落在 `docs/shipsite/changes/live-snapshot-plan.md`）。

验收标准（逐条可核验）：

1. `index.html` 内容为正式站 https://ncharacter.online 首页的**逐字快照**——与抓取到的响应体一致，未经改写、未混入手写内容。
2. 标题与正式站相同：`<title>` 为 `Novel Character Image Generator`。
3. 无构建配置即可发布：新增文件是纯静态 HTML，仓库不引入框架、package.json、lockfile 或构建脚本；部署管道按静态站点直接发布。
4. 预览站点首页与正式站首页内容一致（以标题 `Novel Character Image Generator` 与正文关键内容比对为准）。
5. 解除阻塞条件：上线预检确认主分支根目录包含该正式站源码快照后，`live_source_unconfirmed` 合并阻塞解除，Change 可合并上线。

## 禁改范围

- 不改动 `README.md`。
- 不改动 `.github/workflows/**`（`shipsite-check.yml` 保持原样）。
- 不改动任何其他现有文件。
