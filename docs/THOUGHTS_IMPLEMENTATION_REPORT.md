# 思考与文章实施报告

## P0 实现
/thoughts/ 列表、/thoughts/{slug}/ 预生成详情、独立 SEO、Markdown 正文、类型与分类组合筛选、发布时间排序、阅读时间、首页 1 篇精选 + 3 篇最新（去重、不足则按实际数量）、草稿隔离、撤回时移除旧路由、404、移动导航均已实现。

CMS 独立 content/thoughts/*.json 集合。body 为 Markdown 字符串，创建/发布/更新时间全部手动维护。原始 HTML 作为文字处理，链接与图片限制协议。没有文章时显示真实空状态。

## 真实 CMS 测试
已在 codex/website-2-content 分支通过 CMS 创建草稿、编辑 Markdown、关闭草稿发布、编辑创建与更新时间。publishDate 保持 2021-03-04，更新正文没有覆盖发布时间。CMS 保存后从 GitHub 读取结果，在 .test-output/cms-dist 隔离生成并检查详情和媒体。测试内容不进入 main 或生产 dist。

## 验证
npm test 核心管线检查通过；npm run check 语法检查通过；npm run verify SEO、本地资源及访客只读检查通过。1440、1366、768、390、375 五个宽度的列表与详情无横向溢出；分类组合空结果提示与移动菜单开闭实际浏览器通过。截图在 docs/screenshots，详细数据在 docs/test-results。

## 维护与限制
日常只修改 CMS 内容。更换 slug 会改变 URL；不自动变更历史日期。不支持正文内直接执行 HTML / MDX / JavaScript。原有联系表单依旧是前端占位反馈，并未升级为发送邮件服务。P1 已完成：全文搜索、组合/标签/专题筛选、URL 参数恢复、关联翻页、目录、阅读进度、图片预览与分享；实际浏览器证据见 p1-browser.json。P2 RSS 与按年归档已完成，自动 SEO / 内容检查已接入开发制品流程。
