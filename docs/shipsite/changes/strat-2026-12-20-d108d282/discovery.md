# Discovery: strat-2026-12-20-d108d282

日期：2026-12-20 · 基准提交：3a7c7b6fc3a239b746cf9496b7420a3d8c51ebde

## 结论（重要）

**两个工具页的源码不在本仓库中。** 本仓库当前只包含：

- `README.md`（内容仅为 "123"）
- `.github/workflows/shipsite-check.yml`（Shipsite 构建检查 workflow）

没有任何框架代码（无 package.json、无路由目录、无页面组件、无样式文件、无统计代码）。因此无法给出 `/character-portrait-generator-for-writers` 与 `/ai-book-character-generator` 的精确文件路径、框架或路由实现方式。

站点由 Shipsite 托管部署（production host: ncharacter.online），版本源码以 sealed source 形式随构建下发，不落在此仓库的默认分支。

## 若拿到真实源码后的实施方案（供下一轮使用）

1. **定位页面文件**：按路由约定查找，例如 Next.js 的 `app/character-portrait-generator-for-writers/page.tsx` 与 `app/ai-book-character-generator/page.tsx`（或 pages 路由对应文件），确认框架后再定。
2. **插入互链位置**：在 `/character-portrait-generator-for-writers` 页面主内容的**底部**（工具输出/答案区块之后、页脚之前）新增：
   ```html
   <a href="/ai-book-character-generator">ai book character generator</a>
   ```
   锚文本精确为 `ai book character generator`（小写，无额外字词）。
3. **不改动现有内容**：不触碰路由配置、语言/国际化逻辑、GA4（G-T2731FX3W5）、Clarity（zta6xxw3j3）、Plausible（ncharacter.online）等统计代码的加载器与触发条件。
4. **首屏输入框可见性**：互链放在页面底部、答案内容之下，不向首屏插入任何额外元素；不加多余的 margin/padding/banner。如此 320×568 视口与桌面端的首屏输入框高度与层级均不受影响。
5. **验证要点**：桌面与 320×568 视口下首屏输入框可见；页面底部链接实读可见且锚文本正确；现有路由与统计请求不变。

## 阻塞点

需要 Shipsite 提供两个页面在托管版本中的真实源码（或可编辑的 sealed source 工作副本 / engineer session），才能完成实际加链接的实施任务。本任务（只读探索）已产出本报告，未修改任何站点代码。
