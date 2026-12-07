# 项目盘点

日期：2026-12-07。原始工作区干净，原分支 main；开发分支 codex/website-2-content。远程 https://github.com/b2913336346-code/Eames-Studio.git。

## 技术与部署
纯 HTML / CSS / JavaScript 单页，无框架、构建或测试配置。初始 Three.js 0.185.0、Lenis 1.3.19、Google Fonts 和 Fontshare 均依赖 CDN；最终将同版本 Three.js 及所用附加模块本地化，保留许可。GitHub Pages 工作流在 main push 和手动触发时发布仓库根目录。开发分支不自动生产部署。不推送、不上线。

## 原始内容与备份
首页包含简介、商业战绩、方法论、核心优势、履历、工具栈、联系区域。三个履历项目硬编码在首页，第四项是职业方向。assets 中仅 asterisk.svg 和 brain-mesh.bin。原始首页保留于 Git 历史；迁移前副本存于 docs/baseline/index.html。无文章、无独立 Vibe 作品，采用真实空状态。联系表单仅前端反馈。

## 设计系统
深紫 #170a2b，正文 #fdfdfd，强调 #6cf3a3，面板 #100823 / #17102e。General Sans、Mulish、Noto Sans SC。固定玻璃导航、圆角深色卡、逐字入场、WebGL 滚动叙事。桌面 rem 随 vw 缩放，1024 以下固定 16px，复用原有 CSS 和导航。新增页面阅读宽度单独限制，移动端单列。

## 实施方案
保留原生静态架构，增加轻量构建脚本：读取三个独立内容目录，输出静态列表/详情和首页精选。CMS 保存 JSON，正文为 Markdown；构建生成静态 HTML，直接访问详情无需服务器路由。原首页作为模板保留，项目数据迁移至 content/projects，三个项目逐字段核对；起止时间保留年月精度。产物仅 dist 对外发布，草稿和源文件不打包。

## 拟修改与风险
新增 .pages.yml、package.json、scripts、templates、content、assets/content.css、docs。调整首页与 sitemap；工作流改为构建 dist，但仍只 main 自动发布。CMS 连接需要 GitHub App 授权，后续已通过 GitHub 连接器同步开发分支，并使用用户既有授权完成真实 CMS 验证；阶段一时的待连接状态已解除。无前端密钥、无数据库。构建无 npm 依赖，Marked 17.0.5 随附 MIT 许可固定保存。根 index.html 为构建同步产物，templates/home.html 为首页维护源。
