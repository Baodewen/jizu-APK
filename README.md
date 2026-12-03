# 计算机组成原理简答题

《计算机组成原理》简答题刷题 APK 项目，作者：寒山雪。由单文件 HTML 刷题网页迁移而来，使用 Vite + 原生 JavaScript + Capacitor Android，结构参考 mayuan-APK。

题库共 15 道简答题，参考答案、评分要点和 AI 评分依据均取自课程课件原文。支持乱序重刷、文字或拍照作答、DeepSeek 按课件口径打分、错题本、收藏。

## 目录

- `index.html`：页面结构
- `src/main.js`：刷题逻辑
- `src/styles/main.css`：样式（藏蓝配色）
- `src/data/bank.json`：题库与课件原文片段
- `resources/android/res`：启动图标，构建时由 `scripts/apply-icons.mjs` 覆盖到 Android 工程
- `.github/workflows/build-apk.yml`：GitHub Actions 自动构建 APK

## APK 构建

把整个项目（包括 `.github` 文件夹）推送到 GitHub 仓库的 main 分支，GitHub Actions 会自动构建 debug APK。构建完成后在仓库的 Actions 页面打开对应运行记录，在 Artifacts 里下载 `计组简答题-apk`，解压得到 `计组简答题.apk`。也可以在 Actions 页面手动点 Run workflow 触发。

## 本地命令

```bash
npm install
npm run dev
npm run build
npm run android:sync
```

本地构建 Android 需要安装 Android Studio / Android SDK。

## APK 与网页版的差异

- AI 评分请求通过 CapacitorHttp 由原生层发出，不受浏览器跨域限制，不需要部署中转 Worker。
- 安卓 WebView 不支持网页下载，导出错题和导出记录改为弹窗显示内容，可一键复制；恢复记录可用“粘贴导入”。
- API Key 只保存在手机本地，不会写进安装包。
