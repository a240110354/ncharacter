# ncharacter.online

ncharacter.online 的源码仓库。站点基于 Next.js App Router 构建，包含全部公开页面（首页、功能说明、FAQ 等）的源码。

线上地址：https://ncharacter.online/

## 技术栈

- Next.js 15（App Router）
- React 19
- TypeScript 5
- 包管理：npm（Node.js >= 18.18.0）

## 目录结构

```
.
├── app/                  # App Router 路由与页面
│   ├── layout.tsx        # 根布局
│   ├── page.tsx          # 首页（/）
│   ├── features/
│   │   └── page.tsx      # 功能说明（/features）
│   └── faq/
│       └── page.tsx      # FAQ（/faq）
├── next.config.ts        # Next.js 配置
├── package.json          # 依赖与脚本
└── tsconfig.json         # TypeScript 配置
```

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:3000）
npm run dev
```

## 构建与运行

```bash
# 生产构建
npm run build

# 以生产模式启动
npm run start
```
