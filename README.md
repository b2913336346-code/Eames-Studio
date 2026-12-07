# EAMES · Personal Website 2.0

保留原生静态首页，内容通过 Pages CMS 和 JSON 文件管理。未自动部署。

## 本地预览

Node.js 16.9 或以上，无需安装 npm 依赖。

```sh
npm run check
npm test
npm run build
npm run preview
```

访问 http://127.0.0.1:4173/ 。构建产物 dist 是唯一发布目录。index.html 是同步生成的首页，不应直接编辑；首页样式、三维场景维护源为 templates/home.html。

## 内容

- content/projects/*.json：专业履历，开始/结束时间仅到年月。
- content/thoughts/*.json：思考与文章，body 为 Markdown 字符串。
- content/vibe-projects/*.json：作品及五部分开发过程。
- assets/uploads：CMS 媒体。
- .pages.yml：JSON 语法的有效 YAML 配置。

文章和作品当前无真实内容，使用空状态；测试内容只在被 Git 忽略的 .test-output 内。

仅 main 推送自动部署。开发分支可在 CMS 中安全保存，保存后仍需构建才能预览，不等于线上已更新。不要手动从开发分支运行生产发布。

## 增强与验收

提供全文/标签/专题与作品多维筛选，详情目录、阅读进度、图片预览、关联翻页与版本记录。作品详情按用户要求不展示 Demo / GitHub 跳转按钮，保留技术栈。

RSS：/feed.xml；按年归档：/archive/。运行 npm run verify 检查 SEO、内部链接和前台只读；npm run quality 检查发布内容与媒体；npm run check-links 检查真实已发布作品外链（当前 0 个）。开发分支只构建并上传预览制品，不部署生产。

交付与证据见 docs/FINAL_ACCEPTANCE_REPORT.md；CMS 操作见 docs/PAGES_CMS_SETUP_GUIDE.md。
