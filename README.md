# Open Markdown in Browser

VS Code 扩展，支持右键点击 Markdown 文件后直接在 Chrome 浏览器中打开。

## 功能特性

- 右键点击 `.md` 文件时显示 "Open in Browser" 菜单项
- 支持在文件浏览器（Explorer）中右键打开
- 支持在编辑器中右键打开
- 使用 Chrome 浏览器打开（不是默认浏览器）
- 直接打开原始 Markdown 文件，不进行 HTML 转换

## 安装

1. 安装依赖：
```bash
npm install
```

2. 编译代码：
```bash
npm run compile
```

## 使用方法

1. 在 VS Code 中按 `F5` 启动扩展开发主机
2. 在新打开的 VS Code 窗口中：
   - 右键点击任意 `.md` 文件
   - 选择 "Open in Browser"
   - 文件将在 Chrome 浏览器中打开

## 浏览器插件推荐

为了在 Chrome 中更好地查看 Markdown 文件，建议安装以下浏览器插件之一：

- [Markdown Viewer](https://chrome.google.com/webstore/detail/markdown-viewer/ckkdlimhmcjmikdlpkmbgfkaikojcbjk)
- [Markdown Preview Plus](https://chrome.google.com/webstore/detail/markdown-preview-plus/febilkbfcbhebfnokafefeacimijappl)

## 支持的平台

- macOS (Darwin)
- Windows
- Linux

## 开发

```bash
# 监听模式编译
npm run watch

# 代码检查
npm run lint
```
