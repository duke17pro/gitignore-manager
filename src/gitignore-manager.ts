import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export class GitignoreManager {
    private readonly defaultGitignoreContent = `# Dependencies
node_modules/

# Build output
out/
dist/
build/

# VS Code Extension Marketplace
.vsix

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Test
.vscode-test/

# Environment
.env
.env.local
.env.*.local

# Misc
*.tsbuildinfo
`;

    constructor() {}

    /**
     * 获取工作区根目录
     */
    private getWorkspaceRoot(uri: vscode.Uri): string | undefined {
        const workspaceFolders = vscode.workspace.workspaceFolders;
        if (!workspaceFolders || workspaceFolders.length === 0) {
            return undefined;
        }

        if (uri) {
            const folder = vscode.workspace.getWorkspaceFolder(uri);
            if (folder) {
                return folder.uri.fsPath;
            }
        }

        return workspaceFolders[0].uri.fsPath;
    }

    /**
     * 获取 .gitignore 文件路径
     */
    private getGitignorePath(workspaceRoot: string): string {
        return path.join(workspaceRoot, '.gitignore');
    }

    /**
     * 读取 .gitignore 文件内容
     */
    private readGitignore(gitignorePath: string): string[] {
        if (!fs.existsSync(gitignorePath)) {
            return [];
        }

        const content = fs.readFileSync(gitignorePath, 'utf-8');
        return content.split(/\r?\n/);
    }

    /**
     * 写入 .gitignore 文件
     */
    private writeGitignore(gitignorePath: string, lines: string[]): void {
        const content = lines.join('\n');
        fs.writeFileSync(gitignorePath, content, 'utf-8');
    }

    /**
     * 规范化路径（转换为相对于工作区的路径）
     */
    private normalizePath(uri: vscode.Uri, workspaceRoot: string): string {
        const relativePath = path.relative(workspaceRoot, uri.fsPath);
        
        let normalizedPath = relativePath.replace(/\\/g, '/');
        
        const stat = fs.statSync(uri.fsPath);
        if (stat.isDirectory() && !normalizedPath.endsWith('/')) {
            normalizedPath += '/';
        }
        
        return normalizedPath;
    }

    /**
     * 检查条目是否已存在于 .gitignore 中
     */
    private entryExists(lines: string[], entry: string): boolean {
        return lines.some(line => {
            const trimmedLine = line.trim();
            return trimmedLine === entry || trimmedLine === `/${entry}`;
        });
    }

    /**
     * 添加到 .gitignore
     */
    public addToGitignore(uri: vscode.Uri): void {
        const workspaceRoot = this.getWorkspaceRoot(uri);
        if (!workspaceRoot) {
            vscode.window.showErrorMessage('请先打开一个工作区');
            return;
        }

        const gitignorePath = this.getGitignorePath(workspaceRoot);
        const lines = this.readGitignore(gitignorePath);
        const entry = this.normalizePath(uri, workspaceRoot);

        if (this.entryExists(lines, entry)) {
            vscode.window.showInformationMessage(`${entry} 已存在于 .gitignore 中`);
            return;
        }

        lines.push(entry);
        this.writeGitignore(gitignorePath, lines);

        vscode.window.showInformationMessage(`已添加 ${entry} 到 .gitignore`);
    }

    /**
     * 从 .gitignore 中移除
     */
    public removeFromGitignore(uri: vscode.Uri): void {
        const workspaceRoot = this.getWorkspaceRoot(uri);
        if (!workspaceRoot) {
            vscode.window.showErrorMessage('请先打开一个工作区');
            return;
        }

        const gitignorePath = this.getGitignorePath(workspaceRoot);
        if (!fs.existsSync(gitignorePath)) {
            vscode.window.showErrorMessage('.gitignore 文件不存在');
            return;
        }

        const lines = this.readGitignore(gitignorePath);
        const entry = this.normalizePath(uri, workspaceRoot);

        if (!this.entryExists(lines, entry)) {
            vscode.window.showInformationMessage(`${entry} 不存在于 .gitignore 中`);
            return;
        }

        const newLines = lines.filter(line => {
            const trimmedLine = line.trim();
            return trimmedLine !== entry && trimmedLine !== `/${entry}`;
        });

        this.writeGitignore(gitignorePath, newLines);

        vscode.window.showInformationMessage(`已从 .gitignore 中移除 ${entry}`);
    }

    /**
     * 创建 .gitignore 文件
     */
    public createGitignore(uri: vscode.Uri | undefined): void {
        const workspaceRoot = this.getWorkspaceRoot(uri || vscode.Uri.file(''));
        if (!workspaceRoot) {
            vscode.window.showErrorMessage('请先打开一个工作区');
            return;
        }

        const gitignorePath = this.getGitignorePath(workspaceRoot);

        if (fs.existsSync(gitignorePath)) {
            vscode.window.showInformationMessage('.gitignore 文件已存在');
            return;
        }

        fs.writeFileSync(gitignorePath, this.defaultGitignoreContent, 'utf-8');

        vscode.window.showInformationMessage('已创建 .gitignore 文件');
    }

    /**
     * 添加 note.md 到 .gitignore
     */
    public addNoteMdToGitignore(uri: vscode.Uri | undefined): void {
        const workspaceRoot = this.getWorkspaceRoot(uri || vscode.Uri.file(''));
        if (!workspaceRoot) {
            vscode.window.showErrorMessage('请先打开一个工作区');
            return;
        }

        const gitignorePath = this.getGitignorePath(workspaceRoot);
        const noteMdPath = path.join(workspaceRoot, 'note.md');

        if (!fs.existsSync(gitignorePath)) {
            fs.writeFileSync(gitignorePath, this.defaultGitignoreContent, 'utf-8');
            vscode.window.showInformationMessage('已创建 .gitignore 文件');
        }

        if (!fs.existsSync(noteMdPath)) {
            const noteContent = `# 项目笔记

这是一个自动创建的笔记文件，用于记录项目相关的笔记和想法。

## 内容
- 在此添加您的笔记内容...

`;
            fs.writeFileSync(noteMdPath, noteContent, 'utf-8');
            vscode.window.showInformationMessage('已创建 note.md 文件');
        }

        const lines = this.readGitignore(gitignorePath);
        const entry = 'note.md';

        if (this.entryExists(lines, entry)) {
            vscode.window.showInformationMessage('note.md 已存在于 .gitignore 中');
            return;
        }

        lines.push(entry);
        this.writeGitignore(gitignorePath, lines);

        vscode.window.showInformationMessage('已添加 note.md 到 .gitignore');
    }
}
