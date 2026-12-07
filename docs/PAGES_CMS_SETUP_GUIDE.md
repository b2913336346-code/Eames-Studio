# Pages CMS 接入及使用手册

## 入口与权限
管理入口：https://app.pagescms.org/github/b2913336346-code/Eames-Studio/main 。正式内容使用 main 分支，保存后自动构建并部署网站；codex/website-2-content 保留用于开发预览。用户已登录，仓库授权已在实际界面验证，不需要重新提供令牌。

访客只读网站，没有后台入口、编辑按钮或写入 API。只有你授权的 GitHub / Pages CMS 账号可以写仓库。不要添加无关协作者；前端不保存任何凭据。仓库目前为公开仓库，源码与 Git 历史可读，草稿不出现在网站产物中，但并不构成公开 GitHub 仓库中的保密存储。

## 日常内容管理
在左侧选择项目管理、思考与文章或 Vibe Coding。新条目填写标题与 URL 标识。URL 标识使用小写字母、数字和连字符，避免发布后修改。保存创建 Git 提交；CMS 保存不等于网站已部署。

默认草稿开关打开。文章准备发布时填写发布时间，再关闭草稿并保存；历史作品未知日期可以留空。首页精选独立控制首页是否推荐。撤回时重新打开草稿，构建后详情路由和索引会移除并返回 404。不要用作品开发状态代替发布开关。

项目按 sortOrder 升序；文章按 publishDate 降序；作品按 featured 优先、sortOrder 升序、updatedDate / publishDate 降序、slug 稳定排序。分类从已发布内容读取，不创建虚构文章或空分类。

## 时间编辑
项目开始/结束时间保存为 YYYY-MM，原履历仅有年月。CMS 日期控件显示每月 1 日作为选择载体，保存只保留年月，不表示已知具体日期。项目展示时间为手工覆盖字段；要让起止时间变化自动显示，请清空展示时间。进行中项目允许结束时间为空。

文章创建、发布、更新时间以及作品五类时间全部可手工编辑。日期按 YYYY-MM-DD 存储，无时区换算；正文修改不会自动改写日期。历史文章请保留原 publishDate，手工填写 updatedDate。无效日期会阻止构建并给出文件标识；已发布文章必须有 publishDate；历史作品的未知日期可以留空，页面不显示空日期。无日期作品仍进入作品列表和归档，但暂不进入 RSS。

## 正文、过程与图片
正文和五部分开发过程使用富文本编辑器，来源模式可直接编辑 Markdown；JSON 中 body 仍是 Markdown 字符串。支持标题、列表、引用、代码、表格、图片等。原始 HTML 不执行。

封面与截图点击上传或选择媒体。文件实际进入 assets/uploads，内容引用 /assets/uploads/文件名。项目、文章和作品复用同一媒体库，不重复上传同一图片。上传结束后再编辑其他字段并保存，避免异步上传覆盖尚未保存的表单状态。

替换图片先上传新文件、替换所有引用、构建检查后再考虑清理旧文件。删除文章/作品会使旧 URL 变成 404；有外部引用的 URL 建议保留 slug 并更新正文。媒体删除前搜索引用，勿直接清空媒体目录。

## 历史记录和发布
编辑器顶部“条目历史”及 GitHub Commits 可查看修改与恢复内容。不要从生产 main 测试新内容。当前 main 推送自动上线，开发分支被部署条件明确排除。完成验收并由用户明确批准后才能合并或部署。

开发预览：npm run build，再 npm run preview。唯一发布目录为 dist，内部文档、CMS 源文件与草稿不进入 dist。

## 官方配置依据
https://pagescms.org/docs/configuration/
https://pagescms.org/docs/configuration/content/formats/
https://pagescms.org/docs/configuration/fields/
https://pagescms.org/docs/configuration/fields/date/
https://pagescms.org/docs/configuration/media/

## 本次旧站内容导入（2026-12-07）

32 篇文章/笔记已整理到「思考与文章」，其中 21 篇公开、11 篇草稿；4 个个人作品整理到「Vibe Coding」。117 张配图在媒体库的 articles 目录。保留旧站最新正文、分类、发布时间和发布状态。

后台修改正文、分类、日期或草稿开关后保存即可，不需要修改网页代码。技术栈字段仍会展示，在线体验和源码跳转按钮已移除。开发分支同步状态见 LEGACY_CONTENT_IMPORT_REPORT.md。
