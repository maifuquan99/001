# Heatwave Safe Guide

面向老年人的高温天气安全行动网站，包含智能手表界面、行动指南、热安全卡、避暑地图、紧急联系、帮助卡、家属确认、健康记录和每日清单等页面。

## 本地运行

```bash
npm install
npm run dev
```

打开：

```text
http://127.0.0.1:3000/
```

## 发布到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，例如 `heatwave-safe-guide`。
2. 上传本项目源码到仓库根目录。
3. 打开仓库的 `Settings` -> `Pages`。
4. 在 `Build and deployment` 中选择 `GitHub Actions`。
5. 推送到 `main` 或 `master` 后，工作流会自动构建并发布。

发布后网址通常是：

```text
https://你的用户名.github.io/仓库名/
```

如果仓库名是 `你的用户名.github.io`，网址会是：

```text
https://你的用户名.github.io/
```
