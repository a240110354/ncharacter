# Route Discovery — strat-2026-12-18-704f029d

Change: 为 /character-portrait-generator-for-writers 补内链（anchor "character portrait generator for writers"），加在 / 首页和 /ai-book-character-generator 页。

## 1. 仓库现状（固定基准 3bf2a0283df5，即默认分支当前 HEAD）

仓库快照中只有两个文件：

- `README.md` — 内容仅为 `123`
- `.github/workflows/shipsite-check.yml` — ShipSite 构建检查 / 工程师会话 / 只读会话三个 workflow，不做部署

仓库中**不存在** `src/`、`app/`、`pages/`、`components/`、`public/` 目录，也没有 `package.json`、`package-lock.json` 或任何路由/页面源码。从 `.github/workflows/shipsite-check.yml` 可以看出构建涉及 `repo/.next/cache`，说明站点是 **Next.js** 项目，但其源码由 ShipSite 的 sealed source（版本化工作副本）承载，未提交到本仓库的当前 HEAD。

Commit `704f029d` 在 GitHub 上查询不到（No commit found for SHA），无法据此推断页面文件。

## 2. 结论：两个目标页面的源文件路径

无法从本仓库确认确切路径。基于 Next.js App Router 约定，最可能的入口是：

- 首页 `/` → `app/page.tsx`（或 `src/app/page.tsx`）
- `/ai-book-character-generator` → `app/ai-book-character-generator/page.tsx`（或对应 `src/app/...`）
- `/character-portrait-generator-for-writers` → `app/character-portrait-generator-for-writers/page.tsx`

以上为推测，实施前需通过只读会话（`SHIPSITE_SESSION_REPOSITORY_ACCESS: read`）或 sealed source 构建副本确认。

## 3. 统计代码

本仓库快照内没有可读取的统计代码位置。Shipsite 设置中记录的 id（仅作参考，不得新增或替换）：GA4 `G-T2731FX3W5`、Clarity `zta6xxw3j3`、Plausible domain `ncharacter.online`。它们大概率位于 `app/layout.tsx`（Next.js App Router 的 `<Script>` 标签）或 `pages/_app.tsx` / `_document.tsx`。实施 Task 只需**保持不动**。

## 4. 语言与路由约束

- 不改变任何现有路由路径与页面语言（保持页面现有 locale/文案语言不变）。
- 不改动统计代码的加载器与 consent 逻辑。

## 5. 链接插入方案建议

在两个目标页面的正文（首页推荐放在主内容区、与现有工具描述相邻的自然段落处；/ai-book-character-generator 同理，建议放在页面正文靠下、与相关工具推荐并列的位置）插入：

```html
<a href="/character-portrait-generator-for-writers">character portrait generator for writers</a>
```

（React/JSX 写法：`<Link href="/character-portrait-generator-for-writers">character portrait generator for writers</Link>`，若项目已使用 next/link。）

- 每页各加一处即可，避免堆砌。
- 不新增路由文件，不修改 `<head>`、布局或脚本。

## 6. 未修改任何页面代码

本 Task 为只读探查，仅新增本报告文件，未触碰任何页面、路由或统计代码。
