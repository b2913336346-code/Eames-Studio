# 旧站内容导入记录

日期：2026-12-07

来源：D:/成长/个人网站维护/壁纸连续撕纸预览。只在最新记录缺失原始来源链接时，从 sky-tear 同名记录补回该链接。

- 32 篇文章/笔记进入 content/thoughts：21 篇已发布，11 篇保留草稿。
- 4 个作品进入 content/vibe-projects：影迹、LinkMind、Eames Book、AI 视频剪辑工作流。
- 117 张图片原样复制，SHA-256 全部一致；正式产物使用 80 张，37 张草稿独占图片未发布。
- 旧文章发布时间、分类和正文保留；作品缺失日期留空。原有 3 个职业项目未覆盖。
- Pages CMS 两个对应栏目可管理正文、分类、图片、技术栈和发布状态；访客页面不提供内容写入入口。

验证：18 项自动检查通过，30 个页面、776 个本地链接/资源通过检查；迁移逐项核对、内容质量检查通过。详见 test-results/legacy-import.json。

状态：本地导入与校验完成。2026-12-07 GitHub 连接恢复，用户已授权部署；本次将保留远程 CMS 提交历史并同步至 main，由 GitHub Pages 自动构建发布。后续通过 Pages CMS 的 main 分支管理正式内容。实际发布结果以 GitHub Actions 为准。

重导脚本 scripts/import-legacy.mjs 会跳过已经存在的条目，以免覆盖后续 CMS 编辑；逐项导入清单位于 import/legacy-import-manifest.json。
