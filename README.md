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
