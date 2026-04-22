# GitIgnore Manager

一个用于快速管理 `.gitignore` 文件的 VS Code 扩展。

## 功能特性

通过资源管理器右键菜单，轻松管理 `.gitignore` 文件：

### 1. Add to .gitignore
在资源管理器中右键点击文件或文件夹，选择 **"Add to .gitignore"**，将选中项添加到 `.gitignore` 文件中。

### 2. Remove from .gitignore
在资源管理器中右键点击文件或文件夹，选择 **"Remove from .gitignore"**，从 `.gitignore` 文件中移除选中项。

### 3. Create .gitignore
右键点击资源管理器空白处或文件夹，选择 **"Create .gitignore"**，快速创建包含常用预设的 `.gitignore` 文件。

### 4. Add note.md to .gitignore
右键点击资源管理器，选择 **"Add note.md to .gitignore"**，自动创建 `note.md` 文件和 `.gitignore` 文件（如果不存在），并将 `note.md` 添加到 `.gitignore` 中。

## 使用方法

1. 安装扩展后，在 VS Code 资源管理器中右键点击任意文件或文件夹
2. 选择所需的操作：
   - **Add to .gitignore** - 添加选中项到 .gitignore
   - **Remove from .gitignore** - 从 .gitignore 中移除选中项
   - **Create .gitignore** - 创建预设的 .gitignore 文件
   - **Add note.md to .gitignore** - 创建 note.md 并添加到 .gitignore

## 版本历史

### v1.0.0
- 初始版本发布
- 实现 Add to .gitignore 功能
- 实现 Remove from .gitignore 功能
- 实现 Create .gitignore 功能
- 实现 Add note.md to .gitignore 功能

## 开发

### 打包新版本

每次更新后，使用以下命令打包新版本：

```bash
# 安装依赖
npm install

# 打包扩展
vsce package
```

打包后的 `.vsix` 文件可用于发布或本地安装。

## 要求

- VS Code 版本 1.60.0 或更高

## 安装

### 从 VS Code 市场安装
在 VS Code 扩展市场中搜索 "GitIgnore Manager" 并安装。

### 从 VSIX 文件安装
1. 下载 `.vsix` 文件
2. 在 VS Code 中，点击左侧活动栏的扩展图标
3. 点击右上角的 "..." 菜单
4. 选择 "从 VSIX 安装..."
5. 选择下载的 `.vsix` 文件

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT
1
2
3