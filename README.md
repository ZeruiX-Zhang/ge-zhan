# Ge Zhan Portfolio

这是一个基于静态站点与 Vercel Serverless API 的个人作品集/博客站点。

## 项目简介

- 展示个人主页与项目经历
- 通过本地构建脚本生成静态资源与知识库内容
- 提供一个轻量级聊天 API，部署在 Vercel 上

## 技术栈

- HTML / JavaScript / CSS
- React 18（运行时由本地脚本构建）
- Node.js 脚本构建流程
- Vercel Serverless Functions

## 本地开发

```bash
npm install
npm test
npm run build
```

## 生产构建

```bash
npm run build
```

## 部署说明

本项目已包含 `vercel.json` 配置，适合直接部署到 Vercel。

部署时建议使用以下构建设置：

- Build Command: `npm run build`
- Output Directory: 项目根目录

## 目录说明

- `api/`：Vercel Serverless API 入口
- `knowledge/`：站点知识与文章内容
- `scripts/`：构建与同步脚本
- `test/`：自动化测试
- `vendor/`：本地 React 运行时产物

## 许可证

本项目使用 MIT License。
