# 定价页与隐私政策页 — 实施备注

基准提交：c3f1ea18b451d12ffc63a7ef936fbabf5562b1b9

## 现状

- 仓库快照中没有任何站点代码：无 package.json、无框架（Next/Vite）、无 app/pages/src 目录、无任何页面或样式。
- 现有"两个 SEO 内页"在快照中不存在（见 restoration/report.md 第 2 节），无路径与 canonical 可原样保留。

## 计划中的目标路径（按 discovery 报告）

- 定价页：`/pricing`（Next App Router 下为 `app/pricing/page.tsx`），canonical 指向 `https://ncharacter.online/pricing`。
- 隐私政策页：`/privacy`（`app/privacy/page.tsx`），canonical 指向 `https://ncharacter.online/privacy`。
- 首页导航/页脚加入两页入口链接。

内容要点（待实施时落成完整页面）：

1. 定价页：说明免费可用范围、付费档位价格、计费方式与发票/退款说明。
2. 隐私政策页：描述输入文本的用途与保存方式（localStorage 持久化）、生成图片的处理与存储、不出售数据、第三方图像 API 涉及的数据传输、用户删除请求方式。
3. 每页通过 metadata（Next）输出 `<link rel="canonical">` 与 title/description。

## 阻塞

本轮可写声明仅覆盖本备注文件（docs/shipsite/changes/restoration/pages-notes.md），`app/**` 下页面文件与首页入口改动均不在可写范围内；且仓库尚无任何站点骨架，单独新增页面文件无法通过构建/预览检查。需先建立 Next.js 站点骨架（layout、首页、样式系统）并将 `app/pricing/page.tsx`、`app/privacy/page.tsx` 及首页页脚文件纳入可写范围后方可实施。两个既有 SEO 内页的确切路径与内容仍需站主提供或从线上取回。
